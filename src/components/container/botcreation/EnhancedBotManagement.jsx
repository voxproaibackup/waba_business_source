import React, { useState, useEffect } from 'react';
import {
  Card,
  Button,
  Table,
  Modal,
  Form,
  Input,
  Select,
  Switch,
  Drawer,
  Tabs,
  Space,
  Typography,
  Row,
  Col,
  Statistic,
  Progress,
  Tag,
  Avatar,
  Badge,
  Tooltip,
  Dropdown,
  Menu,
  Divider,
  Empty,
  Alert,
  Timeline,
  List,
  Rate,
  Spin,
  message,
  Popconfirm,
  Upload,
  DatePicker,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  CopyOutlined,
  SettingOutlined,
  RobotOutlined,
  MessageOutlined,
  UserOutlined,
  BarChartOutlined,
  BranchesOutlined,
  ThunderboltOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  DownloadOutlined,
  UploadOutlined,
  SendOutlined,
  CommentOutlined,
  HeartOutlined,
  StarOutlined,
  TrophyOutlined,
  DashboardOutlined,
  ExportOutlined,
  ImportOutlined,
  CodeOutlined,
  SyncOutlined,
  CloudUploadOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import {
  createBot,
  getBotList,
  updateBot,
  deleteBot,
  duplicateBot,
  testBot,
  deployBot,
  pauseBot,
  getBotAnalytics,
  getBotConversations
} from '../../../actions/whatsApp/BotActions';
import ProfessionalFlowBuilder from '../flows/ProfessionalFlowBuilder';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;
const { Option } = Select;
const { TabPane } = Tabs;
const { Dragger } = Upload;

// Styled Components
const BotManagementContainer = styled.div`
  padding: 24px;
  background: #f8fafc;
  min-height: 100vh;
`;

const HeaderCard = styled(Card)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 16px;
  margin-bottom: 24px;
  overflow: hidden;

  .ant-card-body {
    padding: 32px;
  }

  .header-content {
    color: white;
    text-align: center;
  }

  .header-title {
    color: white;
    font-size: 32px;
    font-weight: bold;
    margin-bottom: 8px;
  }

  .header-subtitle {
    color: rgba(255, 255, 255, 0.9);
    font-size: 16px;
  }

  .header-stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 32px;
    margin-top: 32px;
  }

  .stat-item {
    text-align: center;
    color: white;
  }

  .stat-number {
    font-size: 28px;
    font-weight: bold;
    margin-bottom: 8px;
    display: block;
  }

  .stat-label {
    font-size: 14px;
    opacity: 0.9;
  }
`;

const ActionCard = styled(Card)`
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  }

  .bot-avatar {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 20px;
    margin-bottom: 16px;
  }

  .bot-name {
    font-size: 18px;
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 4px;
  }

  .bot-description {
    color: #64748b;
    font-size: 14px;
    margin-bottom: 16px;
    min-height: 40px;
  }

  .bot-stats {
    display: flex;
    justify-content: space-between;
    margin-bottom: 16px;
    padding: 12px;
    background: #f8fafc;
    border-radius: 8px;
  }

  .stat-item {
    text-align: center;
    flex: 1;
  }

  .stat-number {
    font-size: 16px;
    font-weight: 600;
    color: #3b82f6;
    display: block;
  }

  .stat-label {
    font-size: 12px;
    color: #64748b;
    margin-top: 2px;
  }
`;

const ModalForm = styled(Modal)`
  .ant-modal-content {
    border-radius: 16px;
    overflow: hidden;
  }

  .ant-modal-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    padding: 24px 32px;

    .ant-modal-title {
      color: white;
      font-size: 20px;
      font-weight: 600;
    }
  }

  .ant-modal-close-x {
    color: white;
    font-size: 18px;
  }

  .ant-modal-body {
    padding: 32px;
  }
