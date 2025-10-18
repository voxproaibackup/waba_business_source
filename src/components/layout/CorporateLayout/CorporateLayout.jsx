import React, { useState } from 'react';
import { Layout, Button, Menu } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { MenuFoldOutlined, MenuUnfoldOutlined, DashboardOutlined, MessageOutlined, ContactsOutlined, FileTextOutlined, GlobalOutlined, TeamOutlined, BarChartOutlined, RobotOutlined, SettingOutlined } from '@ant-design/icons';
import SignIn from '../../container/userauth/signIn';
import './CorporateLayout.css';

const { Header, Sider, Content } = Layout;

const CorporateLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const userRole = localStorage.getItem('role')?.toLowerCase() || 'user';
  
  try {
    const token = localStorage.getItem('token');
    
    // If no token, show login page
    if (!token) {
      return <SignIn />;
    }

    // Get navigation items based on user role
    const getMenuItems = () => {
      const baseItems = [
        {
          key: 'dashboard',
          icon: <DashboardOutlined />,
          label: 'Dashboard',
          onClick: () => navigate('/dashboard'),
        }
      ];

      if (userRole === 'admin') {
        return [
          ...baseItems,
          {
            key: 'whatsapp',
            icon: <MessageOutlined />,
            label: 'WhatsApp Chat',
            onClick: () => navigate('/whatsapp'),
          },
          {
            key: 'message',
            icon: <BarChartOutlined />,
            label: 'Messages',
            onClick: () => navigate('/message'),
          },
          {
            key: 'contacts',
            icon: <ContactsOutlined />,
            label: 'Contacts',
            onClick: () => navigate('/contacts'),
          },
          {
            key: 'users',
            icon: <TeamOutlined />,
            label: 'Users',
            onClick: () => navigate('/users'),
          },
          {
            key: 'templates',
            icon: <FileTextOutlined />,
            label: 'Templates',
            onClick: () => navigate('/templatelist'),
          },
          {
            key: 'broadcast',
            icon: <GlobalOutlined />,
            label: 'Broadcast',
            onClick: () => navigate('/broadCastHistory'),
          },
          {
            key: 'chatbot',
            icon: <RobotOutlined />,
            label: 'Chatbot',
            onClick: () => navigate('/chatbot'),
          },
          {
            key: 'settings',
            icon: <SettingOutlined />,
            label: 'Settings',
            onClick: () => navigate('/settings'),
          }
        ];
      } else if (userRole === 'agent') {
        return [
          ...baseItems,
          {
            key: 'whatsapp',
            icon: <MessageOutlined />,
            label: 'WhatsApp Chat',
            onClick: () => navigate('/whatsapp'),
          },
          {
            key: 'contacts',
            icon: <ContactsOutlined />,
            label: 'Contacts',
            onClick: () => navigate('/contacts'),
          },
          {
            key: 'templates',
            icon: <FileTextOutlined />,
            label: 'Templates',
            onClick: () => navigate('/templatelist'),
          }
        ];
      } else {
        return [
          ...baseItems,
          {
            key: 'contacts',
            icon: <ContactsOutlined />,
            label: 'Contacts',
            onClick: () => navigate('/contacts'),
          }
        ];
      }
    };

    // Get current selected key based on location
    const getSelectedKey = () => {
      const path = location.pathname;
      if (path.includes('whatsapp')) return ['whatsapp'];
      if (path.includes('message')) return ['message'];
      if (path.includes('contacts')) return ['contacts'];
      if (path.includes('users')) return ['users'];
      if (path.includes('template')) return ['templates'];
      if (path.includes('broadcast')) return ['broadcast'];
      if (path.includes('chatbot')) return ['chatbot'];
      if (path.includes('settings')) return ['settings'];
      return ['dashboard'];
    };

    return (
      <Layout style={{ minHeight: '100vh' }}>
        <Sider 
          trigger={null} 
          collapsible 
          collapsed={collapsed}
          style={{
            background: 'linear-gradient(135deg, #1a365d 0%, #2d4a6b 100%)',
          }}
        >
          <div style={{ padding: '20px', color: 'white', textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            <h3 style={{ color: 'white', margin: 0 }}>
              {collapsed ? '📱' : '📱 WhatsApp Business'}
            </h3>
            {!collapsed && (
              <p style={{ color: 'rgba(255,255,255,0.7)', margin: '5px 0 0 0', fontSize: '12px' }}>
                {userRole.charAt(0).toUpperCase() + userRole.slice(1)} Panel
              </p>
            )}
          </div>
          
          <Menu
            mode="inline"
            selectedKeys={getSelectedKey()}
            items={getMenuItems()}
            style={{
              background: 'transparent',
              border: 'none',
              marginTop: '20px'
            }}
            theme="dark"
            inlineCollapsed={collapsed}
          />
        </Sider>
        
        <Layout>
          <Header style={{
            padding: '0 24px',
            background: 'linear-gradient(135deg, #1a365d 0%, #2d4a6b 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: '16px',
                width: 64,
                height: 64,
                color: 'white'
              }}
            />
            <div style={{ color: 'white', fontWeight: 'bold' }}>
              Corporate WhatsApp System
            </div>
          </Header>
          
          <Content style={{
            margin: '24px 16px',
            padding: 24,
            minHeight: 280,
            background: '#f0f2f5',
            borderRadius: '8px'
          }}>
            {location.pathname === '/' || location.pathname === '/dashboard' ? (
              <div className="corporate-dashboard">
                <h1 className="dashboard-title">
                  🏢 Corporate Dashboard
                </h1>
                <p className="dashboard-subtitle">
                  Welcome to the modern WhatsApp Business management system
                </p>
                <div className="stats-grid">
                  <div className="stat-card messages">
                    <h3>Messages</h3>
                    <p>1,234</p>
                  </div>
                  <div className="stat-card chats">
                    <h3>Active Chats</h3>
                    <p>56</p>
                  </div>
                  <div className="stat-card contacts">
                    <h3>Contacts</h3>
                    <p>789</p>
                  </div>
                </div>
              </div>
            ) : null}
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    );
  } catch (error) {
    console.error('CorporateLayout Error:', error);
    return (
      <div style={{ 
        padding: '40px', 
        textAlign: 'center',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)'
      }}>
        <h1 style={{ color: '#1a365d', marginBottom: '20px' }}>
          🏢 Corporate WhatsApp System
        </h1>
        <p style={{ fontSize: '18px', color: '#666', marginBottom: '20px' }}>
          Loading application...
        </p>
        {error && (
          <div style={{ 
            color: '#e53e3e', 
            background: '#fed7d7',
            padding: '10px 20px',
            borderRadius: '8px',
            fontSize: '14px',
            marginTop: '20px'
          }}>
            Error: {error.message}
          </div>
        )}
      </div>
    );
  }
};

export default CorporateLayout;