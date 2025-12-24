'use client';

import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Card, Typography, Space, notification } from 'antd';
import { UserOutlined, LockOutlined, CarOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { LoginCredentials } from '@/types';

const { Title, Text } = Typography;

export default function LoginPage() {
  const router = useRouter();
  const { login, isAuthenticated } = useAuthStore();
  const [loading, setLoading] = useState(false);

  // Se já estiver autenticado, redirecionar para /carros
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/carros');
    }
  }, [isAuthenticated, router]);

  const onFinish = async (values: LoginCredentials) => {
    setLoading(true);
    try {
      await login(values);
      const { usuario } = useAuthStore.getState();
      notification.success({
        message: 'Login realizado com sucesso!',
        description: `Bem-vindo(a), ${usuario?.nome || 'Usuário'}!`,
      });
      router.push('/carros');
    } catch (error: any) {
      notification.error({
        message: 'Erro no Login',
        description: error.response?.data?.message || 'Credenciais inválidas.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      }}
    >
      <Card
        style={{
          width: 400,
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        }}
      >
        <Space orientation="vertical" size="large" style={{ width: '100%' }}>
          <div style={{ textAlign: 'center' }}>
            <CarOutlined style={{ fontSize: 48, color: '#1890ff' }} />
            <Title level={2} style={{ marginTop: 16, marginBottom: 8 }}>
              Gerenciamento de Carros
            </Title>
            <Text type="secondary">Faça login para continuar</Text>
          </div>

          <Form
            name="login"
            onFinish={onFinish}
            autoComplete="off"
            layout="vertical"
          >
            <Form.Item
              name="email"
              label="E-mail"
              rules={[
                { required: true, message: 'Por favor, insira seu e-mail!' },
                { type: 'email', message: 'E-mail inválido!' },
              ]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="seu@email.com"
                size="large"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label="Senha"
              rules={[
                { required: true, message: 'Por favor, insira sua senha!' },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Sua senha"
                size="large"
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                loading={loading}
              >
                Entrar
              </Button>
            </Form.Item>
          </Form>

          <div
            style={{
              background: '#f0f2f5',
              padding: 16,
              borderRadius: 6,
              marginTop: 16,
            }}
          >
            <Text type="secondary" style={{ fontSize: 12 }}>
              <strong>Credenciais de teste:</strong>
              <br />
              E-mail: qualquer usuário do sistema
              <br />
              Senha: senha123
            </Text>
          </div>
        </Space>
      </Card>
    </div>
  );
}
