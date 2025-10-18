import React, { useState, useEffect } from "react";
import {
  Layout,
  Menu,
  Avatar,
  Card,
  Input,
  Button,
  Row,
  Col,
  Tabs,
  Form,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  AccountBookFilled,
  SafetyCertificateOutlined,
  LogoutOutlined,
  EditOutlined,
  MailOutlined,
  TeamOutlined,
  ArrowLeftOutlined,
  FileImageOutlined,
  PauseCircleOutlined,
  PlusCircleOutlined,
  SettingFilled,
  FormOutlined,
} from "@ant-design/icons";
import { SiRemark } from "react-icons/si";
import { TbMessageCirclePlus } from "react-icons/tb";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
const url = import.meta.env.VITE_API_URL;
import Profile from "./profile/Profile";
import AccountDetails from "./accountdetails/AccountDetails";
import TeamMembers from "./teammembers/TeamMembers";
import ThemeToggle from "./themetoggle/ThemeToggle";
import QuickReplay from "./quickReplay/QuickReplay";
import Remarks from "./Remarks/Remarks";
import styled from "styled-components";

const { Content, Sider } = Layout;
import { StyledButton } from "../../common/styles/GlobalStyles";
import { startLogOutUser } from "../../../actions/Userauth/signIn";

// Styled Components - Theme-aware
const ModernContainer = styled.div`
  min-height: 100vh;
  background: var(--background);
  padding: 20px;
`;

const ModernLayout = styled(Layout)`
  background: var(--card-bg);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid var(--border);
`;

const ModernSider = styled(Sider)`
  .ant-layout-sider-children {
    background: var(--card-bg);
    border-right: 1px solid var(--border);
  }

  .ant-menu {
    background: var(--card-bg);
    border: none;
    padding: 15px;
  }

  .ant-menu-item {
    border-radius: 8px;
    margin: 6px 0;
    transition: all 0.2s ease;
    border: none;
    color: var(--text-primary);

    &:hover {
      background: var(--primary);
      color: white !important;

      .ant-avatar {
        box-shadow: 0 2px 8px rgba(37, 211, 102, 0.3);
      }
    }

    &.ant-menu-item-selected {
      background: var(--primary);
      color: white !important;

      .ant-avatar {
        box-shadow: 0 2px 8px rgba(37, 211, 102, 0.3);
      }
    }
  }
`;

const ModernContent = styled(Content)`
  background: var(--background);
  padding: 24px;
`;

const ModernCard = styled(Card)`
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--card-bg);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

  .ant-card-head {
    border-bottom: 1px solid var(--border);
    background: var(--card-bg);

    .ant-card-head-title {
      color: var(--text-primary);
      font-size: 18px;
      font-weight: 600;
    }
  }

  .ant-card-body {
    background: var(--card-bg);
    color: var(--text-primary);
  }
`;

const ModernTabs = styled(Tabs)`
  .ant-tabs-nav {
    margin-bottom: 20px;
  }

  .ant-tabs-tab {
    border-radius: 6px;
    transition: all 0.2s ease;
    font-weight: 500;
    color: var(--text-secondary);

    &:hover {
      background: rgba(37, 211, 102, 0.1);
      color: var(--primary);
    }
  }

  .ant-tabs-tab-active {
    background: var(--primary) !important;
    color: white !important;

    .ant-tabs-tab-btn {
      color: white !important;
    }
  }

  .ant-tabs-ink-bar {
    display: none;
  }
`;

const ModernButton = styled(StyledButton)`
  border-radius: 8px;
  border: none;
  background: var(--primary);
  color: white;
  font-weight: 500;
  transition: all 0.2s ease;

  &:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }
`;

const BackButton = styled(ModernButton)`
  background: var(--text-secondary);
  margin-bottom: 16px;

  &:hover {
    background: var(--text-primary);
  }
`;

