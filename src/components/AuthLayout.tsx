'use client';

import React, { useEffect } from 'react';
import { Layout, Menu, Avatar, Dropdown, Button, Typography, notification } from 'antd';
import {
  CarOutlined,
  UserOutlined,
  LogoutOutlined,
  MenuOutlined,
} from '@ant-design/icons';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

const { Header, Content, Sider } = Layout;
const { Text } = Typography;

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { usuario, logout, fetchUserProfile } = useAuthStore();
  const [collapsed, setCollapsed] = React.useState(false);

  useEffect(() => {
    // Buscar perfil do usuário ao carregar
    if (!usuario) {
      fetchUserProfile();
    }
  }, [usuario, fetchUserProfile]);

  const handleLogout = () => {
    logout();
    notification.success({
      message: 'Logout realizado com sucesso!',
      description: 'Até logo!',
    });
    router.push('/login');
  };

  const menuItems = [
    {
      key: '/carros',
      icon: <CarOutlined />,
      label: 'Carros',
      onClick: () => router.push('/carros'),
    },
    {
      key: '/perfil',
      icon: <UserOutlined />,
      label: 'Perfil',
      onClick: () => router.push('/perfil'),
    },
  ];

  const userMenuItems = [
    {
      key: 'perfil',
      icon: <UserOutlined />,
      label: 'Meu Perfil',
      onClick: () => router.push('/perfil'),
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Sair',
      onClick: handleLogout,
      danger: true,
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        breakpoint="lg"
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
        }}
      >
        <div
          style={{
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: 20,
            fontWeight: 'bold',
          }}
        >
          {collapsed ? <CarOutlined /> : 'CARROS'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[pathname]}
          items={menuItems}
        />
      </Sider>
      <Layout style={{ marginLeft: collapsed ? 80 : 200, transition: 'all 0.2s' }}>
        <Header
          style={{
            padding: '0 24px',
            background: '#fff',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid #f0f0f0',
          }}
        >
          <Button
            type="text"
            icon={<MenuOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ display: 'none' }}
          />
          <div style={{ flex: 1 }} />
          <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
            <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <Avatar
                src={usuario?.avatar}
                icon={!usuario?.avatar && <UserOutlined />}
                style={{ marginRight: 8 }}
              />
              <Text strong>{usuario?.nome || 'Usuário'}</Text>
            </div>
          </Dropdown>
        </Header>
        <Content style={{ margin: '24px 16px 0', overflow: 'initial' }}>
          <div style={{ padding: 24, background: '#fff', minHeight: 360 }}>
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
