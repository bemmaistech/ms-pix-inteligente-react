# 📐 Documentação da Arquitetura

## Visão Geral

Essa aplicação segue uma **Arquitetura em Camadas Limpas (Clean Layered Architecture)**, que separa as responsabilidades em diferentes níveis, facilitando manutenção, testes e escalabilidade.

## 🏗️ Diagrama de Camadas

```
┌─────────────────────────────────────────┐
│     PRESENTATION LAYER                  │
│   - UploadForm.tsx (Components)         │
│   - Gerencia Estado UI                  │
│   - Interage com usuário                │
└──────────────┬──────────────────────────┘
               │ Chama
               ▼
┌─────────────────────────────────────────┐
│     SERVICE LAYER (Business Logic)      │
│   - uploadService.ts                    │
│   - Lógica de negócio                   │
│   - Requisições HTTP                    │
└──────────────┬──────────────────────────┘
               │ Usa
               ▼
┌─────────────────────────────────────────┐
│     UTILS & VALIDATORS LAYER            │
│   - validators.ts                       │
│   - Funções auxiliares                  │
│   - Formatações                         │
└──────────────┬──────────────────────────┘
               │ Referencia
               ▼
┌─────────────────────────────────────────┐
│     CONFIG & TYPES LAYER                │
│   - config/index.ts                     │
│   - types/index.ts                      │
│   - Constantes e tipos                  │
└──────────────┬──────────────────────────┘
               │ Comunica
               ▼
┌─────────────────────────────────────────┐
│     API LAYER (Backend)                 │
│   - api/upload/route.ts                 │
│   - Processa requisições                │
│   - Salva arquivos                      │
└─────────────────────────────────────────┘
```

## 📚 Fluxo de Dados

### Envio de Comprovante

1. **Usuário interage com a interface**
   - Preenche CPF (opcional)
   - Seleciona arquivo
   - Clica em "Enviar"
   - ↓ Presentation Layer

2. **Componente processa a ação**
   - `UploadForm.tsx` recebe evento `onSubmit`
   - Extrai dados do formulário
   - ↓ Validation

3. **Valida dados localmente**
   - `validateFile()` → Verifica tipo e tamanho
   - `formatCPF()` → Formata CPF
   - Retorna erro se inválido
   - ↓ Service Layer

4. **Chamada ao serviço**
   - `uploadService.uploadVoucher(payload)`
   - Cria FormData com arquivo
   - ↓ API Call

5. **Requisição HTTP**
   - Axios faz POST para `/api/upload`
   - Envia multipart/form-data
   - ↓ Backend Processing

6. **Processa no Backend**
   - API route recebe FormData
   - Valida novamente
   - Salva arquivo em `public/uploads/`
   - Retorna `UploadResponse`
   - ↓ Response Handling

7. **Trata resposta**
   - Se sucesso: Mostra mensagem verde, limpa form
   - Se erro: Mostra mensagem de erro
   - Atualiza UI com feedback

```
┌─────────────────┐
│  USER (UI)      │
└────────┬────────┘
         │ Click "Enviar"
         ▼
┌─────────────────────────────────┐
│  UploadForm                     │
│  - Estado: file, cpf, loading   │
│  - Validação local              │
└────────┬────────────────────────┘
         │ uploadService.uploadVoucher()
         ▼
┌─────────────────────────────────┐
│  uploadService (Axios)          │
│  - FormData                     │
│  - POST /api/upload             │
└────────┬────────────────────────┘
         │ multipart/form-data
         ▼
┌─────────────────────────────────┐
│  API Route (Backend)            │
│  - Recebe FormData              │
│  - Salva arquivo                │
│  - Retorna resposta             │
└────────┬────────────────────────┘
         │ UploadResponse (JSON)
         ▼
┌─────────────────────────────────┐
│  UploadForm (Response Handler)  │
│  - Atualiza estado              │
│  - Mostra mensagem              │
│  - Limpa formulário             │
└────────┬────────────────────────┘
         │ Re-render
         ▼
┌─────────────────┐
│  USER (UI)      │
└─────────────────┘
```

## 🔍 Exemplos de Uso por Camada

### 1️⃣ Types Layer - Define contratos

```typescript
// src/types/index.ts
export interface UploadResponse {
  success: boolean
  message: string
  fileId?: string
}
```

**Por que:** Define o contrato entre frontend e backend. Se backend retorna `UploadResponse`, TypeScript garante que todos os campos existem.

### 2️⃣ Config Layer - Centraliza configurações

