// Configurações da aplicação
export const config = {
  api: {
    // Rota padrão para o backend de envio de comprovantes.
    // Use NEXT_PUBLIC_API_URL para sobrescrever em tempo de execução.
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:9090/ms-pix-inteligente-api/v1',
    timeout: 30000,
  },
  upload: {
    maxFileSize: 10 * 1024 * 1024, // 10MB
    acceptedFormats: ['image/png', 'image/jpeg', 'application/pdf'],
  },
  messages: {
    success: 'Comprovante enviado com sucesso!',
    error: 'Erro ao enviar comprovante. Tente novamente.',
    fileTooBig: 'Arquivo excede o tamanho máximo de 10MB',
    invalidFormat: 'Formato de arquivo não permitido',
  },
}
