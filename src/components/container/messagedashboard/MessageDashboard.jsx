import React, { useState, useEffect } from "react";
import {
  Card,
  Table,
  Drawer,
  DatePicker,
  TimePicker,
  Button,
  Space,
  Row,
  Col,
  Statistic,
  Avatar,
  Typography,
  Badge,
  Tooltip,
  Progress,
  Tag,
  Input,
  Select,
  Dropdown,
  Menu,
} from "antd";
import styled from "styled-components";
import { useDispatch, useSelector } from "react-redux";
import { getAgents, getAgentDashboardStats } from "../../../actions/whatsApp/AgentActions";
import { startGetUserList } from "../../../actions/user/user";
import dayjs from "dayjs";
import {
  UserOutlined,
  SearchOutlined,
  EyeOutlined,
  ReloadOutlined,
  DownloadOutlined,
  BellOutlined,
  SettingOutlined,
  DashboardOutlined,
  MessageOutlined,
  TeamOutlined,
  WifiOutlined,
  DisconnectOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
  StarOutlined,
  TrophyOutlined,
  RocketOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;

// Styled Components
const ModernContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;

  .custom-table .ant-table-thead > tr > th {
    background: linear-gradient(
      135deg,
      #f8fafc 0%,
      #e2e8f0 100%
    ) !important;
    border: none !important;
    font-weight: 600 !important;
    color: #374151 !important;
    padding: 16px !important;
  }

  .custom-table .ant-table-tbody > tr > td {
    padding: 16px !important;
    border: none !important;
    border-bottom: 1px solid #f1f5f9 !important;
  }

  .custom-table .ant-table-tbody > tr:last-child > td {
    border-bottom: none !important;
  }
`;

const MessageDashboard = () => {
  const dispatch = useDispatch();
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [selectedTime, setSelectedTime] = useState(dayjs().hour(0).minute(0));
  const [data, setData] = useState(null);
  const [open, setOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const itemsPerPage = 10;

  // Get data from Redux store
  const users = useSelector((state) => state.user?.usersList?.data) || [];
  const agents = users; // Use users as agents since they're the available data
  const agentDashboardStats = useSelector((state) => state.AgentActions?.agentDashboardStats) || {
    total_agents: 0,
    online_agents: 0,
    busy_agents: 0,
    offline_agents: 0,
    total_messages: 0,
    assigned_messages: 0,
    unassigned_messages: 0
  };
  const isLoading = useSelector((state) => state.user?.usersListLoad || state.AgentActions?.dashboardStatsLoading) || false;

  // Fetch data on component mount
  useEffect(() => {
    // Use users API instead of agents API since agents requires special permissions
    dispatch(startGetUserList({ status: 'active', limit: 50 }));
    dispatch(getAgentDashboardStats());
  }, [dispatch]);

  // Transform agents data for table display with null safety
  const agentRows = Array.isArray(agents) ? agents.map((agent, index) => ({
    key: agent?.id || index + 1,
    agent_name: agent?.first_name && agent?.last_name ? `${agent.first_name} ${agent.last_name}` : agent?.username || `Agent ${index + 1}`,
    agentId: agent?.email || agent?.username || `agent${agent?.id || index}@company.com`,
    agentNumber: agent?.phone_number || agent?.mobile || `+1234567${String(index).padStart(3, '0')}`,
    status: agent?.status === 'active' ? 'online' : agent?.status === 'busy' ? 'busy' : 'offline',
    performance: agent?.performance || 85, // Default performance score when no data available
    messagesHandled: agent?.messages_handled || agent?.message_count || 0, // Use actual message count when available
    lastActive: agent?.last_activity || agent?.updated_at || 'Just now',
    userId: agent?.id
  })) : [];

  const showDrawer = (record) => {
    setData(record);
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };


  const getStatusColor = (status) => {
    switch (status) {
      case "online":
        return "#52c41a";
      case "busy":
        return "#faad14";
      case "offline":
        return "#ff4d4f";
      default:
        return "#d9d9d9";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "online":
        return <WifiOutlined />;
      case "busy":
        return <ClockCircleOutlined />;
      case "offline":
        return <DisconnectOutlined />;
      default:
        return <CloseCircleOutlined />;
    }
  };

  const getPerformanceColor = (performance) => {
    if (performance >= 90) return "#52c41a";
    if (performance >= 75) return "#faad14";
    return "#ff4d4f";
  };

  const columns = [
    {
      title: "Agent",
      dataIndex: "agentId",
      key: "agentId",
      render: (text, record) => (
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Avatar
              size={48}
              style={{
                background: `linear-gradient(135deg, ${getStatusColor(
                  record.status
                )} 0%, ${getStatusColor(record.status)}88 100%)`,
                border: "3px solid #fff",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              }}
              icon={<UserOutlined />}
            />
            <div
              className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white"
              style={{ backgroundColor: getStatusColor(record.status) }}
            />
          </div>
          <div>
            <Text strong className="text-gray-900 text-base">
              {record.agent_name}
            </Text>
            <br />
            <Text className="text-gray-500 text-sm">{text}</Text>
          </div>
        </div>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status, record) => (
        <div>
          <Badge
            status={
              status === "online"
                ? "success"
                : status === "busy"
                ? "warning"
                : "error"
            }
            text={<span className="capitalize font-medium">{status}</span>}
          />
          <br />
          <Text className="text-xs text-gray-400">{record.lastActive}</Text>
        </div>
      ),
    },

    {
      title: "Messages",
      dataIndex: "messagesHandled",
      key: "messagesHandled",
      render: (messages) => (
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">{messages}</div>
          <Text className="text-xs text-gray-500">Handled</Text>
        </div>
      ),
    },

    {
      title: "Contact",
      dataIndex: "agentNumber",
      key: "agentNumber",
      render: (text) => (
        <Tag className="font-mono rounded-full bg-gradient-to-br from-green-900 to-green-800 text-white">
          {text}
        </Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Tooltip title="View Details">
            <Button
              type="primary"
              icon={<EyeOutlined />}
              onClick={() => showDrawer(record)}
              className="bg-gradient-to-r from-green-800 to-green-900 border-0 hover:from-blue-600 hover:to-purple-700 shadow-lg"
            >
              View
            </Button>
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <ModernContainer>
      {/* <div className="backdrop-blur-xl bg-white/30 border-b border-white/20 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-r from-green-900 to-green-600 rounded-xl shadow-lg">
                <DashboardOutlined className="text-white text-xl" />
              </div>
              <div>
                <Title
                  level={3}
                  className="!mb-0 bg-gradient-to-r from-blue-600 to--600 bg-clip-text text-transparent"
                >
                  Message Dashboard
                </Title>
                <Text className="text-gray-600">
                  Real-time agent monitoring & management
                </Text>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge count={5} offset={[-5, 5]}>
                <Button
                  icon={<BellOutlined />}
                  size="large"
                  className="border-0 shadow-md"
                />
              </Badge>
            </div>
          </div>
        </div>
      </div> */}

      <div className=" mx-auto px-4 py-2">
        <Card
          className="mb-6 overflow-hidden bg-gradient-to-r from-gary-900 to-gray-400"
          style={{
            border: "none",
            borderRadius: "16px",
            boxShadow: "0 20px 40px rgba(95, 96, 101, 0.3)",
          }}
          styles={{ body: { padding: "10px" } }}
        >
          <div className="text-center">
            <div className="mb-1">
              <Text className="text-gray-900 text-lg">
                Select date and time to analyze performance metrics
              </Text>
            </div>
            <Space
              size="large"
              className="bg-white/20 backdrop-blur-md rounded-xl p-4"
            >
              <DatePicker
                value={selectedDate}
                onChange={(date) => setSelectedDate(date)}
                size="large"
                className="shadow-lg border-0"
                style={{ borderRadius: "12px" }}
              />
              <TimePicker
                value={selectedTime}
                onChange={(time) => setSelectedTime(time)}
                format="HH:mm"
                size="large"
                className="shadow-lg border-0"
                style={{ borderRadius: "12px" }}
              />
              <Button
                type="primary"
                size="large"
                icon={<ReloadOutlined />}
                className="bg-white text-green-900 border-0 hover:bg-gray-100 font-semibold shadow-lg"
                style={{ borderRadius: "12px" }}
              >
                Refresh Data
              </Button>
            </Space>
          </div>
        </Card>

        <Row gutter={[24, 24]} className="mb-6">
          <Col xs={24} lg={12}>
            <Card
              className="h-full overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg,rgb(68, 64, 146) 0%,rgb(91, 64, 138) 100%)",
                border: "none",
                borderRadius: "16px",
                boxShadow: "0 20px 40px rgba(79, 70, 229, 0.3)",
              }}
              styles={{ body: { padding: "24px" } }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                    <TeamOutlined className="text-2xl text-white" />
                  </div>
                  <div>
                    <Title level={4} className="!text-white !mb-0">
                      Agent Status
                    </Title>
                    <Text className="text-indigo-200">Live monitoring</Text>
                  </div>
                </div>
                <ThunderboltOutlined className="text-2xl text-yellow-300" />
              </div>
              <Row gutter={[16, 16]}>
                <Col span={8}>
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20">
                    <div className="text-3xl font-bold text-white mb-2">
                      {agentDashboardStats.total_agents || agents.length}
                    </div>
                    <Text className="text-indigo-200 font-medium">
                      Total Agents
                    </Text>
                    <Progress
                      percent={100}
                      size="small"
                      strokeColor="#60a5fa"
                      showInfo={false}
                      className="mt-2"
                    />
                  </div>
                </Col>
                <Col span={8}>
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20">
                    <div className="text-3xl font-bold  text-white  mb-2">
                      {agentDashboardStats.online_agents}
                    </div>
                    <Text className="text-indigo-200 font-medium">Online</Text>
                    <Progress
                      percent={60}
                      size="small"
                      strokeColor="#4ade80"
                      showInfo={false}
                      className="mt-2"
                    />
                  </div>
                </Col>
                <Col span={8}>
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20">
                    <div className="text-3xl font-bold  text-white  mb-2">
                      {agentDashboardStats.offline_agents}
                    </div>
                    <Text className="text-indigo-200 font-medium">Offline</Text>
                    <Progress
                      percent={40}
                      size="small"
                      strokeColor="#f87171"
                      showInfo={false}
                      className="mt-2"
                    />
                  </div>
                </Col>
              </Row>
            </Card>
          </Col>
          <Col xs={24} lg={12}>
            <Card
              className="h-full overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg,rgb(73, 124, 133) 0%,rgb(48, 73, 112) 100%)",
                border: "none",
                borderRadius: "16px",
                boxShadow: "0 20px 40px rgba(6, 182, 212, 0.3)",
              }}
              styles={{ body: { padding: "24px" } }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                    <MessageOutlined className="text-2xl text-white" />
                  </div>
                  <div>
                    <Title level={4} className="!text-white !mb-0">
                      Message Analytics
                    </Title>
                    <Text className="text-cyan-200">Real-time stats</Text>
                  </div>
                </div>
                <StarOutlined className="text-2xl text-yellow-300" />
              </div>
              <Row gutter={[16, 16]}>
                <Col span={8}>
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20">
                    <div className="text-3xl font-bold text-white mb-2">
                      {agentDashboardStats.total_messages}
                    </div>
                    <Text className="text-cyan-200 font-medium">Total</Text>
                    <Progress
                      percent={100}
                      size="small"
                      strokeColor="#a78bfa"
                      showInfo={false}
                      className="mt-2"
                    />
                  </div>
                </Col>
                <Col span={8}>
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20">
                    <div className="text-3xl font-bold  text-white  mb-2">
                      {agentDashboardStats.assigned_messages}
                    </div>
                    <Text className="text-cyan-200 font-medium">Assigned</Text>
                    <Progress
                      percent={60}
                      size="small"
                      strokeColor="#4ade80"
                      showInfo={false}
                      className="mt-2"
                    />
                  </div>
                </Col>
                <Col span={8}>
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20">
                    <div className="text-3xl font-bold  text-white  mb-2">
                      {agentDashboardStats.unassigned_messages}
                    </div>
                    <Text className="text-cyan-200 font-medium">
                      Unassigned
                    </Text>
                    <Progress
                      percent={40}
                      size="small"
                      strokeColor="#fb923c"
                      showInfo={false}
                      className="mt-2"
                    />
                  </div>
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>
        <Card
          style={{
            background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
            border: "none",
            borderRadius: "16px",
            boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
          }}
          styles={{ body: { padding: "32px" } }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <Title level={3} className="!mb-2 text-gray-900">
                Agent Management
              </Title>
              <Text className="text-gray-600 text-lg">
                Monitor and manage your team's performance in real-time
              </Text>
            </div>
            <div className="flex items-center space-x-4">
              <Search
                placeholder="Search agents..."
                allowClear
                size="large"
                className="w-64"
                prefix={<SearchOutlined />}
                onChange={(e) => setSearchText(e.target.value)}
              />
              <Select
                defaultValue="all"
                size="large"
                className="w-32"
                onChange={(value) => setFilterStatus(value)}
              >
                <Option value="all">All Status</Option>
                <Option value="online">Online</Option>
                <Option value="busy">Busy</Option>
                <Option value="offline">Offline</Option>
              </Select>
            </div>
          </div>

          <Table
            columns={columns}
            dataSource={agentRows}
            loading={isLoading}
            pagination={{
              current: currentPage,
              pageSize: itemsPerPage,
              onChange: (page) => setCurrentPage(page),
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} agents`,
            }}
            className="custom-table"
            rowClassName={() =>
              "hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-200"
            }
            size="large"
          />
        </Card>
        <Drawer
          title={
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <MessageOutlined className="text-white text-lg" />
              </div>
              <div>
                <Title level={4} className="!text-white !mb-0">
                  Agent Chat Interface
                </Title>
                <Text className="text-blue-100">
                  {data
                    ? `${data.agent_name} - ${data.agentId}`
                    : "Agent Details"}
                </Text>
              </div>
            </div>
          }
          placement="right"
          width="55%"
          onClose={onClose}
          open={open}
          headerStyle={{
            background:
              "linear-gradient(135deg,rgb(44, 70, 44) 0%,rgb(20, 85, 51) 100%)",
            borderRadius: "0",
            padding: "10px",
          }}
          bodyStyle={{
            background: "linear-gradient(135deg, #f9fafb 0%, #e0f2fe 100%)",
            padding: "32px",
          }}
          // extra={
          //   <Space>
          //     <Button
          //       type="primary"
          //       ghost
          //       icon={<DownloadOutlined />}
          //       className="text-white border-white hover:bg-white hover:text-green-800"
          //     >
          //       Export Chat
          //     </Button>
          //     <Button
          //       type="primary"
          //       ghost
          //       icon={<SettingOutlined />}
          //       className="text-white border-white hover:bg-white hover:text-purple-600"
          //     >
          //       Settings
          //     </Button>
          //   </Space>
          // }
        >
          <div className="text-center py-16">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 shadow-xl border border-white/20">
              <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-green-500 to-green-900 rounded-full flex items-center justify-center shadow-2xl">
                <MessageOutlined className="text-4xl text-white" />
              </div>
              <Title level={2} className="text-gray-800 mb-4">
                Chat Interface Ready
              </Title>
              <Text className="text-gray-600 text-lg leading-relaxed max-w-md mx-auto">
                Advanced chat history and conversation management system will be
                displayed here.
              </Text>
            </div>
          </div>
        </Drawer>
      </div>
    </ModernContainer>
  );
};

export default MessageDashboard;
