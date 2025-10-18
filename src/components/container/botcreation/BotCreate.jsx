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
} from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import { StyledButton, StyledInput } from "../../common/styles/GlobalStyles";
import { FaPlus, FaList, FaTh } from "react-icons/fa";
import { capitalizeFirstLetter } from "../../common/caps/Caps";
import {
  EllipsisOutlined,
  SettingOutlined,
  ExperimentOutlined,
  CopyOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

import BotList from "./BotList";

const { Title, Text } = Typography;

const BotCreate = () => {
  const [view, setView] = useState("grid");
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleBotClick = (botId) => {
    navigate(`/whatsapp`);
  };

  const onClose = () => {
    setOpen(false);
  };

  const onBotCreate = async (values) => {
    try {
      const botData = {
        name: values.bot_name,
        description: `Bot created by ${localStorage.getItem("fname")}`,
        status: 'draft',
        created_by: localStorage.getItem("userId") || localStorage.getItem("id"),
        tenant_id: localStorage.getItem("tenantId"),
        configuration: {
          welcome_message: `Hello! I'm ${values.bot_name}, how can I help you today?`,
          fallback_message: "I didn't understand that. Could you please rephrase?",
          language: 'en',
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
        }
      };

      // You would dispatch a Redux action here to create the bot
      // Example: dispatch(createBot(botData));
      
      console.log("Creating bot with data:", botData);
      
      // For now, just close the modal and show success
      setOpen(false);
      
      // You might want to show a success message here
      // message.success('Bot created successfully!');
      
    } catch (error) {
      console.error("Error creating bot:", error);
      // message.error('Failed to create bot. Please try again.');
    }
  };

  const handleMoreClick = (event) => {
    event.stopPropagation();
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

  return (
    <>
      <Row gutter={[16, 16]} style={{ marginBottom: "40px" }}>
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
              {capitalizeFirstLetter(localStorage.getItem("fname"))}
            </Typography.Title>
            <Typography.Text>4 deployed bots</Typography.Text>
          </div>
        </Col>
        <Col
          span={12}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <StyledButton
            icon={<FaPlus />}
            style={{
              width: "25%",
              borderRadius: "10px",
              marginRight: "10px",
            }}
            onClick={() => setOpen(true)}
          >
            Create Bot
          </StyledButton>

          <StyledButton
            style={{
              width: "15%",
              borderRadius: "10px",
              backgroundColor: "#f1f3f5",
              color: "#000",
            }}
            type="default"
            icon={view === "list" ? <FaList /> : <FaTh />}
            onClick={() => setView(view === "list" ? "grid" : "list")}
          >
            {view === "list" ? "List" : "Grid"}
          </StyledButton>
        </Col>
      </Row>
      <Row gutter={[16, 16]}>
        {view === "grid" ? (
          <>
            {[1, 2, 3, 4].map((botId) => (
              <Col key={botId} xs={24} sm={12} md={6}>
                <Card
                  onClick={() => handleBotClick(botId)}
                  style={{ cursor: "pointer" }}
                  extra={
                    <Dropdown overlay={notificationMenu} trigger={["click"]}>
                      <span onClick={handleMoreClick}>
                        <EllipsisOutlined
                          style={{ fontSize: "20px", cursor: "pointer" }}
                        />
                      </span>
                    </Dropdown>
                  }
                >
                  <div style={{ textAlign: "center" }}>
                    <Avatar
                      size={150}
                      src="https://via.placeholder.com/100"
                      style={{
                        backgroundColor: "#fff",
                        border: "1px solid lightgray",
                      }}
                    />
                    <Title level={5}>Bot {botId}</Title>
                    <Divider />
                    <Row gutter={16}>
                      <Col
                        span={12}
                        style={{
                          borderRight: "1px solid lightgray",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Text strong style={{ fontWeight: "bold" }}>
                          200
                        </Text>
                        <Text style={{ color: "#adb5bd" }}>Users</Text>
                      </Col>
                      <Col
                        span={12}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Text strong style={{ fontWeight: "bold" }}>
                          300
                        </Text>
                        <Text style={{ color: "#adb5bd" }}>Interaction</Text>
                      </Col>
                    </Row>
                  </div>
                </Card>
              </Col>
            ))}
          </>
        ) : (
          <>
            <BotList notificationMenu={notificationMenu} />
          </>
        )}
      </Row>
      <AntdModal
        open={open}
        onCancel={onClose}
        footer={null}
        width={400}
        bodyStyle={{ padding: "20px", borderRadius: "8px" }}
      >
        <Row justify="space-between" align="middle">
          <Col>
            <Typography.Title level={4} style={{ fontWeight: "bold" }}>
              Create Bot
            </Typography.Title>
          </Col>
        </Row>
        <Typography.Text>
          Get started by naming your bot. Configure your bot in simple steps
        </Typography.Text>
        <Form onFinish={onBotCreate} style={{ marginTop: 20 }}>
          <Form.Item name="bot_name">
            <StyledInput placeholder="Enter bot Name*"></StyledInput>
          </Form.Item>
          <div
            style={{
              marginTop: 5,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-evenly",
            }}
          >
            <Form.Item>
              <StyledButton
                style={{
                  backgroundColor: "#f1f3f5",
                  color: "#000",
                  width: "100%",
                }}
                onClick={onClose}
              >
                Cancel
              </StyledButton>
            </Form.Item>
            <Form.Item>
              <StyledButton
                style={{ width: "100%" }}
                icon={<FaPlus />}
                htmlType="submit"
              >
                Create Bot
              </StyledButton>
            </Form.Item>
          </div>
        </Form>
      </AntdModal>
    </>
  );
};

export default BotCreate;
