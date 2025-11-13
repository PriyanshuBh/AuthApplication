export type UserRole = "USER" | "ADMIN"

export interface AuthPayload {
  id: string
  email: string
  name: string
  role: UserRole
}

export interface JWTPayload extends AuthPayload {
  iat?: number
  exp?: number
}

export interface SignupRequest {
  email: string
  password: string
  name: string
  role: UserRole
}

export interface LoginRequest {
  email: string
  password: string
}

export interface AuthResponse {
  success: boolean
  message: string
  token?: string
  user?: AuthPayload
}
