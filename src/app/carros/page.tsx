'use client';

import React, { useEffect, useState } from 'react';
import {
  Table,
  Button,
  Space,
  Typography,
  Modal,
  Form,
  Input,
  InputNumber,
  Popconfirm,
  notification,
  Card,
  Row,
  Col,
  Tag,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  DownloadOutlined,
  SearchOutlined,
  CarOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import ProtectedRoute from '@/components/ProtectedRoute';
import AuthLayout from '@/components/AuthLayout';
import { carroService } from '@/services/carroService';
import { Carro, CarroFormData } from '@/types';

const { Title } = Typography;

export default function CarrosPage() {
  const [carros, setCarros] = useState<Carro[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCarro, setEditingCarro] = useState<Carro | null>(null);
  const [form] = Form.useForm();
  const [searchForm] = Form.useForm();

  // Buscar carros
  const fetchCarros = async (page: number = currentPage, size: number = pageSize) => {
    setLoading(true);
    try {
      const response = await carroService.getCarros(page - 1, size);
      setCarros(response.data);
      setTotal(response.total);
    } catch (error: any) {
      notification.error({
        message: 'Erro ao carregar carros',
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCarros();
  }, []);

  // Buscar com filtros
  const handleSearch = async (values: any) => {
    if (!values.modelo && !values.fabricante && !values.pais) {
      fetchCarros();
      return;
    }

    setLoading(true);
    try {
      const result = await carroService.searchCarros(values);
      setCarros(result);
      setTotal(result.length);
    } catch (error: any) {
      notification.error({
        message: 'Erro na busca',
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  // Limpar busca
  const handleClearSearch = () => {
    searchForm.resetFields();
    fetchCarros();
  };

  // Abrir modal para criar
  const handleCreate = () => {
    setEditingCarro(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  // Abrir modal para editar
  const handleEdit = (carro: Carro) => {
    setEditingCarro(carro);
    form.setFieldsValue(carro);
    setIsModalOpen(true);
  };

  // Salvar (criar ou editar)
  const handleSave = async (values: CarroFormData) => {
    try {
      if (editingCarro) {
        await carroService.updateCarro(editingCarro.id, values);
        notification.success({
          message: 'Sucesso!',
          description: 'Carro atualizado com sucesso.',
        });
      } else {
        await carroService.createCarro(values);
        notification.success({
          message: 'Sucesso!',
          description: 'Carro criado com sucesso.',
        });
      }
      setIsModalOpen(false);
      form.resetFields();
      fetchCarros();
    } catch (error: any) {
      notification.error({
        message: 'Erro ao salvar',
        description: error.message,
      });
    }
  };

  // Deletar
  const handleDelete = async (id: number) => {
    try {
      await carroService.deleteCarro(id);
      notification.success({
        message: 'Sucesso!',
        description: 'Carro excluído com sucesso.',
      });
      fetchCarros();
    } catch (error: any) {
      notification.error({
        message: 'Erro ao excluir',
        description: error.message,
      });
    }
  };

  // Exportar CSV
  const handleExport = async () => {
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
    }
  };

  // Colunas da tabela
  const columns: ColumnsType<Carro> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: 'Modelo',
      dataIndex: 'modelo',
      key: 'modelo',
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: 'Fabricante',
      dataIndex: 'fabricante',
      key: 'fabricante',
    },
    {
      title: 'Ano',
      dataIndex: 'ano',
      key: 'ano',
      width: 100,
    },
    {
      title: 'Cor',
      dataIndex: 'cor',
      key: 'cor',
      render: (cor) => <Tag color="blue">{cor}</Tag>,
    },
    {
      title: 'Potência (HP)',
      dataIndex: 'cavalosDePotencia',
      key: 'cavalosDePotencia',
      width: 130,
    },
    {
      title: 'País',
      dataIndex: 'pais',
      key: 'pais',
    },
    {
      title: 'Ações',
      key: 'actions',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Editar
          </Button>
          <Popconfirm
            title="Tem certeza que deseja excluir?"
            onConfirm={() => handleDelete(record.id)}
            okText="Sim"
            cancelText="Não"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              Excluir
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <ProtectedRoute>
      <AuthLayout>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Title level={2}>
              <CarOutlined /> Gerenciamento de Carros
            </Title>
            <Space>
              <Button
                type="default"
                icon={<DownloadOutlined />}
                onClick={handleExport}
              >
                Exportar CSV
              </Button>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleCreate}
              >
                Novo Carro
              </Button>
            </Space>
          </div>

          <Card title={<><SearchOutlined /> Buscar Carros</>}>
            <Form form={searchForm} layout="vertical" onFinish={handleSearch}>
              <Row gutter={16}>
                <Col xs={24} sm={8}>
                  <Form.Item name="modelo" label="Modelo">
                    <Input placeholder="Ex: Civic" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8}>
                  <Form.Item name="fabricante" label="Fabricante">
                    <Input placeholder="Ex: Honda" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8}>
                  <Form.Item name="pais" label="País">
                    <Input placeholder="Ex: Japão" />
                  </Form.Item>
                </Col>
              </Row>
              <Space>
                <Button type="primary" htmlType="submit" icon={<SearchOutlined />}>
                  Buscar
                </Button>
                <Button onClick={handleClearSearch}>
                  Limpar
                </Button>
              </Space>
            </Form>
          </Card>

          <Table
            columns={columns}
            dataSource={carros}
            rowKey="id"
            loading={loading}
            pagination={{
              current: currentPage,
              pageSize: pageSize,
              total: total,
              showSizeChanger: true,
              showTotal: (total) => 'Total de ' + total + ' carros',
              onChange: (page, size) => {
                setCurrentPage(page);
                setPageSize(size);
                fetchCarros(page, size);
              },
            }}
          />

          <Modal
            title={editingCarro ? 'Editar Carro' : 'Novo Carro'}
            open={isModalOpen}
            onCancel={() => {
              setIsModalOpen(false);
              form.resetFields();
            }}
            footer={null}
            width={600}
          >
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSave}
              initialValues={{
                ano: currentYear,
                cavalosDePotencia: 100,
              }}
            >
              <Form.Item
                name="modelo"
                label="Modelo"
                rules={[
                  { required: true, message: 'Por favor, insira o modelo!' },
                  { min: 2, message: 'Modelo deve ter no mínimo 2 caracteres' },
                ]}
              >
                <Input placeholder="Ex: Civic" />
              </Form.Item>

              <Form.Item
                name="fabricante"
                label="Fabricante"
                rules={[
                  { required: true, message: 'Por favor, insira o fabricante!' },
                  { min: 2, message: 'Fabricante deve ter no mínimo 2 caracteres' },
                ]}
              >
                <Input placeholder="Ex: Honda" />
              </Form.Item>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    name="ano"
                    label="Ano"
                    rules={[
                      { required: true, message: 'Por favor, insira o ano!' },
                      {
                        type: 'number',
                        min: 1900,
                        max: currentYear + 1,
                        message: 'Ano deve estar entre 1900 e ' + (currentYear + 1),
                      },
                    ]}
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      placeholder="Ex: 2024"
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="cavalosDePotencia"
                    label="Potência (HP)"
                    rules={[
                      { required: true, message: 'Por favor, insira a potência!' },
                      { type: 'number', min: 1, message: 'Potência deve ser maior que 0' },
                    ]}
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      placeholder="Ex: 150"
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                name="cor"
                label="Cor"
                rules={[
                  { required: true, message: 'Por favor, insira a cor!' },
                  { min: 2, message: 'Cor deve ter no mínimo 2 caracteres' },
                ]}
              >
                <Input placeholder="Ex: Preto" />
              </Form.Item>

              <Form.Item
                name="pais"
                label="País"
                rules={[
                  { required: true, message: 'Por favor, insira o país!' },
                  { min: 2, message: 'País deve ter no mínimo 2 caracteres' },
                ]}
              >
                <Input placeholder="Ex: Japão" />
              </Form.Item>

              <Form.Item>
                <Space>
                  <Button type="primary" htmlType="submit">
                    {editingCarro ? 'Atualizar' : 'Criar'}
                  </Button>
                  <Button onClick={() => {
                    setIsModalOpen(false);
                    form.resetFields();
                  }}>
                    Cancelar
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          </Modal>
        </Space>
      </AuthLayout>
    </ProtectedRoute>
  );
}
