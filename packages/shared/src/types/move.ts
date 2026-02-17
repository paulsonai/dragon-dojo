// Move types — shared between frontend and backend

export type MoveStyle =
  | 'striking'
  | 'grappling'
  | 'kata'
  | 'weapons'
  | 'footwork'
  | 'defense'
  | 'signature'

export type MoveDifficulty = 'white' | 'yellow' | 'green' | 'blue' | 'red' | 'black' | 'master'

export interface Move {
  id: string
  name: string
  description: string
  style: MoveStyle
  difficulty: MoveDifficulty
  videoUrl?: string
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface CreateMoveInput {
  name: string
  description: string
  style: MoveStyle
  difficulty: MoveDifficulty
  videoUrl?: string
  tags?: string[]
}

export interface UpdateMoveInput extends Partial<CreateMoveInput> {}

export interface MovesResponse {
  moves: Move[]
  total: number
  page: number
  pageSize: number
}

export interface MoveResponse {
  move: Move
}