const AccountSetting = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [selectedTab, setSelectedTab] = useState("1");
  const [activeMenuKey, setActiveMenuKey] = useState("1");

  const email_id = localStorage.getItem("email_id");

  const handleTabChange = (key) => {
    setSelectedTab(key);
    setActiveMenuKey(key);
  };

  const handleMenuClick = ({ key }) => {
    setSelectedTab(key);
    setActiveMenuKey(key);
  };

  const role = localStorage.getItem("role");

  const handleLogout = () => {
    const formData = {
      email_id: localStorage.getItem("email_id"),
      userId: localStorage.getItem("userId"),
    };
    dispatch(startLogOutUser(formData)).then((resultAction) => {
      if (resultAction.meta.requestStatus === "fulfilled") {
        window.location.reload();
      }
    });
  };

  const menuItems = [
    {
      key: "1",
      icon: (
        <Avatar
          size={30}
          icon={<UserOutlined />}
          style={{ backgroundColor: "#52C41A" }}
        />
      ),
      label: "👤 Profile Setting",
    },
    ...(localStorage.getItem("role") === "admin"
      ? [
          {
            key: "2",
            icon: (
              <Avatar
                size={30}
                icon={<AccountBookFilled />}
                style={{ backgroundColor: "#1890FF" }}
              />
            ),
            label: "📊 Account Details",
          },
          {
            key: "3",
            icon: (
              <Avatar
                size={30}
                icon={<TeamOutlined />}
                style={{ backgroundColor: "#007BFF" }}
              />
            ),
            label: "👥 Team Members",
          },
        ]
      : []),
    {
      key: "4",
      icon: (
        <Avatar
          size={30}
          icon={<FileImageOutlined />}
          style={{ backgroundColor: "#FA8C16" }}
        />
      ),
      label: "🎨 Theme Setting",
    },
    {
      key: "5",
      icon: (
        <Avatar
          size={30}
          icon={<TbMessageCirclePlus />}
          style={{ backgroundColor: "#13C2C2" }}
        />
      ),
      label: "⚡ Quick Replay",
    },
    {
      key: "6",
      icon: (
        <Avatar
          size={30}
          icon={<SiRemark />}
          style={{ backgroundColor: "#722ED1" }}
        />
      ),
      label: "📝 Remarks",
    },
    {
      key: "logout",
      icon: (
        <Avatar
          size={30}
          icon={<LogoutOutlined />}
          style={{ backgroundColor: "#FF4D4F" }}
        />
      ),
      label: "🚪 Logout",
      onClick: handleLogout,
    },
  ];

  return (
    <ModernContainer>
      <ModernLayout>
        <ModernSider width={280}>
          <Menu
            mode="inline"
            selectedKeys={[activeMenuKey]}
            onClick={handleMenuClick}
            items={menuItems}
          />
        </ModernSider>
        
        <ModernContent>
          <BackButton
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate(-1)}
          >
            ← Go Back
          </BackButton>
          
          <ModernCard title="⚙️ Account Settings">
            <ModernTabs
              activeKey={selectedTab}
              onChange={handleTabChange}
              items={[
                {
                  key: "1",
                  label: "👤 Profile",
                  children: <Profile />,
                },
                ...(localStorage.getItem("role") === "admin"
                  ? [
                      {
                        key: "2",
                        label: "📊 Account",
                        children: <AccountDetails />,
                      },
                      {
                        key: "3",
                        label: "👥 Team",
                        children: <TeamMembers />,
                      },
                    ]
                  : []),
                {
                  key: "4",
                  label: "🎨 Theme",
                  children: <ThemeToggle />,
                },
                {
                  key: "5",
                  label: "⚡ Quick Reply",
                  children: selectedTab === "5" ? <QuickReplay /> : null,
                },
                {
                  key: "6",
                  label: "📝 Remarks",
                  children: selectedTab === "6" ? <Remarks /> : null,
                },
              ]}
            />
          </ModernCard>
        </ModernContent>
      </ModernLayout>
    </ModernContainer>
  );
};

export default AccountSetting;
