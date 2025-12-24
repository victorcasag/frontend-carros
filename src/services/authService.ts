import api from './api';
import { LoginCredentials, LoginResponse, Usuario } from '@/types';

export const authService = {
  // Login
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>('/usuarios/login', credentials);
    return response.data;
  },

  // Obter perfil do usuário
  async getProfile(): Promise<Usuario> {
    const response = await api.get<Usuario>('/usuarios/my-profile');
    return response.data;
  },

  // Listar todos os usuários
  async getUsers(): Promise<Usuario[]> {
    const response = await api.get<Usuario[]>('/usuarios');
    return response.data;
  },
};
