#
# Copyright (c) 2025, Daily
#
# SPDX-License-Identifier: BSD 2-Clause License
#

import os

from dotenv import load_dotenv
from loguru import logger
from openai._types import NotGiven
from pipecat.audio.vad.silero import SileroVADAnalyzer
from pipecat.audio.vad.vad_analyzer import VADParams
from pipecat.pipeline.pipeline import Pipeline
from pipecat.pipeline.runner import PipelineRunner
from pipecat.pipeline.task import PipelineParams, PipelineTask
from pipecat.processors.aggregators.openai_llm_context import (
    OpenAILLMContext,
)
from pipecat.processors.frameworks.rtvi import (
    RTVIConfig,
    RTVIObserver,
    RTVIProcessor,
)
from pipecat.services.gemini_multimodal_live.gemini import (
    GeminiMultimodalLiveLLMService,
)
from pipecat.transports.services.daily import DailyParams, DailyTransport
from pipecatcloud.agent import DailySessionArguments
from pipecat.processors.transcript_processor import TranscriptProcessor
from pipecat.frames.frames import TranscriptionMessage

load_dotenv(override=True)

# Write a function to send data to POST BASE/api/v1/transcriptions
def uploadTranscription(callId, createdAt, role, content):
    """Upload a transcription to the server.
        callId: The call ID
        transcript: The transcript
    """
    api_base_url = os.getenv("BACKEND_BASE_URL")
    api_key = os.getenv("BACKEND_API_KEY")
    if not api_base_url:
        logger.error("No API_BASE_URL provided")
        raise ValueError("No API_BASE_URL provided")
    if not api_key:
        logger.error("No API_KEY provided")
        raise ValueError("No API_KEY provided")
    url = f"{api_base_url}/api/v1/transcriptions"
    headers = {
        "Content-Type": "application/json",
        'x-api-key': api_key,
    }
    data = {
        callId: callId,
        role: role,
        content: content,
        createdAt: createdAt,
    }
    response = requests.post(url, headers=headers, json=data)
    logger.debug("Uploaded transcription to {} with status {}", url, response.status_code)

def validateBodyArguments(body: dict ={}):
    """Validate the Daily session arguments.
    Args:
        args: The Daily session arguments.
    Raises:
        ValueError: If the Daily session arguments are invalid.
    """
    
    prompt = body.get("prompt", None)
    if not prompt:
        logger.error("No prompt provided")
        raise ValueError("No prompt provided")
    
    callId = body.get("callId", None) 
    if not callId:
        logger.error("No callId provided")
        raise ValueError("No callId provided")
    

    voiceId = body.get("voiceId", 'Fenrir')
    if not voiceId:
        logger.error("No voiceId provided")
        raise ValueError("No voiceId provided")
    
    return prompt, callId, voiceId


async def main(room_url: str, token: str, body: dict):
    logger.debug("starting bot in room: {}", room_url)

    prompt, callId, voiceId = validateBodyArguments(body)

    transport = DailyTransport(
        room_url,
        token,
        "Voice AI Bot",
        DailyParams(
            audio_out_enabled=True,
            vad_enabled=True,
            vad_analyzer=SileroVADAnalyzer(params=VADParams(stop_secs=0.5)),
            vad_audio_passthrough=True,
        ),
    )

    llm = GeminiMultimodalLiveLLMService(
        api_key=os.getenv("GOOGLE_API_KEY"),
        voice_id=voiceId,  # Puck, Charon, Kore, Fenrir, Aoede
        transcribe_user_audio=True,
        transcribe_model_audio=True,
    )

    # Define and register tools as required
    tools = NotGiven()

    messages = [
        {
            "role": "system",
            "content": prompt,
        }
    ]

    # This sets up the LLM context by providing messages and tools
    context = OpenAILLMContext(messages, tools)
    context_aggregator = llm.create_context_aggregator(context)

    # RTVI events for Pipecat client UI
    rtvi = RTVIProcessor(config=RTVIConfig(config=[]))
    transcript = TranscriptProcessor()
    # A core voice AI pipeline
    # Add additional processors to customize the bot's behavior
    pipeline = Pipeline(
        [
            transport.input(),
            rtvi,
            context_aggregator.user(),
            transcript.user(),
            llm,
            transport.output(),
            transcript.assistant(),
            context_aggregator.assistant(),
        ]
    )

    task = PipelineTask(
        pipeline,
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
        await rtvi.set_bot_ready()

    @transcript.event_handler("on_transcript_update")
    async def on_transcript_update(processor, frame):
        for msg in frame.messages:
            if not isinstance(msg, TranscriptionMessage):
                continue
            timestamp = f"[{msg.timestamp}] " if msg.timestamp else ""
            line = f"{timestamp}{msg.role}: {msg.content}"
            logger.info(f"Transcript: {line}")
            uploadTranscription(callId,msg.timestamp, msg.role, msg.content)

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
        # Capture participant cam and screen video
        await transport.capture_participant_video(
            participant["id"], framerate=1, video_source="camera"
        )
        await transport.capture_participant_video(
            participant["id"], framerate=1, video_source="screenVideo"
        )
        # Kick off the conversation
        await task.queue_frames([context_aggregator.user().get_context_frame()])

    @transport.event_handler("on_participant_left")
    async def on_participant_left(transport, participant, reason):
        logger.info("Participant left: {}", participant)
        await task.cancel()

    runner = PipelineRunner()

    await runner.run(task)


async def bot(args: DailySessionArguments):
    """Main bot entry point compatible with the FastAPI route handler.

    Args:
        room_url: The Daily room URL
        token: The Daily room token
        body: The configuration object from the request body
        session_id: The session ID for logging
    """
    logger.info(f"Bot process initialized {args.room_url} {args.token}")

    try:
        await main(args.room_url, args.token, args.body)
        logger.info("Bot process completed")
    except Exception as e:
        logger.exception(f"Error in bot process: {str(e)}")
        raise