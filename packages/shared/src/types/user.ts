// User types — shared between frontend and backend

export type DojoRank = 'student' | 'apprentice' | 'warrior' | 'dragon' | 'master'

export interface User {
  id: string
  email: string
  username: string
  displayName: string
  rank: DojoRank
  masteredMoves: string[] // Move IDs
  createdAt: string
  updatedAt: string
}

export interface AuthUser {
  id: string
  email: string
  username: string
  rank: DojoRank
}

export interface LoginInput {
  email: string
  password: string
}

export interface RegisterInput {
  email: string
  username: string
  password: string
  displayName: string
}

export interface AuthResponse {
  user: AuthUser
  token: string
}
