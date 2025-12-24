# Sistema de Gerenciamento de Carros - Frontend

Frontend desenvolvido com Next.js, TypeScript e Ant Design para o Projeto Final da Disciplina de Desenvolvimento Fullstack - INFET.

## Tecnologias Utilizadas

- **Next.js 16** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Ant Design** - Framework de componentes UI
- **Zustand** - Gerenciamento de estado
- **Axios** - Cliente HTTP para integração com API
- **React 19** - Biblioteca JavaScript

## Estrutura do Projeto

```
frontend-carros/
├── src/
│   ├── app/              # App Router do Next.js
│   │   ├── login/        # Página de login
│   │   ├── carros/       # Página de gerenciamento de carros
│   │   ├── perfil/       # Página de perfil do usuário
│   │   ├── layout.tsx    # Layout raiz
│   │   └── page.tsx      # Página inicial (redirect)
│   ├── components/       # Componentes reutilizáveis
│   │   ├── AuthLayout.tsx       # Layout autenticado
│   │   └── ProtectedRoute.tsx   # Proteção de rotas
│   ├── services/         # Serviços de API
│   │   ├── api.ts               # Configuração Axios
│   │   ├── authService.ts       # Serviço de autenticação
│   │   └── carroService.ts      # Serviço de carros
│   ├── store/            # Zustand stores
│   │   └── authStore.ts         # Store de autenticação
│   ├── types/            # TypeScript types
│   │   └── index.ts             # Tipos da aplicação
│   └── hooks/            # Hooks customizados
│       └── useCarros.ts         # Hook de carros
├── .env.local            # Variáveis de ambiente
├── next.config.js        # Configuração do Next.js
├── tsconfig.json         # Configuração do TypeScript
└── package.json          # Dependências do projeto
```

## Funcionalidades Implementadas

### Etapa 0 - Configuração Inicial
- ✅ Projeto Next.js configurado com TypeScript
- ✅ Integração com API REST Spring Boot
- ✅ Layout responsivo com Ant Design

### Etapa 1 - Integração Frontend/Backend
- ✅ Sistema de autenticação com JWT
- ✅ Interceptors Axios para token e tratamento de erros
- ✅ Proteção de rotas autenticadas

### Etapa 2 - CRUD (Create e Read)
- ✅ Listagem de carros com paginação
- ✅ Busca/filtros por modelo, fabricante e país
- ✅ Criação de novos carros

### Etapa 3 - CRUD (Update e Delete)
- ✅ Edição de carros existentes
- ✅ Exclusão de carros com confirmação
- ✅ Validações de formulário

### Etapa 4 - Segurança
- ✅ Autenticação JWT em todas as requisições
- ✅ Logout seguro
- ✅ Exportação de CSV protegida por autenticação

### Etapa 5 - Melhorias e Segurança Avançada
- ✅ Código refatorado com hooks customizados
- ✅ Tratamento de erros global
- ✅ Validações avançadas nos formulários
- ✅ Feedback visual consistente

### Etapa 6 - Deploy
- ✅ Build de produção otimizado
- ✅ Variáveis de ambiente configuradas
- ✅ Pronto para deploy no Vercel

## Requisitos

- Node.js 18+
- NPM ou Yarn
- API Backend rodando em `http://localhost:8080`

## Instalação

1. Clone o repositório ou navegue até a pasta:
```bash
cd frontend-carros
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
Crie um arquivo `.env.local` na raiz do projeto:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

## Executando o Projeto

### Modo Desenvolvimento
```bash
npm run dev
```
Acesse: http://localhost:3000

### Build de Produção
```bash
npm run build
npm run start
```

## Credenciais de Teste

Utilize qualquer usuário do sistema cadastrado na API:

- **Email**: qualquer email cadastrado na API
- **Senha**: senha123

Usuários padrão da API:
- alice@acme.com / senha123
- bob@acme.com / senha123
- charlie@acme.com / senha123
- diana@acme.com / senha123
- eve@acme.com / senha123

## Páginas e Rotas

| Rota | Descrição | Proteção |
|------|-----------|----------|
| `/` | Redirect para `/login` | Pública |
| `/login` | Página de autenticação | Pública |
| `/carros` | Gerenciamento de carros | Protegida |
| `/perfil` | Perfil do usuário | Protegida |

## Endpoints da API Utilizados

### Autenticação
- `POST /api/usuarios/login` - Login
- `GET /api/usuarios/my-profile` - Perfil do usuário

### Carros
- `GET /api/carros` - Listar com paginação
- `GET /api/carros/{id}` - Buscar por ID
- `GET /api/carros/search` - Buscar com filtros
- `POST /api/carros` - Criar novo
- `PUT /api/carros/{id}` - Atualizar
- `DELETE /api/carros/{id}` - Excluir
- `GET /api/carros/export-cars` - Exportar CSV

## Deploy no Vercel

### Passo 1: Preparar Repositório
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <seu-repositorio>
git push -u origin main
```

### Passo 2: Deploy no Vercel
1. Acesse https://vercel.com
2. Faça login com GitHub
3. Clique em "New Project"
4. Importe seu repositório
5. Configure a variável de ambiente:
   - `NEXT_PUBLIC_API_URL` = URL da sua API (ou usar a fornecida pela INFET)

### Passo 3: Deploy Automático
O Vercel fará deploy automático a cada push na branch main.

## Critérios de Avaliação Atendidos

✅ Ambiente configurado (Next.js + TypeScript + Ant Design)
✅ Comunicação com API RESTful implementada
✅ Frontend funcional e responsivo
✅ CRUD completo implementado
✅ Autenticação JWT integrada
✅ Validações e tratamento de erros
✅ Código refatorado e organizado
✅ Logout seguro implementado
✅ Exportação CSV com segurança
✅ Build de produção pronto
✅ Deploy configurado

## Estrutura de Componentes

### AuthLayout
Layout com sidebar, header e menu de navegação para páginas autenticadas.

### ProtectedRoute
Higher-Order Component que protege rotas e redireciona não autenticados para login.

### CarrosPage
Página principal com:
- Tabela de carros com paginação
- Formulário de busca/filtro
- Modal de criar/editar
- Ações de excluir e exportar

## Gerenciamento de Estado

### Zustand Store (authStore)
- `token` - Token JWT do usuário
- `usuario` - Dados do usuário logado
- `isAuthenticated` - Status de autenticação
- `login()` - Função de login
- `logout()` - Função de logout
- `fetchUserProfile()` - Buscar perfil

## Segurança Implementada

1. **Autenticação JWT**: Token armazenado e enviado em todas as requisições
2. **Interceptors**: Tratamento automático de erros 401
3. **Proteção de Rotas**: Middleware que bloqueia acesso não autorizado
4. **Logout Seguro**: Limpeza de token e redirecionamento
5. **Validações**: Formulários com validações client-side

## Scripts Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Cria build de produção
npm run start    # Inicia servidor de produção
npm run lint     # Executa linter
```

## Desenvolvido por

Projeto Final - Desenvolvimento Fullstack
Instituto INFET - 2025
