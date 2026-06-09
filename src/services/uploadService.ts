import axios, { AxiosInstance } from 'axios'
import { config } from '@/config'
import { UploadResponse, UploadPayload } from '@/types'
import { UploadError } from '@/utils/validators'

/**
 * Serviço para gerenciar uploads de comprovantes
 */
class UploadService {
  private apiClient: AxiosInstance

  constructor() {
    this.apiClient = axios.create({
      baseURL: config.api.baseURL,
      timeout: config.api.timeout,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  }

  /**
   * Envia um comprovante de pagamento
   * @param payload - Dados do arquivo e informações adicionais
   * @returns Resposta do servidor
   */
  async uploadVoucher(payload: UploadPayload): Promise<UploadResponse> {
    try {
      const formData = new FormData()
      // Usar o campo 'file' no FormData (compatível com backend)
      formData.append('file', payload.file)

      // Apenas envia o arquivo como o backend externo espera
      const response = await this.apiClient.post<UploadResponse>(
        '/envio',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      )

      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || config.messages.error
        throw new UploadError(
          message,
          error.code,
          error.response?.status
        )
      }

      throw new UploadError(config.messages.error)
    }
  }
}

// Singleton
export const uploadService = new UploadService()
