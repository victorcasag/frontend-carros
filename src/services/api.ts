import axios from 'axios';
import { notification } from 'antd';

// URL base da API
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

// Criar instância do Axios
export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor de requisição - adiciona o token JWT
api.interceptors.request.use(
  (config) => {
    // Obter token do localStorage
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor de resposta - tratamento de erros global
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Tratamento de erro 401 - não autenticado
    if (error.response?.status === 401) {
      // Limpar token e redirecionar para login
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        notification.error({
          message: 'Sessão Expirada',
          description: 'Sua sessão expirou. Por favor, faça login novamente.',
        });
        window.location.href = '/login';
      }
    }
    
    // Tratamento de erro 404 - não encontrado
    if (error.response?.status === 404) {
      notification.error({
        message: 'Não Encontrado',
        description: 'O recurso solicitado não foi encontrado.',
      });
    }
    
    // Tratamento de erro 500 - erro interno do servidor
    if (error.response?.status === 500) {
      notification.error({
        message: 'Erro no Servidor',
        description: 'Ocorreu um erro no servidor. Tente novamente mais tarde.',
      });
    }
    
    // Erro de rede
    if (!error.response) {
      notification.error({
        message: 'Erro de Conexão',
        description: 'Não foi possível conectar ao servidor. Verifique sua conexão.',
      });
    }

    return Promise.reject(error);
  }
);

export default api;
