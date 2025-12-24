import { create } from 'zustand';
import { notification } from 'antd';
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

      notification.success({
        message: 'Login realizado com sucesso!',
        description: `Bem-vindo(a), ${usuario.nome}!`,
      });
    } catch (error: any) {
      notification.error({
        message: 'Erro no Login',
        description: error.response?.data?.message || 'Credenciais inválidas.',
      });
      throw error;
    }
  },

  logout: () => {
    // Limpar token do localStorage
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }

    set({ token: null, usuario: null, isAuthenticated: false });

    notification.success({
      message: 'Logout realizado com sucesso!',
      description: 'Até logo!',
    });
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
