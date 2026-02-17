# 🐉 Dragon Dojo

> *"When you can feel the Glow... you'll know."*

A martial arts move tracker inspired by **The Last Dragon** (1985). Track moves, master techniques, and one day — achieve the ultimate level.

---

## What Is This?

Dragon Dojo is a full-stack web app for tracking martial arts moves, techniques, and training progress. Whether you're logging a Kata, a Jeet Kune Do combination, or your own signature finish — Dragon Dojo keeps the records.

Built with a multi-agent AI development team (yes, really).

---

## The Stack

| Layer | Tech |
|-------|------|
| Frontend | Next.js 14 (App Router) + Tailwind CSS |
| Backend | Express.js + TypeScript |
| Database | PostgreSQL via Prisma |
| Monorepo | Turborepo |
| Testing | Vitest + Playwright |
| CI/CD | GitHub Actions |

---

## Monorepo Structure

```
dragon-dojo/
├── apps/
│   ├── web/          # Next.js frontend (Pixel Dragon's domain)
│   └── api/          # Express API (API Sensei's domain)
├── packages/
│   └── shared/       # Shared TypeScript types and utilities
├── scripts/
│   └── dev-agents.sh # Launch multi-agent tmux session
├── .github/
│   └── workflows/    # CI/CD pipelines
└── turbo.json        # Monorepo pipeline config
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+
- PostgreSQL (or Docker)

### Install & Run

```bash
# Install all dependencies
npm install

# Run all apps in dev mode
npm run dev

# Or run specific app
cd apps/web && npm run dev
cd apps/api && npm run dev
```

### Multi-Agent Dev Session (tmux)

```bash
# Launch the full multi-agent development environment
./scripts/dev-agents.sh
```

This opens a tmux session with panes for each AI agent: Orchestrator, Pixel Dragon (frontend), API Sensei (backend), The Critic (reviewer), and more.

---

## The Agents

| Agent | Role | Emoji |
|-------|------|-------|
| Pixel Dragon | Frontend / UI | 🎨 |
| API Sensei | Backend / API | ⚙️ |
| The Critic | Code Reviewer | 🔍 |
| Test Dragon | Testing | 🧪 |
| Guardian | Security | 🔒 |
| Bug Hunter | Debugging | 🐛 |

---

## The Legend

> Sho'nuff may have ruled Harlem, but Dragon Dojo runs on clean code, typed interfaces, and zero N+1 queries.
>
> *Who's the master?* You are. After `npm install`.

---

## License

MIT — Do it like Bruce Leroy would. With style.