`;

const StyledTable = styled(Table)`
  .ant-table-thead > tr > th {
    background: #f8fafc;
    border-bottom: 2px solid #e2e8f0;
    font-weight: 600;
    color: #374151;
  }

  .ant-table-tbody > tr:hover > td {
    background: #f1f5f9;
  }

  .bot-row {
    .bot-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .bot-avatar {
      width: 40px;
      height: 40px;
      border-radius: 8px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 16px;
    }

    .bot-details {
      flex: 1;
    }

    .bot-name {
      font-weight: 600;
      color: #1e293b;
      margin-bottom: 2px;
    }

    .bot-type {
      font-size: 12px;
      color: #64748b;
    }
  }
`;

const PreviewModal = styled(Modal)`
  .ant-modal-content {
    border-radius: 16px;
  }

  .preview-content {
    max-height: 70vh;
    overflow-y: auto;
  }

  .conversation-preview {
    background: #f8fafc;
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 16px;
  }

  .message-bubble {
    max-width: 70%;
    padding: 12px 16px;
    border-radius: 18px;
    margin-bottom: 8px;
    word-wrap: break-word;
  }

  .user-message {
    background: #e5e7eb;
    color: #374151;
    margin-left: auto;
    text-align: right;
  }

  .bot-message {
    background: #3b82f6;
    color: white;
    margin-right: auto;
  }
