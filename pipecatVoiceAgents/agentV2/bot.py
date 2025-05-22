#
# Copyright (c) 2024–2025, Daily
#
# SPDX-License-Identifier: BSD 2-Clause License
#

import argparse
import os
import datetime
import requests

from dotenv import load_dotenv
from loguru import logger

from pipecat.audio.vad.silero import SileroVADAnalyzer
from pipecat.audio.vad.vad_analyzer import VADParams
from pipecat.frames.frames import TranscriptionMessage, TTSSpeakFrame
from pipecat.pipeline.pipeline import Pipeline
from pipecat.pipeline.runner import PipelineRunner
from pipecat.pipeline.task import PipelineParams, PipelineTask
from pipecat.processors.aggregators.openai_llm_context import OpenAILLMContext
from pipecat.processors.frameworks.rtvi import (RTVIConfig, RTVIObserver,
                                                RTVIProcessor)
from pipecat.processors.transcript_processor import TranscriptProcessor
from pipecat.services.google.llm import GoogleLLMService
from pipecat.services.google.stt import GoogleSTTService
from pipecat.services.google.tts import GoogleTTSService
from pipecat.transcriptions.language import Language
from pipecat.transports.services.daily import DailyParams, DailyTransport
from pipecatcloud.agent import DailySessionArguments
from pipecat.utils.text.markdown_text_filter import MarkdownTextFilter
import base64

load_dotenv(override=True)


def getBackendApiKeyAndUrl():
    """Get the backend API key and URL from the environment variables.
    Returns:
        The backend API key and URL.
    """
    api_base_url = os.getenv("BACKEND_BASE_URL")
    api_key = os.getenv("BACKEND_API_KEY")
    if not api_base_url:
        logger.error("No API_BASE_URL provided")
        raise ValueError("No API_BASE_URL provided")
    if not api_key:
        logger.error("No API_KEY provided")
        raise ValueError("No API_KEY provided")
    return api_base_url, api_key


def uploadTranscription(callId, createdAt, role, content):
    """Upload a transcription to the server.
        callId: The call ID
        transcript: The transcript
    """
    api_base_url, api_key = getBackendApiKeyAndUrl()
    url = f"{api_base_url}/api/v1/transcriptions"
    headers = {
        "Content-Type": "application/json",
        'x-api-key': api_key,
    }
    data = {
        "callId": callId,
        "role": role,
        "content": content,
        "createdAt": createdAt,
    }
    response = requests.post(url, headers=headers, json=data)
    logger.info("Uploaded transcription to {} with status {}", url, response.status_code)


async def updateEventOnBackend(callId, event, data={}):
    """Get a transcription from the server.
    Args:
        callId: The call ID
    Returns:
        The transcription
    """
    try:
        api_base_url, api_key = getBackendApiKeyAndUrl()
        url = f"{api_base_url}/api/v1/calls/{callId}/event"

        headers = {
            "Content-Type": "application/json",
            'x-api-key': api_key,
        }

        data = {
            "event": event,
            # "data": data,
            "createdAt": datetime.datetime.now().strftime("%Y-%m-%dT%H:%M:%S.%fZ"),
        }
        response = requests.post(url, headers=headers, json=data)
        logger.info("Updated event on {} with status {}", url, response.status_code)
    except Exception as e:
        logger.exception("Error updating event on backend: {}", e)


def validateBodyArguments(body: dict ={}):
    """Validate the Daily session arguments.
    Args:
        args: The Daily session arguments.
    Raises:
        ValueError: If the Daily session arguments are invalid.
    """
    callId = body.get("callId", None)
    if not callId:
        logger.error("No callId provided")
        raise ValueError("No callId provided")

    voiceId = body.get("voiceId", 'en-US-Chirp3-HD-Charon')
    if not voiceId:
        logger.error("No voiceId provided")
        raise ValueError("No voiceId provided")

    prompt = body.get("prompt", None)
    if not prompt:
        logger.error("No prompt provided")
        raise ValueError("No prompt provided")

    return callId, voiceId, prompt


