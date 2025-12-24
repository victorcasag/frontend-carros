'use client';

import React from 'react';
import { Card, Descriptions, Avatar, Typography, Space } from 'antd';
import { UserOutlined, MailOutlined, TeamOutlined } from '@ant-design/icons';
import ProtectedRoute from '@/components/ProtectedRoute';
import AuthLayout from '@/components/AuthLayout';
import { useAuthStore } from '@/store/authStore';

const { Title } = Typography;

export default function PerfilPage() {
  const { usuario } = useAuthStore();

  return (
    <ProtectedRoute>
      <AuthLayout>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <Title level={2}>Meu Perfil</Title>

          <Card>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
              <Avatar
                size={100}
                src={usuario?.avatar}
                icon={!usuario?.avatar && <UserOutlined />}
                style={{ marginRight: 24 }}
              />
              <div>
                <Title level={3} style={{ marginBottom: 0 }}>
                  {usuario?.nome}
                </Title>
                <Typography.Text type="secondary">
                  {usuario?.cargo}
                </Typography.Text>
              </div>
            </div>

            <Descriptions bordered column={1}>
              <Descriptions.Item
                label={
                  <span>
                    <UserOutlined /> Nome
                  </span>
                }
              >
                {usuario?.nome}
              </Descriptions.Item>
              <Descriptions.Item
                label={
                  <span>
                    <MailOutlined /> E-mail
                  </span>
                }
              >
                {usuario?.email}
              </Descriptions.Item>
              <Descriptions.Item
                label={
                  <span>
                    <TeamOutlined /> Cargo
                  </span>
                }
              >
                {usuario?.cargo}
              </Descriptions.Item>
              <Descriptions.Item label="ID">
                {usuario?.id}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </Space>
      </AuthLayout>
    </ProtectedRoute>
  );
}
