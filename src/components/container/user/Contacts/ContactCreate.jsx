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
  Space,
} from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import {
  StyledButton,
  StyledInput,
  StyledLoginButton,
} from "../../../common/styles/GlobalStyles";
import { FaPlus, FaList, FaTh } from "react-icons/fa";
import { capitalizeFirstLetter } from "../../../common/caps/Caps";
import {
  EllipsisOutlined,
  SettingOutlined,
  ExperimentOutlined,
  CopyOutlined,
  DeleteOutlined,
  EditFilled,
} from "@ant-design/icons";
import Status from "../../../common/pages/Status";
import ContactList from "./ContactList";
import ContactListUpload from "./ImportContactList";
import EmptyPage from "../../../common/pages/Empty";
import { FaFileUpload } from "react-icons/fa";
import { FcDeleteDatabase } from "react-icons/fc";
const { Title, Text } = Typography;

const ContactCreate = () => {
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
        <EditFilled style={{ marginRight: 8, color: "#1864ab" }} />
        <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
          Edit
        </Typography.Text>
      </Menu.Item>
    </Menu>
  );
  const items = [
    {
      key: "1",
      label: "Contact List",
      children: (
        <Row gutter={[16, 16]}>
          <>
            <ContactList notificationMenu={notificationMenu} />
          </>
        </Row>
      ),
    },
    {
      key: "2",
      label: "Export history",
      children: <EmptyPage />,
    },
    {
      key: "3",
      label: "Import History",
      children: <EmptyPage />,
    },
  ];
  return (
    <>
      <Card>
        <Row>
          <Col
            span={12}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "start",
            }}
          >
            <div>
              <Typography.Title level={2}>
                {capitalizeFirstLetter("Contacts")}
              </Typography.Title>
            </div>
          </Col>
          <Col
            span={12}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "end",
              textAlign: "right",
            }}
          >
            <Space>
              <StyledLoginButton
                icon={<FaPlus />}
                style={{
                  width: "100%",
                  marginRight: "10px",
                  height: "35px",
                }}
                onClick={() => setOpen(true)}
              >
                Import Contact List
              </StyledLoginButton>
              <StyledLoginButton
                type="primary"
                onClick={() => {
                  navigate("/contactsDeletedList");
                }}
                style={{ width: "100%", height: "35px" }}
                icon={<FcDeleteDatabase />}
              >
                Deleted List
              </StyledLoginButton>
            </Space>
          </Col>
        </Row>
      </Card>
      <Row gutter={[16, 16]} style={{ margin: "10px" }}>
        <Divider style={{ border: "1px solid gray", margin: "0px" }} />
        <Col span={24}>
          <Tabs defaultActiveKey="1" items={items} className="custom-tabs" />
        </Col>
      </Row>
      <AntdModal
        open={open}
        onCancel={onClose}
        width={900}
        centered
        footer={null}
        closable={false}
        title={
          // <Space>
          //   <FaFileUpload style={{ fontSize: "15px" }} />
          //   <Title style={{ fontSize: "20px" }}>Upload Contact List</Title>
          // </Space>
          <Row
            justify="space-between"
            align="middle"
            style={{
              width: "100%",
              padding: 10,
              backgroundColor: "#087f5b",
              marginBottom: 5,
            }}
          >
            <Space>
              <FaFileUpload style={{ fontSize: "20px", color: "#fff" }} />
              <Typography.Title
                level={4}
                style={{
                  fontWeight: "500",
                  margin: 0,
                  color: "#fff",
                  fontSize: "16px",
                }}
              >
                Upload Contact List
              </Typography.Title>
            </Space>
          </Row>
        }
      >
        <Row
          className="thin-scrollbar"
          style={{
            maxHeight: "65svh",
            overflowY: "auto",
            overflowX: "hidden",
            color: "#fff",
            padding: "20px",
          }}
        >
          <Col span={24}>
            <ContactListUpload onClose={onClose} />
          </Col>
        </Row>
      </AntdModal>
    </>
  );
};
export default ContactCreate;
