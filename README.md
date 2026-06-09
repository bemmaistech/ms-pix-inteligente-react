# MS PIX Inteligente - React

Plataforma de envio de comprovantes de pagamento PIX com arquitetura em camadas.

## 🏗️ Arquitetura em Camadas

A aplicação segue uma arquitetura bem organizada com separação clara de responsabilidades:

```
src/
├── app/                 # Camada de Apresentação (Next.js App Router)
│   ├── api/            # Rotas de API
│   │   └── upload/
│   ├── layout.tsx      # Layout raiz
│   └── page.tsx        # Página principal
├── components/         # Componentes React (Presentation Layer)
│   └── UploadForm.tsx
├── services/          # Camada de Negócio (Business Logic)
│   └── uploadService.ts
├── utils/             # Utilitários e Helpers
│   └── validators.ts
├── config/            # Configurações
│   └── index.ts
└── types/             # Tipos TypeScript
    └── index.ts
```

### 📋 Explicação das Camadas

#### **1. Types Layer** (`src/types/`)
Define os tipos TypeScript utilizados em toda a aplicação:
- `UploadResponse` - Resposta do servidor após upload
- `UploadPayload` - Dados para envio
- `UploadError` - Erros customizados

#### **2. Config Layer** (`src/config/`)
Centralizará configurações da aplicação:
- URLs de API
- Limites de tamanho
- Mensagens padrão
- Variáveis de ambiente

#### **3. Utils Layer** (`src/utils/`)
Funções utilitárias reutilizáveis:
- `validateFile()` - Valida arquivo antes de enviar
- `formatFileSize()` - Formata tamanho em bytes
- `formatCPF()` - Formata CPF com máscara
- `UploadError` - Classe de erro customizada

#### **4. Services Layer** (`src/services/`)
Lógica de negócio e comunicação com API:
- `UploadService` - Gerencia requisições de upload
- Tratamento de erros
- Requisições HTTP com Axios
- Pattern Singleton

#### **5. Components Layer** (`src/components/`)
Componentes React reutilizáveis:
- `UploadForm` - Formulário de upload
- Gerenciamento de estado local
- Validação de entrada
- Feedback de usuário

#### **6. Pages/App Layer** (`src/app/`)
Páginas da aplicação e rotas de API:
- Integração de componentes
- Rotas da API
- Layout principal

## 🚀 Como Rodar

### 1. Instalar dependências
```bash
npm install
```

### 2. Rodar em desenvolvimento
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`

### 3. Build para produção
```bash
npm run build
npm start
```

## 📁 Estrutura de Pastas

```
ms-pix-inteligente-react/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/
│   │   │   └── upload/
│   │   │       └── route.ts   # POST /api/upload
│   │   ├── layout.tsx         # Layout raiz
│   │   ├── page.tsx           # Página inicial
│   │   └── globals.css        # Estilos globais
│   ├── components/             # Componentes React
│   │   └── UploadForm.tsx
│   ├── services/               # Serviços (API calls)
│   │   └── uploadService.ts
│   ├── utils/                  # Funções auxiliares
│   │   └── validators.ts
│   ├── config/                 # Configurações
│   │   └── index.ts
│   └── types/                  # Tipos TypeScript
│       └── index.ts
├── public/
│   └── uploads/               # Pasta para arquivos enviados
├── node_modules/
├── .env.local                 # Variáveis de ambiente
├── .eslintrc.json            # Configuração ESLint
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## ✨ Funcionalidades

- ✅ Upload de comprovantes (PNG, JPG, PDF)
- ✅ Validação de arquivo (tamanho máximo 10MB)
- ✅ Campo de CPF com máscara automática
- ✅ Campo de descrição opcional
- ✅ Mensagens de sucesso/erro
- ✅ Interface responsiva com Tailwind CSS
- ✅ Arquitetura em camadas com separação de responsabilidades

## 🛠️ Tecnologias

- **Next.js 14** - Framework React
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Node.js** - Backend runtime

## 📝 Endpoints da API

### POST `/api/upload`

Envia um comprovante de pagamento.

**Request:**
```
Content-Type: multipart/form-data

{
  file: File (required)
  cpf: string (optional)
  description: string (optional)
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Comprovante enviado com sucesso!",
  "fileId": "1717592400000"
}
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Arquivo não fornecido",
  "error": "MISSING_FILE"
}
```

## 🔐 Validações

- Arquivo é obrigatório
- Tamanho máximo: 10MB
- Formatos aceitos: PNG, JPG, PDF
- CPF formatado automaticamente (000.000.000-00)

## 📦 Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## 📚 Como Usar

1. Acesse `http://localhost:3000`
2. Preencha o CPF (opcional)
3. Adicione uma descrição (opcional)
4. Selecione uma arquivo (PNG, JPG ou PDF)
5. Clique em "Enviar Comprovante"
6. Aguarde a confirmação

## 🎨 Customização

### Mudar cores
Edite `tailwind.config.ts` para customizar as cores da aplicação.

### Mudar limites de upload
Edite `src/config/index.ts`:
```typescript
upload: {
  maxFileSize: 10 * 1024 * 1024, // Aumentar para 20MB
  acceptedFormats: ['image/png', 'image/jpeg', 'application/pdf'],
}
```

### Adicionar mais campos
1. Adicione o tipo em `src/types/index.ts`
2. Adicione input no componente `UploadForm.tsx`
3. Envie adicional na chamada `uploadService.uploadVoucher()`
4. Receba na rota `route.ts`

## 🐛 Troubleshooting

**Erro: "Arquivo excede o tamanho máximo"**
- Comprima a imagem ou PDF
- Reduza a qualidade da imagem

**Erro: "Formato de arquivo não permitido"**
- Certifique-se que está enviando PNG, JPG ou PDF
- Verifique a extensão do arquivo

**Erro: "EACCES: permission denied"**
- Verifique permissões da pasta `public/uploads/`
- Execute: `chmod 755 public/uploads/`

## 📞 Suporte

Para dúvidas sobre a arquitetura ou implementação, consulte a documentação das camadas acima.

---

**Desenvolvido com ❤️ usando Next.js**
