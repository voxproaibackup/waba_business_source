import React, { useState, useEffect } from 'react';
import { Layout, Menu, Avatar, Typography, Badge } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  DashboardOutlined,
  MessageOutlined,
  ContactsOutlined,
  UserOutlined,
  TeamOutlined,
  SettingOutlined,
  FileTextOutlined,
  BarChartOutlined,
  BellOutlined,
  RobotOutlined,
  SendOutlined,
  PhoneOutlined,
  BookOutlined,
  ToolOutlined,
  DatabaseOutlined,
  GlobalOutlined,
  CloudOutlined,
  FolderOutlined,
  PictureOutlined,
  NodeIndexOutlined,
  ApartmentOutlined,
  DeleteOutlined
} from '@ant-design/icons';
import './CorporateSidebar.css';

const { Sider } = Layout;
const { Text } = Typography;

const CorporateSidebar = ({ collapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedKeys, setSelectedKeys] = useState([]);

  const userRole = localStorage.getItem('role')?.toLowerCase();
  const tenantName = localStorage.getItem('tenant_name');

  useEffect(() => {
    const path = location.pathname;
    if (path.includes('dashboard')) setSelectedKeys(['dashboard']);
    else if (path.includes('whatsapp')) setSelectedKeys(['whatsapp']);
    else if (path.includes('contacts')) setSelectedKeys(['contacts']);
    else if (path.includes('users')) setSelectedKeys(['users']);
    else if (path.includes('template')) setSelectedKeys(['templates']);
    else if (path.includes('broadCast')) setSelectedKeys(['broadcast']);
    else if (path.includes('message')) setSelectedKeys(['message']);
    else if (path.includes('chat_summary')) setSelectedKeys(['chat_summary']);
    else if (path.includes('chatbot')) setSelectedKeys(['chatbot']);
    else if (path.includes('routing')) setSelectedKeys(['routing']);
    else if (path.includes('flows')) setSelectedKeys(['flows']);
    else if (path.includes('media-library')) setSelectedKeys(['media-library']);
    else if (path.includes('settings')) setSelectedKeys(['settings']);
  }, [location]);

  // Menu items based on user role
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
          icon: <SendOutlined />,
          label: 'Messages',
          onClick: () => navigate('/message'),
        },
        {
          key: 'chat_summary',
          icon: <BarChartOutlined />,
          label: 'Chat Summary',
          onClick: () => navigate('/chat_summary'),
        },
        {
          key: 'templatelist',
          icon: <FileTextOutlined />,
          label: 'Templates',
          onClick: () => navigate('/app/templates'),
        },
        {
          key: 'contacts',
          icon: <ContactsOutlined />,
          label: 'Contacts',
          onClick: () => navigate('/contacts'),
        },
        {
          key: 'broadcast',
          icon: <GlobalOutlined />,
          label: 'Broadcast',
          onClick: () => navigate('/app/broadcast-history'),
        },
        {
          key: 'flows',
          icon: <ApartmentOutlined />,
          label: 'Flows',
          onClick: () => navigate('/app/flows'),
        },
        {
          key: 'chatbot',
          icon: <RobotOutlined />,
          label: 'Chat Bot',
          onClick: () => navigate('/chatbot'),
        },
        {
          key: 'routing',
          icon: <ToolOutlined />,
          label: 'Routing',
          onClick: () => navigate('/app/routing'),
        },
        {
          key: 'users',
          icon: <TeamOutlined />,
          label: 'Users',
          onClick: () => navigate('/users'),
        },
        {
          key: 'media-library',
          icon: <PictureOutlined />,
          label: 'Media',
          onClick: () => navigate('/app/media-library'),
        },
        {
          key: 'whatsapp-signup',
          icon: <PhoneOutlined />,
          label: 'WhatsApp SignUp',
          onClick: () => navigate('/app/whatsapp-signup'),
        },
        {
          key: 'settings',
          icon: <SettingOutlined />,
          label: 'Settings',
          onClick: () => navigate('/settings'),
        }
      ];
    } 
    else if (userRole === 'agent') {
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
          key: 'chat_summary',
          icon: <BarChartOutlined />,
          label: 'Chat Summary',
          onClick: () => navigate('/chat_summary'),
        },
        {
          key: 'templatelist',
          icon: <FileTextOutlined />,
          label: 'Templates',
          onClick: () => navigate('/templatelist'),
        }
      ];
    } 
    else {
      // User/Viewer role
      return [
        ...baseItems,
        {
          key: 'contacts',
          icon: <ContactsOutlined />,
          label: 'Contacts',
          onClick: () => navigate('/contacts'),
        },
        {
          key: 'templatelist',
          icon: <FileTextOutlined />,
          label: 'Templates',
          onClick: () => navigate('/templatelist'),
        }
      ];
    }
  };

  const getRoleDisplayInfo = () => {
    switch (userRole) {
      case 'admin':
        return {
          icon: '🏢',
          title: 'Admin Panel',
          color: '#1a365d',
          subtitle: 'Full Access'
        };
      case 'agent':
        return {
          icon: '💬',
          title: 'Agent Panel',
          color: '#4299e1',
          subtitle: 'Customer Support'
        };
      case 'user':
        return {
          icon: '👤',
          title: 'User Panel',
          color: '#38a169',
          subtitle: 'Basic Access'
        };
      default:
        return {
          icon: '👤',
          title: 'User Panel',
          color: '#718096',
          subtitle: 'Limited Access'
        };
    }
  };

  const roleInfo = getRoleDisplayInfo();

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      className="corporate-sidebar"
      width={280}
      collapsedWidth={80}
    >
      {/* Sidebar Header */}
      <div className="sidebar-header">
        {!collapsed && (
          <>
            <div className="role-indicator">
              <div 
                className="role-icon" 
                style={{ backgroundColor: roleInfo.color }}
              >
                {roleInfo.icon}
              </div>
              <div className="role-info">
                <Text className="role-title">{roleInfo.title}</Text>
                <Text className="role-subtitle">{roleInfo.subtitle}</Text>
              </div>
            </div>
            {tenantName && (
              <div className="tenant-info">
                <Text className="tenant-name">{tenantName}</Text>
              </div>
            )}
          </>
        )}
        {collapsed && (
          <div className="role-indicator-collapsed">
            <div 
              className="role-icon-small" 
              style={{ backgroundColor: roleInfo.color }}
              title={`${roleInfo.title} - ${roleInfo.subtitle}`}
            >
              {roleInfo.icon}
            </div>
          </div>
        )}
      </div>

      {/* Navigation Menu */}
      <div className="sidebar-menu">
        <Menu
          mode="inline"
          selectedKeys={selectedKeys}
          items={getMenuItems()}
          className="corporate-menu"
          inlineCollapsed={collapsed}
        />
      </div>

      {/* Sidebar Footer */}
      {!collapsed && (
        <div className="sidebar-footer">
          <div className="footer-item">
            <Badge dot status="success">
              <Text className="status-text">System Online</Text>
            </Badge>
          </div>
        </div>
      )}
    </Sider>
  );
};

export default CorporateSidebar;