```typescript
// src/config/index.ts
export const config = {
  upload: {
    maxFileSize: 10 * 1024 * 1024,
    acceptedFormats: ['image/png', 'image/jpeg', 'application/pdf'],
  },
}
```

**Por que:** Se precisar mudar o tamanho máximo de 10MB para 20MB, muda em um único lugar.

### 3️⃣ Utils Layer - Funções reutilizáveis

```typescript
// src/utils/validators.ts
export const validateFile = (file: File): void => {
  if (file.size > config.upload.maxFileSize) {
    throw new UploadError(config.messages.fileTooBig)
  }
}
```

**Por why:** Pode ser usado em múltiplos componentes ou antes de enviar.

### 4️⃣ Service Layer - Lógica de negócio

```typescript
// src/services/uploadService.ts
async uploadVoucher(payload: UploadPayload): Promise<UploadResponse> {
  const formData = new FormData()
  formData.append('file', payload.file)
  const response = await this.apiClient.post<UploadResponse>(
    '/api/upload',
    formData,
  )
  return response.data
}
```

**Por que:** Separa a lógica HTTP do componente. Se mudar a URL da API, muda aqui.

### 5️⃣ Component Layer - Interface do usuário

```typescript
// src/components/UploadForm.tsx
export const UploadForm: React.FC<UploadFormProps> = () => {
  const handleSubmit = async (e) => {
    const response = await uploadService.uploadVoucher(payload)
    // Atualiza UI com resposta
  }
}
```

**Por que:** Componente apenas gerencia estado e chamadas. Lógica fica no service.

### 6️⃣ API Layer - Backend

```typescript
// src/app/api/upload/route.ts
export async function POST(request: NextRequest) {
  const formData = await request.formData()
  const file = formData.get('file') as File
  // Processa e salva
  return NextResponse.json({ success: true })
}
```

**Por why:** Processa requisição e persiste dados no servidor.

## ✅ Vantagens dessa Arquitetura

### 1. **Separação de Responsabilidades**
- Cada camada tem uma responsabilidade clara
- Fácil entender o fluxo de dados

### 2. **Reutilização**
- Serviços podem ser usados por múltiplos componentes
- Utils são independentes

### 3. **Testabilidade**
```typescript
// Fácil testar o serviço
describe('uploadService', () => {
  it('deve enviar arquivo', async () => {
    const file = new File(['test'], 'test.pdf')
    const response = await uploadService.uploadVoucher({ file })
    expect(response.success).toBe(true)
  })
})
```

### 4. **Manutenibilidade**
- Bug no upload? Procura em `uploadService`
- Validação quebrada? Procura em `validators`
- Mensagem errada? Procura em `config`

### 5. **Escalabilidade**
- Adicionar novo endpoint: cria novo service
- Novo formulário: reutiliza serviços existentes
- Novo tipo de arquivo: muda só em `config`

## 🔄 Tipo de Dependências

```
┌────────────────────────────────┐
│  Components                    │
│  ↓ (depende de)               │
│  Utils + Services             │
│  ↓ (dependem de)              │
│  Types + Config               │
└────────────────────────────────┘

Direção segura: Para cima (usar camadas inferiores)
Direção errada: Para baixo (components usarem outros components)
```

## 📋 Checklist de Boas Práticas

- ✅ Componentes não fazem requisições HTTP (usam services)
- ✅ Services não têm estado React (não usam `useState`)
- ✅ Utils são funções puras (mesmo input = mesmo output)
- ✅ Config está centralizado (fácil mudar)
- ✅ Types são documentados (interfaces claras)
- ✅ API processa dados robustamente (não confia só no frontend)

## 🎯 Adicionando Nova Funcionalidade

**Exemplo: Adicionar campo de "Número de Referência"**

1. **Types** → Adiciona novo campo
   ```typescript
   export interface UploadPayload {
     referenceNumber?: string
   }
   ```

2. **Config** → Adiciona validação
   ```typescript
   export const config = {
     validation: {
       referenceNumber: /^\d{1,20}$/
     }
   }
   ```

3. **Utils** → Adiciona função validar
   ```typescript
   export const validateReference = (ref: string) => { ... }
   ```

4. **Service** → Envia novo campo
   ```typescript
   formData.append('referenceNumber', payload.referenceNumber)
   ```

5. **Component** → Adiciona input
   ```typescript
   <input onChange={(e) => setReferenceNumber(e.target.value)} />
   ```

6. **API** → Processa
   ```typescript
   const refNumber = formData.get('referenceNumber')
   ```

---

**Resultado:** Funcionalidade adicionada de forma estruturada e segura! 🎉
