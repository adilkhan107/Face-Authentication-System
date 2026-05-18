import type { AuthResponse, UsersResponse, HealthResponse } from './types'

const API_BASE = '/api'

export async function registerUser(username: string, imageBlob: Blob): Promise<AuthResponse> {
  const formData = new FormData()
  formData.append('username', username)
  formData.append('image', imageBlob, 'capture.jpg')

  const response = await fetch(`${API_BASE}/register`, {
    method: 'POST',
    body: formData,
  })
  return response.json()
}

export async function loginUser(username: string, imageBlob: Blob): Promise<AuthResponse> {
  const formData = new FormData()
  formData.append('username', username)
  formData.append('image', imageBlob, 'capture.jpg')

  const response = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    body: formData,
  })
  return response.json()
}

export async function getUsers(): Promise<UsersResponse> {
  const response = await fetch(`${API_BASE}/users`)
  return response.json()
}

export async function healthCheck(): Promise<HealthResponse> {
  const response = await fetch(`${API_BASE}/health`)
  return response.json()
}
