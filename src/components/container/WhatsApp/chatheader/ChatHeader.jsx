import React, { useState } from "react";
import {
  Avatar,
  Tooltip,
  Typography,
  Dropdown,
  Space,
  Flex,
  Drawer,
  Menu,
  Badge,
  Button
} from "antd";
import {
  UserOutlined,
  SearchOutlined,
  MoreOutlined,
  CloseOutlined,
  InfoCircleOutlined,
  WhatsAppOutlined
} from "@ant-design/icons";
import ExpirationTag from "../expiretag/ExpirationTag";
import { capitalizeFirstLetter } from "../../../common/caps/Caps";
import ViewProfile from "../chatwindow/ViewProfile";
import styled from "styled-components";

// WhatsApp Business Corporate Theme
const WhatsAppTheme = {
  primary: '#075E54',
  secondary: '#128C7E',
  accent: '#25D366',
  light: '#DCF8C6',
  dark: '#075E54',
  gray: '#F0F0F0'
};

// Styled Header Container - ENHANCED CORPORATE DESIGN
const HeaderContainer = styled.div`
  background: linear-gradient(135deg, ${WhatsAppTheme.primary} 0%, ${WhatsAppTheme.secondary} 100%);
  padding: 12px 20px;
  border-bottom: 2px solid ${WhatsAppTheme.accent};
  box-shadow: 0 2px 8px rgba(7, 94, 84, 0.15);
  min-height: 80px;

  /* Make it very obvious this is the new design */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: ${WhatsAppTheme.accent};
    z-index: 1;
  }
`;

// Contact Status Indicator - Dynamic color based on online status
const StatusIndicator = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${props => props.$isOnline ? WhatsAppTheme.accent : '#95a5a6'};
  border: 2px solid white;
  position: absolute;
  bottom: 2px;
  right: 2px;
  box-shadow: 0 0 0 2px ${WhatsAppTheme.primary};
`;

// Corporate Action Button
const ActionButton = styled(Button)`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2) !important;
    color: white !important;
    transform: scale(1.05);
  }

  &:focus {
    background: rgba(255, 255, 255, 0.2) !important;
    color: white !important;
  }
