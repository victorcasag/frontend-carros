# Arquitetura do Sistema - Frontend

## Diagrama de Fluxo Geral

```
┌──────────────────────────────────────────────────────────────┐
│                         USUÁRIO                              │
└────────────────────┬─────────────────────────────────────────┘
                     │
                     ↓
┌──────────────────────────────────────────────────────────────┐
│                    NEXT.JS APP ROUTER                        │
│                                                              │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐            │
│  │   /login   │  │  /carros   │  │  /perfil   │            │
│  │            │  │            │  │            │            │
│  │  ┌──────┐  │  │  ┌──────┐  │  │  ┌──────┐  │            │
│  │  │ Form │  │  │  │Table │  │  │  │ Card │  │            │
│  │  └──────┘  │  │  └──────┘  │  │  └──────┘  │            │
│  └────────────┘  └────────────┘  └────────────┘            │
│                                                              │
└────────────────────┬─────────────────────────────────────────┘
                     │
                     ↓
┌──────────────────────────────────────────────────────────────┐
│                    CAMADA DE COMPONENTES                     │
│                                                              │
│  ┌──────────────┐     ┌──────────────┐                      │
│  │  AuthLayout  │     │ProtectedRoute│                      │
│  │              │     │              │                      │
│  │ ┌──────────┐ │     │ ┌──────────┐ │                      │
│  │ │  Sidebar │ │     │ │  Check   │ │                      │
│  │ │  Header  │ │     │ │  Auth    │ │                      │
│  │ │  Content │ │     │ │ Redirect │ │                      │
│  │ └──────────┘ │     │ └──────────┘ │                      │
│  └──────────────┘     └──────────────┘                      │
│                                                              │
└────────────────────┬─────────────────────────────────────────┘
                     │
                     ↓
┌──────────────────────────────────────────────────────────────┐
│               GERENCIAMENTO DE ESTADO (ZUSTAND)              │
│                                                              │
│  ┌────────────────────────────────────────────────────┐     │
│  │                 authStore                          │     │
│  │  ┌──────────────────────────────────────────────┐  │     │
│  │  │  - token: string | null                      │  │     │
│  │  │  - usuario: Usuario | null                   │  │     │
│  │  │  - isAuthenticated: boolean                  │  │     │
│  │  │  - login(credentials)                        │  │     │
│  │  │  - logout()                                  │  │     │
│  │  │  - fetchUserProfile()                        │  │     │
│  │  └──────────────────────────────────────────────┘  │     │
│  └────────────────────────────────────────────────────┘     │
│                                                              │
└────────────────────┬─────────────────────────────────────────┘
                     │
                     ↓
┌──────────────────────────────────────────────────────────────┐
│                    HOOKS CUSTOMIZADOS                        │
│                                                              │
│  ┌────────────────────────────────────────────────────┐     │
│  │                  useCarros                         │     │
│  │  ┌──────────────────────────────────────────────┐  │     │
│  │  │  - fetchCarros()                             │  │     │
│  │  │  - searchCarros()                            │  │     │
│  │  │  - createCarro()                             │  │     │
│  │  │  - updateCarro()                             │  │     │
│  │  │  - deleteCarro()                             │  │     │
│  │  │  - exportCarros()                            │  │     │
│  │  └──────────────────────────────────────────────┘  │     │
│  └────────────────────────────────────────────────────┘     │
│                                                              │
└────────────────────┬─────────────────────────────────────────┘
                     │
                     ↓
┌──────────────────────────────────────────────────────────────┐
│                    CAMADA DE SERVIÇOS                        │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ authService  │  │carroService  │  │     api      │      │
│  │              │  │              │  │              │      │
│  │  - login()   │  │  - getCarros │  │  - baseURL   │      │
│  │  - getProfile│  │  - create    │  │  - headers   │      │
│  │              │  │  - update    │  │  - intercep. │      │
│  │              │  │  - delete    │  │  - errors    │      │
│  │              │  │  - export    │  │              │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                              │
└────────────────────┬─────────────────────────────────────────┘
                     │
                     ↓
┌──────────────────────────────────────────────────────────────┐
│                     AXIOS INTERCEPTORS                       │
│                                                              │
│  Request Interceptor:                                        │
│  ┌────────────────────────────────────────────────────┐     │
│  │  1. Adiciona token JWT no header                  │     │
│  │     Authorization: Bearer {token}                 │     │
│  └────────────────────────────────────────────────────┘     │
│                                                              │
│  Response Interceptor:                                       │
│  ┌────────────────────────────────────────────────────┐     │
│  │  1. Trata erro 401 → Logout automático            │     │
│  │  2. Trata erro 404 → Notificação                  │     │
│  │  3. Trata erro 500 → Mensagem servidor            │     │
│  │  4. Trata erro rede → Mensagem conexão            │     │
│  └────────────────────────────────────────────────────┘     │
│                                                              │
└────────────────────┬─────────────────────────────────────────┘
                     │
                     ↓
┌──────────────────────────────────────────────────────────────┐
│                  API REST SPRING BOOT                        │
│                  http://localhost:8080/api                   │
│                                                              │
│  ┌────────────────────────────────────────────────────┐     │
│  │  POST   /usuarios/login                            │     │
│  │  GET    /usuarios/my-profile                       │     │
│  │  GET    /carros?page=0&size=10                     │     │
│  │  GET    /carros/{id}                               │     │
│  │  GET    /carros/search                             │     │
│  │  POST   /carros                                    │     │
│  │  PUT    /carros/{id}                               │     │
│  │  DELETE /carros/{id}                               │     │
│  │  GET    /carros/export-cars                        │     │
│  └────────────────────────────────────────────────────┘     │
│                                                              │
└────────────────────┬─────────────────────────────────────────┘
                     │
                     ↓
┌──────────────────────────────────────────────────────────────┐
│                    BANCO DE DADOS H2                         │
│                    jdbc:h2:mem:db                            │
│                                                              │
│  ┌─────────────────┐         ┌─────────────────┐            │
│  │     CARROS      │         │    USUARIOS     │            │
│  ├─────────────────┤         ├─────────────────┤            │
│  │ id              │         │ id              │            │
│  │ modelo          │         │ email           │            │
│  │ fabricante      │         │ nome            │            │
│  │ ano             │         │ cargo           │            │
│  │ cor             │         │ avatar          │            │
│  │ cavalosDePotenc │         │ password        │            │
│  │ pais            │         │                 │            │
│  └─────────────────┘         └─────────────────┘            │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## Fluxo de Autenticação

```
┌──────────────┐
│   Usuário    │
│   acessa     │
│   /login     │
└──────┬───────┘
       │
       ↓
