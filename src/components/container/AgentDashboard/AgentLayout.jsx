import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import {
  Layout,
  Menu,
  Avatar,
  Typography,
  Space,
  Button,
  Badge,
  Dropdown,
  notification,
  Spin
} from 'antd';
import {
  DashboardOutlined,
  WhatsAppOutlined,
  TeamOutlined,
  FileImageOutlined,
  UnorderedListOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  SyncOutlined,
  BellOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined
} from '@ant-design/icons';
import styled from 'styled-components';
import { startLogOutUser } from '../../../actions/Userauth/signIn';
import { WhatsAppAPI } from '../../../services/api/whatsappAPI';
import socketService from '../../../services/websocket/socketService';

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

// WhatsApp Business Corporate Theme
const WhatsAppTheme = {
  primary: '#075E54',
  secondary: '#128C7E',
  accent: '#25D366',
  light: '#DCF8C6',
  dark: '#075E54',
  gray: '#F0F0F0',
  white: '#FFFFFF'
};

// Styled Components with Corporate WhatsApp Design
const AgentLayout = styled(Layout)`
  min-height: 100vh;
  background: ${WhatsAppTheme.gray};
`;

const AgentSider = styled(Sider)`
  background: ${WhatsAppTheme.primary} !important;
  box-shadow: 2px 0 8px rgba(0,0,0,0.15);

  .ant-layout-sider-trigger {
    background: ${WhatsAppTheme.secondary} !important;
    color: white !important;
    border-top: 1px solid rgba(255,255,255,0.1);
  }

  .ant-menu {
    background: transparent !important;
    border: none !important;

    .ant-menu-item {
      color: rgba(255,255,255,0.8) !important;
      margin: 4px 8px !important;
      border-radius: 8px !important;
      height: 48px !important;
      line-height: 48px !important;

      &:hover {
        background: rgba(255,255,255,0.1) !important;
        color: white !important;
      }

      &.ant-menu-item-selected {
        background: ${WhatsAppTheme.accent} !important;
        color: white !important;
        font-weight: 600;
      }

      .anticon {
        font-size: 16px;
      }
    }
  }
`;

const AgentHeader = styled(Header)`
  background: ${WhatsAppTheme.white} !important;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  border-bottom: 2px solid ${WhatsAppTheme.accent};
`;

const AgentContent = styled(Content)`
  margin: 16px;
  padding: 24px;
  background: ${WhatsAppTheme.white};
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  min-height: calc(100vh - 120px);
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  .status-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${props =>
      props.status === 'online' ? WhatsAppTheme.accent :
      props.status === 'away' ? '#FFD54F' :
      props.status === 'busy' ? '#FFA726' :
      '#9E9E9E'
    };
    border: 2px solid white;
    box-shadow: 0 0 0 2px ${WhatsAppTheme.primary};
  }
`;

const NotificationBadge = styled(Badge)`
  .ant-badge-count {
    background: ${WhatsAppTheme.accent};
    border-color: ${WhatsAppTheme.accent};
  }
`;

