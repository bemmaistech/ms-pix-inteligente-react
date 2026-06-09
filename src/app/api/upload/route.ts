import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'
import { UploadResponse } from '@/types'

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads')

/**
 * POST /api/upload
 * Processa o upload de comprovante
 */
export async function POST(request: NextRequest): Promise<NextResponse<UploadResponse>> {
  try {
    const formData = await request.formData()
    // Recebe o arquivo enviado no campo 'file'
    const file = formData.get('file') as File
    const cpf = formData.get('cpf') as string
    const description = formData.get('description') as string

    // Validação básica
    if (!file) {
      return NextResponse.json(
        {
          success: false,
          message: 'Arquivo não fornecido',
          error: 'MISSING_FILE',
        },
        { status: 400 }
      )
    }

    // Criar diretório se não existir
    try {
      await fs.mkdir(UPLOAD_DIR, { recursive: true })
    } catch (error) {
      console.error('Erro ao criar diretório:', error)
    }

    // Gerar nome único para o arquivo
    const timestamp = Date.now()
    const fileName = `${timestamp}-${file.name}`
    const filePath = path.join(UPLOAD_DIR, fileName)

    // Converter File para Buffer e salvar
    const buffer = Buffer.from(await file.arrayBuffer())
    await fs.writeFile(filePath, buffer)

    // Log de sucesso
    console.log(`Upload bem-sucedido: ${fileName}`)
    if (cpf) console.log(`CPF: ${cpf}`)
    if (description) console.log(`Descrição: ${description}`)

    return NextResponse.json(
      {
        success: true,
        message: 'Comprovante enviado com sucesso!',
        fileId: timestamp.toString(),
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Erro ao processar upload:', error)

    return NextResponse.json(
      {
        success: false,
        message: 'Erro interno ao processar o upload',
        error: 'INTERNAL_ERROR',
      },
      { status: 500 }
    )
  }
}

/**
 * OPTIONS /api/upload
 * Suporta CORS preflight
 */
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}
