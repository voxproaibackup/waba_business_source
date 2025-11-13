import React, { useState, useEffect, useRef } from "react";
import companyLogo from "../../../assets/logo.png";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { Layout } from "antd";
import {
  FaUserTie,
  FaBell,
  FaChevronDown,
  FaSearch,
  FaBars,
  FaTimes,
  FaCog,
  FaSignOutAlt,
  FaPowerOff
} from "react-icons/fa";
import {
  MdDashboard,
  MdMessage,
  MdChat,
  MdCampaign,
  MdSmartToy,
  MdPeople,
  MdPermMedia,
  MdNotifications,
  MdAccountBalanceWallet,
  MdMenuBook
} from "react-icons/md";
import { useDispatch } from "react-redux";
import { startLogOutUser } from "../../../actions/Userauth/signIn";
import TopBarMeta from "./TopBarMeta";

const { Content } = Layout;

const MenuBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeKey, setActiveKey] = useState("1");
  const [activeSubKey, setActiveSubKey] = useState(null);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [notifications, setNotifications] = useState(5);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const submenuRef = useRef(null);
  const dispatch = useDispatch();

  // Emergency logout function that works even when UI is frozen
  const emergencyLogout = () => {
    console.log('🚨 EMERGENCY LOGOUT TRIGGERED');

    // Clear all localStorage
    localStorage.clear();
    sessionStorage.clear();

    // Clear all cookies
    document.cookie.split(";").forEach(function(c) {
      document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
    });

    // Force hard redirect
    window.location.href = '/';
  };

  // Add global emergency logout key combination (Ctrl+Shift+L)
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'L') {
        e.preventDefault();
        console.log('🚨 Emergency logout hotkey pressed!');
        emergencyLogout();
      }
    };

    document.addEventListener('keydown', handleKeyPress);

    // Make emergency logout available globally in console
    window.emergencyLogout = emergencyLogout;
    console.log('🚨 Emergency logout functions available:');
    console.log('  • Click red power button in header');
    console.log('  • Press Ctrl+Shift+L');
    console.log('  • Type: window.emergencyLogout() in console');

    return () => {
      document.removeEventListener('keydown', handleKeyPress);
      delete window.emergencyLogout;
    };
  }, []);

  // EXACT MENU ITEMS - KEEPING ALL NAMES AND ROUTES IDENTICAL
  const items = [
    {
      key: "1",
      label: "Dashboard",
      route: "#",
      icon: <MdDashboard className="w-5 h-5" />,
      description: "View analytics and insights",
      subItems: [
        { route: "/app/dashboard", label: "Dashboard", key: "1-1" },
        { route: "/flow-reports", label: "Flow Reports", key: "1-2" },
        { route: "/routing-hub-reports", label: "Routing Hub Reports", key: "1-3" },
        { route: "/broadcast-reports", label: "Broadcast Reports", key: "1-4" },
      ],
    },
    {
      key: "2",
      label: "Messages",
      route: "#",
      icon: <MdMessage className="w-5 h-5" />,
      description: "Manage your messages",
      subItems: [
        { route: "/app/message-dashboard", label: "Message Dashboard", key: "2-1" },
        { route: "/app/message-assignment", label: "Assignment Queue", key: "2-2" },
        { route: "/app/chat-summary", label: "Chat Summary", key: "2-3" },
      ],
    },
    {
      key: "4",
      label: "Broadcast",
      route: "#",
      icon: <MdCampaign className="w-5 h-5" />,
      description: "Send bulk messages",
      subItems: [
        { route: "/templatelist", label: "Manage Templates", key: "4-1" },
        { route: "/scheduledBroadCast", label: "BroadCast", key: "4-2" },
        { route: "/broadCastHistory", label: "BroadCast History", key: "4-3" },
        { route: "/legacyBroadCastHistory", label: "Legacy Broadcast", key: "4-4" },
      ],
    },
    {
      key: "5",
      label: "Chat Bot",
      route: "/root",
      icon: <MdSmartToy className="w-5 h-5" />,
      description: "Configure chat automation",
      subItems: [
        { route: "/botcreation", label: "Bot Management", key: "5-1" },
        { route: "/chatbot", label: "Bot Automation", key: "5-2" },
        { route: "/routing", label: "Routing", key: "5-3" },
        { route: "/flowIndex", label: "WhatsApp Flows", key: "5-4" },
        { route: "/intents", label: "Intents", key: "5-5" },
      ],
    },
    {
      key: "6",
      label: "Users",
      route: "#",
      icon: <MdPeople className="w-5 h-5" />,
      description: "Manage users and contacts",
      subItems: [
        { route: "/app/users", label: "Users", key: "6-1" },
        { route: "/contacts", label: "Contacts", key: "6-2" },
      ],
    },
    {
      key: "7",
      label: "Media",
      route: "#",
      icon: <MdPermMedia className="w-5 h-5" />,
      description: "Manage media assets",
      subItems: [
        { label: "MediaLibrary", route: "/manageMediaLibrary", key: "7-1" },
        { label: "TemplateMediaLibrary", route: "/manageTemplateMediaLibrary", key: "7-2" },
      ],
    },
    {
      key: "8",
      label: "Billing",
      route: "/billing",
      icon: <MdAccountBalanceWallet className="w-5 h-5" />,
      description: "View billing and usage details",
    },
    {
      key: "9",
      label: "API Docs",
      route: "/app/api-docs",
      icon: <MdMenuBook className="w-5 h-5" />,
      description: "Interactive API Documentation and Testing",
    },
    // COMMENTED OUT: WhatsApp Signup is available only in SUPERADMIN panel
    // {
    //   key: "10",
    //   label: "WhatsApp SignUp",
    //   route: "/whatsAppEmbeddedSignup",
    //   icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
    //     <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.786z"/>
    //   </svg>,
    //   description: "WhatsApp Business API setup",
    // },
  ];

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
      setMobileMenuOpen(false);
    }
  };

  const handleSubmenuClick = (subItem, parentKey) => {
    setActiveKey(parentKey);
    setActiveSubKey(subItem.key);
    navigate(subItem.route);
    setOpenSubmenu(null);
    setMobileMenuOpen(false);
  };

  const toggleSubmenu = (key) => {
    setOpenSubmenu(openSubmenu === key ? null : key);
  };

  const isItemActive = (item) => activeKey === item.key;
  const isSubItemActive = (subItem) => activeSubKey === subItem.key;

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close submenu if clicking outside of any dropdown area
      const isClickInDropdown = event.target.closest('.relative');
      if (!isClickInDropdown) {
        setOpenSubmenu(null);
        setProfileOpen(false);
        setNotificationOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const profileMenuItems = [
    { key: "settings", label: "Settings", route: "/settings", icon: <FaCog className="w-4 h-4" /> },
    { key: "logout", label: "Logout", action: "logout", icon: <FaSignOutAlt className="w-4 h-4" /> },
    { key: "force-logout", label: "Force Logout", action: "force-logout", icon: <FaSignOutAlt className="w-4 h-4" /> },
  ];

  const handleProfileMenuClick = async (item) => {
    console.log(`🔴 Profile menu click detected: ${item.label} (action: ${item.action})`);

    if (item.action === "logout") {
      try {
        console.log("🔄 Admin panel logout starting...");

        // Get current token for debugging
        const currentToken = localStorage.getItem("token");
        console.log("🔍 Current token exists:", !!currentToken);

        // Call logout API to invalidate server-side session
        const formData = {}; // Empty form data, token sent via headers
        console.log("📡 Dispatching logout API call...");
        const resultAction = await dispatch(startLogOutUser(formData));

        console.log("✅ Logout API completed:", resultAction);

        // Comprehensive cleanup for old sessions
        console.log("🧹 Clearing all session data...");
        const itemsToClear = [
          'token', 'refreshToken', 'email_id', 'userId', 'role', 'rabbitmq_id',
          'fname', 'lname', 'tenant_id', 'tenant_name', 'tenant_code', 'permissions',
          'waba_id', 'business_id', 'tenantId', 'agent_ext', 'timeSpent', 'collapsed',
          'theme', 'savedFlow'
        ];

        itemsToClear.forEach(item => {
          if (localStorage.getItem(item)) {
            console.log(`🗑️ Removing: ${item}`);
            localStorage.removeItem(item);
          }
        });

        // Clear flow-related data
        Object.keys(localStorage).forEach(key => {
          if (key.startsWith('flow_')) {
            console.log(`🗑️ Removing flow data: ${key}`);
            localStorage.removeItem(key);
          }
        });

        sessionStorage.clear();
        console.log("✅ All session data cleared");

        // Force navigation and reload for old sessions
        console.log("🔄 Forcing navigation to login...");
        window.location.href = "/";

      } catch (error) {
        console.error("❌ Logout API error:", error);

        // Force logout for old/corrupted sessions
        console.log("🚨 Force logout due to API error - clearing everything");
        localStorage.clear();
        sessionStorage.clear();

        // Hard redirect to ensure old session is completely cleared
        window.location.href = "/";
      }
    } else if (item.action === "force-logout") {
      // Emergency force logout for problematic sessions
      console.log("🚨 FORCE LOGOUT - Clearing everything immediately");
      localStorage.clear();
      sessionStorage.clear();

      // Clear all cookies as well for complete cleanup
      document.cookie.split(";").forEach(function(c) {
        document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
      });

      // Hard redirect
      window.location.href = "/";
    } else if (item.route) {
      navigate(item.route);
    }
    setProfileOpen(false);
  };

  const clearAllNotifications = () => {
    setNotifications(0);
    setNotificationOpen(false);
  };

  const menuOption = [
    { id: 1, name: "New Message", time: "2 min ago" },
    { id: 2, name: "New Comment", time: "5 min ago" },
    { id: 3, name: "New Alert", time: "10 min ago" },
  ];

  const renderMenuItem = (item) => {
    const isActive = isItemActive(item);
    const hasSubmenu = item.subItems && item.subItems.length > 0;
    const isSubmenuOpen = openSubmenu === item.key;

    return (
      <div key={item.key} className="mb-1">
        <div
          className={`
            group flex items-center justify-between px-3 py-3 mx-3 rounded-lg cursor-pointer
            transition-all duration-200 ease-in-out
            ${isActive 
              ? 'bg-green-50 text-green-700 border-r-4 border-green-500 font-semibold' 
              : 'text-gray-700 hover:bg-gray-50 hover:text-green-600'
            }
          `}
          onClick={() => hasSubmenu ? toggleSubmenu(item.key) : handleMenuClick(item.route, item.key)}
          title={item.description}
        >
          <div className="flex items-center space-x-3">
            <div className={`${isActive ? 'text-green-600' : 'text-gray-500 group-hover:text-green-600'} transition-colors duration-200`}>
              {item.icon}
            </div>
            {!sidebarCollapsed && (
              <span className="text-sm font-medium">
                {item.label}
              </span>
            )}
          </div>

          {hasSubmenu && !sidebarCollapsed && (
            <FaChevronDown 
              className={`w-3 h-3 text-gray-400 transition-transform duration-200 ${
                isSubmenuOpen ? 'rotate-180' : ''
              }`} 
            />
          )}
        </div>

        {/* Professional Dropdown Menu */}
        {hasSubmenu && isSubmenuOpen && !sidebarCollapsed && (
          <div className="ml-8 mb-2 space-y-1">
            {item.subItems.map((subItem) => (
              <div
                key={subItem.key}
                className={`
                  flex items-center px-3 py-2 mx-3 rounded-md cursor-pointer text-sm
                  transition-all duration-200 ease-in-out
                  ${isSubItemActive(subItem)
                    ? 'bg-green-100 text-green-700 font-medium border-l-2 border-green-500'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-green-600 border-l-2 border-transparent hover:border-gray-300'
                  }
                `}
                onClick={() => handleSubmenuClick(subItem, item.key)}
              >
                <span>{subItem.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Professional Sidebar - COMMENTED OUT */}
      {/* <div className={`
        ${sidebarCollapsed ? 'w-16' : 'w-60'}
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        fixed lg:relative z-30 h-full bg-white border-r border-gray-200 shadow-sm
        transition-all duration-300 ease-in-out flex flex-col
      `}>

        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <img src={companyLogo} alt="Logo" className="w-5 h-5 object-contain brightness-0 invert" />
            </div>
            {!sidebarCollapsed && (
              <div>
                <h1 className="font-semibold text-gray-900 text-sm">WhatsApp Business</h1>
                <p className="text-xs text-gray-500">API Platform</p>
              </div>
            )}
          </div>

          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden lg:flex p-1.5 rounded-md hover:bg-gray-100 transition-colors duration-200"
          >
            <FaBars className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {!sidebarCollapsed && (
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>
        )}

        <nav className="flex-1 py-4 overflow-y-auto" ref={submenuRef}>
          <div className="space-y-1">
            {items.map(renderMenuItem)}
          </div>
        </nav>

        <div className="border-t border-gray-200 p-4">
          <div className="relative">
            <div
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-200"
              onClick={() => setProfileOpen(!profileOpen)}
            >
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <FaUserTie className="text-white text-sm" />
              </div>
              {!sidebarCollapsed && (
                <>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-gray-900 truncate">Admin User</p>
                    <p className="text-xs text-gray-500">Administrator</p>
                  </div>
                  <FaChevronDown className={`w-3 h-3 text-gray-400 transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`} />
                </>
              )}
            </div>

            {profileOpen && !sidebarCollapsed && (
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-[60]">
                {profileMenuItems.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={`w-full flex items-center space-x-3 px-4 py-2 text-sm text-left
                      transition-all duration-200 cursor-pointer border-none outline-none
                      focus:outline-none focus:ring-2 focus:ring-offset-1
                      ${item.key === "logout" ? "text-red-600 hover:bg-red-50 focus:ring-red-200" :
                        item.key === "force-logout" ? "text-orange-600 hover:bg-orange-50 focus:ring-orange-200 font-medium" :
                        "text-gray-700 hover:bg-gray-50 focus:ring-gray-200"}
                    `}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      console.log(`🔴 Button clicked: ${item.label} (${item.action || item.route})`);
                      handleProfileMenuClick(item);
                    }}
                    onMouseDown={(e) => {
                      console.log(`🔵 Mouse down on: ${item.label}`);
                    }}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div> */}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-gray-50">
        
        {/* Professional Header Bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors duration-200"
            >
              {mobileMenuOpen ? <FaTimes className="w-5 h-5 text-gray-600" /> : <FaBars className="w-5 h-5 text-gray-600" />}
            </button>

            {/* Logo and Company Name */}
            <div className="flex items-center space-x-4">
              <img src={companyLogo} alt="Company Logo" className="h-8 w-8" />
              <h1 className="text-lg font-semibold text-gray-900 hidden sm:block">
                WhatsApp Business API Platform
              </h1>
            </div>

            {/* Top Navigation Bar - Matching Sidebar */}
            <div className="flex-1 hidden lg:flex items-center justify-center px-8">
              <nav className="flex items-center space-x-1">
                {items.map((item) => {
                  const isActive = isItemActive(item);
                  const hasSubmenu = item.subItems && item.subItems.length > 0;

                  return (
                    <div key={item.key} className="relative">
                      {hasSubmenu ? (
                        <div className="relative">
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              toggleSubmenu(item.key);
                            }}
                            className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 ${
                              isActive
                                ? 'bg-green-100 text-green-800 shadow-sm'
                                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                            }`}
                            title={item.description}
                          >
                            <span className="text-base">{item.icon}</span>
                            <span className="hidden xl:block">{item.label}</span>
                            <FaChevronDown
                              className={`w-3 h-3 transition-transform duration-200 ${
                                openSubmenu === item.key ? 'rotate-180' : ''
                              }`}
                            />
                          </button>

                          {/* Dropdown Menu */}
                          {openSubmenu === item.key && (
                            <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-xl z-[100] overflow-hidden">
                              <div className="py-1">
                                {item.subItems.map((subItem) => (
                                  <button
                                    key={subItem.key}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      handleSubmenuClick(subItem, item.key);
                                    }}
                                    className={`w-full text-left px-4 py-3 text-sm transition-colors duration-200 focus:outline-none hover:bg-gray-50 ${
                                      isSubItemActive(subItem)
                                        ? 'bg-green-50 text-green-800 font-medium border-r-2 border-green-500'
                                        : 'text-gray-700 hover:text-gray-900'
                                    }`}
                                  >
                                    {subItem.label}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleMenuClick(item.route, item.key);
                          }}
                          className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 ${
                            isActive
                              ? 'bg-green-100 text-green-800 shadow-sm'
                              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                          }`}
                          title={item.description}
                        >
                          <span className="text-base">{item.icon}</span>
                          <span className="hidden xl:block">{item.label}</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </nav>
            </div>

            {/* Professional Right Actions */}
            <div className="flex items-center space-x-4">

              {/* Tenant Meta Dashboard */}
              <TopBarMeta />

              {/* Emergency Logout Button (Always Visible) */}
              <button
                onClick={emergencyLogout}
                className="p-2 rounded-lg bg-red-500 hover:bg-red-600 text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                title="Emergency Logout (or press Ctrl+Shift+L)"
                aria-label="Emergency Logout"
              >
                <FaPowerOff className="w-4 h-4" />
              </button>

              {/* Professional Notification Bell */}
              <div className="relative">
                <button
                  className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                  onClick={() => setNotificationOpen(!notificationOpen)}
                  aria-label="Notifications"
                >
                  <FaBell className="w-5 h-5 text-gray-600" />
                  {notifications > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                      {notifications > 9 ? '9+' : notifications}
                    </span>
                  )}
                </button>

                {/* Professional Notification Dropdown */}
                {notificationOpen && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                    <div className="p-4 border-b border-gray-200">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-gray-900">Notifications</h3>
                        <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full font-medium">
                          {notifications}
                        </span>
                      </div>
                    </div>
                    
                    <div className="max-h-64 overflow-y-auto">
                      {notifications > 0 ? (
                        menuOption.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center space-x-3 p-4 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors duration-200"
                          >
                            <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm text-gray-900">{item.name}</p>
                              <p className="text-xs text-gray-500">{item.time}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-8 text-center">
                          <MdNotifications className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                          <p className="text-gray-500 text-sm">No new notifications</p>
                        </div>
                      )}
                    </div>

                    {notifications > 0 && (
                      <div className="p-4 border-t border-gray-200">
                        <button
                          onClick={clearAllNotifications}
                          className="w-full py-2 text-sm text-green-600 hover:bg-green-50 rounded-md transition-colors duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                        >
                          Clear all notifications
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Dropdown Backdrop */}
      {(notificationOpen || profileOpen) && (
        <div
          className="fixed inset-0 z-40"
          onClick={(e) => {
            // Only close if clicking on the backdrop itself, not on dropdowns
            if (e.target === e.currentTarget) {
              setNotificationOpen(false);
              setProfileOpen(false);
            }
          }}
        />
      )}
    </div>
  );
};

export default MenuBar;