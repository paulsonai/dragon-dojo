import { Router } from 'express'
import type { Move, CreateMoveInput } from '@dragon-dojo/shared'

export const movesRouter = Router()

// In-memory store — replace with Prisma when DB is wired up
const moves: Move[] = [
  {
    id: '1',
    name: 'Dragon Fist',
    description: 'A straight punch with full hip rotation. The foundation of everything.',
    style: 'striking',
    difficulty: 'white',
    tags: ['basics', 'striking'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Iron Foot Sweep',
    description: 'A low leg sweep targeting the ankle. Timing is everything.',
    style: 'footwork',
    difficulty: 'yellow',
    tags: ['footwork', 'takedown'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'The Glow',
    description: "When you can feel it... you'll know.",
    style: 'signature',
    difficulty: 'master',
    tags: ['legendary', 'signature'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

// GET /api/moves
movesRouter.get('/', (_req, res) => {
  res.json({ moves, total: moves.length, page: 1, pageSize: moves.length })
})

// GET /api/moves/:id
movesRouter.get('/:id', (req, res) => {
  const move = moves.find((m) => m.id === req.params.id)
  if (!move) return res.status(404).json({ error: 'Move not found' })
  res.json({ move })
})

// POST /api/moves
movesRouter.post('/', (req, res) => {
  const input = req.body as CreateMoveInput
  if (!input.name || !input.style || !input.difficulty) {
    return res.status(400).json({ error: 'name, style, and difficulty are required' })
  }
  const newMove: Move = {
    id: String(moves.length + 1),
    name: input.name,
    description: input.description || '',
    style: input.style,
    difficulty: input.difficulty,
    videoUrl: input.videoUrl,
    tags: input.tags || [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  moves.push(newMove)
  res.status(201).json({ move: newMove })
})

// DELETE /api/moves/:id
movesRouter.delete('/:id', (req, res) => {
  const idx = moves.findIndex((m) => m.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: 'Move not found' })
  moves.splice(idx, 1)
  res.status(204).send()
})
