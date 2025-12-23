# AI Coach

AI-powered coaching platform with real-time voice conversations.

## Tech Stack

- **Frontend**: Next.js, Tailwind CSS v4, shadcn/ui
- **Backend**: Nest.js
- **Voice Agents**: Pipecat (Python)
- **Infrastructure**: Firebase, Google Cloud
- **Monorepo**: Nx

## Project Structure

```
├── apps/
│   ├── frontend/          # Next.js web application
│   └── backend/           # Nest.js API server
├── libs/
│   ├── components/        # Shared React components
│   ├── constants/         # Shared constants
│   ├── contexts/          # React contexts
│   ├── types/             # TypeScript types
│   ├── ui/                # UI components (shadcn)
│   └── utils/             # Utility functions
└── pipecatVoiceAgents/    # Python voice agents
    ├── agentV1/
    ├── agentV2/
    └── agentV2-staging/
```

## Getting Started

### Prerequisites

- Node.js (latest LTS)
- pnpm
- Python 3.13+ (for voice agents)

### Installation

```bash
pnpm install
```

### Development

```bash
# Run frontend
pnpm nx serve frontend

# Run backend
pnpm nx serve backend
```

## License

MIT
