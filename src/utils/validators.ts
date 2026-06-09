import { config } from '@/config'

/**
 * Classe de erro customizada para uploads
 */
export class UploadError extends Error {
  code?: string
  statusCode?: number

  constructor(message: string, code?: string, statusCode?: number) {
    super(message)
    this.name = 'UploadError'
    this.code = code
    this.statusCode = statusCode
  }
}

/**
 * Valida o arquivo antes de enviar
 * @param file - Arquivo a validar
 * @throws UploadError - Se o arquivo for inválido
 */
export const validateFile = (file: File): void => {
  if (!file) {
    throw new UploadError('Arquivo não selecionado')
  }

  if (file.size > config.upload.maxFileSize) {
    throw new UploadError(config.messages.fileTooBig)
  }

  if (!config.upload.acceptedFormats.includes(file.type)) {
    throw new UploadError(config.messages.invalidFormat)
  }
}

/**
 * Formata o tamanho do arquivo em bytes para um formato legível
 * @param bytes - Tamanho em bytes
 * @returns String formatada
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'

  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}



/**
 * Formata CPF: 000.000.000-00
 */
export const formatCPF = (cpf: string): string => {
  return cpf
    .replace(/\D/g, '')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
    .slice(0, 14)
}
