# Task Manager Frontend

Frontend do Task Manager desenvolvido com Next.js, React, TypeScript e shadcn/ui.

## Tecnologias

- **Next.js 16** - Framework React com App Router
- **React 19** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **shadcn/ui** - Componentes UI
- **Tailwind CSS** - Estilização
- **Axios** - Cliente HTTP
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de schemas
- **Sonner** - Notificações toast

## Funcionalidades

- ✅ Autenticação (Sign In / Sign Up)
- ✅ Gerenciamento de tarefas (CRUD completo)
- ✅ Filtros por status (OPEN, IN_PROGRESS, DONE)
- ✅ Busca por título ou descrição
- ✅ Atualização de status de tarefas
- ✅ Exclusão de tarefas com confirmação
- ✅ Interface responsiva e moderna
- ✅ Proteção de rotas
- ✅ Tratamento de erros

## Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- Backend NestJS rodando na porta 3000

## Instalação

1. Instale as dependências:

```bash
npm install
```

2. Configure a variável de ambiente (opcional):

Crie um arquivo `.env.local` na raiz do projeto:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Por padrão, o frontend já está configurado para usar `http://localhost:3000`.

## Executando

### Desenvolvimento

```bash
npm run dev
```

O frontend estará disponível em `http://localhost:3001`

### Produção

```bash
npm run build
npm start
```

## Estrutura do Projeto

```
task-manager-frontend/
├── app/
│   ├── (auth)/          # Rotas de autenticação
│   │   ├── signin/
│   │   └── signup/
│   ├── tasks/           # Página de tarefas
│   ├── layout.tsx       # Layout principal
│   └── page.tsx         # Página inicial (redirect)
├── components/
│   ├── ui/              # Componentes shadcn/ui
│   ├── auth/            # Componentes de autenticação
│   └── tasks/           # Componentes de tarefas
├── lib/
│   ├── api.ts           # Cliente HTTP
│   └── auth.ts          # Utilitários de autenticação
├── hooks/
│   └── use-auth.ts      # Hook de autenticação
└── types/
    └── index.ts         # Tipos TypeScript
```

## Integração com Backend

O frontend se comunica com o backend através de uma API REST:

- **POST /auth/signup** - Criar conta
- **POST /auth/signin** - Fazer login
- **GET /tasks** - Listar tarefas (com filtros opcionais)
- **POST /tasks** - Criar tarefa
- **PATCH /tasks/:id/status** - Atualizar status
- **DELETE /tasks/:id** - Excluir tarefa

### Autenticação

O token JWT é armazenado em `localStorage` e incluído automaticamente no header `Authorization: Bearer <token>` em todas as requisições protegidas.

### CORS

O backend precisa ter CORS habilitado para aceitar requisições do frontend. O backend já está configurado para aceitar requisições de `http://localhost:3001`.

## Validações

### Username
- Mínimo: 4 caracteres
- Máximo: 20 caracteres

### Password
- Mínimo: 8 caracteres
- Máximo: 32 caracteres
- Deve conter:
  - Pelo menos 1 letra maiúscula
  - Pelo menos 1 letra minúscula
  - Pelo menos 1 número ou caractere especial

## Status das Tarefas

- **OPEN** - Tarefa aberta (azul)
- **IN_PROGRESS** - Em progresso (amarelo)
- **DONE** - Concluída (verde)

## Desenvolvimento

### Adicionar novos componentes shadcn/ui

```bash
npx shadcn@latest add [component-name]
```

### Estrutura de componentes

Os componentes seguem a estrutura do shadcn/ui e são totalmente customizáveis através das classes Tailwind CSS.

## Licença

Este projeto é privado e de uso interno.
