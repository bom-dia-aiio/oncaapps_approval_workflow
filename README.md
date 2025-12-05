# 🚀 Controle de Alçada de Aprovação

Sistema completo de controle de alçada para aprovação de despesas, com workflow de aprovação, relatórios e exportação para Excel.

## 📋 Pré-requisitos

- Node.js 18+ e npm
- Conta no Supabase (gratuita)
- Git

## 🗄️ Configuração do Supabase

### 1. Criar Projeto no Supabase

1. Acesse [supabase.com](https://supabase.com) e crie uma conta
2. Crie um novo projeto
3. Anote a **URL** e a **Service Role Key**:
   - Vá em **Settings** → **API**
   - Copie a **Project URL** (ex: `https://xxxxx.supabase.co`)
   - Copie a **service_role** key (secret key)

### 2. Executar Migrações

1. No painel do Supabase, vá em **SQL Editor**
2. Abra o arquivo `supabase/migrations/001_init.sql`
3. Copie e cole todo o conteúdo no SQL Editor
4. Execute (Run)
5. Verifique se as tabelas foram criadas em **Table Editor**

## 🔧 Configuração do Backend

1. Entre na pasta `backend`:
```bash
cd backend
```

2. Instale as dependências:
```bash
npm install
```

3. Crie o arquivo `.env` baseado no `.env.example`:
```bash
cp .env.example .env
```

4. Edite o `.env` com suas credenciais do Supabase:
```env
PORT=4000
SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_SERVICE_ROLE_KEY=sua-service-role-key
JWT_SECRET=seu-jwt-secret-super-seguro-aqui
```

5. Inicie o servidor:
```bash
npm run dev
```

O backend estará rodando em `http://localhost:4000`

**Nota:** Na primeira execução, o sistema criará automaticamente o usuário admin (username: `admin`, password: `admin`).

## 🎨 Configuração do Frontend

1. Em outro terminal, entre na pasta `frontend`:
```bash
cd frontend
```

2. Instale as dependências:
```bash
npm install
```

3. Crie o arquivo `.env` baseado no `.env.example`:
```bash
cp .env.example .env
```

4. Edite o `.env`:
```env
VITE_API_URL=http://localhost:4000/api
```

5. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

O frontend estará rodando em `http://localhost:5173`

## 👤 Credenciais Iniciais

- **Username:** `admin`
- **Password:** `admin`

⚠️ **IMPORTANTE:** Altere a senha do admin e o `JWT_SECRET` em produção!

## 📱 HTML Standalone (Preview)

Para visualizar uma versão standalone sem backend:

1. Abra o arquivo `standalone/preview.html` diretamente no navegador
2. Use as credenciais: `admin` / `admin`
3. Todos os dados são salvos em `localStorage` (mock)

## 🏗️ Estrutura do Projeto

```
/
├── backend/           # API Node.js + Express + TypeScript
├── frontend/          # React + Vite + TypeScript + Tailwind
├── standalone/        # HTML standalone para preview
├── supabase/          # Migrações SQL
└── README.md
```

## 🔐 Permissões e Roles

- **ADMIN:** Acesso total (usuários, solicitações, aprovações)
- **APPROVER:** Vê apenas suas próprias solicitações atribuídas e pode aprovar/rejeitar/esclarecer
- **REQUESTER:** Vê apenas suas próprias solicitações (se aplicável)

**Nota:** Esta plataforma é apenas para aprovação. Solicitações devem ser criadas por outro sistema e atribuídas a aprovadores através do campo `approver_id`.

## 📊 Funcionalidades

- ✅ Login com JWT
- ✅ Dashboard com métricas
- ✅ Visualização de solicitações atribuídas a cada aprovador
- ✅ Workflow de aprovação (Aprovar, Rejeitar, Esclarecer, Cancelar)
- ✅ Relatórios com filtros avançados
- ✅ Exportação para Excel (.xlsx)
- ✅ Timeline de eventos por solicitação
- ✅ Command Palette (Ctrl+K)
- ✅ Tema escuro com estética neon

**⚠️ Importante:** Esta plataforma é apenas para aprovação. As solicitações devem ser criadas por outro sistema e atribuídas a aprovadores através do campo `approver_id` na tabela `approval_requests`.

## 🛠️ Scripts Disponíveis

### Backend
- `npm run dev` - Inicia em modo desenvolvimento
- `npm run build` - Compila TypeScript
- `npm start` - Inicia produção

### Frontend
- `npm run dev` - Inicia Vite dev server
- `npm run build` - Build para produção
- `npm run preview` - Preview do build

## 🔒 Segurança

- Senhas hasheadas com bcrypt
- JWT para autenticação
- Middleware de autorização por role
- Validação de dados com Zod
- CORS configurado
- Helmet para headers de segurança

## 📝 Notas

- O `id_code` das solicitações segue o formato: `ALC-YYYY-XXXXXX`
- Cada ação gera um evento na tabela `request_events`
- O sistema mantém histórico completo de todas as ações

## 🐛 Troubleshooting

**Erro de conexão com Supabase:**
- Verifique se a URL e Service Role Key estão corretas no `.env`
- Certifique-se de que as migrações foram executadas

**Erro de autenticação:**
- Verifique se o JWT_SECRET está configurado
- Limpe o localStorage do navegador e faça login novamente

**Porta já em uso:**
- Altere a porta no `.env` do backend
- Atualize o `VITE_API_URL` no frontend

## 📄 Licença

Este projeto foi desenvolvido para fins de demonstração.

