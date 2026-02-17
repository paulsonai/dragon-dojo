import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { movesRouter } from './routes/moves'
import { healthRouter } from './routes/health'

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(helmet())
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3000' }))
app.use(express.json())

// Routes
app.use('/health', healthRouter)
app.use('/api/moves', movesRouter)

// 404
app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// Error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Internal server error' })
})

app.listen(PORT, () => {
  console.log(`🐉 Dragon Dojo API running on http://localhost:${PORT}`)
})

export default app
