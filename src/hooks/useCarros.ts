import { useState, useCallback } from 'react';
import { notification } from 'antd';
import { carroService } from '@/services/carroService';
import { Carro, CarroFormData, CarroSearchCriteria } from '@/types';

export const useCarros = () => {
  const [carros, setCarros] = useState<Carro[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);

  const fetchCarros = useCallback(async (page: number = 0, size: number = 10) => {
    setLoading(true);
    try {
      const response = await carroService.getCarros(page, size);
      setCarros(response.data);
      setTotal(response.total);
      return response;
    } catch (error: any) {
      notification.error({
        message: 'Erro ao carregar carros',
        description: error.message,
      });
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const searchCarros = useCallback(async (criteria: CarroSearchCriteria) => {
    setLoading(true);
    try {
      const result = await carroService.searchCarros(criteria);
      setCarros(result);
      setTotal(result.length);
      return result;
    } catch (error: any) {
      notification.error({
        message: 'Erro na busca',
        description: error.message,
      });
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const createCarro = useCallback(async (data: CarroFormData) => {
    try {
      const result = await carroService.createCarro(data);
      notification.success({
        message: 'Sucesso!',
        description: 'Carro criado com sucesso.',
      });
      return result;
    } catch (error: any) {
      notification.error({
        message: 'Erro ao criar',
        description: error.message,
      });
      throw error;
    }
  }, []);

  const updateCarro = useCallback(async (id: number, data: CarroFormData) => {
    try {
      const result = await carroService.updateCarro(id, data);
      notification.success({
        message: 'Sucesso!',
        description: 'Carro atualizado com sucesso.',
      });
      return result;
    } catch (error: any) {
      notification.error({
        message: 'Erro ao atualizar',
        description: error.message,
      });
      throw error;
    }
  }, []);

  const deleteCarro = useCallback(async (id: number) => {
    try {
      await carroService.deleteCarro(id);
      notification.success({
        message: 'Sucesso!',
        description: 'Carro excluído com sucesso.',
      });
    } catch (error: any) {
      notification.error({
        message: 'Erro ao excluir',
        description: error.message,
      });
      throw error;
    }
  }, []);

  const exportCarros = useCallback(async () => {
    try {
      const blob = await carroService.exportCarros();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const date = new Date().toISOString().split('T')[0];
      a.download = 'carros_' + date + '.csv';
      a.click();
      window.URL.revokeObjectURL(url);
      notification.success({
        message: 'Sucesso!',
        description: 'Arquivo CSV exportado com sucesso.',
      });
    } catch (error: any) {
      notification.error({
        message: 'Erro ao exportar',
        description: error.message,
      });
      throw error;
    }
  }, []);

  return {
    carros,
    loading,
    total,
    fetchCarros,
    searchCarros,
    createCarro,
    updateCarro,
    deleteCarro,
    exportCarros,
  };
};