┌──────────────────────────────┐
│  Página de Login             │
│  - Form com email/senha      │
│  - Validações client-side    │
└──────┬───────────────────────┘
       │ onSubmit
       ↓
┌──────────────────────────────┐
│  authStore.login()           │
│  - Chama authService.login() │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  POST /api/usuarios/login    │
│  Body: {email, password}     │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  Backend valida credenciais  │
│  - Retorna token JWT         │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  Frontend recebe token       │
│  - Salva em localStorage     │
│  - Atualiza authStore        │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  GET /api/usuarios/my-profile│
│  Header: Authorization       │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  Recebe dados do usuário     │
│  - Atualiza authStore        │
│  - isAuthenticated = true    │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  Redirect para /carros       │
│  - ProtectedRoute permite    │
│  - AuthLayout renderiza      │
└──────────────────────────────┘
```

---

## Fluxo de CRUD de Carros

### 1. Listagem (READ)

```
┌──────────────┐
│  /carros     │
│  page.tsx    │
└──────┬───────┘
       │ useEffect
       ↓
┌──────────────────────────────┐
│  fetchCarros(page, size)     │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  GET /api/carros             │
│  Headers:                    │
│    - page: 0                 │
│    - size: 10                │
│    - Authorization: Bearer   │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  Backend retorna dados       │
│  Body: [carros...]           │
│  Header: X-Total-Count       │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  setCarros(data)             │
│  setTotal(header)            │
│  Renderiza Table             │
└──────────────────────────────┘
```

### 2. Criação (CREATE)

```
┌──────────────┐
│  Botão       │
│  "Novo Carro"│
└──────┬───────┘
       │ onClick
       ↓
┌──────────────────────────────┐
│  Modal abre                  │
│  Form vazio                  │
└──────┬───────────────────────┘
       │ onFinish
       ↓
┌──────────────────────────────┐
│  handleSave(values)          │
│  - Validações ok             │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  POST /api/carros            │
│  Body: CarroFormData         │
│  Header: Authorization       │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  Backend cria carro          │
│  Retorna: Carro criado       │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  Notificação de sucesso      │
│  Modal fecha                 │
│  fetchCarros() atualiza      │
└──────────────────────────────┘
```

### 3. Edição (UPDATE)

```
┌──────────────┐
│  Botão       │
│  "Editar"    │
└──────┬───────┘
       │ onClick(carro)
       ↓
┌──────────────────────────────┐
│  Modal abre                  │
│  Form pré-preenchido         │
│  setEditingCarro(carro)      │
└──────┬───────────────────────┘
       │ onFinish
       ↓
┌──────────────────────────────┐
│  handleSave(values)          │
│  - editingCarro existe       │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  PUT /api/carros/{id}        │
│  Body: CarroFormData         │
│  Header: Authorization       │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  Backend atualiza carro      │
│  Retorna: Carro atualizado   │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  Notificação de sucesso      │
│  Modal fecha                 │
│  fetchCarros() atualiza      │
└──────────────────────────────┘
```

### 4. Exclusão (DELETE)

```
┌──────────────┐
│  Botão       │
│  "Excluir"   │
└──────┬───────┘
       │ onClick
       ↓
