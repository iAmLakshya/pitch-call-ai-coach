docker build --platform=linux/arm64 -t agent_v1:latest . \ 
&& docker tag  agent_v1:latest europe-west4-docker.pkg.dev/pitchtovc/pipecat-agents/agent_v1:latest \
&& docker push europe-west4-docker.pkg.dev/pitchtovc/pipecat-agents/agent_v1:latest \
&& pcc deploy