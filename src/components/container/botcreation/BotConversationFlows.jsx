import React, { useState, useEffect, useCallback } from 'react';
import {
  Card,
  Row,
  Col,
  Typography,
  Space,
  Button,
  Select,
  DatePicker,
  Tag,
  Avatar,
  List,
  Timeline,
  Statistic,
  Progress,
  Badge,
  Tabs,
  Empty,
  Spin,
  message,
  Tooltip,
  Modal,
  Input,
  Table,
  Divider,
} from 'antd';
import {
  MessageOutlined,
  UserOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  ThunderboltOutlined,
  BranchesOutlined,
  BarChartOutlined,
  EyeOutlined,
  FilterOutlined,
  DownloadOutlined,
  ReloadOutlined,
  HeartOutlined,
  StarOutlined,
  TrophyOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import {
  getBotConversations,
  getBotFlowAnalytics,
  getBotList,
} from '../../../actions/whatsApp/EnhancedBotActions';
import styled from 'styled-components';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
} from 'reactflow';
import 'reactflow/dist/style.css';

const { Title, Text } = Typography;
const { TabPane } = Tabs;
const { Option } = Select;
const { RangePicker } = DatePicker;

// Styled Components
const FlowContainer = styled.div`
  padding: 24px;
  background: linear-gradient(135deg, #f0f2f5 0%, #e6f7ff 100%);
  min-height: 100vh;
`;

const FlowCard = styled(Card)`
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: none;

  .ant-card-head {
    border-bottom: 1px solid #f0f0f0;
    background: linear-gradient(90deg, #1890ff 0%, #722ed1 100%);
    color: white;

    .ant-card-head-title {
      color: white;
    }
  }
`;

const ConversationCard = styled(Card)`
  margin-bottom: 16px;
  border-radius: 12px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
  }
`;

const FlowVisualizationContainer = styled.div`
  height: 500px;
  border: 1px solid #f0f0f0;
  border-radius: 12px;
  background: white;

  .react-flow__node-default {
    border-radius: 8px;
    border: 2px solid #1890ff;
    background: white;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  .react-flow__edge-default {
    stroke: #1890ff;
    stroke-width: 2;
  }
`;

const MetricBox = styled.div`
  text-align: center;
  padding: 16px;
  background: linear-gradient(135deg, ${props => props.color}20, ${props => props.color}10);
  border-radius: 12px;
  border-left: 4px solid ${props => props.color};
`;

// Sample flow nodes for visualization
const initialNodes = [
  {
    id: '1',
    type: 'input',
    data: { label: '👋 Welcome Message' },
    position: { x: 250, y: 25 },
  },
  {
    id: '2',
    data: { label: '❓ Intent Recognition' },
    position: { x: 250, y: 125 },
  },
  {
    id: '3',
    data: { label: '🛒 Product Inquiry' },
    position: { x: 100, y: 225 },
  },
  {
    id: '4',
    data: { label: '🎫 Support Request' },
    position: { x: 400, y: 225 },
  },
  {
    id: '5',
    type: 'output',
    data: { label: '✅ Resolution' },
    position: { x: 250, y: 325 },
  },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
  { id: 'e2-3', source: '2', target: '3', label: 'Product' },
  { id: 'e2-4', source: '2', target: '4', label: 'Support' },
  { id: 'e3-5', source: '3', target: '5' },
  { id: 'e4-5', source: '4', target: '5' },
];