┌──────────────────────────────┐
│  Popconfirm abre             │
│  "Tem certeza?"              │
└──────┬───────────────────────┘
       │ onConfirm
       ↓
┌──────────────────────────────┐
│  handleDelete(id)            │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  DELETE /api/carros/{id}     │
│  Header: Authorization       │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  Backend exclui carro        │
│  Retorna: 204 No Content     │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  Notificação de sucesso      │
│  fetchCarros() atualiza      │
└──────────────────────────────┘
```

---

## Estrutura de Dados (TypeScript)

### Types Principais

```typescript
// Carro
interface Carro {
  id: number;
  modelo: string;
  ano: number;
  cor: string;
  cavalosDePotencia: number;
  fabricante: string;
  pais: string;
}

// Usuario
interface Usuario {
  id: number;
  email: string;
  nome: string;
  cargo: string;
  avatar: string;
}

// AuthState (Zustand)
interface AuthState {
  token: string | null;
  usuario: Usuario | null;
  isAuthenticated: boolean;
  login: (credentials) => Promise<void>;
  logout: () => void;
  fetchUserProfile: () => Promise<void>;
}
```

---

## Padrões de Design Aplicados

### 1. **Separation of Concerns**
- Páginas (UI) separadas de lógica
- Serviços (API calls) isolados
- Store (estado) centralizado

### 2. **Single Responsibility**
- Cada serviço tem uma única responsabilidade
- Componentes focados
- Hooks específicos

### 3. **DRY (Don't Repeat Yourself)**
- Código reutilizável em hooks
- Serviços compartilhados
- Componentes reutilizáveis

### 4. **Composition over Inheritance**
- Componentes compostos
- HOCs (ProtectedRoute)
- Layout composicional

### 5. **Provider Pattern**
- Zustand store
- Context API (Ant Design)
- ConfigProvider

---

## Tratamento de Erros

```
┌──────────────────────────────┐
│  Requisição HTTP             │
└──────┬───────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  Axios Interceptor           │
└──────┬───────────────────────┘
       │
       ├─→ Sucesso (200-299)
       │   └─→ Retorna response
       │
       ├─→ Erro 401
       │   ├─→ Limpa token
       │   ├─→ Notificação
       │   └─→ Redirect /login
       │
       ├─→ Erro 404
       │   └─→ Notificação "Não encontrado"
       │
       ├─→ Erro 500
       │   └─→ Notificação "Erro servidor"
       │
       └─→ Erro de rede
           └─→ Notificação "Sem conexão"
```

---

## Segurança Implementada

### Camadas de Segurança

```
┌────────────────────────────────────────┐
│  1. Client-Side Validation             │
│     - Formulários com regras           │
│     - Tipos TypeScript                 │
└────────────────────────────────────────┘
                  ↓
┌────────────────────────────────────────┐
│  2. Route Protection                   │
│     - ProtectedRoute component         │
│     - Redirect se não autenticado      │
└────────────────────────────────────────┘
                  ↓
┌────────────────────────────────────────┐
│  3. JWT Token Management               │
│     - Token em todas as requisições    │
│     - Interceptor automático           │
│     - localStorage seguro              │
└────────────────────────────────────────┘
                  ↓
┌────────────────────────────────────────┐
│  4. Error Handling                     │
│     - Tratamento de 401                │
│     - Logout automático                │
│     - Notificações ao usuário          │
└────────────────────────────────────────┘
                  ↓
┌────────────────────────────────────────┐
│  5. Environment Variables              │
│     - API URL configurável             │
│     - Não commita .env.local           │
└────────────────────────────────────────┘
```

---

## Performance e Otimização

### Otimizações Aplicadas

1. **Code Splitting**
   - Next.js automático por rota
   - Lazy loading de componentes

2. **Caching**
   - Next.js cache de páginas
   - LocalStorage para token

3. **Minification**
   - Build otimizado
   - Assets comprimidos

4. **SSG/SSR**
   - Páginas estáticas geradas
   - Hybrid rendering

---

## Próximos Passos (Melhorias Futuras)

1. **Testes**
   - Unit tests (Jest)
   - Integration tests
   - E2E tests (Cypress)

2. **Monitoramento**
   - Sentry para erros
   - Analytics
   - Logs estruturados

3. **PWA**
   - Service Worker
   - Offline support
   - Install prompt

4. **Acessibilidade**
   - ARIA labels
   - Keyboard navigation
   - Screen reader support

---

**Desenvolvido com**: Arquitetura moderna e escalável
**Padrões**: Clean Code, SOLID, Design Patterns
**Resultado**: Sistema robusto, seguro e performático
