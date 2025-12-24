# Sistema de Gerenciamento de Carros - Frontend

Frontend desenvolvido com Next.js, TypeScript e Ant Design para o Projeto Final da Disciplina de Desenvolvimento Fullstack - INFET.

## 🚀 Quick Start

```bash
# Executar com Docker (Backend + Frontend)
cd project-fullstack-infet/
docker-compose up --build

# Acessar: http://localhost:3000
# Login: pernalonga@acme.com / senha123
```

## 📑 Índice

- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Funcionalidades Implementadas](#funcionalidades-implementadas)
- [Requisitos](#requisitos)
- [Instalação](#instalação)
- [Executando o Projeto](#executando-o-projeto)
- [🐳 Executando com Docker](#-executando-com-docker)
- [Credenciais de Teste](#credenciais-de-teste)
- [Deploy](#deploy)
- [Documentação Completa](#documentação-completa)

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
- ✅ Containerização com Docker
- ✅ Docker Compose para orquestração
- ✅ Pronto para deploy (Vercel ou Docker)

## Requisitos

### Execução Local (Desenvolvimento)
- Node.js 18+
- NPM ou Yarn
- API Backend rodando em `http://localhost:8080`

### Execução com Docker
- Docker 20.10+
- Docker Compose 1.29+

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

## 🐳 Executando com Docker

### Opção 1: Docker Compose (Recomendado - Backend + Frontend)

**Na raiz do projeto** (`project-fullstack-infet/`), execute:

```bash
# Subir todos os containers
docker-compose up --build

# Ou em background
docker-compose up -d --build
```

Isso irá:
- ✅ Construir e iniciar o backend (Spring Boot) na porta 8080
- ✅ Construir e iniciar o frontend (Next.js) na porta 3000
- ✅ Criar uma rede compartilhada entre os containers
- ✅ Configurar healthcheck no backend

**Acessar:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080/api

**Parar os containers:**
```bash
# Parar
docker-compose stop

# Parar e remover
docker-compose down
```

**Ver logs:**
```bash
# Todos os containers
docker-compose logs -f

# Apenas frontend
docker-compose logs -f frontend

# Apenas backend
docker-compose logs -f backend
```

### Opção 2: Docker Standalone (Apenas Frontend)

**Na pasta do frontend:**

```bash
# Build da imagem
docker build -t carros-frontend .

# Executar container
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=http://localhost:8080/api \
  --name carros-frontend \
  carros-frontend
```

**Parar o container:**
```bash
docker stop carros-frontend
docker rm carros-frontend
```

### Arquivos Docker

- **Dockerfile** - Build multi-stage otimizado do Next.js
- **.dockerignore** - Arquivos excluídos do build
- **next.config.js** - Configurado com `output: 'standalone'` para Docker
- **docker-compose.yml** (na raiz) - Orquestração completa

### Benefícios do Docker

✅ Ambiente isolado e consistente
✅ Não precisa instalar Node.js localmente
✅ Deploy simplificado
✅ Fácil escalabilidade
✅ Build otimizado multi-stage

### Documentação Completa

Para mais detalhes sobre Docker (troubleshooting, produção, etc), consulte:
📘 **[DOCKER_README.md](../DOCKER_README.md)** na raiz do projeto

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

## Deploy

### Opção 1: Deploy com Docker (Recomendado para Produção)

**Pré-requisitos:**
- Servidor com Docker e Docker Compose instalados
- Domínio configurado (opcional)

**Passos:**

1. Clone o repositório no servidor:
```bash
git clone <seu-repositorio>
cd project-fullstack-infet
```

2. Configure variáveis de ambiente (se necessário):
```bash
# Editar docker-compose.yml com URLs de produção
nano docker-compose.yml
```

3. Execute os containers:
```bash
docker-compose up -d --build
```

4. Verifique se está rodando:
```bash
docker-compose ps
docker-compose logs -f
```

**Configuração com Nginx (Produção):**

Para produção com HTTPS, adicione um container Nginx como reverse proxy:

```yaml
nginx:
  image: nginx:alpine
  ports:
    - "80:80"
    - "443:443"
  volumes:
    - ./nginx.conf:/etc/nginx/nginx.conf
    - ./ssl:/etc/nginx/ssl
  depends_on:
    - frontend
    - backend
```

Consulte [DOCKER_README.md](../DOCKER_README.md) para configuração completa de produção.

### Opção 2: Deploy no Vercel (Frontend Apenas)

**Passo 1: Preparar Repositório**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <seu-repositorio>
git push -u origin main
```

**Passo 2: Deploy no Vercel**
1. Acesse https://vercel.com
2. Faça login com GitHub
3. Clique em "New Project"
4. Importe seu repositório
5. Configure a variável de ambiente:
   - `NEXT_PUBLIC_API_URL` = URL da sua API (ou usar a fornecida pela INFET)

**Passo 3: Deploy Automático**
O Vercel fará deploy automático a cada push na branch main.

**⚠️ Nota:** Deploy no Vercel é apenas para o frontend. O backend precisa ser hospedado separadamente (ex: Railway, Render, AWS, ou servidor próprio com Docker).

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
✅ **Containerização com Docker**
✅ **Docker Compose configurado**
✅ Deploy configurado (Vercel + Docker)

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

### NPM Scripts
```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Cria build de produção
npm run start    # Inicia servidor de produção
npm run lint     # Executa linter
```

### Docker Scripts (na raiz do projeto)
```bash
docker-compose up --build         # Subir todos os containers
docker-compose up -d --build      # Subir em background
docker-compose down               # Parar e remover containers
docker-compose logs -f            # Ver logs em tempo real
docker-compose ps                 # Status dos containers
docker-compose restart frontend   # Reiniciar apenas frontend
```

## 📚 Documentação Completa

Para informações mais detalhadas, consulte:

- 📘 **[DOCKER_README.md](../DOCKER_README.md)** - Guia completo de Docker (troubleshooting, produção, otimizações)
- 📗 **[ENTREGA_PROJETO_FINAL.md](../ENTREGA_PROJETO_FINAL.md)** - Documento de entrega completo com todas as etapas
- 📕 **[VALIDACAO_COMPLETA.md](../VALIDACAO_COMPLETA.md)** - Validação dos 23 critérios de avaliação
- 📙 **[GUIA_DE_TESTES.md](../GUIA_DE_TESTES.md)** - 22 casos de teste detalhados
- 📓 **[CREDENCIAIS_TESTE.md](../CREDENCIAIS_TESTE.md)** - Lista completa de usuários de teste
- 📔 **[QUICKSTART.md](../QUICKSTART.md)** - Guia rápido de início
- 📖 **[DEPLOY.md](../DEPLOY.md)** - Instruções detalhadas de deploy

## Desenvolvido por

Projeto Final - Desenvolvimento Fullstack
Instituto INFET - 2025