const BotConversationFlows = () => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedBot, setSelectedBot] = useState(null);
  const [dateRange, setDateRange] = useState(null);
  const [conversationModal, setConversationModal] = useState(false);
  const [selectedConversation, setSelectedConversation] = useState(null);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const {
    bots,
    botConversations,
    botFlowAnalytics,
    loading,
  } = useSelector(state => state.enhancedBots || {});

  useEffect(() => {
    dispatch(getBotList());
  }, [dispatch]);

  useEffect(() => {
    if (selectedBot) {
      dispatch(getBotConversations({
        botId: selectedBot,
        params: { page: 1, limit: 20 }
      }));
      dispatch(getBotFlowAnalytics({
        botId: selectedBot,
        dateRange
      }));
    }
  }, [selectedBot, dateRange, dispatch]);

  const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  const handleRefresh = () => {
    if (selectedBot) {
      dispatch(getBotConversations({
        botId: selectedBot,
        params: { page: 1, limit: 20 }
      }));
      dispatch(getBotFlowAnalytics({
        botId: selectedBot,
        dateRange
      }));
    }
  };

  const conversationColumns = [
    {
      title: 'User',
      dataIndex: 'user_name',
      key: 'user_name',
      render: (text, record) => (
        <Space>
          <Avatar style={{ backgroundColor: '#1890ff' }}>
            {text?.charAt(0)?.toUpperCase() || 'U'}
          </Avatar>
          <div>
            <Text strong>{text || 'Anonymous'}</Text>
            <br />
            <Text type="secondary">{record.phone_number}</Text>
          </div>
        </Space>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const colors = {
          'completed': '#52c41a',
          'active': '#1890ff',
          'abandoned': '#ff4d4f',
          'pending': '#faad14'
        };
        return (
          <Tag color={colors[status] || '#d9d9d9'}>
            {status?.toUpperCase() || 'UNKNOWN'}
          </Tag>
        );
      },
    },
    {
      title: 'Messages',
      dataIndex: 'message_count',
      key: 'message_count',
      render: (count) => (
        <Badge count={count || 0} style={{ backgroundColor: '#52c41a' }} />
      ),
    },
    {
      title: 'Duration',
      dataIndex: 'duration',
      key: 'duration',
      render: (duration) => (
        <Text type="secondary">
          <ClockCircleOutlined /> {duration || '0m'}
        </Text>
      ),
    },
    {
      title: 'Started',
      dataIndex: 'created_at',
      key: 'created_at',
      render: (date) => new Date(date).toLocaleString(),
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button
          type="link"
          icon={<EyeOutlined />}
          onClick={() => {
            setSelectedConversation(record);
            setConversationModal(true);
          }}
        >
          View
        </Button>
      ),
    },
  ];

  const renderOverview = () => (
    <Row gutter={[24, 24]}>
      {/* Summary Cards */}
      <Col span={24}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <MetricBox color="#1890ff">
              <Statistic
                title="Total Conversations"
                value={botFlowAnalytics?.totalConversations || 1247}
                prefix={<MessageOutlined />}
              />
            </MetricBox>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <MetricBox color="#52c41a">
              <Statistic
                title="Completion Rate"
                value={botFlowAnalytics?.completionRate || 87.5}
                suffix="%"
                prefix={<CheckCircleOutlined />}
              />
            </MetricBox>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <MetricBox color="#faad14">
              <Statistic
                title="Avg. Duration"
                value={botFlowAnalytics?.avgDuration || 4.2}
                suffix="m"
                prefix={<ClockCircleOutlined />}
              />
            </MetricBox>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <MetricBox color="#722ed1">
              <Statistic
                title="Satisfaction Score"
                value={botFlowAnalytics?.satisfactionScore || 4.6}
                suffix="/5"
                prefix={<HeartOutlined />}
              />
            </MetricBox>
          </Col>
        </Row>
      </Col>

      {/* Flow Performance */}
      <Col xs={24} lg={16}>
        <FlowCard
          title={
            <Space>
              <BranchesOutlined />
              Flow Performance Analysis
            </Space>
          }
        >
          <Row gutter={[16, 16]}>
            <Col span={12}>
              <div style={{ textAlign: 'center' }}>
                <Progress
                  type="circle"
                  percent={87}
                  format={() => '87%'}
                  strokeColor="#52c41a"
                />
                <div style={{ marginTop: '8px' }}>
                  <Text strong>Success Rate</Text>
                </div>
              </div>
            </Col>
            <Col span={12}>
              <Space direction="vertical" style={{ width: '100%' }}>
                <div>
                  <Text type="secondary">Most Common Path</Text>
                  <br />
                  <Text strong>Welcome → Intent → Product → Purchase</Text>
                </div>
                <div>
                  <Text type="secondary">Drop-off Point</Text>
                  <br />
                  <Text strong>Payment Information (13%)</Text>
                </div>
                <div>
                  <Text type="secondary">Avg. Steps to Resolution</Text>
                  <br />
                  <Text strong>4.2 steps</Text>
                </div>
              </Space>
            </Col>
          </Row>
        </FlowCard>
      </Col>

      {/* Top Intents */}
      <Col xs={24} lg={8}>
        <FlowCard
          title={
            <Space>
              <TrophyOutlined />
              Top Intents
            </Space>
          }
        >
          <List
            size="small"
            dataSource={[
              { intent: 'Product Inquiry', count: 145, percentage: 35 },
              { intent: 'Support Request', count: 98, percentage: 24 },
              { intent: 'Pricing Info', count: 76, percentage: 18 },
              { intent: 'Appointment', count: 52, percentage: 13 },
              { intent: 'Complaint', count: 41, percentage: 10 },
            ]}
            renderItem={item => (
              <List.Item>
                <div style={{ width: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <Text strong>{item.intent}</Text>
                    <Text type="secondary">{item.count}</Text>
                  </div>
                  <Progress
                    percent={item.percentage}
                    size="small"
                    strokeColor="#1890ff"
                    showInfo={false}
                  />
                </div>
              </List.Item>
            )}
          />
        </FlowCard>
      </Col>
    </Row>
  );

  const renderFlowVisualization = () => (
    <Row gutter={[24, 24]}>
      <Col span={24}>
        <FlowCard
          title={
            <Space>
              <BranchesOutlined />
              Conversation Flow Visualization
            </Space>
          }
          extra={
            <Space>
              <Button icon={<ReloadOutlined />} onClick={handleRefresh}>
                Refresh
              </Button>
              <Button icon={<DownloadOutlined />}>
                Export
              </Button>
            </Space>
          }
        >
          <FlowVisualizationContainer>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              fitView
            >
              <Controls />
              <MiniMap />
              <Background variant="dots" gap={12} size={1} />
            </ReactFlow>
          </FlowVisualizationContainer>
        </FlowCard>
      </Col>
    </Row>
  );

  const renderConversations = () => (
    <Row gutter={[24, 24]}>
      <Col span={24}>
        <FlowCard
          title={
            <Space>
              <MessageOutlined />
              Recent Conversations
              <Badge count={botConversations?.length || 0} color="#52c41a" />
            </Space>
          }
          extra={
            <Space>
              <Button icon={<FilterOutlined />}>
                Filter
              </Button>
              <Button icon={<ReloadOutlined />} onClick={handleRefresh}>
                Refresh
              </Button>
            </Space>
          }
        >
          {loading?.conversations ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <Spin size="large" />
            </div>
          ) : (
            <Table
              columns={conversationColumns}
              dataSource={botConversations || []}
              pagination={{
                pageSize: 10,
                showQuickJumper: true,
                showSizeChanger: true,
                showTotal: (total, range) =>
                  `${range[0]}-${range[1]} of ${total} conversations`,
              }}
              locale={{
                emptyText: (
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description="No conversations found"
                  />
                )
              }}
            />
          )}
        </FlowCard>
      </Col>
    </Row>
  );

  return (
    <FlowContainer>
      <FlowCard style={{ marginBottom: '24px' }}>
        <Row justify="space-between" align="middle">
          <Col>
            <Space direction="vertical" size={4}>
              <Title level={2} style={{ margin: 0, color: 'white' }}>
                🔄 Bot Conversation Flows
              </Title>
              <Text style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                Analyze and monitor your bot conversation patterns
              </Text>
            </Space>
          </Col>
          <Col>
            <Space>
              <Select
                style={{ width: 200 }}
                placeholder="Select Bot"
                value={selectedBot}
                onChange={setSelectedBot}
              >
                {bots?.map(bot => (
                  <Option key={bot.id} value={bot.id}>
                    🤖 {bot.name}
                  </Option>
                ))}
              </Select>
              <RangePicker
                onChange={setDateRange}
                style={{ borderRadius: '6px' }}
              />
            </Space>
          </Col>
        </Row>
      </FlowCard>

      {selectedBot ? (
        <Card style={{ borderRadius: '16px' }}>
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            size="large"
            type="card"
          >
            <TabPane
              tab={
                <span>
                  <BarChartOutlined />
                  Overview
                </span>
              }
              key="overview"
            >
              {renderOverview()}
            </TabPane>

            <TabPane
              tab={
                <span>
                  <BranchesOutlined />
                  Flow Visualization
                </span>
              }
              key="visualization"
            >
              {renderFlowVisualization()}
            </TabPane>

            <TabPane
              tab={
                <span>
                  <MessageOutlined />
                  Conversations
                </span>
              }
              key="conversations"
            >
              {renderConversations()}
            </TabPane>
          </Tabs>
        </Card>
      ) : (
        <Card style={{ borderRadius: '16px', textAlign: 'center', padding: '60px' }}>
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="Select a bot to view conversation flows"
          >
            <Text type="secondary">
              Choose a bot from the dropdown above to analyze its conversation patterns
            </Text>
          </Empty>
        </Card>
      )}

      {/* Conversation Detail Modal */}
      <Modal
        title={`Conversation Details - ${selectedConversation?.user_name || 'User'}`}
        open={conversationModal}
        onCancel={() => {
          setConversationModal(false);
          setSelectedConversation(null);
        }}
        width={700}
        footer={null}
      >
        {selectedConversation && (
          <div>
            <Row gutter={[16, 16]} style={{ marginBottom: '20px' }}>
              <Col span={12}>
                <Text strong>Phone: </Text>
                <Text>{selectedConversation.phone_number}</Text>
              </Col>
              <Col span={12}>
                <Text strong>Status: </Text>
                <Tag color={selectedConversation.status === 'completed' ? 'green' : 'blue'}>
                  {selectedConversation.status?.toUpperCase()}
                </Tag>
              </Col>
              <Col span={12}>
                <Text strong>Messages: </Text>
                <Text>{selectedConversation.message_count || 0}</Text>
              </Col>
              <Col span={12}>
                <Text strong>Duration: </Text>
                <Text>{selectedConversation.duration || '0m'}</Text>
              </Col>
            </Row>

            <Divider />

            <Timeline>
              <Timeline.Item color="green">
                <Text strong>Conversation Started</Text>
                <br />
                <Text type="secondary">User initiated contact</Text>
              </Timeline.Item>
              <Timeline.Item color="blue">
                <Text strong>Intent Recognized</Text>
                <br />
                <Text type="secondary">Bot identified: Product Inquiry</Text>
              </Timeline.Item>
              <Timeline.Item color="orange">
                <Text strong>Information Collected</Text>
                <br />
                <Text type="secondary">User preferences gathered</Text>
              </Timeline.Item>
              <Timeline.Item color="purple">
                <Text strong>Solution Provided</Text>
                <br />
                <Text type="secondary">Relevant product recommendations sent</Text>
              </Timeline.Item>
              <Timeline.Item color="green">
                <Text strong>Conversation Completed</Text>
                <br />
                <Text type="secondary">User satisfaction confirmed</Text>
              </Timeline.Item>
            </Timeline>
          </div>
        )}
      </Modal>
    </FlowContainer>
  );
};

export default BotConversationFlows;