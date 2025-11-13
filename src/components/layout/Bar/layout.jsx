import React, { useState, useEffect } from "react";
import { LogoutOutlined, SettingOutlined } from "@ant-design/icons";
import {
  Layout,
  theme,
  Typography,
  Divider,
  Avatar,
  Dropdown,
  List,
  Badge,
  Flex,
} from "antd";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import PageVisibility from "react-page-visibility";
const { Header, Content, Footer, Sider } = Layout;
import PasswordSettings from "../../container/userauth/passwordSettings.jsx/passwordSettings";
import { IoIosNotifications } from "react-icons/io";
import { EditOutlined } from "@ant-design/icons";
import { startLogOutUser } from "../../../actions/Userauth/signIn";
import { MdFeaturedPlayList } from "react-icons/md";
import { FaRobot, FaEnvelope, FaUsers, FaBullhorn } from "react-icons/fa";
import { BsFillFileSlidesFill } from "react-icons/bs";
import { VscFileMedia } from "react-icons/vsc";
import { useDispatch } from "react-redux";
import { CustomMenu } from "../../common/styles/GlobalStyles";
// REMOVED: RabbitMQ - Using WebSocket instead
// import Rabbit from "../../container/RabitMq/RabitMq";
import companyLogo from "../../../assets/voxpro.ico";
import { setMenuItemsData } from "../../../actions/MenuItems/MenuItem";
const Bar = () => {
  const [items, setItems] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const [collapsed, setCollapsed] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [passwordSettings, setPasswordSettings] = useState(false);
  const [isTabActive, setIsTabActive] = useState(true);
  const siderStyle = {
    overflow: items.length > 10 ? "auto" : "hidden",
    height: "100vh",
    position: "fixed",
    insetInlineStart: 0,
    top: 0,
    bottom: 0,
    scrollbarWidth: "thin",
    background: "#fff",
    borderRight: "1px solid lightgray",
  };
  let location = useLocation();
  const handleVisibilityChange = (isVisible) => {
    setIsTabActive(isVisible);
  };
  const menuItem = [
    // {
    //   icon: FaRobot,
    //   label: "Bot Creation",
    //   route: "/botcreation",
    // },
    {
      label: "Messages",
      route: "/app/whatsapp",
    },
    // COMMENTED OUT - Hiding from agent view
    // {
    //   label: "MediaLibrary",
    //   route: "/manageMediaLibrary",
    // },
    // {
    //   label: "TemplateMediaLibrary",
    //   route: "/manageTemplateMediaLibrary",
    // },
    // {
    //   label: "Users",
    //   route: "/users",
    //   subItems: [
    //     { route: "/contacts", label: "Contacts" },
    //     { route: "/users", label: "Users" },
    //   ],
    // },
    // {
    //   label: "Marketing Campaigns",
    //   route: "#",
    //   subItems: [
    //     { route: "/templatelist", label: "Manage Templates" },
    //     { route: "/scheduledBroadCast", label: " BroadCast" },
    //     { route: "/broadCastHistory", label: "BroadCast History" },
    //   ],
    // },
  ];

  useEffect(() => {
    const menuItems = [
      // {
      //   icon: FaRobot,
      //   label: "Bot Creation",
      //   route: "/botcreation",
      // },
      {
        icon: FaEnvelope,
        label: "Messages",
        route: "/app/whatsapp",
      },
      // COMMENTED OUT - Hiding from agent view
      // {
      //   icon: BsFillFileSlidesFill,
      //   label: "MediaLibrary",
      //   route: "/manageMediaLibrary",
      // },
      // {
      //   icon: VscFileMedia,
      //   label: "TemplateMediaLibrary",
      //   route: "/manageTemplateMediaLibrary",
      // },
      // {
      //   icon: FaUsers,
      //   label: "Users",
      //   route: "/users",
      //   subItems: [
      //     { route: "/contacts", label: "Contacts" },
      //     { route: "/users", label: "Users" },
      //     { route: "/userRolesList", label: "UserRoles" },
      //   ],
      // },
      // {
      //   icon: FaBullhorn,
      //   label: "Marketing Campaigns",
      //   route: "#",
      //   subItems: [
      //     { route: "/templatelist", label: "Manage Templates" },
      //     { route: "/scheduledBroadCast", label: " BroadCast" },
      //     { route: "/broadCastHistory", label: "BroadCast History" },
      //   ],
      // },
    ];
    setItems(
      menuItems.map((item) => ({
        key: item.route || "#",
        icon: <item.icon size={20} />,
        label: item.label,
        children: item.subItems
          ? item.subItems.map((subItem) => ({
              key: subItem.route,
              label: subItem.label,
            }))
          : undefined,
      }))
    );
    dispatch(setMenuItemsData(menuItem));
  }, []);
  const main_MenuItems = [
    {
      key: 1,
      icon: "AppstoreOutlined",
      label: "Telephony Dashboard",
      route: "/teldashboard",
      dashboard: "telephony",
      roles: ["admin"],
    },
    {
      key: 2,
      icon: "AppstoreOutlined",
      label: "Project Dashboard",
      route: "/dashboard",
      dashboard: "project",
      roles: ["admin"],
    },
    {
      key: 3,
      icon: "AppstoreOutlined",
      label: "Agent DashBoard",
      route: "/agentdashboard",
      roles: ["agent", "team_lead"],
    },
    {
      key: 4,
      icon: "UserOutlined",
      label: "Client Data Form",
      route: "/agent",
      roles: ["agent", "team_lead"],
    },
    {
      key: 5,
      icon: "ContainerOutlined",
      label: " Manage Leads",
      route: "/leads",
      dashboard: "telephony",
      roles: ["admin", "agent", "team_lead"],
    },
    {
      key: 6,
      icon: "AliyunOutlined",
      label: "Leads Funnel",
      route: "/LeadsFunnel",
      dashboard: "telephony",
      roles: ["admin", "agent", "team_lead"],
    },
  ];

  useEffect(() => {
    if (!isTabActive) {
      document.title = "VoxPro |🔴Tab Inactive";
    } else {
      document.title = "VoxPro";
    }
  }, [isTabActive]);

  useEffect(() => {
    setCollapsed(localStorage.getItem("collapsed"));
  }, [location.pathname]);

  const handleAvatarClick = (e) => {
    setAnchorEl(e.currentTarget);
    setProfileOpen(!profileOpen);
  };
  const handleMenuClose = () => {
    setProfileOpen(false);
  };
  const handleLogout = async () => {
    try {
      console.log('🔄 Starting logout process...');

      // Call Redux logout action
      await dispatch(startLogOutUser({}));
      console.log('✅ Redux logout completed');

      // Clear sessionStorage for additional cleanup
      sessionStorage.clear();

      // Navigate to login page
      navigate("/");
      console.log('✅ Navigation to login completed');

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
  };
  const handleSettingsClick = () => {
    console.log("Settings clicked");
  };
  const currentPath = location.pathname;
  const activeItem = items.find((item) => currentPath.startsWith(item.route));
  const scrollable = items.length > 10;
  const handleDrawOpen = () => {
    setCollapsed(!collapsed);
    localStorage.setItem("collapsed", collapsed);
  };
  const handleAccountSettingsClick = () => {
    navigate("/account-setting");
  };
  const handleMenuClick = (e) => {
    navigate(e.key);
  };

  const fname = localStorage.getItem("fname");
  const email = localStorage.getItem("email_id");

  const menu = (
    <div
      style={{
        padding: "10px",
        width: 300,
        backgroundColor: "#fff",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        borderRadius: "8px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "10px",
        }}
      >
        <Avatar
          src="/user-avatar.jpg"
          size={"large"}
          style={{
            backgroundColor: "#ac8460",
            color: "#fff",
            fontWeight: "bold",
            marginRight: "12px",
          }}
        >
          {fname && fname.charAt(0).toUpperCase()}
        </Avatar>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Typography.Title level={5} style={{ margin: 0 }}>
            {fname}
          </Typography.Title>
          <Typography.Text type="secondary" style={{ marginTop: "-5px" }}>
            {email}
          </Typography.Text>
        </div>
      </div>
      <Divider style={{ margin: "8px 0" }} />
      <List
        itemLayout="horizontal"
        dataSource={[
          {
            key: "account-settings",
            icon: (
              <Avatar
                style={{
                  backgroundColor: "#f8e4d6",
                  color: "#e08955",
                }}
                size={35}
              >
                <SettingOutlined />
              </Avatar>
            ),
            text: "Account Settings",
            onClick: handleAccountSettingsClick,
          },
          // {
          //   key: "password",
          //   icon: (
          //     <Avatar
          //       style={{
          //         backgroundColor: "#eed2b5",
          //         color: "#672901",
          //       }}
          //       size={35}
          //     >
          //       <KeyOutlined />
          //     </Avatar>
          //   ),
          //   text: "Password Settings",
          //   onClick: () => setPasswordSettings(true),
          // },
          {
            key: "logout",
            icon: (
              <Avatar
                style={{
                  backgroundColor: "#ffdadb",
                  color: "#FF4D4F",
                }}
                size={35}
              >
                <LogoutOutlined />
              </Avatar>
            ),
            text: "Logout",
            onClick: handleLogout,
          },
        ]}
        renderItem={(item) => (
          <List.Item
            key={item.key}
            onClick={item.onClick}
            style={{
              cursor: "pointer",
              padding: "12px 15px",
              fontSize: "14px",
              fontWeight: 500,
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            {item.icon} {item.text}
          </List.Item>
        )}
      />
    </div>
  );
  const [notificationCount, setNotificationCount] = useState(0);
  const [shake, setShake] = useState(false);
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setNotificationCount((prevCount) => prevCount + 1);
  //   }, 3000);
  //   return () => clearInterval(interval);
  // }, []);

  useEffect(() => {
    if (notificationCount > 0) {
      setShake(true);
      const timer = setTimeout(() => setShake(false), 500);
      return () => clearTimeout(timer);
    }
  }, [notificationCount]);

  const shakeStyle = {
    display: "inline-block",
    animation: shake ? "shake 0.5s" : "none",
  };

  return (
    <>
      <PageVisibility onChange={handleVisibilityChange}>
        <React.Fragment>
          <Layout>
            <Sider style={siderStyle} collapsed={true}>
              <div
                style={{
                  height: 64,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                theme="dark"
              >
                <img
                  src={companyLogo}
                  alt="Logo"
                  style={{
                    height: "30px",
                    width: "50%",
                    transition: "height 0.3s ease",
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "space-between",
                  height: "85vh",
                }}
              >
                <CustomMenu
                  mode="inline"
                  defaultSelectedKeys={["/whatsapp"]}
                  style={{
                    borderRight: 0,
                    width: "75px",
                  }}
                  items={items.map((item) => ({
                    ...item,
                    icon: (
                      <div
                        style={{
                          background: "#EEEEEE",
                          borderRadius: "50%",
                          padding: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "35px",
                          height: "35px",
                          marginLeft: "-10px",
                        }}
                      >
                        {item.icon}
                      </div>
                    ),
                  }))}
                  onClick={handleMenuClick}
                />
                {/* <Flex
                  style={{
                    marginTop: 200,
                  }}
                >
                  <Badge
                    count={notificationCount}
                    overflowCount={999}
                    style={{
                      backgroundColor: "rgb(16, 70, 47) ",
                      borderColor: "rgb(16, 70, 47) ",
                    }}
                  >
                    <div style={shakeStyle}>
                      <IoIosNotifications
                        style={{
                          fontSize: "30px",
                        }}
                      />
                    </div>
                  </Badge>
                </Flex> */}
                <Dropdown
                  popupRender={() => menu}
                  trigger={["hover"]}
                  placement="bottomRight"
                >
                  {/* <Tooltip title="Account Settings"> */}

                  <Avatar
                    size={45}
                    style={{
                      backgroundColor: "#EEEEEE",
                      border: "1px solid lightgray",
                      cursor: "pointer",
                      fontWeight: "bold",
                      color: "black",
                    }}
                  >
                    {fname && fname.charAt(0).toUpperCase()}
                  </Avatar>

                  {/* </Tooltip> */}
                </Dropdown>
              </div>
            </Sider>
            <Content
              style={{
                overflow: currentPath == "/app/whatsapp" ? "hidden" : "auto",
                marginLeft: 80,
                height: "100vh",
                //backgroundColor: "#fff",
                backgroundColor: "#f1f3f5",
              }}
            >
              <div
                style={{
                  textAlign: currentPath == "/app/whatsapp" ? "left" : "center",
                  background: currentPath == "/app/whatsapp" ? "transparent" : colorBgContainer,
                  borderRadius: currentPath == "/app/whatsapp" ? 0 : borderRadiusLG,
                  backgroundColor: currentPath == "/app/whatsapp" ? "transparent" : "#f1f3f5",
                  padding: currentPath == "/app/whatsapp" ? "0px" : "20px",
                  height: currentPath == "/app/whatsapp" ? "100vh" : "auto",
                  overflow: currentPath == "/app/whatsapp" ? "hidden" : "visible",
                }}
                onClick={() => setProfileOpen(false)}
              >
                <Outlet />
              </div>
            </Content>
          </Layout>
          <PasswordSettings
            open={passwordSettings}
            onClose={() => {
              setPasswordSettings(false);
            }}
          />
        </React.Fragment>
      </PageVisibility>
      {/* REMOVED: RabbitMQ - Using WebSocket for real-time updates */}
    </>
  );
};
export default Bar;
