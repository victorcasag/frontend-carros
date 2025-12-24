import { create } from 'zustand';
import { AuthState, LoginCredentials, Usuario } from '@/types';
import { authService } from '@/services/authService';

export const useAuthStore = create<AuthState>((set) => ({
  token: typeof window !== 'undefined' ? localStorage.getItem('token') : null,
  usuario: null,
  isAuthenticated: typeof window !== 'undefined' ? !!localStorage.getItem('token') : false,

  login: async (credentials: LoginCredentials) => {
    try {
      const response = await authService.login(credentials);
      const { token } = response;

      // Salvar token no localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', token);
      }

      // Buscar perfil do usuário
      const usuario = await authService.getProfile();

      set({ token, usuario, isAuthenticated: true });
    } catch (error: any) {
      throw error;
    }
  },

  logout: () => {
    // Limpar token do localStorage
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }

    set({ token: null, usuario: null, isAuthenticated: false });
  },

  fetchUserProfile: async () => {
    try {
      const usuario = await authService.getProfile();
      set({ usuario });
    } catch (error: any) {
      // Se falhar ao buscar perfil, fazer logout
      set({ token: null, usuario: null, isAuthenticated: false });
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
      }
    }
  },
}));