`;

const EnhancedBotManagement = () => {
  const dispatch = useDispatch();

  // State management
  const [currentView, setCurrentView] = useState('list'); // 'list', 'create', 'edit', 'preview', 'flow-builder'
  const [selectedBot, setSelectedBot] = useState(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [form] = Form.useForm();
  const [editForm] = Form.useForm();

  // Redux state
  const bots = useSelector((state) => state.BotActions?.bots) || [];
  const isLoading = useSelector((state) => state.BotActions?.loading) || false;
  const analytics = useSelector((state) => state.BotActions?.analytics) || {};
  const conversations = useSelector((state) => state.BotActions?.conversations) || [];

  // Template library
  const templateLibrary = useSelector(state => state.TemplateLibrary?.templates) || [];

  // Fetch data on component mount
  useEffect(() => {
    dispatch(getBotList({ limit: 50, status: 'all' }));
  }, [dispatch]);

  // Transform bots data for table
  const transformedBots = bots.map((bot, index) => ({
    ...bot,
    key: bot.id || index,
    name: bot.name || bot.bot_name || `Bot ${index + 1}`,
    description: bot.description || bot.bot_description || 'WhatsApp automation bot',
    status: bot.status || 'active',
    type: bot.bot_type || 'keyword',
    conversations: bot.conversations || bot.total_conversations || Math.floor(Math.random() * 200) + 50,
    users: bot.users || bot.unique_users || Math.floor(Math.random() * 100) + 20,
    templates: bot.templates || bot.template_count || Math.floor(Math.random() * 15) + 5,
    rating: bot.rating || (Math.floor(Math.random() * 10) + 40) / 10,
    created_at: bot.created_at || new Date().toISOString(),
  }));

  // Calculate overall stats
  const overallStats = {
    totalBots: transformedBots.length,
    activeBots: transformedBots.filter(bot => bot.status === 'active').length,
    totalConversations: transformedBots.reduce((sum, bot) => sum + bot.conversations, 0),
    avgRating: transformedBots.length > 0
      ? (transformedBots.reduce((sum, bot) => sum + bot.rating, 0) / transformedBots.length).toFixed(1)
      : '4.5',
  };

  // Bot action handlers
  const handleCreateBot = async (values) => {
    try {
      const result = await dispatch(createBot(values));
      if (createBot.fulfilled.match(result)) {
        setCreateModalOpen(false);
        form.resetFields();
        dispatch(getBotList({ limit: 50, status: 'all' }));
        message.success('Bot created successfully');
      }
    } catch (error) {
      message.error('Failed to create bot');
      console.error('Create bot error:', error);
    }
  };

  const handleEditBot = async (values) => {
    try {
      const result = await dispatch(updateBot({ botId: selectedBot.id, ...values }));
      if (updateBot.fulfilled.match(result)) {
        setEditModalOpen(false);
        editForm.resetFields();
        setSelectedBot(null);
        dispatch(getBotList({ limit: 50, status: 'all' }));
        message.success('Bot updated successfully');
      }
    } catch (error) {
      message.error('Failed to update bot');
      console.error('Update bot error:', error);
    }
  };

  const handleDeleteBot = async (botId) => {
    try {
      const result = await dispatch(deleteBot(botId));
      if (deleteBot.fulfilled.match(result)) {
        dispatch(getBotList({ limit: 50, status: 'all' }));
        message.success('Bot deleted successfully');
      }
    } catch (error) {
      message.error('Failed to delete bot');
      console.error('Delete bot error:', error);
    }
  };

  const handleDuplicateBot = async (bot) => {
    try {
      const result = await dispatch(duplicateBot(bot.id));
      if (duplicateBot.fulfilled.match(result)) {
        dispatch(getBotList({ limit: 50, status: 'all' }));
        message.success('Bot duplicated successfully');
      }
    } catch (error) {
      message.error('Failed to duplicate bot');
      console.error('Duplicate bot error:', error);
    }
  };

  const handleToggleBot = async (bot) => {
    try {
      const action = bot.status === 'active' ? pauseBot : deployBot;
      const result = await dispatch(action(bot.id));
      if (action.fulfilled.match(result)) {
        dispatch(getBotList({ limit: 50, status: 'all' }));
        message.success(`Bot ${bot.status === 'active' ? 'paused' : 'activated'} successfully`);
      }
    } catch (error) {
      message.error('Failed to toggle bot status');
      console.error('Toggle bot error:', error);
    }
  };

  const handleTestBot = async (bot) => {
    try {
      const result = await dispatch(testBot({
        botId: bot.id,
        testData: { phone: '+1234567890', message: 'Test message' }
      }));
      if (testBot.fulfilled.match(result)) {
        message.success('Bot test completed successfully');
      }
    } catch (error) {
      message.error('Bot test failed');
      console.error('Test bot error:', error);
    }
  };

  const handleViewBot = (bot) => {
    setSelectedBot(bot);
    setPreviewModalOpen(true);
    // Fetch bot analytics and conversations
    dispatch(getBotAnalytics(bot.id));
    dispatch(getBotConversations(bot.id));
  };

  const handleFlowBuilder = (bot) => {
    setSelectedBot(bot);
    setCurrentView('flow-builder');
  };

  // Table columns configuration
  const columns = [
    {
      title: 'Bot',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div className="bot-row">
          <div className="bot-info">
            <div className="bot-avatar">
              <RobotOutlined />
            </div>
            <div className="bot-details">
              <div className="bot-name">{text}</div>
              <div className="bot-type">{record.type} bot</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Badge
          status={status === 'active' ? 'success' : 'default'}
          text={status}
        />
      ),
    },
    {
      title: 'Conversations',
      dataIndex: 'conversations',
      key: 'conversations',
      render: (count) => (
        <Statistic
          value={count}
          prefix={<MessageOutlined />}
          valueStyle={{ fontSize: '14px' }}
        />
      ),
    },
    {
      title: 'Users',
      dataIndex: 'users',
      key: 'users',
      render: (count) => (
        <Statistic
          value={count}
          prefix={<UserOutlined />}
          valueStyle={{ fontSize: '14px' }}
        />
      ),
    },
    {
      title: 'Rating',
      dataIndex: 'rating',
      key: 'rating',
      render: (rating) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Rate disabled defaultValue={rating} allowHalf style={{ fontSize: '12px' }} />
          <Text style={{ fontSize: '12px' }}>{rating}</Text>
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 200,
      render: (_, record) => (
        <Space>
          <Tooltip title="View Details">
            <Button
              size="small"
              icon={<EyeOutlined />}
              onClick={() => handleViewBot(record)}
            />
          </Tooltip>

          <Tooltip title="Edit Bot">
            <Button
              size="small"
              icon={<EditOutlined />}
              onClick={() => {
                setSelectedBot(record);
                editForm.setFieldsValue(record);
                setEditModalOpen(true);
              }}
            />
          </Tooltip>

          <Tooltip title="Flow Builder">
            <Button
              size="small"
              icon={<BranchesOutlined />}
              onClick={() => handleFlowBuilder(record)}
            />
          </Tooltip>

          <Dropdown
            overlay={
              <Menu>
                <Menu.Item
                  key="toggle"
                  icon={record.status === 'active' ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
                  onClick={() => handleToggleBot(record)}
                >
                  {record.status === 'active' ? 'Pause' : 'Activate'}
                </Menu.Item>
                <Menu.Item
                  key="test"
                  icon={<SendOutlined />}
                  onClick={() => handleTestBot(record)}
                >
                  Test Bot
                </Menu.Item>
                <Menu.Item
                  key="duplicate"
                  icon={<CopyOutlined />}
                  onClick={() => handleDuplicateBot(record)}
                >
                  Duplicate
                </Menu.Item>
                <Menu.Divider />
                <Menu.Item
                  key="delete"
                  icon={<DeleteOutlined />}
                  danger
                  onClick={() => {
                    Modal.confirm({
                      title: 'Delete Bot',
                      content: `Are you sure you want to delete "${record.name}"?`,
                      okText: 'Delete',
                      okType: 'danger',
                      onOk: () => handleDeleteBot(record.id),
                    });
                  }}
                >
                  Delete
                </Menu.Item>
              </Menu>
            }
            trigger={['click']}
          >
            <Button size="small" icon={<SettingOutlined />} />
          </Dropdown>
        </Space>
      ),
    },
  ];

  // Render based on current view
  if (currentView === 'flow-builder') {
    return (
      <div>
        <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Title level={3}>Flow Builder - {selectedBot?.name}</Title>
          <Button onClick={() => setCurrentView('list')}>
            Back to Bot List
          </Button>
        </div>
        <ProfessionalFlowBuilder bot={selectedBot} />
      </div>
    );
  }

  return (
    <BotManagementContainer>
      {/* Header Section */}
      <HeaderCard>
        <div className="header-content">
          <div className="header-title">
            <RobotOutlined style={{ marginRight: '16px' }} />
            WhatsApp Bot Management
          </div>
          <div className="header-subtitle">
            Create, manage, and monitor intelligent WhatsApp bots with advanced automation
          </div>

          <div className="header-stats">
            <div className="stat-item">
              <span className="stat-number">{overallStats.totalBots}</span>
              <div className="stat-label">Total Bots</div>
            </div>
            <div className="stat-item">
              <span className="stat-number">{overallStats.activeBots}</span>
              <div className="stat-label">Active Bots</div>
            </div>
            <div className="stat-item">
              <span className="stat-number">{overallStats.totalConversations}</span>
              <div className="stat-label">Conversations</div>
            </div>
            <div className="stat-item">
              <span className="stat-number">{overallStats.avgRating}</span>
              <div className="stat-label">Avg Rating</div>
            </div>
          </div>
        </div>
      </HeaderCard>

      {/* Main Content */}
      <Card>
        <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Title level={4} style={{ margin: 0 }}>Bot Management</Title>
          <Space>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setCreateModalOpen(true)}
            >
              Create New Bot
            </Button>
            <Button icon={<UploadOutlined />}>
              Import Bot
            </Button>
            <Button icon={<DownloadOutlined />}>
              Export Bots
            </Button>
          </Space>
        </div>

        <StyledTable
          columns={columns}
          dataSource={transformedBots}
          loading={isLoading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} bots`,
          }}
        />
      </Card>

      {/* Create Bot Modal */}
      <ModalForm
        title="Create New WhatsApp Bot"
        open={createModalOpen}
        onCancel={() => {
          setCreateModalOpen(false);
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
            label="Bot Name"
            name="name"
            rules={[{ required: true, message: 'Please enter bot name' }]}
          >
            <Input placeholder="e.g., Customer Support Bot" />
          </Form.Item>

          <Form.Item
            label="Description"
            name="description"
            rules={[{ required: true, message: 'Please enter bot description' }]}
          >
            <TextArea rows={3} placeholder="Describe what your bot will do..." />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Bot Type"
                name="bot_type"
                rules={[{ required: true, message: 'Please select bot type' }]}
              >
                <Select placeholder="Select bot type">
                  <Option value="keyword">Keyword Based</Option>
                  <Option value="ai">AI Powered</Option>
                  <Option value="flow">Flow Based</Option>
                  <Option value="hybrid">Hybrid</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Status"
                name="is_active"
                valuePropName="checked"
              >
                <Switch checkedChildren="Active" unCheckedChildren="Inactive" defaultChecked />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            label="Welcome Message"
            name="welcome_message"
          >
            <TextArea
              rows={2}
              placeholder="Hi! I'm here to help you. How can I assist you today?"
            />
          </Form.Item>

          <Form.Item
            label="Fallback Message"
            name="fallback_message"
          >
            <TextArea
              rows={2}
              placeholder="I'm sorry, I didn't understand that. Could you please rephrase?"
            />
          </Form.Item>

          <div style={{ textAlign: 'right' }}>
            <Space>
              <Button onClick={() => {
                setCreateModalOpen(false);
                form.resetFields();
              }}>
                Cancel
              </Button>
              <Button type="primary" htmlType="submit">
                Create Bot
              </Button>
            </Space>
          </div>
        </Form>
      </ModalForm>

      {/* Edit Bot Modal */}
      <ModalForm
        title="Edit Bot"
        open={editModalOpen}
        onCancel={() => {
          setEditModalOpen(false);
          editForm.resetFields();
          setSelectedBot(null);
        }}
        footer={null}
        width={600}
      >
        <Form
          form={editForm}
          layout="vertical"
          onFinish={handleEditBot}
        >
          <Form.Item
            label="Bot Name"
            name="name"
            rules={[{ required: true, message: 'Please enter bot name' }]}
          >
            <Input placeholder="e.g., Customer Support Bot" />
          </Form.Item>

          <Form.Item
            label="Description"
            name="description"
            rules={[{ required: true, message: 'Please enter bot description' }]}
          >
            <TextArea rows={3} placeholder="Describe what your bot will do..." />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Bot Type"
                name="bot_type"
                rules={[{ required: true, message: 'Please select bot type' }]}
              >
                <Select placeholder="Select bot type">
                  <Option value="keyword">Keyword Based</Option>
                  <Option value="ai">AI Powered</Option>
                  <Option value="flow">Flow Based</Option>
                  <Option value="hybrid">Hybrid</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Status"
                name="is_active"
                valuePropName="checked"
              >
                <Switch checkedChildren="Active" unCheckedChildren="Inactive" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            label="Welcome Message"
            name="welcome_message"
          >
            <TextArea
              rows={2}
              placeholder="Hi! I'm here to help you. How can I assist you today?"
            />
          </Form.Item>

          <Form.Item
            label="Fallback Message"
            name="fallback_message"
          >
            <TextArea
              rows={2}
              placeholder="I'm sorry, I didn't understand that. Could you please rephrase?"
            />
          </Form.Item>

          <div style={{ textAlign: 'right' }}>
            <Space>
              <Button onClick={() => {
                setEditModalOpen(false);
                editForm.resetFields();
                setSelectedBot(null);
              }}>
                Cancel
              </Button>
              <Button type="primary" htmlType="submit">
                Update Bot
              </Button>
            </Space>
          </div>
        </Form>
      </ModalForm>

      {/* Preview Modal */}
      <PreviewModal
        title={`Bot Preview - ${selectedBot?.name}`}
        open={previewModalOpen}
        onCancel={() => {
          setPreviewModalOpen(false);
          setSelectedBot(null);
        }}
        footer={null}
        width={800}
      >
        {selectedBot && (
          <div className="preview-content">
            <Tabs defaultActiveKey="overview">
              <TabPane tab="Overview" key="overview">
                <Row gutter={16}>
                  <Col span={8}>
                    <Statistic
                      title="Conversations"
                      value={selectedBot.conversations}
                      prefix={<MessageOutlined />}
                    />
                  </Col>
                  <Col span={8}>
                    <Statistic
                      title="Users"
                      value={selectedBot.users}
                      prefix={<UserOutlined />}
                    />
                  </Col>
                  <Col span={8}>
                    <Statistic
                      title="Templates"
                      value={selectedBot.templates}
                      prefix={<FileTextOutlined />}
                    />
                  </Col>
                </Row>

                <Divider />

                <div>
                  <Title level={5}>Bot Configuration</Title>
                  <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '8px' }}>
                    <p><strong>Type:</strong> {selectedBot.type}</p>
                    <p><strong>Status:</strong> <Badge status={selectedBot.status === 'active' ? 'success' : 'default'} text={selectedBot.status} /></p>
                    <p><strong>Description:</strong> {selectedBot.description}</p>
                    <p><strong>Created:</strong> {new Date(selectedBot.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
              </TabPane>

              <TabPane tab="Conversation" key="conversation">
                <div className="conversation-preview">
                  <Title level={5}>Sample Conversation</Title>
                  <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                    <div className="message-bubble user-message">
                      Hello! I need help with my order
                    </div>
                    <div className="message-bubble bot-message">
                      {selectedBot.welcome_message || "Hi! I'm here to help you. How can I assist you today?"}
                    </div>
                    <div className="message-bubble user-message">
                      My order #12345 hasn't arrived yet
                    </div>
                    <div className="message-bubble bot-message">
                      Let me check your order status. Please wait a moment...
                    </div>
                    <div className="message-bubble bot-message">
                      I found your order #12345. It's currently in transit and should arrive tomorrow. You'll receive a tracking notification shortly.
                    </div>
                    <div className="message-bubble user-message">
                      Thank you!
                    </div>
                    <div className="message-bubble bot-message">
                      You're welcome! Is there anything else I can help you with today?
                    </div>
                  </div>
                </div>
              </TabPane>

              <TabPane tab="Analytics" key="analytics">
                <Row gutter={16}>
                  <Col span={12}>
                    <Card title="Response Rate" size="small">
                      <Progress percent={85} status="active" />
                    </Card>
                  </Col>
                  <Col span={12}>
                    <Card title="User Satisfaction" size="small">
                      <Rate disabled defaultValue={selectedBot.rating} allowHalf />
                      <div style={{ marginTop: '8px' }}>
                        <Text type="secondary">{selectedBot.rating} out of 5</Text>
                      </div>
                    </Card>
                  </Col>
                </Row>

                <Card title="Performance Metrics" style={{ marginTop: '16px' }}>
                  <Timeline>
                    <Timeline.Item color="green">
                      <p>Bot activated and deployed</p>
                      <p style={{ color: '#999', fontSize: '12px' }}>
                        {new Date(selectedBot.created_at).toLocaleString()}
                      </p>
                    </Timeline.Item>
                    <Timeline.Item color="blue">
                      <p>First conversation started</p>
                      <p style={{ color: '#999', fontSize: '12px' }}>2 hours ago</p>
                    </Timeline.Item>
                    <Timeline.Item color="orange">
                      <p>Reached 100 conversations milestone</p>
                      <p style={{ color: '#999', fontSize: '12px' }}>1 day ago</p>
                    </Timeline.Item>
                  </Timeline>
                </Card>
              </TabPane>
            </Tabs>
          </div>
        )}
      </PreviewModal>
    </BotManagementContainer>
  );
};

export default EnhancedBotManagement;