async def main(room_url: str, token: str, body: dict):
    logger.debug("starting bot in room: {}", room_url)

    callId, voiceId, prompt = validateBodyArguments(body)

    gcp_cred =base64.b64decode(os.environ["GCP_SERVICE_ACCOUNT"]).decode("utf8")
    # Set up Daily transport
    transport = DailyTransport(
        room_url,
        token,
        "Voice AI Bot",
        DailyParams(
            audio_in_sample_rate=16000,
            audio_out_sample_rate=24000,
            audio_out_enabled=True,
            vad_enabled=True,
            vad_analyzer=SileroVADAnalyzer(params=VADParams(stop_secs=1)),
            vad_audio_passthrough=True,
        ),
    )

    # Set up services
    stt = GoogleSTTService(
        credentials=gcp_cred,
        params=GoogleSTTService.InputParams(
          languages=Language.EN_US,
          model="latest_long",
          enable_automatic_punctuation=True,
          enable_interim_results=True
        )
    )

    tts = GoogleTTSService(
       credentials=gcp_cred,
        voice_id=voiceId,
        params=GoogleTTSService.InputParams(
          language=Language.EN,
          gender="male",
          google_style="firm"
        ),
      text_filter=MarkdownTextFilter()
    )

    llm = GoogleLLMService(api_key=os.getenv("GOOGLE_API_KEY"),
                           params=GoogleLLMService.InputParams(
                             temperature=0.9
                           )
                           )

    messages = [
        {
            "role": "system",
            "content": prompt,
        },
    ]

    context = OpenAILLMContext(messages)
    context_aggregator = llm.create_context_aggregator(context)

    # RTVI events for Pipecat client UI
    rtvi = RTVIProcessor(config=RTVIConfig(config=[]))
    transcript = TranscriptProcessor()

    pipeline = Pipeline(
        [
            transport.input(),  # Transport user input
            rtvi,
            stt,  # STT
            transcript.user(),
            context_aggregator.user(),  # User responses
            llm,  # LLM
            tts,  # TTS
            transport.output(),  # Transport bot output
            transcript.assistant(),
            context_aggregator.assistant(),  # Assistant spoken responses
        ]
    )

    task = PipelineTask(
        pipeline,
        idle_timeout_secs=300,
        cancel_on_idle_timeout=False,
        params=PipelineParams(
            allow_interruptions=True,
            enable_metrics=True,
            enable_usage_metrics=True,
        ),
        observers=[RTVIObserver(rtvi)],
    )

    @rtvi.event_handler("on_client_ready")
    async def on_client_ready(rtvi):
        logger.debug("Client ready event received")
        await updateEventOnBackend(callId, "client_ready")
        await rtvi.set_bot_ready()

    @rtvi.event_handler("on_bot_started")
    async def on_bot_started(rtvi):
        logger.debug("Bot ready event received")
        await updateEventOnBackend(callId, "on_bot_started")
        return

    # Add event handler for idle timeout
    @task.event_handler("on_idle_timeout")
    async def on_idle_timeout(task):
        logger.info("Conversation has been idle for 180 sec")
        await updateEventOnBackend(callId, "on_idle_timeout")
        await task.stop_when_done()

    @transcript.event_handler("on_transcript_update")
    async def on_transcript_update(processor, frame):
        for msg in frame.messages:
            if not isinstance(msg, TranscriptionMessage):
                continue
            timestamp = f"[{msg.timestamp}] " if msg.timestamp else ""
            line = f"{timestamp}{msg.role}: {msg.content}"
            logger.info(f"Transcript: {line}")
            uploadTranscription(callId, msg.timestamp, msg.role, msg.content)

    @transport.event_handler("on_recording_started")
    async def on_recording_started(transport, status):
        logger.debug("Recording started: {}", status)
        await transport.on_recording_started(status)
        await rtvi.set_bot_ready()

    @transport.event_handler("on_first_participant_joined")
    async def on_first_participant_joined(transport, participant):
        logger.info("First participant joined: {}", participant["id"])
        # Capture the participant's transcription
        await transport.capture_participant_transcription(participant["id"])
        # Kick off the conversation
        # await task.queue_frames([context_aggregator.user().get_context_frame()])

    @transport.event_handler("on_participant_left")
    async def on_participant_left(transport, participant, reason):
        logger.info("Participant left: {}", participant)
        await updateEventOnBackend(callId, "on_participant_left")
        await task.cancel()

    runner = PipelineRunner()

    await runner.run(task)


async def bot(args: DailySessionArguments):
    """Main bot entry point compatible with the FastAPI route handler.

    Args:
        args: The Daily session arguments.
    """
    logger.info(f"Bot process initialized {args.room_url} {args.token}")

    try:
        await main(args.room_url, args.token, args.body)
        logger.info("Bot process completed")
        await updateEventOnBackend(args.body.get("callId"), "on_bot_completed")
    except Exception as e:
        logger.exception(f"Error in bot process: {str(e)}")
        await updateEventOnBackend(args.body.get("callId"), "error_bot_process", {"error_message": str(e)})
        raise
