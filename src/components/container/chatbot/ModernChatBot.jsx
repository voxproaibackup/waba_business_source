import React, { useState } from 'react';
import {
  Card,
  Row,
  Col,
  Button,
  Typography,
  Space,
  Tabs,
  List,
  Avatar,
  Badge,
  Progress,
  Statistic,
  Input,
  Select,
  Switch,
  Divider,
  Tag,
  Timeline,
  Table,
  Modal,
  Form,
  InputNumber
} from 'antd';
import {
  RobotOutlined,
  PlusOutlined,
  SettingOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  EditOutlined,
  DeleteOutlined,
  MessageOutlined,
  UserOutlined,
  BranchesOutlined,
  ThunderboltOutlined,
  LineChartOutlined,
  ApiOutlined,
  BulbOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons';
import styled from 'styled-components';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { TextArea } = Input;

// Professional Container - WATI/DoubleTick Style
const ModernContainer = styled.div`
  background: #f8f9fa;
  padding: 24px;
  min-height: calc(100vh - 120px);
`;

const StyledCard = styled(Card)`
  border-radius: 12px !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06) !important;
  border: 1px solid #e8e8e8 !important;
  
  .ant-card-head {
    border-bottom: 1px solid #f0f0f0 !important;
    background: #fafafa !important;
    border-radius: 12px 12px 0 0 !important;
  }
  
  .ant-card-head-title {
    color: #2c3e50 !important;
    font-weight: 600 !important;
  }
`;

const HeaderSection = styled.div`
  background: white;
  padding: 24px;
  border-radius: 12px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  border: 1px solid #e8e8e8;
`;

const BotCard = styled(Card)`
  border-radius: 12px !important;
  transition: all 0.3s ease !important;
  cursor: pointer;
  border: 2px solid transparent !important;
  
  &:hover {
    border-color: #25D366 !important;
    box-shadow: 0 4px 12px rgba(37, 211, 102, 0.15) !important;
    transform: translateY(-2px);
  }
  
  .ant-card-meta-title {
    color: #2c3e50 !important;
    font-weight: 600 !important;
  }
  
  .ant-card-meta-description {
    color: #6b7280 !important;
  }
`;

const MetricCard = styled(Card)`
  text-align: center;
  border-radius: 12px !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06) !important;
  border: 1px solid #e8e8e8 !important;
  
  .ant-statistic-title {
    color: #6b7280 !important;
    font-size: 14px !important;
  }
  
  .ant-statistic-content {
    color: #2c3e50 !important;
  }
`;

const ActionButton = styled(Button)`
  border-radius: 8px !important;
  
  &.ant-btn-primary {
    background: #25D366 !important;
    border-color: #25D366 !important;
  }
`;

const ModernChatBot = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedBot, setSelectedBot] = useState(null);

  // Mock data
  const bots = [
    {
      id: 1,
      name: "Customer Support Bot",
      description: "Handles general customer inquiries and support requests",
      status: "active",
      conversations: 1247,
      successRate: 85,
      avgResponseTime: "1.2s",
      created: "2024-01-15",
      flows: 8,
      triggers: 15
    },
    {
      id: 2,
      name: "Sales Assistant Bot", 
      description: "Assists with product inquiries and sales processes",
      status: "active",
      conversations: 892,
      successRate: 78,
      avgResponseTime: "0.8s", 
      created: "2024-02-03",
      flows: 12,
      triggers: 22
    },
    {
      id: 3,
      name: "FAQ Bot",
      description: "Answers frequently asked questions automatically",
      status: "paused",
      conversations: 2134,
      successRate: 92,
      avgResponseTime: "0.5s",
      created: "2024-01-08",
      flows: 6,
      triggers: 18
    }
  ];

  const overviewMetrics = [
    { title: "Total Bots", value: 3, icon: <RobotOutlined />, color: "#1890ff" },
    { title: "Active Conversations", value: 156, icon: <MessageOutlined />, color: "#52c41a" },
    { title: "Success Rate", value: "85%", icon: <CheckCircleOutlined />, color: "#25D366" },
    { title: "Avg Response Time", value: "0.8s", icon: <ThunderboltOutlined />, color: "#fa8c16" }
  ];

  const recentActivity = [
    { id: 1, type: "conversation", message: "Customer Support Bot handled inquiry #12345", time: "5 min ago", status: "success" },
    { id: 2, type: "update", message: "Sales Assistant Bot flow updated", time: "15 min ago", status: "info" },
    { id: 3, type: "error", message: "FAQ Bot encountered error in flow 'Returns'", time: "1 hour ago", status: "error" },
    { id: 4, type: "conversation", message: "New conversation started with Sales Assistant Bot", time: "2 hours ago", status: "success" }
  ];

  const performanceData = [
    { bot: "Customer Support Bot", conversations: 1247, success: 85, errors: 23 },
    { bot: "Sales Assistant Bot", conversations: 892, success: 78, errors: 18 },
    { bot: "FAQ Bot", conversations: 2134, success: 92, errors: 12 }
  ];

  const columns = [
    {
      title: 'Bot Name',
      dataIndex: 'bot',
      key: 'bot',
      render: (text) => <Text strong>{text}</Text>
    },
    {
      title: 'Conversations',
      dataIndex: 'conversations',
      key: 'conversations',
      render: (value) => <Text>{value.toLocaleString()}</Text>
    },
    {
      title: 'Success Rate',
      dataIndex: 'success',
      key: 'success',
      render: (value) => (
        <div>
          <Progress percent={value} size="small" strokeColor="#25D366" />
          <Text strong>{value}%</Text>
        </div>
      )
    },
    {
      title: 'Errors',
      dataIndex: 'errors',
      key: 'errors',
      render: (value) => <Tag color={value > 20 ? 'red' : 'orange'}>{value}</Tag>
    }
  ];

  const tabItems = [
    {
      key: 'overview',
      label: 'Overview',
      children: (
        <Row gutter={[24, 24]}>
          {overviewMetrics.map((metric, index) => (
            <Col xs={24} sm={12} lg={6} key={index}>
              <MetricCard>
                <Statistic
                  title={metric.title}
                  value={metric.value}
                  prefix={
                    <div style={{ color: metric.color }}>
                      {metric.icon}
                    </div>
                  }
                />
              </MetricCard>
            </Col>
          ))}
          
          <Col xs={24} lg={16}>
            <StyledCard title="Performance Analytics">
              <Table 
                dataSource={performanceData}
                columns={columns}
                pagination={false}
                size="small"
              />
            </StyledCard>
          </Col>
          
          <Col xs={24} lg={8}>
            <StyledCard title="Recent Activity">
              <Timeline>
                {recentActivity.map(activity => (
                  <Timeline.Item 
                    key={activity.id}
                    color={activity.status === 'success' ? 'green' : activity.status === 'error' ? 'red' : 'blue'}
                  >
                    <Text>{activity.message}</Text>
                    <br />
                    <Text type="secondary" style={{ fontSize: '12px' }}>{activity.time}</Text>
                  </Timeline.Item>
                ))}
              </Timeline>
            </StyledCard>
          </Col>
        </Row>
      )
    },
    {
      key: 'bots',
      label: 'My Bots',
      children: (
        <Row gutter={[24, 24]}>
          <Col span={24}>
            <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between' }}>
              <Space>
                <Input placeholder="Search bots..." prefix={<RobotOutlined />} style={{ width: 300 }} />
                <Select defaultValue="all" style={{ width: 120 }}>
                  <Option value="all">All Status</Option>
                  <Option value="active">Active</Option>
                  <Option value="paused">Paused</Option>
                </Select>
              </Space>
              <ActionButton type="primary" icon={<PlusOutlined />}>
                Create New Bot
              </ActionButton>
            </div>
          </Col>
          
          {bots.map(bot => (
            <Col xs={24} lg={8} key={bot.id}>
              <BotCard
                actions={[
                  <Button type="text" icon={<EditOutlined />}>Edit</Button>,
                  <Button type="text" icon={<SettingOutlined />}>Settings</Button>,
                  <Button 
                    type="text" 
                    icon={bot.status === 'active' ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
                  >
                    {bot.status === 'active' ? 'Pause' : 'Start'}
                  </Button>
                ]}
              >
                <Card.Meta
                  avatar={
                    <Avatar 
                      size={48} 
                      icon={<RobotOutlined />}
                      style={{ 
                        background: bot.status === 'active' ? '#25D366' : '#d9d9d9',
                        color: 'white'
                      }}
                    />
                  }
                  title={bot.name}
                  description={bot.description}
                />
                
                <div style={{ marginTop: 16 }}>
                  <Badge 
                    status={bot.status === 'active' ? 'success' : 'default'} 
                    text={bot.status.charAt(0).toUpperCase() + bot.status.slice(1)}
                  />
                  
                  <Divider />
                  
                  <Row gutter={16}>
                    <Col span={12}>
                      <Statistic 
                        title="Conversations"
                        value={bot.conversations}
                        valueStyle={{ fontSize: 16 }}
                      />
                    </Col>
                    <Col span={12}>
                      <Statistic 
                        title="Success Rate"
                        value={bot.successRate}
                        suffix="%"
                        valueStyle={{ fontSize: 16, color: bot.successRate > 80 ? '#25D366' : '#fa8c16' }}
                      />
                    </Col>
                  </Row>
                  
                  <div style={{ marginTop: 12 }}>
                    <Space split={<Divider type="vertical" />}>
                      <Text type="secondary">
                        <BranchesOutlined /> {bot.flows} flows
                      </Text>
                      <Text type="secondary">
                        <ApiOutlined /> {bot.triggers} triggers
                      </Text>
                    </Space>
                  </div>
                  
                  <div style={{ marginTop: 8 }}>
                    <Text type="secondary">Response Time: </Text>
                    <Text strong>{bot.avgResponseTime}</Text>
                  </div>
                </div>
              </BotCard>
            </Col>
          ))}
        </Row>
      )
    },
    {
      key: 'flows',
      label: 'Conversation Flows',
      children: (
        <Row gutter={[24, 24]}>
          <Col span={24}>
            <StyledCard 
              title="Flow Builder"
              extra={<ActionButton type="primary" icon={<PlusOutlined />}>New Flow</ActionButton>}
            >
              <div style={{ textAlign: 'center', padding: 60, color: '#999' }}>
                <BranchesOutlined style={{ fontSize: 64, marginBottom: 24 }} />
                <br />
                <Title level={3} style={{ color: '#999' }}>Visual Flow Builder</Title>
                <Paragraph style={{ color: '#999' }}>
                  Create and manage conversation flows with our drag-and-drop interface
                </Paragraph>
                <ActionButton type="primary" icon={<PlusOutlined />}>
                  Create Your First Flow
                </ActionButton>
              </div>
            </StyledCard>
          </Col>
        </Row>
      )
    },
    {
      key: 'analytics',
      label: 'Analytics',
      children: (
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={16}>
            <StyledCard title="Conversation Analytics">
              <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>
                <LineChartOutlined style={{ fontSize: 48, marginBottom: 16 }} />
                <br />
                <Title level={4} style={{ color: '#999' }}>Analytics Dashboard</Title>
                <Paragraph style={{ color: '#999' }}>
                  View detailed analytics and insights about your chatbot performance
                </Paragraph>
              </div>
            </StyledCard>
          </Col>
          
          <Col xs={24} lg={8}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <MetricCard>
                <Statistic
                  title="Total Messages Today"
                  value={2847}
                  prefix={<MessageOutlined />}
                />
              </MetricCard>
              
              <MetricCard>
                <Statistic
                  title="Bot Accuracy"
                  value={87.5}
                  suffix="%"
                  prefix={<BulbOutlined />}
                />
              </MetricCard>
              
              <MetricCard>
                <Statistic
                  title="User Satisfaction"
                  value={4.2}
                  suffix="/5.0"
                  prefix={<CheckCircleOutlined />}
                />
              </MetricCard>
            </Space>
          </Col>
        </Row>
      )
    }
  ];

  return (
    <ModernContainer>
      <HeaderSection>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <Title level={2} style={{ margin: 0, color: '#2c3e50' }}>
              <RobotOutlined style={{ marginRight: 12 }} />
              Chatbot Management
            </Title>
            <Paragraph style={{ margin: '8px 0 0', color: '#6b7280' }}>
              Create, manage, and monitor your intelligent chatbots
            </Paragraph>
          </div>
          
          <Space>
            <ActionButton icon={<SettingOutlined />}>Settings</ActionButton>
            <ActionButton type="primary" icon={<PlusOutlined />}>
              Create Bot
            </ActionButton>
          </Space>
        </div>
      </HeaderSection>

      <StyledCard>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={tabItems}
          size="large"
        />
      </StyledCard>
    </ModernContainer>
  );
};

export default ModernChatBot;