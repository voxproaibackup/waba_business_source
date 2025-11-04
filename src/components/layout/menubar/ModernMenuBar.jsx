import React, { useState, useEffect, useRef } from "react";
import companyLogo from "../../../assets/logo.png";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { Layout } from "antd";
import { TbLayoutDashboardFilled } from "react-icons/tb";
import { FaUserTie } from "react-icons/fa";
import { startLogOutUser } from "../../../actions/Userauth/signIn";
import { useDispatch } from "react-redux";
import styled from "styled-components";

const { Header, Content } = Layout;

// Modern Glassmorphism Styled Components
const ModernNavContainer = styled.div`
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 12px 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  min-width: 80vw;
  max-width: 1200px;
  animation: slideDown 0.6s ease-out;

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateX(-50%) translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
  }
`;

const NavContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;

const LogoSection = styled.div`
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }

  img {
    height: 40px;
    border-radius: 10px;
    filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
  }
`;

const MenuSection = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  justify-content: center;
  position: relative;
`;

const MenuItem = styled.div`
  position: relative;
  background: ${props => props.$isActive
    ? `linear-gradient(135deg, rgba(66, 165, 245, 0.3), rgba(159, 168, 218, 0.3))`
    : `rgba(255, 255, 255, 0.1)`};
  border: 1px solid ${props => props.$isActive ? 'rgba(66, 165, 245, 0.4)' : 'rgba(255, 255, 255, 0.15)'};
  border-radius: 16px;
  padding: 12px 18px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 48px;

  &:hover {
    background: linear-gradient(135deg, rgba(66, 165, 245, 0.4), rgba(159, 168, 218, 0.4));
    border-color: rgba(66, 165, 245, 0.6);
    transform: translateY(-2px) scale(1.02);
    box-shadow: 0 12px 24px rgba(66, 165, 245, 0.2);
  }

  .menu-icon {
    font-size: 18px;
    opacity: 0.9;
  }

  .menu-label {
    font-weight: 600;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.9);
    white-space: nowrap;
  }

  .dropdown-arrow {
    font-size: 10px;
    opacity: 0.7;
    margin-left: 4px;
    transition: transform 0.3s ease;
    ${props => props.$isOpen && 'transform: rotate(180deg);'}
  }
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 8px;
  min-width: 220px;
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.15);
  z-index: 1001;
  opacity: ${props => props.$isVisible ? 1 : 0};
  visibility: ${props => props.$isVisible ? 'visible' : 'hidden'};
  transform: translateY(${props => props.$isVisible ? '0' : '-10px'});
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
`;

const DropdownItem = styled.div`
  padding: 12px 16px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
  font-size: 14px;
  background: ${props => props.$isActive
    ? `linear-gradient(135deg, rgba(66, 165, 245, 0.3), rgba(159, 168, 218, 0.3))`
    : 'transparent'};

  &:hover {
    background: linear-gradient(135deg, rgba(66, 165, 245, 0.2), rgba(159, 168, 218, 0.2));
    transform: translateX(4px);
    border-left: 3px solid rgba(66, 165, 245, 0.6);
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const NotificationButton = styled.div`
  position: relative;
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: scale(1.05);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  }

  .notification-icon {
    font-size: 18px;
    opacity: 0.9;
  }

  .notification-badge {
    position: absolute;
    top: -4px;
    right: -4px;
    background: linear-gradient(135deg, #ff6b6b, #ee5a52);
    color: white;
    font-size: 11px;
    font-weight: bold;
    padding: 2px 6px;
    border-radius: 12px;
    min-width: 18px;
    text-align: center;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.1); }
    100% { transform: scale(1); }
  }
`;

const ProfileButton = styled.div`
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 8px 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: scale(1.02);
  }

  .profile-avatar {
    width: 32px;
    height: 32px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 14px;
  }

  .profile-name {
    font-weight: 600;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.9);
  }

  .profile-arrow {
    font-size: 10px;
    opacity: 0.7;
    transition: transform 0.3s ease;
    ${props => props.$isOpen && 'transform: rotate(180deg);'}
  }
`;

const MainContent = styled.div`
  padding-top: 100px;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="1" fill="rgba(255,255,255,0.03)"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
    pointer-events: none;
  }
`;

const ModernMenuBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeKey, setActiveKey] = useState("1");
  const [activeSubKey, setActiveSubKey] = useState(null);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [notifications, setNotifications] = useState(5);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [visibleItems, setVisibleItems] = useState([]);
  const [overflowItems, setOverflowItems] = useState([]);
  const menuContainerRef = useRef(null);
  const userRole = "admin";
  const dispatch = useDispatch();

  // Keep exact same items structure with same field names
  const items = [
    {
      key: "1",
      label: "Dashboard",
      route: "#",
      icon: <TbLayoutDashboardFilled />,
      description: "View analytics and insights",
      subItems: [
        { route: "/dashboard", label: "Dashboard", key: "1-1" },
        { route: "/flow-reports", label: "Flow Reports", key: "1-2" },
        { route: "/routing-hub-reports", label: "Routing Hub Reports", key: "1-3" },
        { route: "/broadcast-reports", label: "Broadcast Reports", key: "1-4" },
      ],
    },
    {
      key: "2",
      label: "Messages",
      route: "/message",
      icon: "✉️",
      description: "Manage your messages",
    },
    {
      key: "3",
      label: "Chat Summary",
      route: "/chat_summary",
      icon: "💬",
      description: "View chat analytics",
    },
    {
      key: "4",
      label: "Broadcast",
      route: "#",
      icon: "📢",
      description: "Send bulk messages",
      subItems: [
        { route: "/templatelist", label: "Manage Templates", key: "4-1" },
        { route: "/scheduledBroadCast", label: "BroadCast", key: "4-2" },
        {
          route: "/broadCastHistory",
          label: "BroadCast History",
          key: "4-3",
        },
      ],
    },
    {
      key: "5",
      label: "Chat Bot",
      route: "/chatbot",
      icon: "🤖",
      description: "Configure chat automation",
      subItems: [
        { route: "/app/bots", label: "Bot Management", key: "5-1" },
        { route: "/app/botbuilder", label: "Bot Automation", key: "5-2" },
        { route: "/intents", label: "Intents", key: "5-3" },
      ],
    },
    {
      key: "8",
      label: "Flows",
      route: "/app/flows",
      icon: "🔄",
      description: "Manage WhatsApp flows",
    },
    {
      key: "10",
      label: "Routing",
      route: "/app/routing",
      icon: "🔀",
      description: "Message routing and automation",
    },
    {
      key: "6",
      label: "Users",
      route: "#",
      icon: "👥",
      description: "Manage users and contacts",
      subItems: [
        { route: "/users", label: "Users", key: "6-1" },
        { route: "/contacts", label: "Contacts", key: "6-2" },
        { route: "/teams", label: "Teams", key: "6-3" },
      ],
    },
    {
      key: "7",
      label: "Media",
      route: "#",
      icon: "⚙️",
      description: "Manage media assets",
      subItems: [
        {
          label: "MediaLibrary",
          route: "/app/media-library",
          key: "7-1",
        },
        {
          label: "TemplateMediaLibrary",
          route: "/app/template-media-library",
          key: "7-2",
        },
      ],
    },
    {
      key: "9",
      label: "WhatsApp SignUp",
      route: "/app/whatsapp-signup",
      icon: "💬",
      description: "WhatsApp Business API setup",
    },
  ];

  // Calculate responsive items
  useEffect(() => {
    const calculateVisibleItems = () => {
      if (!menuContainerRef.current) return;
      const containerWidth = window.innerWidth * 0.6; // Available space for menu items
      const itemWidth = 140; // Approximate width per item
      const maxVisibleItems = Math.floor(containerWidth / itemWidth);

      if (maxVisibleItems >= items.length) {
        setVisibleItems(items);
        setOverflowItems([]);
      } else {
        setVisibleItems(items.slice(0, maxVisibleItems - 1));
        setOverflowItems(items.slice(maxVisibleItems - 1));
      }
    };

    calculateVisibleItems();
    window.addEventListener("resize", calculateVisibleItems);
    return () => window.removeEventListener("resize", calculateVisibleItems);
  }, []);

  // Set active items based on current route
  useEffect(() => {
    const currentPath = location.pathname;
    for (const item of items) {
      if (item.route === currentPath && item.route !== "#") {
        setActiveKey(item.key);
        setActiveSubKey(null);
        return;
      }

      if (item.subItems) {
        for (const subItem of item.subItems) {
          if (subItem.route === currentPath) {
            setActiveKey(item.key);
            setActiveSubKey(subItem.key);
            return;
          }
        }
      }
    }
  }, [location.pathname]);

  const handleMenuClick = (route, key) => {
    if (route && route !== "#") {
      setActiveKey(key);
      setActiveSubKey(null);
      navigate(route);
      setOpenSubmenu(null);
    }
  };

  const handleSubmenuClick = (subItem, parentKey) => {
    setActiveKey(parentKey);
    setActiveSubKey(subItem.key);
    navigate(subItem.route);
    setOpenSubmenu(null);
  };

  const toggleSubmenu = (key) => {
    setOpenSubmenu(openSubmenu === key ? null : key);
  };

  const isItemActive = (item) => activeKey === item.key;
  const isSubItemActive = (subItem) => activeSubKey === subItem.key;

  const profileMenuItems = [
    { key: "settings", label: "Settings", route: "/settings" },
    { key: "logout", label: "Logout", action: "logout" },
  ];

  const handleProfileMenuClick = async (item) => {
    if (item.action === "logout") {
      try {
        // Call logout API to invalidate token on server
        // Redux action will handle localStorage clearing on success
        await dispatch(startLogOutUser());

        // Clear sessionStorage
        sessionStorage.clear();

        // Navigate to login page
        navigate("/");

        // Force page reload to ensure clean state
        window.location.reload();
      } catch (error) {
        console.error('Logout API call failed:', error);
        // If API call fails, manually clear all data and logout anyway
        localStorage.clear();
        sessionStorage.clear();
        navigate("/");
        window.location.reload();
      }
    } else if (item.route) {
      navigate(item.route);
    }
    setProfileOpen(false);
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(event.target)) {
        setOpenSubmenu(null);
        setProfileOpen(false);
        setNotificationOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const renderMenuItem = (item) => (
    <div key={item.key} style={{ position: 'relative' }}>
      <MenuItem
        $isActive={isItemActive(item)}
        $isOpen={openSubmenu === item.key}
        onClick={() => item.subItems ? toggleSubmenu(item.key) : handleMenuClick(item.route, item.key)}
        title={item.description}
      >
        <span className="menu-icon">{item.icon}</span>
        <span className="menu-label">{item.label}</span>
        {item.subItems && <span className="dropdown-arrow">▼</span>}
      </MenuItem>

      {item.subItems && (
        <DropdownMenu $isVisible={openSubmenu === item.key}>
          {item.subItems.map((subItem) => (
            <DropdownItem
              key={subItem.key}
              $isActive={isSubItemActive(subItem)}
              onClick={() => handleSubmenuClick(subItem, item.key)}
            >
              {subItem.label}
            </DropdownItem>
          ))}
        </DropdownMenu>
      )}
    </div>
  );

  return (
    <>
      <ModernNavContainer ref={menuContainerRef}>
        <NavContent>
          <LogoSection onClick={() => handleMenuClick("/dashboard", "1")}>
            <img src={companyLogo} alt="Logo" />
          </LogoSection>

          <MenuSection>
            {visibleItems.map(renderMenuItem)}
            
            {overflowItems.length > 0 && (
              <div style={{ position: 'relative' }}>
                <MenuItem
                  onClick={() => setOpenSubmenu(openSubmenu === "more" ? null : "more")}
                  $isOpen={openSubmenu === "more"}
                >
                  <span className="menu-icon">⋯</span>
                  <span className="menu-label">More</span>
                </MenuItem>

                <DropdownMenu $isVisible={openSubmenu === "more"}>
                  {overflowItems.map((item) => (
                    <DropdownItem
                      key={item.key}
                      $isActive={isItemActive(item)}
                      onClick={() => item.subItems ? toggleSubmenu(item.key) : handleMenuClick(item.route, item.key)}
                    >
                      <span style={{ marginRight: '8px' }}>{item.icon}</span>
                      {item.label}
                    </DropdownItem>
                  ))}
                </DropdownMenu>
              </div>
            )}
          </MenuSection>

          <RightSection>
            <NotificationButton onClick={() => setNotificationOpen(!notificationOpen)}>
              <span className="notification-icon">🔔</span>
              {notifications > 0 && <div className="notification-badge">{notifications}</div>}
            </NotificationButton>

            <ProfileButton
              $isOpen={profileOpen}
              onClick={() => setProfileOpen(!profileOpen)}
            >
              <div className="profile-avatar">
                <FaUserTie />
              </div>
              <span className="profile-name">Admin User</span>
              <span className="profile-arrow">▼</span>
            </ProfileButton>

            {profileOpen && (
              <DropdownMenu isVisible={profileOpen} style={{ right: 0, left: 'auto', top: '100%' }}>
                {profileMenuItems.map((item) => (
                  <DropdownItem
                    key={item.key}
                    onClick={() => handleProfileMenuClick(item)}
                    style={{ color: item.key === "logout" ? "#ff6b6b" : undefined }}
                  >
                    {item.label}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            )}
          </RightSection>
        </NavContent>
      </ModernNavContainer>

      <MainContent>
        <div style={{ padding: '20px' }}>
          <Outlet />
        </div>
      </MainContent>
    </>
  );
};

export default ModernMenuBar;