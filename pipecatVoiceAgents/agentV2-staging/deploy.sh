docker build --platform=linux/arm64 -t agent_v2:staging .
docker tag  agent_v2:staging europe-west4-docker.pkg.dev/pitchtovc/pipecat-agents/agent_v2:staging
docker push europe-west4-docker.pkg.dev/pitchtovc/pipecat-agents/agent_v2:staging
pcc deploy