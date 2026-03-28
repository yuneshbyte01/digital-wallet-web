export interface StatementResponse {
  id: string
  month: number
  year: number
  generatedAt: string
  filePath: string
}

export interface ApiResponse<T> {
  status: number
  message: string
  data: T
  timestamp: string
}