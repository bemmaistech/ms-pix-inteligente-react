'use client'

import React, { useState } from 'react'
import { UploadResponse } from '@/types'
import { validateFile, formatFileSize } from '@/utils/validators'
import { uploadService } from '@/services/uploadService'

interface UploadFormProps {
  onSuccess?: (response: UploadResponse) => void
  onError?: (error: Error) => void
}

/**
 * Componente de formulário para upload de comprovante
 */
export const UploadForm: React.FC<UploadFormProps> = ({
  onSuccess,
  onError,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error'>('success')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]

    if (file) {
      try {
        validateFile(file)
        setSelectedFile(file)
        setMessage('')
      } catch (error) {
        if (error instanceof Error) {
          setMessage(error.message)
          setMessageType('error')
        }
        setSelectedFile(null)
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!selectedFile) {
      setMessage('Por favor, selecione um arquivo')
      setMessageType('error')
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const response = await uploadService.uploadVoucher({
        file: selectedFile,
      })

      setMessage(response.message || 'Comprovante enviado com sucesso!')
      setMessageType('success')
      setSelectedFile(null)

      // Reset input
      const fileInput = document.querySelector(
        'input[type="file"]'
      ) as HTMLInputElement
      if (fileInput) {
        fileInput.value = ''
      }

      onSuccess?.(response)
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Erro ao enviar comprovante'

      setMessage(errorMessage)
      setMessageType('error')
      onError?.(
        error instanceof Error ? error : new Error(errorMessage)
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md mx-auto bg-white p-8 rounded-lg shadow-md"
    >
      <h1 className="text-2xl font-bold mb-6 text-gray-900">
        Envio de Comprovante
      </h1>

      {/* Campo Arquivo */}
      <div className="mb-6">
        <label
          htmlFor="file"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Comprovante de Pagamento *
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-500 transition">
          <input
            id="file"
            type="file"
            onChange={handleFileChange}
            accept="image/png,image/jpeg,application/pdf"
            className="hidden"
            disabled={loading}
          />
          <label
            htmlFor="file"
            className="cursor-pointer block"
          >
            <p className="text-gray-600 text-sm">
              Clique para selecionar ou arraste o arquivo aqui
            </p>
            <p className="text-gray-400 text-xs mt-1">
              PNG, JPG ou PDF (máx. 10MB)
            </p>
          </label>
        </div>

        {selectedFile && (
          <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900 font-medium">
              📎 {selectedFile.name}
            </p>
            <p className="text-xs text-blue-700 mt-1">
              Tamanho: {formatFileSize(selectedFile.size)}
            </p>
          </div>
        )}
      </div>

      {/* Mensagem de feedback */}
      {message && (
        <div
          className={`mb-6 p-4 rounded-lg text-sm ${
            messageType === 'success'
              ? 'bg-green-50 border border-green-200 text-green-800'
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}
        >
          {messageType === 'success' ? '✓ ' : '✗ '}
          {message}
        </div>
      )}

      {/* Botão Enviar */}
      <button
        type="submit"
        disabled={!selectedFile || loading}
        className={`w-full py-3 rounded-lg font-semibold text-white transition ${
          !selectedFile || loading
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
        }`}
      >
        {loading ? 'Enviando...' : 'Enviar Comprovante'}
      </button>
    </form>
  )
}
