# AI Project Lab

Student platform that turns an idea into a defendable academic project: guided wizard, AI project brief (mock service), workflow dashboard, Kanban board, and teacher feedback.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- localStorage persistence with seed demo data

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
```

## App routes

| Route | Purpose |
| --- | --- |
| `/` | Landing + CTA |
| `/create` | 5-question project wizard |
| `/dashboard` | Projects + workflow overview |
| `/projects/[id]` | Brief, tasks, progress, feedback |
| `/projects/[id]/board` | Kanban (add / edit / move / delete) |

## AI service

Mock brief generation lives in `src/services/ai-brief.ts`. Swap the internals for a real API later without changing the UI.
