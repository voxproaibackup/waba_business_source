import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";
import {
  Layout,
  Menu,
  Modal as AntdModal,
  Row,
  Col,
  Typography,
  Form,
  Space,
  Avatar,
  Badge,
} from "antd";
import {
  SearchOutlined,
  CloseOutlined,
  RobotOutlined,
  FireOutlined,
  CodeOutlined,
  ApartmentOutlined,
  BarChartOutlined,
  SettingOutlined
} from "@ant-design/icons";
import "antd/dist/reset.css";
import {
  StyledCancelButton,
  StyledGlobalFormInput,
  StyledGlobalInput,
  StyledNoButton,
  StyledYesButton,
} from "../../common/styles/GlobalStyles";
import { PiPathBold } from "react-icons/pi";
import ThemeSwitcher from "./nodecreate/ThemeSwitcher";
import FlowBuilder from "../ChatFLow/Index";
import BotBuilderHub from "../botcreation/BotBuilderHub";
import "./chatbotflow.css";
const { Text } = Typography;

const { Sider, Content } = Layout;

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [activeKey, setActiveKey] = useState("overview");

  const onClose = () => {
    setOpen(false);
  };

  const onBotCreate = (values) => {
    console.log(values, "this is for creating path");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Layout className="bg-gray-50">
        {/* COMMENTED: Professional Sidebar - Bot Automation */}
        {/* <Sider
          width={280}
          className="bg-white border-r border-gray-200 fixed left-0 top-16 h-screen z-10 overflow-y-auto"
        >
          <div className="p-4">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <PiPathBold className="text-green-600 text-lg" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Bot Builder</h2>
            </div>

            <div className="mb-4">
              <StyledGlobalInput
                placeholder="Search flows..."
                prefix={<SearchOutlined />}
                className="w-full border-gray-300 focus:border-green-500 focus:ring-green-500"
              />
            </div>

            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
                Bot Components
              </h3>
              <button
                onClick={() => setOpen(true)}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center space-x-1"
              >
                <FaPlus className="text-xs" />
                <span>New Bot</span>
              </button>
            </div>

            <div className="space-y-2">
              <Menu
                mode="vertical"
                className="border-none bg-transparent"
                selectedKeys={[activeKey]}
                onClick={(e) => setActiveKey(e.key)}
              >
                <Menu.Item
                  key="overview"
                  className={`rounded-lg mb-1 ${activeKey === 'overview' ? 'bg-green-50 border border-green-200' : 'hover:bg-gray-50'}`}
                  icon={<RobotOutlined />}
                >
                  <span className="text-gray-700 font-medium">Bot Overview</span>
                  <Badge size="small" count="New" style={{ marginLeft: '8px' }} />
                </Menu.Item>
                <Menu.Item
                  key="ice_breakers"
                  className={`rounded-lg mb-1 ${activeKey === 'ice_breakers' ? 'bg-green-50 border border-green-200' : 'hover:bg-gray-50'}`}
                  icon={<FireOutlined />}
                >
                  <span className="text-gray-700 font-medium">Ice Breakers</span>
                  <Badge size="small" count={4} style={{ marginLeft: '8px', backgroundColor: '#667eea' }} />
                </Menu.Item>
                <Menu.Item
                  key="commands"
                  className={`rounded-lg mb-1 ${activeKey === 'commands' ? 'bg-green-50 border border-green-200' : 'hover:bg-gray-50'}`}
                  icon={<CodeOutlined />}
                >
                  <span className="text-gray-700 font-medium">Bot Commands</span>
                  <Badge size="small" count={5} style={{ marginLeft: '8px', backgroundColor: '#722ed1' }} />
                </Menu.Item>
                <Menu.Item
                  key="flow_builder"
                  className={`rounded-lg mb-1 ${activeKey === 'flow_builder' ? 'bg-green-50 border border-green-200' : 'hover:bg-gray-50'}`}
                  icon={<ApartmentOutlined />}
                >
                  <span className="text-gray-700 font-medium">Flow Builder</span>
                  <Badge size="small" count="New" style={{ marginLeft: '8px', backgroundColor: '#52c41a' }} />
                </Menu.Item>
                <Menu.Item
                  key="analytics"
                  className={`rounded-lg mb-1 ${activeKey === 'analytics' ? 'bg-green-50 border border-green-200' : 'hover:bg-gray-50'}`}
                  icon={<BarChartOutlined />}
                >
                  <span className="text-gray-700 font-medium">Analytics</span>
                </Menu.Item>
                <Menu.Item
                  key="settings"
                  className={`rounded-lg mb-1 ${activeKey === 'settings' ? 'bg-green-50 border border-green-200' : 'hover:bg-gray-50'}`}
                  icon={<SettingOutlined />}
                >
                  <span className="text-gray-700 font-medium">Bot Settings</span>
                </Menu.Item>
              </Menu>

              <div className="mt-8">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  Legacy Flow Triggers
                </h4>
                <Menu
                  mode="vertical"
                  className="border-none bg-transparent"
                  selectedKeys={activeKey === '1' || activeKey === '2' || activeKey === '3' ? [activeKey] : []}
                  onClick={(e) => setActiveKey(e.key)}
                >
                  <Menu.Item
                    key="1"
                    className={`rounded-lg mb-1 ${activeKey === '1' ? 'bg-green-50 border border-green-200' : 'hover:bg-gray-50'}`}
                  >
                    <span className="text-gray-600 text-sm">On Template Sent</span>
                  </Menu.Item>
                  <Menu.Item
                    key="2"
                    className={`rounded-lg mb-1 ${activeKey === '2' ? 'bg-green-50 border border-green-200' : 'hover:bg-gray-50'}`}
                  >
                    <span className="text-gray-600 text-sm">On Message Received</span>
                  </Menu.Item>
                  <Menu.Item
                    key="3"
                    className={`rounded-lg mb-1 ${activeKey === '3' ? 'bg-green-50 border border-green-200' : 'hover:bg-gray-50'}`}
                  >
                    <span className="text-gray-600 text-sm">Webhook Integration</span>
                  </Menu.Item>
                </Menu>
              </div>
            </div>
          </div>
        </Sider> */}
        <Layout>
          <Content className="ml-70 bg-gray-50 overflow-y-auto" style={{ height: "calc(100vh - 64px)" }}>
            {/* Render appropriate component based on active key */}
            {(activeKey === 'overview' || activeKey === 'ice_breakers' || activeKey === 'commands' || activeKey === 'flow_builder' || activeKey === 'analytics' || activeKey === 'settings') && (
              <BotBuilderHub />
            )}
            {(activeKey === '1' || activeKey === '2' || activeKey === '3') && (
              <FlowBuilder />
            )}
            {/* Default fallback */}
            {!['overview', 'ice_breakers', 'commands', 'flow_builder', 'analytics', 'settings', '1', '2', '3'].includes(activeKey) && (
              <BotBuilderHub />
            )}
          </Content>
        </Layout>
      </Layout>
      <AntdModal
        open={open}
        onCancel={onClose}
        closable={false}
        footer={null}
        width={400}
        className="custom-modal fancyText"
        bodyStyle={{ padding: "20px", borderRadius: "10px" }}
        title={
          <>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: "#f5f5f5",
                padding: "10px",
                borderTopLeftRadius: "12px",
                borderTopRightRadius: "12px",
              }}
            >
              <Space size="middle">
                <Avatar
                  size={40}
                  shape="circle"
                  style={{
                    backgroundColor: "#5f3dc4",
                  }}
                  onClick={() => setOpen(false)}
                  icon={
                    <PiPathBold
                      style={{
                        fontSize: "20px",
                        color: "#fff",
                        cursor: "pointer",
                      }}
                    />
                  }
                ></Avatar>
                <Typography.Text
                  strong
                  style={{
                    fontSize: 14,
                    color: "#495057",
                    letterSpacing: 0.5,
                    textTransform: "uppercase",
                  }}
                >
                  Create A New Bot
                </Typography.Text>
              </Space>
              <Avatar
                size={45}
                style={{ backgroundColor: "#fafafa", cursor: "pointer" }}
                icon={
                  <CloseOutlined
                    style={{ color: "#9775fa", fontSize: "18px" }}
                  />
                }
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#d3d3d3")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "#fafafa")
                }
                onClick={onClose}
              />
            </div>
          </>
        }
      >
        <Row justify="space-between" align="middle"></Row>
        <Form onFinish={onBotCreate} style={{ marginTop: 5 }} layout="vertical">
          <Row gutter={[16, 0]}>
            <Col span={24}>
              <Form.Item
                name="bot_name"
                label="Enter name for the new bot"
                rules={[
                  {
                    required: true,
                    message: "Enter bot name!",
                  },
                ]}
              >
                <StyledGlobalFormInput placeholder="Enter bot Name*"></StyledGlobalFormInput>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item>
                <StyledNoButton
                  style={{
                    color: "#868e96",
                  }}
                  onClick={onClose}
                >
                  Cancel
                </StyledNoButton>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item>
                <StyledYesButton
                  icon={<FaPlus />}
                  style={{
                    color: "#fff",
                  }}
                  htmlType="submit"
                >
                  Create Bot
                </StyledYesButton>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </AntdModal>
    </div>
  );
};

export default ChatBot;
