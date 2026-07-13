import axios from 'axios'
import { AuthResponse, AdminWithdrawal, WithdrawalFilters, TransactionReport, TransactionFilters, User, RegisterRequest } from '../types'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      // Não redirecionar automaticamente - deixar o erro ser tratado pelo componente
    }
    return Promise.reject(error)
  }
)

export const login = async (email: string, password: string): Promise<AuthResponse> => {
  console.log('Enviando requisição de login para:', `${API_BASE_URL}/api/auth/login`)
  console.log('Payload:', { email, senha: password })
  const response = await apiClient.post('/api/auth/login', { email, senha: password })
  console.log('Status code:', response.status)
  console.log('Resposta completa:', response.data)
  return response.data
}

export const getWithdrawals = async (filters?: WithdrawalFilters): Promise<AdminWithdrawal[]> => {
  const params = new URLSearchParams()
  if (filters?.status) params.append('status', filters.status)
  if (filters?.userId) params.append('userId', filters.userId.toString())
  if (filters?.startDate) params.append('startDate', filters.startDate)
  if (filters?.endDate) params.append('endDate', filters.endDate)

  const response = await apiClient.get(`/api/v1/admin/withdrawals?${params.toString()}`)
  return response.data
}

export const completeWithdrawal = async (id: number): Promise<void> => {
  await apiClient.post(`/api/v1/withdrawals/${id}/complete`)
}

export const failWithdrawal = async (id: number, reason: string): Promise<void> => {
  await apiClient.post(`/api/v1/withdrawals/${id}/fail`, null, {
    params: { reason }
  })
}

export const getTransactions = async (filters?: TransactionFilters): Promise<TransactionReport[]> => {
  const params = new URLSearchParams()
  if (filters?.type) params.append('type', filters.type)
  if (filters?.status) params.append('status', filters.status)
  if (filters?.startDate) params.append('startDate', filters.startDate)
  if (filters?.endDate) params.append('endDate', filters.endDate)

  console.log('Buscando transações com filtros:', filters)
  console.log('URL completa:', `${API_BASE_URL}/api/v1/admin/reports/transactions?${params.toString()}`)
  
  const response = await apiClient.get(`/api/v1/admin/reports/transactions?${params.toString()}`)
  console.log('Resposta da API de transações:', response.data)
  return response.data
}

export const getUsers = async (): Promise<User[]> => {
  const response = await apiClient.get('/api/users')
  return response.data
}

export const registerUser = async (data: RegisterRequest): Promise<User> => {
  const response = await apiClient.post('/api/auth/register', data)
  return response.data
}

export const confirmDeposit = async (transactionId: string): Promise<void> => {
  await apiClient.post(`/api/v1/payments/${transactionId}/confirm`)
}
