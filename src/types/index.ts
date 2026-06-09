import type { ReactNode } from 'react'

export interface UploadResponse {
  success: boolean
  message: string
  fileId?: string
  error?: string
}

export interface UploadPayload {
  file: File
  description?: string
  cpf?: string
}
