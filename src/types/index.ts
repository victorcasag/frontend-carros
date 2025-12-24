// Entidade Carro
export interface Carro {
  id: number;
  modelo: string;
  ano: number;
  cor: string;
  cavalosDePotencia: number;
  fabricante: string;
  pais: string;
}

// Dados para criar/editar um carro
export interface CarroFormData {
  modelo: string;
  ano: number;
  cor: string;
  cavalosDePotencia: number;
  fabricante: string;
  pais: string;
}

// Entidade Usuario
export interface Usuario {
  id: number;
  email: string;
  nome: string;
  cargo: string;
  avatar: string;
}

// Dados de autenticação
export interface LoginCredentials {
  email: string;
  password: string;
}

// Resposta de login
export interface LoginResponse {
  token: string;
}

// Critérios de busca de carros
export interface CarroSearchCriteria {
  modelo?: string;
  fabricante?: string;
  pais?: string;
}

// Resposta paginada
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  size: number;
}

// Estado de autenticação
export interface AuthState {
  token: string | null;
  usuario: Usuario | null;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  fetchUserProfile: () => Promise<void>;
}
