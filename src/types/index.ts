export interface User {
  id: number
  nome: string
  email: string
  role: 'USER' | 'ADMIN'
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  expiresIn: number
  user: User
}

export interface AdminWithdrawal {
  id: number
  userId: number
  userName: string
  userEmail: string
  amount: number
  pixKey: string
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'
  requestedAt: string
  processedAt?: string
  failureReason?: string
}

export interface WithdrawalFilters {
  status?: string
  userId?: number
  startDate?: string
  endDate?: string
}

export interface TransactionReport {
  id: number
  type: 'DEPOSIT' | 'WITHDRAWAL'
  userId: number
  userName: string
  userEmail: string
  amount: number
  status: string
  pixKey?: string
  createdAt: string
  processedAt?: string
  failureReason?: string
  metadata?: string
}

export interface TransactionFilters {
  type?: 'DEPOSIT' | 'WITHDRAWAL' | 'ALL'
  status?: string
  startDate?: string
  endDate?: string
}

export interface RegisterRequest {
  nome: string
  email: string
  senha: string
  saldo: number
}
