export interface AuthResponse {
  success: boolean
  message: string
  distance?: number
}

export interface UsersResponse {
  success: boolean
  users: string[]
  count: number
}

export interface HealthResponse {
  status: string
  service: string
}