export default function AgentLayoutComponent() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  // Get user info from Redux store
  const userInfo = useSelector(state => state.userSlice?.user);

  // Layout state
  const [collapsed, setCollapsed] = useState(false);
  const [agentStatus, setAgentStatus] = useState('online');
  const [notifications, setNotifications] = useState(3);
  const [isLoading, setIsLoading] = useState(false);

  // Agent menu items - focused modules only
  const agentMenuItems = [
    {
      key: '/app/agent-dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
      title: 'Agent Dashboard - Overview & Metrics'
    },
    {
      key: '/app/whatsapp',
      icon: <WhatsAppOutlined />,
      label: 'Chat Window',
      title: 'WhatsApp Business Chat Interface'
    },
    {
      key: '/app/whatsapp/contacts',
      icon: <TeamOutlined />,
      label: 'Contacts',
      title: 'Manage Customer Contacts'
    },
    {
      key: '/app/media-library',
      icon: <FileImageOutlined />,
      label: 'Media Library',
      title: 'Upload & Manage Media Files'
    },
    {
      key: '/app/agent-logs',
      icon: <UnorderedListOutlined />,
      label: 'Activity Logs',
      title: 'Recent Agent Activity & System Logs'
    }
  ];

  // Set selected menu item based on current route
  const getSelectedKeys = () => {
    const currentPath = location.pathname;

    // Handle exact matches first
    const exactMatch = agentMenuItems.find(item => item.key === currentPath);
    if (exactMatch) return [exactMatch.key];

    // Handle partial matches (e.g., /app/whatsapp/contacts should select /app/whatsapp)
    const partialMatch = agentMenuItems.find(item =>
      currentPath.startsWith(item.key) && item.key !== '/app/agent-dashboard'
    );
    if (partialMatch) return [partialMatch.key];

    // Default to dashboard
    return ['/app/agent-dashboard'];
  };

  // Handle menu clicks
  const handleMenuClick = ({ key }) => {
    navigate(key);
  };

  // Load current status on mount
  useEffect(() => {
    const loadStatus = async () => {
      try {
        const response = await WhatsAppAPI.users.getStatus();
        if (response.success && response.data) {
          setAgentStatus(response.data.status || 'offline');
        }
      } catch (error) {
        console.error('Failed to load agent status:', error);
      }
    };
    loadStatus();
  }, []);

  // Handle agent status change
  const handleStatusChange = async (newStatus) => {
    if (isLoading) return;

    setIsLoading(true);
    const previousStatus = agentStatus;

    try {
      setAgentStatus(newStatus);

      // Update status via API
      const response = await WhatsAppAPI.users.toggleStatus(newStatus);

      if (response.success) {
        notification.success({
          message: 'Status Updated',
          description: `Your status has been changed to ${newStatus}`,
          placement: 'topRight',
          duration: 3
        });
      }
    } catch (error) {
      setAgentStatus(previousStatus);
      notification.error({
        message: 'Status Update Failed',
        description: error.response?.data?.message || 'Unable to update your status. Please try again.',
        placement: 'topRight',
        duration: 4
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Handle logout
  const handleLogout = async () => {
    try {
      await dispatch(startLogOutUser({}));
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
      // Force logout even if API fails
      localStorage.clear();
      sessionStorage.clear();
      navigate('/');
    }
  };

  // Profile dropdown menu
  const profileMenuItems = [
    {
      key: 'online',
      label: (
        <Space>
          <StatusIndicator status="online">
            <span className="status-dot"></span>
          </StatusIndicator>
          <span>Online</span>
        </Space>
      ),
      onClick: () => handleStatusChange('online')
    },
    {
      key: 'away',
      label: (
        <Space>
          <StatusIndicator status="away">
            <span className="status-dot"></span>
          </StatusIndicator>
          <span>Away</span>
        </Space>
      ),
      onClick: () => handleStatusChange('away')
    },
    {
      key: 'busy',
      label: (
        <Space>
          <StatusIndicator status="busy">
            <span className="status-dot"></span>
          </StatusIndicator>
          <span>Busy</span>
        </Space>
      ),
      onClick: () => handleStatusChange('busy')
    },
    {
      key: 'offline',
      label: (
        <Space>
          <StatusIndicator status="offline">
            <span className="status-dot"></span>
          </StatusIndicator>
          <span>Offline</span>
        </Space>
      ),
      onClick: () => handleStatusChange('offline')
    },
    {
      type: 'divider'
    },
    {
      key: 'settings',
      label: 'Account Settings',
      icon: <SettingOutlined />,
      onClick: () => navigate('/app/account-settings')
    },
    {
      key: 'logout',
      label: 'Logout',
      icon: <LogoutOutlined />,
      onClick: handleLogout
    }
  ];

  return (
    <AgentLayout>
      <AgentSider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={280}
        collapsedWidth={80}
      >
        {/* Agent Branding */}
        <div style={{
          padding: '16px',
          textAlign: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          background: WhatsAppTheme.secondary
        }}>
          <WhatsAppOutlined
            style={{
              fontSize: collapsed ? '24px' : '32px',
              color: WhatsAppTheme.accent,
              marginBottom: collapsed ? 0 : '8px'
            }}
          />
          {!collapsed && (
            <>
              <Title level={4} style={{ color: 'white', margin: '8px 0 4px 0' }}>
                Agent Panel
              </Title>
              <Text style={{ color: WhatsAppTheme.light, fontSize: '12px' }}>
                WhatsApp Business
              </Text>
            </>
          )}
        </div>

        {/* Navigation Menu */}
        <Menu
          mode="inline"
          selectedKeys={getSelectedKeys()}
          items={agentMenuItems}
          onClick={handleMenuClick}
          style={{ marginTop: '16px' }}
        />

        {/* Agent Status in Sidebar */}
        {!collapsed && (
          <div style={{
            position: 'absolute',
            bottom: '80px',
            left: '16px',
            right: '16px',
            padding: '12px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <StatusIndicator status={agentStatus}>
              <span className="status-dot"></span>
              <Text style={{ color: 'white', marginLeft: '8px' }}>
                {agentStatus.charAt(0).toUpperCase() + agentStatus.slice(1)}
              </Text>
            </StatusIndicator>
          </div>
        )}
      </AgentSider>

      <Layout>
        <AgentHeader>
          {/* Left side - Toggle and Title */}
          <Space size="large">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: '16px',
                width: 40,
                height: 40,
                color: WhatsAppTheme.primary
              }}
            />

            <div>
              <Title level={4} style={{ margin: 0, color: WhatsAppTheme.primary }}>
                WhatsApp Business Agent
              </Title>
              <Text type="secondary" style={{ fontSize: '12px' }}>
                {agentMenuItems.find(item => getSelectedKeys().includes(item.key))?.title || 'Agent Dashboard'}
              </Text>
            </div>
          </Space>

          {/* Right side - Status, Notifications, Profile */}
          <Space size="large">
            {/* Status Indicator */}
            <StatusIndicator status={agentStatus}>
              <span className="status-dot"></span>
              <Text style={{ color: WhatsAppTheme.primary }}>
                {agentStatus.charAt(0).toUpperCase() + agentStatus.slice(1)}
              </Text>
            </StatusIndicator>

            {/* Notifications */}
            <NotificationBadge count={notifications} size="small">
              <Button
                type="text"
                icon={<BellOutlined />}
                style={{ color: WhatsAppTheme.primary }}
              />
            </NotificationBadge>

            {/* Profile Dropdown */}
            <Dropdown
              menu={{ items: profileMenuItems }}
              trigger={['click']}
              placement="bottomRight"
            >
              <Space style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: '8px' }}>
                <Avatar
                  size="small"
                  style={{ backgroundColor: WhatsAppTheme.accent }}
                  icon={<UserOutlined />}
                />
                <Text style={{ color: WhatsAppTheme.primary }}>
                  {userInfo?.first_name} {userInfo?.last_name}
                </Text>
              </Space>
            </Dropdown>
          </Space>
        </AgentHeader>

        <AgentContent>
          {isLoading && (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(255,255,255,0.8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000
            }}>
              <Spin size="large" />
            </div>
          )}
          <Outlet />
        </AgentContent>
      </Layout>
    </AgentLayout>
  );
}