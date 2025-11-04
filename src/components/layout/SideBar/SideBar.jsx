import React, { useState, useEffect } from "react";
import {
  UserOutlined,
  LogoutOutlined,
  CalendarOutlined,
  AppstoreOutlined,
  MinusCircleOutlined,
  SubnodeOutlined,
  PhoneOutlined,
  ProjectOutlined,
  ContainerOutlined,
  AliyunOutlined,
  SettingFilled,
  MailOutlined,
  AreaChartOutlined,
  ArrowDownOutlined,
  ArrowUpOutlined,
  WhatsAppOutlined,
  HistoryOutlined,
  PlusOutlined,
  SearchOutlined,
  SettingOutlined,
  BookOutlined,
  KeyOutlined,
  PhoneFilled,
  SnippetsFilled,
  ApiOutlined,
  UnorderedListOutlined,
  RobotOutlined,
  CodeOutlined,
  ThunderboltOutlined,
  BarChartOutlined,
  BulbOutlined,
  EditOutlined,
} from "@ant-design/icons";
import {
  Button,
  Layout,
  Modal,
  Menu,
  theme,
  Typography,
  Spin,
  Switch,
  Tag,
  Form,
  Badge,
  Space,
  notification,
  Avatar,
  Divider,
  Flex,
  Input,
  Popover,
  Checkbox,
} from "antd";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import PageVisibility from "react-page-visibility";
import { useDispatch, useSelector } from "react-redux";
const { Header, Content, Footer } = Layout;
import { capitalizeFirstLetter } from "../../common/caps/Caps";
import LogoCollapsed from "../../common/assets/02.png";
import LogoExpanded from "../../common/assets/01.png";
import { startLogOutUser } from "../../../actions/Userauth/signIn";
import styled from "styled-components";
const StyledButton = styled(Button)`
  background: linear-gradient(90deg, #6a5acd, #7b68ee);
  color: white;
  border: none;
  border-radius: 50px;
  font-size: 12px;
  font-weight: bold;
  padding: 1px 10px;
  box-shadow: 0px 3px 5px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 10px;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    background: linear-gradient(90deg, #7b68ee, #6a5acd);
  }
`;
StyledButton.defaultProps = {
  type: "primary",
  size: "small",
};
const SideBar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const [status, setStatus] = useState(true);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const [collapsed, setCollapsed] = useState(false);
  const [isTabActive, setIsTabActive] = useState(true);
  const [check, setCheck] = useState(status);
  const [profileOpen, setProfileOpen] = useState(false);
  const [timeSpent, setTimeSpent] = useState(
    Number(localStorage.getItem("timeSpent")) || 0
  );
  const [timerActive, setTimerActive] = useState(false);
  const [activeKey, setActiveKey] = useState("");
  const [selectedDashboard, setSelectedDashboard] = useState(() => {
    return localStorage.getItem("selectedDashboard") || "telephony";
  });
  const userRole = localStorage.getItem("role");
  const items = [
    {
      icon: WhatsAppOutlined,
      label: "Whatsapp",
      route: "/whatsapp",
      dashboard: "telephony",
      roles: ["admin"],
    },
    {
      icon: RobotOutlined,
      label: "Chat Bot",
      dashboard: "telephony",
      roles: ["admin"],
      subItems: [
        {
          icon: <PlusOutlined />,
          label: "Create Bot",
          route: "/botcreate",
          roles: ["admin"],
        },
        {
          icon: <EditOutlined />,
          label: "Bot Builder",
          route: "/botbuilder",
          roles: ["admin"],
        },
        {
          icon: <UnorderedListOutlined />,
          label: "Bot List",
          route: "/botlist",
          roles: ["admin"],
        },
        {
          icon: <ThunderboltOutlined />,
          label: "Bot Analytics",
          route: "/botanalytics",
          roles: ["admin"],
        },
        {
          icon: <SettingOutlined />,
          label: "Bot Settings",
          route: "/botsettings",
          roles: ["admin"],
        },
      ],
    },
    {
      icon: UserOutlined,
      label: "Users",
      route: "/users",
      roles: ["agent", "admin"],
    },
    {
      icon: UnorderedListOutlined,
      label: "Manage Templates",
      route: "/templatelist",
      roles: ["agent", "admin"],
    },
    {
      icon: UnorderedListOutlined,
      label: "BroadCast History",
      route: "/broadCastHistory",
      roles: ["agent", "admin"],
    },
    {
      icon: UnorderedListOutlined,
      label: " Scheduled BroadCast",
      route: "/scheduledBroadCast",
      roles: ["agent", "admin"],
    },
    {
      icon: ApiOutlined,
      label: "Configure APIs",
      route: "/configure-apis",
      roles: ["admin"],
    },
    {
      icon: BarChartOutlined,
      label: "Flow Reports",
      route: "/flow-reports",
      dashboard: "telephony",
      roles: ["admin"],
    },
    {
      icon: RobotOutlined,
      label: "Routing Hub Reports",
      route: "/routing-hub-reports",
      dashboard: "telephony",
      roles: ["admin"],
    },
    // {
    //   icon: ContainerOutlined,
    //   label: " Manage Leads",
    //   route: "/leads",
    //   dashboard: "telephony",
    //   roles: ["agent", "admin"],
    // },
    // {
    //   icon: AliyunOutlined,
    //   label: "Leads Funnel",
    //   route: "/LeadsFunnel",
    //   dashboard: "telephony",
    //   roles: ["admin", "agent", "team_lead"],
    // },
    // {
    //   icon: CalendarOutlined,
    //   label: "Project",
    //   dashboard: userRole === "admin" ? "project" : "",
    //   roles: ["admin", "agent"],
    //   subItems: [
    //     ...(userRole === "admin"
    //       ? [
    //           {
    //             icon: <PlusOutlined />,
    //             label: "Add New Project",
    //             route: "/sitecreation",
    //             roles: ["admin"],
    //           },
    //         ]
    //       : []),
    //     {
    //       icon: <SearchOutlined />,
    //       label: "View And Track",
    //       route: "/siteviewtrack",
    //       roles: ["admin", "agent"],
    //     },
    //   ],
    // },
    // {
    //   icon: MinusCircleOutlined,
    //   label: "Missed Call",
    //   route: "/missed_Call",
    //   dashboard: "telephony",
    //   roles: ["admin", "agent", "team_lead"],
    //   count: isNaN(parseInt(localStorage.getItem("missedCall"), 10))
    //     ? 0
    //     : parseInt(localStorage.getItem("missedCall"), 10),
    //   badge: true,
    // },
    // {
    //   icon: SubnodeOutlined,
    //   label: "Followup Report",
    //   route: "/followup_report",
    //   dashboard: "telephony",
    //   roles: ["admin", "agent", "team_lead"],
    //   count: isNaN(parseInt(localStorage.getItem("followUp"), 10))
    //     ? 0
    //     : parseInt(localStorage.getItem("followUp"), 10),
    //   badge: true,
    // },
    // {
    //   icon: MailOutlined,
    //   label: "Voice Mail",
    //   route: "/voice_mail",
    //   dashboard: "telephony",
    //   roles: ["admin", "agent", "team_lead"],
    //   count: 0,
    //   badge: true,
    // },
    // {
    //   icon: AreaChartOutlined,
    //   label: "statistics",
    //   roles: ["admin", "agent", "team_lead"],
    //   dashboard: "telephony",
    //   subItems: [
    //     {
    //       icon: <HistoryOutlined />,
    //       label: " Call History",
    //       route: "/callHistory",
    //     },
    //     { icon: <ArrowDownOutlined />, label: "Inbound", route: "/inbound" },
    //     { icon: <ArrowUpOutlined />, label: "Outbound", route: "/outbound" },
    //     {
    //       icon: <SnippetsFilled />,
    //       label: "Agent TimeDetails",
    //       route: "/agentTimeDetails",
    //     },
    //     {
    //       icon: <PhoneFilled />,
    //       label: "CallQuality Dashboard",
    //       route: "/callquality",
    //     },
    //     { icon: <MailOutlined />, label: "Email", route: "/email", count: 58 },
    //     {
    //       icon: <WhatsAppOutlined />,
    //       label: "Whatsapp",
    //       route: "/whatsapp",
    //       count: 76,
    //     },
    //   ],
    // },
    // {
    //   icon: ApiOutlined,
    //   label: "Integration",
    //   route: "/integration",
    //   dashboard: "telephony",
    //   roles: ["admin"],
    // },
  ]
    .filter(
      (item) =>
        (item.dashboard === selectedDashboard &&
          item.roles.includes(userRole)) ||
        (!item.dashboard && item.roles.includes(userRole)) ||
        (item.subItems &&
          item.dashboard === selectedDashboard &&
          item.subItems.some(
            (sub) =>
              (!sub.roles || sub.roles.includes(userRole)) &&
              item.dashboard === selectedDashboard
          )) ||
        (item.subItems &&
          !item.dashboard &&
          item.roles.includes(userRole) &&
          item.subItems.some(
            (sub) =>
              !sub.roles || sub.roles.includes(userRole)
          ))
    )
    .map((item, index) => ({
      key: String(index + 1),
      icon: React.createElement(item.icon),
      label: item.label,
      route: item.route,
      subItems: item.subItems || null,
      count: item?.count ? parseInt(item?.count, 10) : 0,
      badge: item?.badge,
    }));

  useEffect(() => {
    const currentPath = location.pathname;

    const activeItem = items.find((item) => {
      if (item.subItems) {
        return item.subItems.some((subItem) => subItem.route === currentPath);
      }
      return item.route === currentPath;
    });

    if (activeItem) {
      if (activeItem.subItems) {
        const activeSubItem = activeItem.subItems.find(
          (subItem) => subItem.route === currentPath
        );
        setActiveKey(
          activeSubItem
            ? `${activeItem.key}-${activeSubItem.route}`
            : activeItem.key
        );
      } else {
        setActiveKey(activeItem.key);
      }
    }
  }, [location.pathname, items]);

  const handleMenuClick = (route) => {
    navigate(route);
  };

  const logoutLoad = useSelector((state) => {
    return state.AuthSlice?.logOutLoading || false;
  });

  const handleVisibilityChange = (isVisible) => {
    setIsTabActive(isVisible);
  };
  useEffect(() => {
    if (!isTabActive) {
      document.title = "VoxPro |🔴Tab Inactive";
    } else {
      document.title = "VoxPro";
    }
  }, [isTabActive]);

  useEffect(() => {
    const storedCollapsed = localStorage.getItem("collapsed");
    if (storedCollapsed !== null) {
      setCollapsed(JSON.parse(storedCollapsed));
    }
  }, []);
  // const handleLogout = () => {
  //   const userId = localStorage.getItem("userId");
  //   const email_id = localStorage.getItem("email_id");
  //   const agent_ext = localStorage.getItem("agent_ext");
  //   // dispatch(startLogOutUser());
  // };
  const handleLogout = () => {
    console.log("🔴 Logout button clicked!");

    // Simple logout - no form data needed, just token via headers
    const formData = {};
    dispatch(startLogOutUser(formData)).then((resultAction) => {
      console.log("📤 Logout action result:", resultAction);
      if (resultAction.meta.requestStatus === "fulfilled") {
        console.log("✅ Logout successful, clearing session and navigating to /");
        clearAllSessionData();
        navigate("/");
        window.location.reload();
      } else {
        // Force logout even if API fails
        console.log("❌ Logout API failed, forcing complete local logout");
        clearAllSessionData();
        navigate("/");
        window.location.reload();
      }
    }).catch((error) => {
      console.log("🚨 Logout error:", error);
      clearAllSessionData();
      navigate("/");
      window.location.reload();
    });
  };

  // Complete session cleanup function
  const clearAllSessionData = () => {
    console.log("🧹 Clearing all session data...");

    // Clear individual localStorage items
    const itemsToClear = [
      'token', 'refreshToken', 'email_id', 'userId', 'role', 'rabbitmq_id',
      'fname', 'lname', 'tenant_id', 'tenant_name', 'tenant_code', 'permissions',
      'waba_id', 'business_id', 'tenantId', 'agent_ext', 'timeSpent', 'collapsed',
      'theme', 'savedFlow'
    ];

    itemsToClear.forEach(item => {
      localStorage.removeItem(item);
      console.log(`🗑️ Removed: ${item}`);
    });

    // Clear all flow-related data (flow_* pattern)
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith('flow_')) {
        localStorage.removeItem(key);
        console.log(`🗑️ Removed flow data: ${key}`);
      }
    });

    // Clear all session storage
    sessionStorage.clear();
    console.log("🗑️ Cleared sessionStorage");

    // Clear any remaining localStorage (nuclear option)
    localStorage.clear();
    console.log("🗑️ Cleared all localStorage");
  };

  // Manual logout function for emergency cases
  const handleManualLogout = () => {
    console.log("🚨 Manual logout triggered");
    clearAllSessionData();
    navigate("/");
    window.location.reload();
  };
  useEffect(() => {
    const startTimer = () => {
      setTimerActive(true);
      const intervalId = setInterval(() => {
        setTimeSpent((prevTime) => prevTime + 1);
      }, 1000);
      return () => clearInterval(intervalId);
    };
    if (isTabActive) {
      const stopTimer = startTimer();
      return stopTimer;
    } else {
      setTimerActive(false);
      return () => {};
    }
  }, [isTabActive]);
  useEffect(() => {
    if (timerActive) {
      localStorage.setItem("timeSpent", timeSpent);
    }
  }, [timeSpent, timerActive]);
  const [isHovered, setIsHovered] = useState(false);
  const handleMouseEnter = () => {
    setIsHovered(true);
  };
  const handleMouseLeave = () => {
    setIsHovered(false);
  };
  useEffect(() => {
    const status = localStorage.getItem("check");
    const sub = localStorage.getItem("sub");
  }, [localStorage.getItem("check")]);
  useEffect(() => {
    if (localStorage.getItem("sub") === "InCall") {
      setCheck(false);
    }
  }, [localStorage.getItem("sub")]);
  const handleAvatarClick = (e) => {
    setProfileOpen(!profileOpen);
  };
  return (
    <>
      <style jsx global>{`
        /* Professional Meta-style Navigation */
        .meta-style-menu {
          background: #ffffff !important;
          border-bottom: 1px solid #e8e8e8 !important;
        }

        /* Main Menu Items */
        .meta-style-menu .ant-menu-item {
          padding: 16px 24px !important;
          height: auto !important;
          line-height: 1.4 !important;
          font-size: 14px !important;
          font-weight: 500 !important;
          color: #262626 !important;
          border-radius: 0 !important;
          margin: 0 !important;
          border-bottom: 3px solid transparent !important;
          transition: all 0.3s ease !important;
          position: relative !important;
        }

        .meta-style-menu .ant-menu-item:hover {
          background-color: #f5f5f5 !important;
          color: #1890ff !important;
          border-bottom: 3px solid #1890ff !important;
        }

        .meta-style-menu .ant-menu-item-selected {
          background-color: #ffffff !important;
          color: #1890ff !important;
          border-bottom: 3px solid #1890ff !important;
          font-weight: 600 !important;
        }

        /* SubMenu Styling */
        .meta-style-menu .ant-menu-submenu {
          border-bottom: 3px solid transparent !important;
        }

        .meta-style-menu .ant-menu-submenu-title {
          padding: 16px 24px !important;
          height: auto !important;
          line-height: 1.4 !important;
          font-size: 14px !important;
          font-weight: 500 !important;
          color: #262626 !important;
          border-radius: 0 !important;
          margin: 0 !important;
          transition: all 0.3s ease !important;
        }

        .meta-style-menu .ant-menu-submenu:hover .ant-menu-submenu-title {
          background-color: #f5f5f5 !important;
          color: #1890ff !important;
        }

        .meta-style-menu .ant-menu-submenu-open .ant-menu-submenu-title {
          background-color: #ffffff !important;
          color: #1890ff !important;
          border-bottom: 3px solid #1890ff !important;
          font-weight: 600 !important;
        }

        /* Dropdown Menu Styling */
        .meta-style-menu .ant-menu-submenu .ant-menu {
          background: #ffffff !important;
          border: 1px solid #e8e8e8 !important;
          border-radius: 8px !important;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1) !important;
          padding: 8px 0 !important;
          margin-top: 4px !important;
          min-width: 240px !important;
        }

        /* Sub-menu Items */
        .meta-style-menu .ant-menu-submenu .ant-menu-item {
          padding: 12px 16px 12px 40px !important;
          margin: 2px 8px !important;
          border-radius: 6px !important;
          font-size: 13px !important;
          font-weight: 400 !important;
          color: #595959 !important;
          border-bottom: none !important;
          height: auto !important;
          line-height: 1.4 !important;
          display: flex !important;
          align-items: center !important;
        }

        .meta-style-menu .ant-menu-submenu .ant-menu-item:hover {
          background-color: #f0f2f5 !important;
          color: #1890ff !important;
          border-bottom: none !important;
        }

        .meta-style-menu .ant-menu-submenu .ant-menu-item-selected {
          background-color: #e6f7ff !important;
          color: #1890ff !important;
          font-weight: 500 !important;
          border-bottom: none !important;
        }

        /* Icons */
        .meta-style-menu .ant-menu-item .anticon,
        .meta-style-menu .ant-menu-submenu-title .anticon {
          font-size: 16px !important;
          margin-right: 12px !important;
          color: inherit !important;
        }

        .meta-style-menu .ant-menu-submenu .ant-menu-item .anticon {
          font-size: 14px !important;
          margin-right: 8px !important;
          color: inherit !important;
          min-width: 14px !important;
        }

        /* Badge Styling */
        .meta-style-menu .ant-badge {
          margin-left: 8px !important;
        }

        .meta-style-menu .ant-badge-count {
          background-color: #ff4d4f !important;
          color: #ffffff !important;
          font-size: 11px !important;
          font-weight: 500 !important;
          min-width: 18px !important;
          height: 18px !important;
          line-height: 18px !important;
          border-radius: 9px !important;
          box-shadow: 0 0 0 1px #ffffff !important;
        }

        /* Remove default ant menu borders */
        .meta-style-menu .ant-menu-horizontal {
          border-bottom: none !important;
        }

        .meta-style-menu .ant-menu-horizontal > .ant-menu-item,
        .meta-style-menu .ant-menu-horizontal > .ant-menu-submenu {
          border-bottom: 3px solid transparent !important;
        }

        /* Active state */
        .meta-style-menu .ant-menu-horizontal > .ant-menu-item-selected,
        .meta-style-menu .ant-menu-horizontal > .ant-menu-submenu-selected {
          border-bottom: 3px solid #1890ff !important;
        }
      `}</style>
      <Spin spinning={logoutLoad} tip="Logging out, please wait...">
        <PageVisibility onChange={handleVisibilityChange}>
          <Layout>
            <Header
              style={{
                position: "sticky",
                top: 0,
                zIndex: 10,
                background: "#001529",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0 10px",
              }}
            >
              <div
                style={{
                  height: 15,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "20%",
                  marginTop: "6px",
                }}
                theme="dark"
              >
                <a
                  href="https://www.voxprosolutions.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {/* collapsed ? LogoCollapsed : LogoExpanded */}
                  <img
                    src={collapsed ? LogoCollapsed : LogoExpanded}
                    href="https://www.voxprosolutions.com/"
                    target="_blank"
                    alt="Logo"
                    style={{
                      height: "14px",
                      width: "100%",
                      transition: "height 0.3s ease",
                    }}
                  />
                </a>
                <Typography.Title
                  level={5}
                  style={{
                    color: "#fff",
                    margin: 0,
                    marginTop: "-8px",
                    fontSize: "15px",
                  }}
                >
                  What's App
                </Typography.Title>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: "15px",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginRight: "15px",
                }}
              >
                <Popover
                  content={
                    <Menu
                      style={{
                        padding: "20px",
                        position: "fixed",
                        top: 0,
                        right: 0,
                        // zIndex: 200,
                        // width: 300,
                        backgroundColor: "#ffffff",
                        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                        borderRadius: "8px",
                        transition:
                          "transform 0.3s ease-out, opacity 0.3s ease-out",
                        transform: profileOpen
                          ? "translateY(0)"
                          : "translateY(-10px)",
                        opacity: profileOpen ? 1 : 0,
                      }}
                    >
                      <Menu.Item
                        key="profile"
                        style={{
                          paddingBottom: "10px",
                          marginBottom: "10px",
                        }}
                        className="no-style"
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Avatar
                            src="/user-avatar.jpg"
                            size={35}
                            style={{
                              backgroundColor: "#007BFF",
                              color: "#fff",
                              fontWeight: "bold",
                              marginRight: "12px",
                              cursor: "pointer",
                            }}
                          >
                            {localStorage
                              .getItem("fname")
                              ?.charAt(0)
                              .toUpperCase()}
                          </Avatar>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <Typography.Title
                              level={5}
                              style={{
                                margin: 0,
                              }}
                            >
                              {localStorage.getItem("fname")}
                            </Typography.Title>
                            <Typography.Text
                              type="secondary"
                              style={{
                                marginTop: "-5px",
                              }}
                            >
                              {localStorage.getItem("email_id")}
                            </Typography.Text>
                          </div>
                        </div>
                      </Menu.Item>

                      <Divider style={{ margin: "8px 0" }} />
                      <Menu.Item
                        key="logout"
                        icon={<LogoutOutlined style={{ color: "#FF4D4F" }} />}
                        onClick={handleLogout}
                        style={{
                          fontSize: "14px",
                          fontWeight: 500,
                          transition: "background-color 0.2s ease",
                          cursor: "pointer",
                          pointerEvents: "auto",
                          zIndex: 1000
                        }}
                        className="no-style"
                      >
                        Logout
                      </Menu.Item>

                      <Menu.Item
                        key="manual-logout"
                        icon={<LogoutOutlined style={{ color: "#FF6B35" }} />}
                        onClick={handleManualLogout}
                        style={{
                          fontSize: "12px",
                          fontWeight: 400,
                          color: "#666",
                          transition: "background-color 0.2s ease",
                          cursor: "pointer",
                          pointerEvents: "auto",
                          zIndex: 1000
                        }}
                        className="no-style"
                      >
                        Force Logout
                      </Menu.Item>
                    </Menu>
                  }
                  title=""
                  open={profileOpen}
                  onOpenChange={handleAvatarClick}
                  trigger="click"
                  placement="topLeft"
                >
                  <Avatar
                    size={35}
                    style={{
                      backgroundColor: "#0000FF",
                      cursor: "pointer",
                      fontWeight: "bold",
                      transition: "top 0.3s ease-out, left 0.3s ease-out",
                    }}
                  >
                    {localStorage.getItem("fname")?.charAt(0).toUpperCase()}
                  </Avatar>
                </Popover>
              </div>
            </Header>
            <Header
              style={{
                position: "sticky",
                top: 30,
                zIndex: 30,
                width: "100%",
                background: "#fff",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                transition: "all 0.3s ease",
                padding: 0,
                margin: 0,
              }}
            >
              <Menu
                mode="horizontal"
                selectedKeys={[activeKey]}
                style={{
                  flexGrow: 1,
                  width: "100%",
                  justifyContent: "center",
                  border: "1px solid lightgray",
                }}
                className="meta-style-menu"
              >
                {items.map((item) =>
                  item.subItems ? (
                    <Menu.SubMenu
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                      key={item.key}
                      style={{
                        borderBottom:
                          !isHovered && activeKey.includes(item.key)
                            ? "2px solid #1890ff"
                            : "none",
                      }}
                      title={
                        <div>
                          <span style={{ marginRight: "5px" }}>
                            {item.icon}
                          </span>
                          <Badge
                            count={item.count}
                            offset={[2, -1]}
                            style={{
                              backgroundColor: "#ff6347",
                              fontWeight: "bold",
                              fontSize: "10px",
                              height: "16px",
                              width: "16px",
                              lineHeight: "16px",
                            }}
                          >
                            <span>{item.label}</span>
                          </Badge>
                        </div>
                      }
                    >
                      {item?.subItems?.map((subItem, subIndex) => (
                        <Menu.Item
                          key={`${item.key}-${subIndex}`}
                          icon={
                            <>
                              <Badge
                                count={subItem.count}
                                offset={[-4, -3]}
                                style={{
                                  backgroundColor: "#ff6347",
                                  fontWeight: "bold",
                                  fontSize: "10px",
                                  height: "16px",
                                  width: "16px",
                                  lineHeight: "16px",
                                }}
                              >
                                <span style={{ marginRight: "5px" }}>
                                  {subItem.icon}
                                </span>
                              </Badge>
                            </>
                          }
                          onClick={() => handleMenuClick(subItem.route)}
                          style={{
                            color:
                              activeKey === `${item.key}-${subItem.route}`
                                ? "#fff"
                                : "inherit",
                            backgroundColor:
                              activeKey === `${item.key}-${subItem.route}`
                                ? "#1890ff"
                                : "inherit",
                          }}
                        >
                          <Space>{subItem.label}</Space>
                        </Menu.Item>
                      ))}
                    </Menu.SubMenu>
                  ) : (
                    <Menu.Item
                      key={item.key}
                      icon={
                        <>
                          {item.badge ? (
                            <Badge
                              showZero
                              count={item.count}
                              offset={[-4, -3]}
                              overflowCount={9999}
                              style={{
                                backgroundColor: "#ff6347",
                                fontWeight: "bold",
                                fontSize: "10px",
                                height: "16px",
                                // width: "16px",
                                lineHeight: "16px",
                              }}
                            >
                              <span style={{ marginRight: "5px" }}>
                                {item.icon}
                              </span>
                            </Badge>
                          ) : (
                            <Badge
                              offset={[2, -1]}
                              overflowCount={9999}
                              style={{
                                backgroundColor: "#ff6347",
                                fontWeight: "bold",
                                fontSize: "10px",
                                height: "16px",
                                // width: "16px",
                                lineHeight: "16px",
                              }}
                            >
                              <span style={{ marginRight: "5px" }}>
                                {item.icon}
                              </span>
                            </Badge>
                          )}
                        </>
                      }
                      onClick={() => handleMenuClick(item.route)}
                    >
                      {item.label}
                    </Menu.Item>
                  )
                )}
              </Menu>
            </Header>
            <Content
              style={{
                minHeight: `calc(100vh - ${userRole === "agent" ? 130 : 80}px)`,
                maxHeight: `calc(100vh - ${userRole === "agent" ? 130 : 80}px)`,
                background: "#f0f2f5",
                overflowY: "auto",
                // padding: "10px",
              }}
            >
              <Outlet />
            </Content>
            {/* <Footer
              style={{
                position: "fixed",
                bottom: 0,
                left: 0,
                right: 0,
                background: "#fff",
                color: "#fff",
                textAlign: "center",
                padding: "0px 4px",
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                maxHeight: "30px",
                lineHeight: "normal",
                borderColor: "#000",
                footerBg: "#000",
                boxShadow: "0px -2px 7px rgba(0, 0, 0, 0.2)",
                zIndex: 9999,
              }}
            >
              <Flex
                style={{
                  display: "flex",
                }}
              >
                {userRole === "agent" && (
                  <>
                    <PhoneOutlined />
                    <Tag style={{ color: "#000" }}>
                      #{localStorage.getItem("agent_ext")}
                    </Tag>
                    <Tag>
                      <Typography.Text style={{ color: "blue" }}>
                        <b>
                          {Math.floor(timeSpent / 3600)}:
                          {Math.floor((timeSpent % 3600) / 60)
                            .toString()
                            .padStart(2, "0")}
                          :{(timeSpent % 60).toString().padStart(2, "0")}
                        </b>
                      </Typography.Text>
                    </Tag>
                  </>
                )}
              </Flex>
            </Footer> */}
          </Layout>
        </PageVisibility>
      </Spin>
    </>
  );
};
export default SideBar;
