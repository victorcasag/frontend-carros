import api from './api';
import { Carro, CarroFormData, CarroSearchCriteria } from '@/types';

export const carroService = {
  // Listar todos os carros com paginação
  async getCarros(page: number = 0, size: number = 10): Promise<{ data: Carro[]; total: number }> {
    const response = await api.get<Carro[]>('/carros', {
      headers: {
        page: page.toString(),
        size: size.toString(),
      },
    });
    
    // O total vem no header X-Total-Count
    const total = parseInt(response.headers['x-total-count'] || '0', 10);
    
    return {
      data: response.data,
      total,
    };
  },

  // Buscar carro por ID
  async getCarroById(id: number): Promise<Carro> {
    const response = await api.get<Carro>(`/carros/${id}`);
    return response.data;
  },

  // Buscar carros com critérios
  async searchCarros(criteria: CarroSearchCriteria): Promise<Carro[]> {
    const response = await api.get<Carro[]>('/carros/search', {
      headers: {
        ...(criteria.modelo && { modelo: criteria.modelo }),
        ...(criteria.fabricante && { fabricante: criteria.fabricante }),
        ...(criteria.pais && { pais: criteria.pais }),
      },
    });
    return response.data;
  },

  // Criar novo carro
  async createCarro(data: CarroFormData): Promise<Carro> {
    const response = await api.post<Carro>('/carros', data);
    return response.data;
  },

  // Atualizar carro
  async updateCarro(id: number, data: CarroFormData): Promise<Carro> {
    const response = await api.put<Carro>(`/carros/${id}`, data);
    return response.data;
  },

  // Deletar carro
  async deleteCarro(id: number): Promise<void> {
    await api.delete(`/carros/${id}`);
  },

  // Exportar carros para CSV
  async exportCarros(): Promise<Blob> {
    const response = await api.get('/carros/export-cars', {
      responseType: 'blob',
    });
    return response.data;
  },
};
