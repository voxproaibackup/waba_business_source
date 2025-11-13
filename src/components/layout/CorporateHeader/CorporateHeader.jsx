import React from 'react';
import { Layout, Avatar, Dropdown, Button, Badge, Space, Typography, Menu } from 'antd';
import {
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
  BellOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  MessageOutlined,
  BarChartOutlined,
  SoundOutlined,
  RobotOutlined,
  UsergroupAddOutlined,
  FileImageOutlined,
  WhatsAppOutlined,
  SearchOutlined,
  BookOutlined
} from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { startLogOutUser } from '../../../actions/Userauth/signIn';
import MultiTenantAuth from '../../../utils/multiTenantAuth';
import './CorporateHeader.css';

const { Header } = Layout;
const { Text } = Typography;

const CorporateHeader = ({ collapsed, setCollapsed }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const currentTheme = useSelector((state) => state.themeSlice?.theme);

  // Get user info from localStorage
  const userName = localStorage.getItem('fname') + ' ' + localStorage.getItem('lname');
  const userEmail = localStorage.getItem('email_id');
  const userRole = localStorage.getItem('role');
  const tenantName = localStorage.getItem('tenant_name');

  // Navigation items for topbar
  const navigationItems = [
    {
      key: 'dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
      route: '/app/dashboard'
    },
    {
      key: 'messages',
      icon: <MessageOutlined />,
      label: 'Messages',
      route: '/app/message-dashboard'
    },
    {
      key: 'chat-summary',
      icon: <BarChartOutlined />,
      label: 'Chat Summary',
      route: '/app/chat-summary'
    },
    {
      key: 'broadcast',
      icon: <SoundOutlined />,
      label: 'Broadcast',
      route: '/app/broadcast-history'
    },
    {
      key: 'chatbot',
      icon: <RobotOutlined />,
      label: 'Chat Bot',
      route: '/app/botbuilder'
    },
    {
      key: 'users',
      icon: <UsergroupAddOutlined />,
      label: 'Users',
      route: '/app/users'
    },
    {
      key: 'media',
      icon: <FileImageOutlined />,
      label: 'Media',
      route: '/app/media-library'
    },
    // {
    //   key: 'whatsapp-signup',
    //   icon: <WhatsAppOutlined />,
    //   label: 'WhatsApp SignUp',
    //   route: '/app/whatsapp-signup'
    // },
    {
      key: 'api-docs',
      icon: <BookOutlined />,
      label: 'API Docs',
      route: '/app/api-docs'
    }
  ];

  // Get current active key based on route
  const getCurrentActiveKey = () => {
    const currentPath = location.pathname;
    const activeItem = navigationItems.find(item => currentPath.includes(item.route.replace('/app', '')));
    return activeItem ? activeItem.key : 'dashboard';
  };

  // Handle navigation click
  const handleNavigationClick = (item) => {
    navigate(item.route);
  };

  const handleLogout = async () => {
    try {
      console.log('🔄 Starting logout process...');

      // Call Redux logout action
      await dispatch(startLogOutUser({}));
      console.log('✅ Redux logout completed');

      // Call MultiTenantAuth logout
      await MultiTenantAuth.logout();
      console.log('✅ MultiTenantAuth logout completed');

      // Force redirect after successful logout
      window.location.href = '/';

    } catch (error) {
      console.error('❌ Logout error:', error);

      // Force logout even if API call fails
      console.log('🔄 Force clearing all session data...');
      localStorage.clear();
      sessionStorage.clear();

      // Force redirect to login
      window.location.href = '/';
    }
  };

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile Settings',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Account Settings',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout,
    },
  ];

  const getRoleColor = (role) => {
    switch (role?.toLowerCase()) {
      case 'admin':
        return '#1a365d';
      case 'agent':
        return '#4299e1';
      case 'user':
        return '#38a169';
      default:
        return '#718096';
    }
  };

  const getRoleDisplay = (role) => {
    switch (role?.toLowerCase()) {
      case 'admin':
        return '🏢 Admin';
      case 'agent':
        return '💬 Agent';
      case 'user':
        return '👤 User';
      default:
        return role;
    }
  };

  return (
    <Header className="corporate-header">
      <div className="header-left">
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={() => setCollapsed(!collapsed)}
          className="trigger-btn"
        />
        
        <div className="brand-section">
          <div className="brand-logo">📱</div>
          <div className="brand-info">
            <Text className="brand-title">WhatsApp Business</Text>
            {tenantName && (
              <Text className="brand-subtitle">{tenantName}</Text>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="header-center">
        <div className="navigation-container">
          {navigationItems.map((item) => (
            <Button
              key={item.key}
              type="text"
              className={`nav-item ${getCurrentActiveKey() === item.key ? 'nav-item-active' : ''}`}
              onClick={() => handleNavigationClick(item)}
              icon={item.icon}
            >
              <span className="nav-label">{item.label}</span>
            </Button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="search-container">
          <SearchOutlined className="search-icon" />
          <input
            type="text"
            placeholder="Search..."
            className="search-input"
          />
        </div>
      </div>

      <div className="header-right">
        <Space size="large">
          {/* Notifications */}
          <Badge count={3} size="small">
            <Button 
              type="text" 
              icon={<BellOutlined />} 
              className="icon-btn"
            />
          </Badge>

          {/* User Profile Dropdown */}
          <Dropdown
            menu={{ items: userMenuItems }}
            placement="bottomRight"
            trigger={['click']}
          >
            <div className="user-profile" style={{ cursor: 'pointer' }}>
              <div className="user-info">
                <Text className="user-name">{userName}</Text>
                <Text className="user-role" style={{ color: getRoleColor(userRole) }}>
                  {getRoleDisplay(userRole)}
                </Text>
              </div>
              <Avatar 
                size={40}
                style={{ 
                  backgroundColor: getRoleColor(userRole),
                  fontSize: '16px',
                  fontWeight: 'bold'
                }}
              >
                {userName.split(' ').map(n => n[0]).join('').toUpperCase()}
              </Avatar>
            </div>
          </Dropdown>
        </Space>
      </div>
    </Header>
  );
};

export default CorporateHeader;