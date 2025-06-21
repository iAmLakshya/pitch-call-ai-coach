docker build --platform=linux/arm64 -t agent_v2:nightly .
docker tag  agent_v2:nightly europe-west4-docker.pkg.dev/pitchtovc/pipecat-agents/agent_v2:nightly
docker push europe-west4-docker.pkg.dev/pitchtovc/pipecat-agents/agent_v2:nightly
pcc deploy