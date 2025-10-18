import React, { useState, useEffect } from "react";
import {
  Card,
  Button,
  Typography,
  Row,
  Col,
  Tabs,
  Space,
  Badge,
  Statistic,
  List,
  Avatar,
  Tag,
  Tooltip,
  Progress,
  Timeline,
  Empty,
  Dropdown,
  Menu,
  Modal,
  Form,
  Input,
  Select,
  Switch,
  Spin,
  App,
  DatePicker,
  Table,
  Alert,
} from "antd";
import {
  PlusOutlined,
  RobotOutlined,
  BarChartOutlined,
  MessageOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  CopyOutlined,
  SettingOutlined,
  ThunderboltOutlined,
  UserOutlined,
  BranchesOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  TrophyOutlined,
  TeamOutlined,
  MessageFilled,
  HeartOutlined,
  StarOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  getBotList,
  createBot,
  updateBot,
  deleteBot,
  duplicateBot,
  testBot,
  deployBot,
  pauseBot,
  activateBot,
  getBotAnalytics,
  getBotConversations,
  getBotCategories,
  getBotRecentActivities,
} from "../../../actions/whatsApp/EnhancedBotActions";
import styled from "styled-components";

const { Title, Text } = Typography;
const { Option } = Select;
const { RangePicker } = DatePicker;

// Styled Components
const DashboardContainer = styled.div`
  padding: 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
`;

const HeaderCard = styled(Card)`
  margin-bottom: 24px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`;

const BotCard = styled(Card)`
  transition: all 0.3s ease;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 16px;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }

  .ant-card-body {
    padding: 20px;
  }
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 500;

  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${props => {
      switch (props.$status) {
        case 'active': return '#52c41a';
        case 'deployed': return '#1890ff';
        case 'paused': return '#faad14';
        case 'draft': return '#d9d9d9';
        default: return '#d9d9d9';
      }
    }};
  }
`;

const MetricCard = styled(Card)`
  text-align: center;
  border-radius: 12px;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);

  .ant-statistic-title {
    color: #666;
    font-size: 12px;
  }

  .ant-statistic-content {
    color: ${props => props.$color || '#1890ff'};
  }
`;

const ActivityCard = styled(Card)`
  border-radius: 12px;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);

  .activity-item {
    padding: 12px 0;
    border-bottom: 1px solid #f0f0f0;

    &:last-child {
      border-bottom: none;
    }
  }
`;

