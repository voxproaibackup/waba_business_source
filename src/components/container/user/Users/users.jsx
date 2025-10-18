import React, { useState } from "react";
import {
  Avatar,
  Card,
  Typography,
  Row,
  Col,
  Divider,
  Modal as AntdModal,
  Form,
  Menu,
  Dropdown,
  Flex,
  Tabs,
  Result,
  Button,
} from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import { StyledButton, StyledInput } from "../../../common/styles/GlobalStyles";
import { FaPlus, FaList, FaTh } from "react-icons/fa";
import { capitalizeFirstLetter } from "../../../common/caps/Caps";
import EmptyPage from "../../../common/pages/Empty";
import {
  EllipsisOutlined,
  SettingOutlined,
  ExperimentOutlined,
  CopyOutlined,
  DeleteOutlined,
  SmileOutlined,
} from "@ant-design/icons";
import Status from "../../../common/pages/Status";
import UsersList from "./UsersList";
import ContactListUpload from "./ImportContactList";
import styled from "styled-components";

const { Title, Text } = Typography;

// Styled Components
const ModernContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
`;

const ModernCard = styled(Card)`
  border-radius: 20px;
  border: none;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 35px 60px rgba(0, 0, 0, 0.2);
  }

  .ant-card-body {
    padding: 30px;
  }
`;

const ModernButton = styled(StyledButton)`
  border-radius: 15px;
  border: none;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-weight: 600;
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 25px rgba(102, 126, 234, 0.4);
    background: linear-gradient(135deg, #5a6fd8 0%, #6b4190 100%);
  }

  &:active {
    transform: translateY(0);
  }
`;

const HeaderSection = styled.div`
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 30px;
  margin-bottom: 30px;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);

  .title {
    color: white;
    font-size: 28px;
    font-weight: bold;
    margin-bottom: 10px;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  }

  .subtitle {
    color: rgba(255, 255, 255, 0.9);
    font-size: 16px;
  }
`;

const ModernTabs = styled(Tabs)`
  .ant-tabs-nav {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 15px;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    margin-bottom: 20px;
    padding: 10px;
  }

  .ant-tabs-tab {
    border-radius: 10px;
    transition: all 0.3s ease;
    font-weight: 600;
    color: #667eea;
    
    &:hover {
      background: rgba(102, 126, 234, 0.1);
    }
  }

  .ant-tabs-tab-active {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white !important;
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    
    .ant-tabs-tab-btn {
      color: white !important;
    }
  }

  .ant-tabs-content-holder {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 15px;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    padding: 20px;
  }
`;

const ModernModal = styled(AntdModal)`
  .ant-modal-content {
    border-radius: 20px;
    border: none;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
  }

  .ant-modal-header {
    border-radius: 20px 20px 0 0;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    
    .ant-modal-title {
      color: white;
      font-weight: 600;
    }
  }

  .ant-modal-close {
    color: white;
    
    &:hover {
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
    }
  }
`;

const Users = () => {
  const [view, setView] = useState("grid");
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const onClose = () => {
    setOpen(false);
  };
  const notificationMenu = (
    <Menu style={{ width: 200, padding: 20, backgroundColor: "#f5f5f5" }}>
      <Menu.Item
        style={{
          display: "flex",
          alignItems: "center",
          fontWeight: "bold",
          justifyContent: "start",
        }}
      >
        <SettingOutlined style={{ marginRight: 8 }} />
        <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
          Configure
        </Typography.Text>
      </Menu.Item>
      <Menu.Item
        style={{
          display: "flex",
          alignItems: "center",
          fontWeight: "bold",
          justifyContent: "start",
        }}
      >
        <ExperimentOutlined style={{ marginRight: 8 }} />
        <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
          Test
        </Typography.Text>
      </Menu.Item>
      <Menu.Item
        style={{
          display: "flex",
          alignItems: "center",
          fontWeight: "bold",
          justifyContent: "start",
        }}
      >
        <CopyOutlined style={{ marginRight: 8 }} />
        <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
          Duplicate
        </Typography.Text>
      </Menu.Item>
      <Menu.Item
        style={{
          display: "flex",
          alignItems: "center",
          fontWeight: "bold",
          color: "red",
          justifyContent: "start",
        }}
      >
        <DeleteOutlined style={{ marginRight: 8 }} />
        <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
          Delete
        </Typography.Text>
      </Menu.Item>
    </Menu>
  );
  const items = [
    {
      key: "1",
      label: "Users List",
      children: (
        <Row gutter={[16, 16]}>
          <>
            <UsersList notificationMenu={notificationMenu} />
          </>
        </Row>
      ),
    },
    {
      key: "2",
      label: "Segments",
      children: <EmptyPage />,
    },
    {
      key: "3",
      label: "Export History",
      children: <EmptyPage />,
    },
  ];
  return (
    <ModernContainer>
      <HeaderSection>
        <div className="title">👥 User Management</div>
        <div className="subtitle">Manage users, contacts, and segments with ease</div>
      </HeaderSection>
      
      <ModernTabs defaultActiveKey="1" items={items} />
      
      <ModernModal
        open={open}
        onCancel={onClose}
        width={700}
        centered
        footer={null}
        title="📤 Upload Contact List"
      >
        <Row style={{ maxHeight: "60vh", overflowY: "auto", padding: "20px" }}>
          <Col span={24}>
            <ContactListUpload />
          </Col>
        </Row>
      </ModernModal>
    </ModernContainer>
  );
};

export default Users;