`;

const ChatHeader = ({ contact, key, addExpired, updateChatPage }) => {
  const [visible, setVisible] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const drawerOnClose = () => {
    setDrawerOpen(false);
  };

  const contactInfo = () => {
    setDrawerOpen(true);
    setVisible(false);
  };

  const handleCloseChat = () => {
    // if (closeChat === "No") {
    //   setCloseChat("Yes");
    //   emptyContact("Yes");
    //   setVisible(false);
    // } else {
    //   emptyContact("No");
    //   setCloseChat("No");
    //   setVisible(false);
    // }
    updateChatPage("Yes");
  };

  const moreList = [
    {
      name: "Contact info",
      icon: <InfoCircleOutlined />,
      click: contactInfo
    },
    {
      name: "Close chat",
      icon: <CloseOutlined />,
      click: handleCloseChat
    }
  ];

  const moreMenu = (
    <Menu
      style={{
        padding: '8px',
        width: 200,
        borderRadius: '12px',
        border: `1px solid ${WhatsAppTheme.accent}`,
        boxShadow: '0 4px 12px rgba(7, 94, 84, 0.15)'
      }}
    >
      {moreList.map((item) => (
        <Menu.Item
          key={item.name}
          onClick={item.click}
          style={{
            padding: '12px 16px',
            borderRadius: '8px',
            margin: '4px 0',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = `${WhatsAppTheme.light}`;
            e.target.style.color = WhatsAppTheme.primary;
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'transparent';
            e.target.style.color = 'inherit';
          }}
        >
          <Space>
            {item.icon}
            <span>{item.name}</span>
          </Space>
        </Menu.Item>
      ))}
    </Menu>
  );

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  return (
    <>
      <HeaderContainer style={{ position: 'relative' }}>
        <Flex justify="space-between" align="center">
          {/* Contact Info Section */}
          <Space size={16}>
            <Tooltip title="Contact Profile" color={WhatsAppTheme.primary}>
              <div style={{ position: 'relative', cursor: 'pointer' }} onClick={toggleDrawer}>
                <Avatar
                  size={48}
                  style={{
                    backgroundColor: WhatsAppTheme.accent,
                    border: '3px solid white',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.15)'
                  }}
                  icon={<UserOutlined style={{ fontSize: '20px' }} />}
                />
                <StatusIndicator $isOnline={contact?.is_online === 1} />
              </div>
            </Tooltip>

            <div>
              <Typography.Title
                level={4}
                style={{
                  color: 'white',
                  margin: 0,
                  fontSize: '18px',
                  fontWeight: 600
                }}
              >
                {contact?.displayName
                  ? capitalizeFirstLetter(contact?.displayName)
                  : capitalizeFirstLetter(contact?.name)
                  ? capitalizeFirstLetter(contact?.name)
                  : contact?.phone_number}
              </Typography.Title>
              <Typography.Text
                style={{
                  color: WhatsAppTheme.light,
                  fontSize: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <WhatsAppOutlined />
                {contact?.phone_number && `+${contact.phone_number}`}
                {contact?.is_online === 1 ? (
                  <Badge
                    status="success"
                    text="Online"
                    style={{ color: WhatsAppTheme.light, fontSize: '11px' }}
                  />
                ) : contact?.last_seen ? (
                  <span style={{ color: WhatsAppTheme.light, fontSize: '11px', marginLeft: '4px' }}>
                    Last seen {new Date(contact.last_seen).toLocaleString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit',
                      hour12: true
                    })}
                  </span>
                ) : (
                  <Badge
                    status="default"
                    text="Offline"
                    style={{ color: WhatsAppTheme.light, fontSize: '11px' }}
                  />
                )}
              </Typography.Text>
            </div>
          </Space>

          {/* Expiration Tag */}
          {contact?.expiration_timestamp && (
            <div style={{ margin: '0 20px' }}>
              <ExpirationTag
                expirationTimestamp={contact?.expiration_timestamp}
                addExpired={addExpired}
              />
            </div>
          )}

          {/* Action Buttons */}
          <Space size={12}>
            <Tooltip title="Search in conversation" color={WhatsAppTheme.primary}>
              <ActionButton
                icon={<SearchOutlined style={{ fontSize: '18px' }} />}
                onClick={() => {/* Handle search */}}
              />
            </Tooltip>

            <Tooltip title="More options" color={WhatsAppTheme.primary}>
              <Dropdown
                overlay={moreMenu}
                trigger={["click"]}
                placement="bottomRight"
                open={visible}
                onOpenChange={(flag) => setVisible(flag)}
              >
                <ActionButton
                  icon={<MoreOutlined style={{ fontSize: '18px' }} />}
                  style={{
                    background: visible ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)'
                  }}
                />
              </Dropdown>
            </Tooltip>
          </Space>
        </Flex>
      </HeaderContainer>

      {/* Contact Profile Drawer */}
      <Drawer
        title={
          <Space>
            <InfoCircleOutlined style={{ color: WhatsAppTheme.primary }} />
            <span style={{ color: WhatsAppTheme.primary }}>Contact Information</span>
          </Space>
        }
        onClose={drawerOnClose}
        open={drawerOpen && contact}
        width="600"
        style={{ zIndex: 1001 }}
        headerStyle={{
          background: `linear-gradient(135deg, ${WhatsAppTheme.primary} 0%, ${WhatsAppTheme.secondary} 100%)`,
          color: 'white'
        }}
      >
        <ViewProfile
          contact={contact}
          drawerOnClose={drawerOnClose}
          key={key}
        />
      </Drawer>
    </>
  );
};

export default ChatHeader;