const ProfessionalBotDashboard = () => {
  const { message } = App.useApp();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedBot, setSelectedBot] = useState(null);
  const [createBotModal, setCreateBotModal] = useState(false);
  const [editBotModal, setEditBotModal] = useState(false);
  const [testBotModal, setTestBotModal] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [form] = Form.useForm();

  const {
    bots,
    currentBot,
    botAnalytics,
    botConversations,
    recentActivities,
    categories,
    loading,
    error,
    pagination
  } = useSelector(state => state.enhancedBots || {});

  useEffect(() => {
    // Check if user is authenticated before making API calls
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    const role = localStorage.getItem('role');

    if (token && userId && role) {
      setIsAuthenticated(true);
      dispatch(getBotList({ page: 1, limit: 20 }));
      dispatch(getBotCategories());
      // Fetch dashboard-level analytics
      dispatch(getBotAnalytics({ dateRange: 'today' }));
      // Fetch recent activities
      dispatch(getBotRecentActivities({ limit: 10 }));
    } else {
      setIsAuthenticated(false);
      console.warn('No authentication token found. Please login first.');
      message.warning('Please login to access bot management features.');
    }
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      // Convert error object to string to prevent React rendering errors
      const errorMessage = typeof error === 'object' && error !== null
        ? (error.message || error.Message || JSON.stringify(error))
        : String(error || 'An error occurred');

      message.error(errorMessage);
    }
  }, [error]);

  const handleCreateBot = async (values) => {
    try {
      await dispatch(createBot(values)).unwrap();
      message.success("Bot created successfully!");
      setCreateBotModal(false);
      form.resetFields();
      dispatch(getBotList({ page: 1, limit: 20 }));
    } catch (error) {
      message.error("Failed to create bot");
    }
  };

  const handleEditBot = async (values) => {
    try {
      await dispatch(updateBot({ botId: selectedBot.id, botData: values })).unwrap();
      message.success("Bot updated successfully!");
      setEditBotModal(false);
      form.resetFields();
      setSelectedBot(null);
      dispatch(getBotList({ page: 1, limit: 20 }));
    } catch (error) {
      message.error("Failed to update bot");
    }
  };

  const handleDeleteBot = (botId) => {
    Modal.confirm({
      title: 'Delete Bot',
      content: 'Are you sure you want to delete this bot? This action cannot be undone.',
      okText: 'Delete',
      okType: 'danger',
      onOk: async () => {
        try {
          await dispatch(deleteBot(botId)).unwrap();
          message.success("Bot deleted successfully!");
        } catch (error) {
          message.error("Failed to delete bot");
        }
      },
    });
  };

  const handleDuplicateBot = async (botId) => {
    try {
      await dispatch(duplicateBot(botId)).unwrap();
      message.success("Bot duplicated successfully!");
      dispatch(getBotList({ page: 1, limit: 20 }));
    } catch (error) {
      message.error("Failed to duplicate bot");
    }
  };

  const handleTestBot = async (values) => {
    try {
      await dispatch(testBot({
        botId: selectedBot.id,
        testData: values
      })).unwrap();
      message.success("Bot test completed!");
      setTestBotModal(false);
      form.resetFields();
    } catch (error) {
      message.error("Bot test failed");
    }
  };

  const handleStatusChange = async (botId, status) => {
    try {
      if (status === 'active') {
        await dispatch(activateBot(botId)).unwrap();
        message.success("Bot activated!");
      } else if (status === 'paused') {
        await dispatch(pauseBot(botId)).unwrap();
        message.success("Bot paused!");
      } else if (status === 'deployed') {
        await dispatch(deployBot(botId)).unwrap();
        message.success("Bot deployed!");
      }
      dispatch(getBotList({ page: 1, limit: 20 }));
    } catch (error) {
      message.error(`Failed to ${status} bot`);
    }
  };

  const getBotActionMenu = (bot) => ({
    items: [
      {
        key: "edit",
        icon: <EditOutlined />,
        label: "Edit Bot",
        onClick: () => {
          setSelectedBot(bot);
          form.setFieldsValue(bot);
          setEditBotModal(true);
        },
      },
      {
        key: "test",
        icon: <PlayCircleOutlined />,
        label: "Test Bot",
        onClick: () => {
          setSelectedBot(bot);
          setTestBotModal(true);
        },
      },
      {
        key: "duplicate",
        icon: <CopyOutlined />,
        label: "Duplicate",
        onClick: () => handleDuplicateBot(bot.id),
      },
      { type: "divider" },
      bot.status === 'active' ? {
        key: "pause",
        icon: <PauseCircleOutlined />,
        label: "Pause Bot",
        onClick: () => handleStatusChange(bot.id, 'paused'),
      } : {
        key: "activate",
        icon: <PlayCircleOutlined />,
        label: "Activate Bot",
        onClick: () => handleStatusChange(bot.id, 'active'),
      },
      ...(bot.status !== 'deployed' ? [{
        key: "deploy",
        icon: <ThunderboltOutlined />,
        label: "Deploy Bot",
        onClick: () => handleStatusChange(bot.id, 'deployed'),
      }] : []),
      { type: "divider" },
      {
        key: "delete",
        icon: <DeleteOutlined />,
        label: "Delete Bot",
        onClick: () => handleDeleteBot(bot.id),
        style: { color: '#ff4d4f' },
      },
    ],
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#52c41a';
      case 'deployed': return '#1890ff';
      case 'paused': return '#faad14';
      case 'draft': return '#d9d9d9';
      default: return '#d9d9d9';
    }
  };

  const renderDashboard = () => (
    <Row gutter={[24, 24]}>
      {/* Statistics Cards */}
      <Col span={24}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <MetricCard $color="#1890ff">
              <Statistic
                title="Total Bots"
                value={bots?.length || 0}
                prefix={<RobotOutlined />}
              />
            </MetricCard>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <MetricCard $color="#52c41a">
              <Statistic
                title="Active Bots"
                value={bots?.filter(bot => bot.status === 'active').length || 0}
                prefix={<PlayCircleOutlined />}
              />
            </MetricCard>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <MetricCard $color="#faad14">
              <Statistic
                title="Conversations Today"
                value={botAnalytics?.conversationsToday || botAnalytics?.total_conversations || 0}
                prefix={<MessageOutlined />}
                loading={loading?.analytics}
              />
            </MetricCard>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <MetricCard $color="#722ed1">
              <Statistic
                title="Success Rate"
                value={botAnalytics?.successRate || botAnalytics?.success_rate || 0}
                suffix="%"
                prefix={<TrophyOutlined />}
                precision={1}
                loading={loading?.analytics}
              />
            </MetricCard>
          </Col>
        </Row>
      </Col>

      {/* My Bots Section */}
      <Col xs={24} lg={16}>
        <Card
          title={
            <Space>
              <RobotOutlined style={{ color: '#1890ff' }} />
              <span>My Bots</span>
              <Badge count={bots?.length || 0} color="#52c41a" />
            </Space>
          }
          extra={
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setCreateBotModal(true)}
            >
              Create Bot
            </Button>
          }
          style={{ borderRadius: '12px' }}
        >
          {loading?.list ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <Spin size="large" />
            </div>
          ) : (
            <List
              itemLayout="horizontal"
              dataSource={bots || []}
              pagination={{
                pageSize: 6,
                size: 'small',
                showQuickJumper: true,
                showSizeChanger: false,
              }}
              renderItem={(bot) => (
                <List.Item
                  actions={[
                    <Dropdown
                      menu={getBotActionMenu(bot)}
                      trigger={['click']}
                      placement="bottomRight"
                    >
                      <Button
                        type="text"
                        icon={<SettingOutlined />}
                        style={{ borderRadius: '50%' }}
                      />
                    </Dropdown>
                  ]}
                >
                  <List.Item.Meta
                    avatar={
                      <Avatar
                        style={{
                          backgroundColor: getStatusColor(bot.status),
                          border: `2px solid ${getStatusColor(bot.status)}20`
                        }}
                        icon={<RobotOutlined />}
                      />
                    }
                    title={
                      <Space>
                        <Text strong>{bot.name}</Text>
                        <Tag color={getStatusColor(bot.status)}>
                          {bot.status?.toUpperCase() || 'DRAFT'}
                        </Tag>
                      </Space>
                    }
                    description={
                      <div>
                        <Text type="secondary">{bot.description}</Text>
                        <div style={{ marginTop: '8px' }}>
                          <Space size="large">
                            <Text type="secondary">
                              <UserOutlined /> {bot.conversations || 0} conversations
                            </Text>
                            <Text type="secondary">
                              <MessageOutlined /> {bot.messages || 0} messages
                            </Text>
                            <Text type="secondary">
                              <StarOutlined /> {bot.rating || 0}/5 rating
                            </Text>
                          </Space>
                        </div>
                      </div>
                    }
                  />
                </List.Item>
              )}
              locale={{
                emptyText: (
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description="No bots created yet"
                  >
                    <Button
                      type="primary"
                      icon={<PlusOutlined />}
                      onClick={() => setCreateBotModal(true)}
                    >
                      Create Your First Bot
                    </Button>
                  </Empty>
                )
              }}
            />
          )}
        </Card>
      </Col>

      {/* Recent Activities */}
      <Col xs={24} lg={8}>
        <ActivityCard
          title={
            <Space>
              <ClockCircleOutlined style={{ color: '#fa8c16' }} />
              <span>Recent Activities</span>
            </Space>
          }
          style={{ height: '600px', overflowY: 'auto' }}
        >
          {loading?.recentActivities ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <Spin size="small" />
            </div>
          ) : (
            <Timeline
              size="small"
              items={
                (recentActivities && recentActivities.length > 0)
                  ? recentActivities.map((activity, index) => {
                      // Map activity type to icon and color
                      const getActivityIcon = (type) => {
                        switch(type) {
                          case 'bot_created':
                            return { icon: <RobotOutlined />, color: '#52c41a' };
                          case 'conversation_started':
                            return { icon: <MessageFilled />, color: '#1890ff' };
                          case 'bot_deployed':
                            return { icon: <ThunderboltOutlined />, color: '#722ed1' };
                          case 'bot_tested':
                            return { icon: <PlayCircleOutlined />, color: '#faad14' };
                          default:
                            return { icon: <CheckCircleOutlined />, color: '#52c41a' };
                        }
                      };

                      const { icon, color } = getActivityIcon(activity.type);

                      return {
                        key: index,
                        dot: React.cloneElement(icon, { style: { color } }),
                        color: color,
                        children: (
                          <>
                            <Text strong>{activity.title}</Text>
                            <br />
                            <Text type="secondary" style={{ fontSize: '12px' }}>
                              {activity.description && `${activity.description} • `}
                              {activity.relative_time || activity.timestamp}
                            </Text>
                          </>
                        )
                      };
                    })
                  : [
                      {
                        dot: <ClockCircleOutlined style={{ color: '#d9d9d9' }} />,
                        color: "gray",
                        children: (
                          <>
                            <Text type="secondary">No recent activities</Text>
                            <br />
                            <Text type="secondary" style={{ fontSize: '12px' }}>
                              Activities will appear here as you use the bot management system
                            </Text>
                          </>
                        )
                      }
                    ]
              }
            />
          )}
        </ActivityCard>
      </Col>
    </Row>
  );

  const renderAnalytics = () => (
    <Row gutter={[24, 24]}>
      {/* Overview Metrics */}
      <Col span={24}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={8}>
            <MetricCard $color="#1890ff">
              <Statistic
                title="Total Conversations"
                value={botAnalytics?.total_conversations || 0}
                prefix={<MessageOutlined />}
                loading={loading?.analytics}
              />
            </MetricCard>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <MetricCard $color="#52c41a">
              <Statistic
                title="Active Conversations"
                value={botAnalytics?.active_conversations || 0}
                prefix={<PlayCircleOutlined />}
                loading={loading?.analytics}
              />
            </MetricCard>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <MetricCard $color="#faad14">
              <Statistic
                title="Completion Rate"
                value={botAnalytics?.completion_rate || 0}
                suffix="%"
                prefix={<CheckCircleOutlined />}
                precision={1}
                loading={loading?.analytics}
              />
            </MetricCard>
          </Col>
        </Row>
      </Col>

      {/* Bot Types Distribution */}
      <Col xs={24} md={12}>
        <Card
          title="Bot Types Distribution"
          style={{ borderRadius: '12px' }}
        >
          {loading?.analytics ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <Spin />
            </div>
          ) : (
            <List
              dataSource={Object.entries(botAnalytics?.bot_types || {})}
              renderItem={([type, count]) => (
                <List.Item>
                  <Text strong style={{ textTransform: 'capitalize' }}>{type}</Text>
                  <Badge count={count} style={{ backgroundColor: '#52c41a' }} />
                </List.Item>
              )}
              locale={{
                emptyText: 'No bot types data available'
              }}
            />
          )}
        </Card>
      </Col>

      {/* Recent Performance */}
      <Col xs={24} md={12}>
        <Card
          title="Performance Summary"
          style={{ borderRadius: '12px' }}
        >
          {loading?.analytics ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <Spin />
            </div>
          ) : (
            <List>
              <List.Item>
                <Text>Total Bots</Text>
                <Text strong>{botAnalytics?.total_bots || 0}</Text>
              </List.Item>
              <List.Item>
                <Text>Active Bots</Text>
                <Text strong style={{ color: '#52c41a' }}>{botAnalytics?.active_bots || 0}</Text>
              </List.Item>
              <List.Item>
                <Text>Today's Conversations</Text>
                <Text strong style={{ color: '#1890ff' }}>{botAnalytics?.today_conversations || 0}</Text>
              </List.Item>
              <List.Item>
                <Text>Completion Rate</Text>
                <Progress
                  percent={botAnalytics?.completion_rate || 0}
                  size="small"
                  status="active"
                />
              </List.Item>
            </List>
          )}
        </Card>
      </Col>
    </Row>
  );

  const renderConversations = () => (
    <Row gutter={[24, 24]}>
      <Col span={24}>
        <Alert
          message="Conversation Flows"
          description="Visual representation of bot conversation flows and user interaction patterns will be displayed here."
          type="info"
          showIcon
          style={{ marginBottom: '24px' }}
        />
      </Col>
      {/* Conversation flows content would go here */}
    </Row>
  );

  // Show login prompt if not authenticated
  if (!isAuthenticated) {
    return (
      <DashboardContainer>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
          textAlign: 'center'
        }}>
          <RobotOutlined style={{ fontSize: '64px', color: '#1890ff', marginBottom: '24px' }} />
          <Title level={2} style={{ color: '#1890ff' }}>🤖 WhatsApp Bot Management</Title>
          <Text type="secondary" style={{ fontSize: '16px', marginBottom: '32px' }}>
            Please login to access bot creation and management features
          </Text>
          <Button
            type="primary"
            size="large"
            onClick={() => navigate('/')}
            icon={<UserOutlined />}
          >
            Go to Login
          </Button>
        </div>
      </DashboardContainer>
    );
  }

  return (
    <DashboardContainer>
      <HeaderCard>
        <Row justify="space-between" align="middle">
          <Col>
            <Space direction="vertical" size={4}>
              <Title level={2} style={{ margin: 0, color: '#1890ff' }}>
                🤖 Bot Management Dashboard
              </Title>
              <Text type="secondary">
                Create, manage, and monitor your WhatsApp business bots
              </Text>
            </Space>
          </Col>
          <Col>
            <Space>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                size="large"
                onClick={() => setCreateBotModal(true)}
              >
                Create New Bot
              </Button>
            </Space>
          </Col>
        </Row>
      </HeaderCard>

      <Card style={{ borderRadius: '16px', background: 'rgba(255, 255, 255, 0.95)' }}>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          size="large"
          type="card"
          items={[
            {
              key: "dashboard",
              label: (
                <span>
                  <BarChartOutlined />
                  Dashboard
                </span>
              ),
              children: renderDashboard()
            },
            {
              key: "analytics",
              label: (
                <span>
                  <BarChartOutlined />
                  Analytics
                </span>
              ),
              children: renderAnalytics()
            },
            {
              key: "conversations",
              label: (
                <span>
                  <BranchesOutlined />
                  Conversation Flows
                </span>
              ),
              children: renderConversations()
            }
          ]}
        />
      </Card>

      {/* Create Bot Modal */}
      <Modal
        title="Create New Bot"
        open={createBotModal}
        onCancel={() => {
          setCreateBotModal(false);
          form.resetFields();
        }}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCreateBot}
        >
          <Form.Item
            name="name"
            label="Bot Name"
            rules={[{ required: true, message: 'Please enter bot name' }]}
          >
            <Input placeholder="Enter bot name" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: 'Please enter description' }]}
          >
            <Input.TextArea rows={3} placeholder="Describe what this bot does" />
          </Form.Item>

          <Form.Item
            name="category"
            label="Category"
            rules={[{ required: true, message: 'Please select category' }]}
          >
            <Select placeholder="Select bot category">
              {categories?.map(cat => (
                <Option key={cat.id} value={cat.name}>
                  {cat.icon} {cat.name}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="status"
            label="Initial Status"
            initialValue="draft"
          >
            <Select>
              <Option value="draft">Draft</Option>
              <Option value="active">Active</Option>
            </Select>
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setCreateBotModal(false)}>
                Cancel
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading?.create}
              >
                Create Bot
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Edit Bot Modal */}
      <Modal
        title="Edit Bot"
        open={editBotModal}
        onCancel={() => {
          setEditBotModal(false);
          form.resetFields();
          setSelectedBot(null);
        }}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleEditBot}
        >
          <Form.Item
            name="name"
            label="Bot Name"
            rules={[{ required: true, message: 'Please enter bot name' }]}
          >
            <Input placeholder="Enter bot name" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: 'Please enter description' }]}
          >
            <Input.TextArea rows={3} placeholder="Describe what this bot does" />
          </Form.Item>

          <Form.Item
            name="category"
            label="Category"
            rules={[{ required: true, message: 'Please select category' }]}
          >
            <Select placeholder="Select bot category">
              {categories?.map(cat => (
                <Option key={cat.id} value={cat.name}>
                  {cat.icon} {cat.name}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setEditBotModal(false)}>
                Cancel
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading?.update}
              >
                Update Bot
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Test Bot Modal */}
      <Modal
        title={`Test Bot: ${selectedBot?.name}`}
        open={testBotModal}
        onCancel={() => {
          setTestBotModal(false);
          form.resetFields();
          setSelectedBot(null);
        }}
        footer={null}
        width={500}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleTestBot}
        >
          <Form.Item
            name="phone"
            label="Test Phone Number"
            rules={[{ required: true, message: 'Please enter phone number' }]}
          >
            <Input placeholder="+1234567890" />
          </Form.Item>

          <Form.Item
            name="message"
            label="Test Message"
            initialValue="Hello, this is a test message"
          >
            <Input.TextArea rows={3} placeholder="Enter test message" />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setTestBotModal(false)}>
                Cancel
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading?.test}
              >
                Send Test
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </DashboardContainer>
  );
};

export default ProfessionalBotDashboard;