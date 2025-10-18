import React, { useState, useEffect } from 'react';
import {
  Card,
  Row,
  Col,
  Tabs,
  Typography,
  Statistic,
  Progress,
  List,
  Avatar,
  Tag,
  Button,
  Space,
  Table,
  Timeline,
  Alert,
  Tooltip,
  Badge,
  Modal,
  Form,
  Input,
  Select,
  Switch,
  Drawer,
  Divider,
  Empty,
  message,
  Dropdown,
  Menu,
} from 'antd';
import {
  DashboardOutlined,
  MessageOutlined,
  UserOutlined,
  TeamOutlined,
  RobotOutlined,
  BranchesOutlined,
  TemplateOutlined,
  ThunderboltOutlined,
  SettingOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  ArrowRightOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  ClockCircleOutlined,
  BulbOutlined,
  FilterOutlined,
  SyncOutlined,
  BarChartOutlined,
  LineChartOutlined,
  PieChartOutlined,
  TrophyOutlined,
  HeartOutlined,
  StarOutlined,
  CommentOutlined,
  SendOutlined,
  LinkOutlined,
  FileTextOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import IntentManagement from './IntentManagement';

const { Title, Text, Paragraph } = Typography;
const { TabPane } = Tabs;

// Styled Components
const DashboardContainer = styled.div`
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
    margin-bottom: 32px;
  }

  .header-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 32px;
  }

  .stat-item {
    text-align: center;
    color: white;
  }

  .stat-number {
    font-size: 32px;
    font-weight: bold;
    margin-bottom: 8px;
    display: block;
  }

  .stat-label {
    font-size: 14px;
    opacity: 0.9;
  }
`;

const MetricCard = styled(Card)`
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  }

  .metric-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }

  .metric-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    color: white;
  }

  .metric-value {
    font-size: 28px;
    font-weight: bold;
    color: #1e293b;
    margin-bottom: 4px;
  }

  .metric-label {
    color: #64748b;
    font-size: 14px;
  }

  .metric-trend {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    margin-top: 8px;
  }
`;

const RouteFlowCard = styled(Card)`
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  margin-bottom: 16px;

  .flow-step {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 16px;
    border-bottom: 1px solid #f1f5f9;

    &:last-child {
      border-bottom: none;
    }
  }

  .step-icon {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    color: white;
  }

  .step-content {
    flex: 1;
  }

  .step-title {
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 4px;
  }

  .step-description {
    color: #64748b;
    font-size: 14px;
  }

  .step-metrics {
    text-align: right;
    font-size: 12px;
  }
`;

const ComprehensiveRoutingDashboard = () => {
  const dispatch = useDispatch();

  // State management
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedTimeRange, setSelectedTimeRange] = useState('7d');
  const [routingStats, setRoutingStats] = useState({});
  const [recentActivities, setRecentActivities] = useState([]);
  const [routingFlows, setRoutingFlows] = useState([]);

  // Mock data
  useEffect(() => {
    const mockStats = {
      totalMessages: 12543,
      routedMessages: 11890,
      successfulRoutes: 10456,
      averageResponseTime: 2.3,
      intentMatches: 8967,
      templatesSent: 6543,
      botInteractions: 4321,
      agentAssignments: 3456,
    };

    const mockActivities = [
      {
        id: 1,
        type: 'intent_match',
        title: 'Intent "Order Status" matched',
        description: 'Customer inquiry routed to Customer Service team',
        timestamp: '2 minutes ago',
        icon: <BulbOutlined />,
        color: '#10b981'
      },
      {
        id: 2,
        type: 'template_sent',
        title: 'Template "Order Confirmation" sent',
        description: 'Automated response using template library',
        timestamp: '5 minutes ago',
        icon: <TemplateOutlined />,
        color: '#6366f1'
      },
      {
        id: 3,
        type: 'bot_interaction',
        title: 'Bot handled product inquiry',
        description: 'Customer Support Bot provided product information',
        timestamp: '8 minutes ago',
        icon: <RobotOutlined />,
        color: '#ec4899'
      },
      {
        id: 4,
        type: 'agent_assignment',
        title: 'Message assigned to agent',
        description: 'Technical issue escalated to Sarah Johnson',
        timestamp: '12 minutes ago',
        icon: <UserOutlined />,
        color: '#f59e0b'
      },
      {
        id: 5,
        type: 'flow_executed',
        title: 'Onboarding flow completed',
        description: 'New customer completed registration flow',
        timestamp: '15 minutes ago',
        icon: <BranchesOutlined />,
        color: '#3b82f6'
      }
    ];

    const mockFlows = [
      {
        id: 1,
        name: 'Customer Support Flow',
        description: 'Handle customer support inquiries with intelligent routing',
        steps: [
          {
            type: 'intent',
            title: 'Intent Recognition',
            description: 'Analyze message for intent keywords',
            icon: <BulbOutlined />,
            color: '#10b981',
            success_rate: 92
          },
          {
            type: 'template',
            title: 'Send Acknowledgment',
            description: 'Send template-based acknowledgment',
            icon: <TemplateOutlined />,
            color: '#6366f1',
            success_rate: 98
          },
          {
            type: 'routing',
            title: 'Route to Team',
            description: 'Assign to appropriate support team',
            icon: <TeamOutlined />,
            color: '#f59e0b',
            success_rate: 87
          }
        ],
        metrics: {
          total_processed: 1256,
          success_rate: 89,
          avg_response_time: 1.8
        }
      },
      {
        id: 2,
        name: 'Sales Inquiry Flow',
        description: 'Route sales inquiries to available sales agents',
        steps: [
          {
            type: 'intent',
            title: 'Sales Intent Detection',
            description: 'Identify sales-related keywords',
            icon: <BulbOutlined />,
            color: '#10b981',
            success_rate: 85
          },
          {
            type: 'bot',
            title: 'Initial Bot Response',
            description: 'Bot provides initial product information',
            icon: <RobotOutlined />,
            color: '#ec4899',
            success_rate: 94
          },
          {
            type: 'agent',
            title: 'Agent Assignment',
            description: 'Connect with available sales agent',
            icon: <UserOutlined />,
            color: '#3b82f6',
            success_rate: 91
          }
        ],
        metrics: {
          total_processed: 892,
          success_rate: 91,
          avg_response_time: 2.1
        }
      }
    ];

    setRoutingStats(mockStats);
    setRecentActivities(mockActivities);
    setRoutingFlows(mockFlows);
  }, [selectedTimeRange]);

  // Overview metrics
  const overviewMetrics = [
    {
      title: 'Total Messages',
      value: routingStats.totalMessages,
      icon: <MessageOutlined />,
      color: '#10b981',
      trend: { value: 12, direction: 'up' }
    },
    {
      title: 'Routed Messages',
      value: routingStats.routedMessages,
      icon: <ArrowRightOutlined />,
      color: '#3b82f6',
      trend: { value: 8, direction: 'up' }
    },
    {
      title: 'Success Rate',
      value: `${Math.round((routingStats.successfulRoutes / routingStats.routedMessages) * 100)}%`,
      icon: <CheckCircleOutlined />,
      color: '#22c55e',
      trend: { value: 3, direction: 'up' }
    },
    {
      title: 'Avg Response Time',
      value: `${routingStats.averageResponseTime}s`,
      icon: <ClockCircleOutlined />,
      color: '#f59e0b',
      trend: { value: 5, direction: 'down' }
    }
  ];

  const channelMetrics = [
    {
      title: 'Intent Matches',
      value: routingStats.intentMatches,
      icon: <BulbOutlined />,
      color: '#10b981'
    },
    {
      title: 'Templates Sent',
      value: routingStats.templatesSent,
      icon: <TemplateOutlined />,
      color: '#6366f1'
    },
    {
      title: 'Bot Interactions',
      value: routingStats.botInteractions,
      icon: <RobotOutlined />,
      color: '#ec4899'
    },
    {
      title: 'Agent Assignments',
      value: routingStats.agentAssignments,
      icon: <UserOutlined />,
      color: '#3b82f6'
    }
  ];

  const renderOverviewTab = () => (
    <div>
      {/* Overview Metrics */}
      <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
        {overviewMetrics.map((metric, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <MetricCard>
              <div className="metric-header">
                <div className="metric-icon" style={{ background: metric.color }}>
                  {metric.icon}
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="metric-value">{metric.value}</div>
                  <div className="metric-label">{metric.title}</div>
                  {metric.trend && (
                    <div className="metric-trend">
                      <span style={{ color: metric.trend.direction === 'up' ? '#22c55e' : '#ef4444' }}>
                        {metric.trend.direction === 'up' ? '↗' : '↘'} {metric.trend.value}%
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </MetricCard>
          </Col>
        ))}
      </Row>

      {/* Channel Breakdown */}
      <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
        <Col xs={24} lg={16}>
          <Card title="Routing Performance" extra={
            <Select defaultValue="7d" onChange={setSelectedTimeRange} style={{ width: 120 }}>
              <Select.Option value="1d">Last 24h</Select.Option>
              <Select.Option value="7d">Last 7 days</Select.Option>
              <Select.Option value="30d">Last 30 days</Select.Option>
              <Select.Option value="90d">Last 90 days</Select.Option>
            </Select>
          }>
            <Row gutter={[16, 16]}>
              {channelMetrics.map((metric, index) => (
                <Col xs={12} sm={6} key={index}>
                  <div style={{ textAlign: 'center', padding: '16px' }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      background: metric.color,
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 12px',
                      color: 'white',
                      fontSize: '20px'
                    }}>
                      {metric.icon}
                    </div>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', marginBottom: '4px' }}>
                      {metric.value}
                    </div>
                    <div style={{ color: '#64748b', fontSize: '14px' }}>
                      {metric.title}
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="Recent Activity" extra={<Button size="small" icon={<SyncOutlined />}>Refresh</Button>}>
            <List
              dataSource={recentActivities.slice(0, 5)}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={
                      <Avatar style={{ background: item.color }} icon={item.icon} />
                    }
                    title={<Text strong>{item.title}</Text>}
                    description={
                      <div>
                        <div style={{ color: '#64748b', fontSize: '12px', marginBottom: '4px' }}>
                          {item.description}
                        </div>
                        <Text type="secondary" style={{ fontSize: '11px' }}>
                          {item.timestamp}
                        </Text>
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
            <Button type="link" style={{ padding: 0, marginTop: '8px' }}>
              View all activities →
            </Button>
          </Card>
        </Col>
      </Row>

      {/* Routing Flows */}
      <Card title="Active Routing Flows" extra={
        <Space>
          <Button icon={<PlusOutlined />}>Create Flow</Button>
          <Button icon={<SettingOutlined />}>Configure</Button>
        </Space>
      }>
        {routingFlows.map((flow) => (
          <RouteFlowCard key={flow.id} title={flow.name} extra={
            <Badge status="success" text="Active" />
          }>
            <div style={{ marginBottom: '16px' }}>
              <Text type="secondary">{flow.description}</Text>
            </div>

            {flow.steps.map((step, index) => (
              <div key={index} className="flow-step">
                <div className="step-icon" style={{ background: step.color }}>
                  {step.icon}
                </div>
                <div className="step-content">
                  <div className="step-title">{step.title}</div>
                  <div className="step-description">{step.description}</div>
                </div>
                <div className="step-metrics">
                  <div style={{ color: '#22c55e', fontWeight: 600 }}>
                    {step.success_rate}% Success
                  </div>
                </div>
                {index < flow.steps.length - 1 && (
                  <ArrowRightOutlined style={{ color: '#94a3b8' }} />
                )}
              </div>
            ))}

            <Divider />

            <Row gutter={16} style={{ textAlign: 'center' }}>
              <Col span={8}>
                <Statistic
                  title="Processed"
                  value={flow.metrics.total_processed}
                  valueStyle={{ fontSize: '16px' }}
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="Success Rate"
                  value={flow.metrics.success_rate}
                  suffix="%"
                  valueStyle={{ fontSize: '16px', color: '#22c55e' }}
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="Avg Response"
                  value={flow.metrics.avg_response_time}
                  suffix="s"
                  valueStyle={{ fontSize: '16px' }}
                />
              </Col>
            </Row>
          </RouteFlowCard>
        ))}
      </Card>
    </div>
  );

  return (
    <DashboardContainer>
      {/* Header Section */}
      <HeaderCard>
        <div className="header-content">
          <div className="header-title">
            <DashboardOutlined style={{ marginRight: '16px' }} />
            Comprehensive Routing Dashboard
          </div>
          <div className="header-subtitle">
            Unified view of all routing components: Intents, Templates, Flows, Bots, Agents & Teams
          </div>

          <div className="header-stats">
            <div className="stat-item">
              <span className="stat-number">{routingStats.totalMessages}</span>
              <div className="stat-label">Messages Processed</div>
            </div>
            <div className="stat-item">
              <span className="stat-number">{Math.round((routingStats.successfulRoutes / routingStats.routedMessages) * 100)}%</span>
              <div className="stat-label">Routing Success</div>
            </div>
            <div className="stat-item">
              <span className="stat-number">{routingStats.averageResponseTime}s</span>
              <div className="stat-label">Avg Response Time</div>
            </div>
            <div className="stat-item">
              <span className="stat-number">{routingStats.intentMatches}</span>
              <div className="stat-label">Intent Matches</div>
            </div>
          </div>
        </div>
      </HeaderCard>

      {/* Main Dashboard Tabs */}
      <Card>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          size="large"
          tabBarStyle={{ marginBottom: '24px' }}
        >
          <TabPane
            tab={
              <span>
                <DashboardOutlined />
                Overview
              </span>
            }
            key="overview"
          >
            {renderOverviewTab()}
          </TabPane>

          <TabPane
            tab={
              <span>
                <BulbOutlined />
                Intent Management
              </span>
            }
            key="intents"
          >
            <IntentManagement />
          </TabPane>

          <TabPane
            tab={
              <span>
                <TemplateOutlined />
                Template Library
              </span>
            }
            key="templates"
          >
            <Alert
              message="Template Library Integration"
              description="Template library is integrated with the intent system. Templates can be selected in intent replies and used in automated responses."
              type="info"
              showIcon
              style={{ marginBottom: '24px' }}
            />
            {/* Template library component would go here */}
          </TabPane>

          <TabPane
            tab={
              <span>
                <BranchesOutlined />
                Flow Builder
              </span>
            }
            key="flows"
          >
            <Alert
              message="Professional Flow Builder"
              description="Visual flow builder for creating complex conversation flows with drag-and-drop interface."
              type="info"
              showIcon
              style={{ marginBottom: '24px' }}
            />
            {/* Professional flow builder component would go here */}
          </TabPane>

          <TabPane
            tab={
              <span>
                <RobotOutlined />
                Bot Management
              </span>
            }
            key="bots"
          >
            <Alert
              message="Enhanced Bot Management"
              description="Comprehensive bot creation and management with CRUD operations, preview, and flow integration."
              type="info"
              showIcon
              style={{ marginBottom: '24px' }}
            />
            {/* Enhanced bot management component would go here */}
          </TabPane>

          <TabPane
            tab={
              <span>
                <TeamOutlined />
                Team & Agent Routing
              </span>
            }
            key="teams"
          >
            <Alert
              message="Team and Agent Management"
              description="Configure teams and agents for intelligent message routing based on availability, expertise, and workload."
              type="info"
              showIcon
              style={{ marginBottom: '24px' }}
            />
            {/* Team and agent management would go here */}
          </TabPane>

          <TabPane
            tab={
              <span>
                <BarChartOutlined />
                Analytics
              </span>
            }
            key="analytics"
          >
            <Row gutter={[24, 24]}>
              <Col xs={24} lg={12}>
                <Card title="Routing Performance Trends">
                  <div style={{ textAlign: 'center', padding: '40px' }}>
                    <LineChartOutlined style={{ fontSize: '48px', color: '#94a3b8' }} />
                    <div style={{ marginTop: '16px', color: '#64748b' }}>
                      Performance analytics charts would be displayed here
                    </div>
                  </div>
                </Card>
              </Col>
              <Col xs={24} lg={12}>
                <Card title="Intent Distribution">
                  <div style={{ textAlign: 'center', padding: '40px' }}>
                    <PieChartOutlined style={{ fontSize: '48px', color: '#94a3b8' }} />
                    <div style={{ marginTop: '16px', color: '#64748b' }}>
                      Intent distribution charts would be displayed here
                    </div>
                  </div>
                </Card>
              </Col>
              <Col xs={24}>
                <Card title="Detailed Activity Log">
                  <List
                    dataSource={recentActivities}
                    renderItem={(item) => (
                      <List.Item>
                        <List.Item.Meta
                          avatar={<Avatar style={{ background: item.color }} icon={item.icon} />}
                          title={item.title}
                          description={`${item.description} • ${item.timestamp}`}
                        />
                      </List.Item>
                    )}
                  />
                </Card>
              </Col>
            </Row>
          </TabPane>
        </Tabs>
      </Card>
    </DashboardContainer>
  );
};

export default ComprehensiveRoutingDashboard;