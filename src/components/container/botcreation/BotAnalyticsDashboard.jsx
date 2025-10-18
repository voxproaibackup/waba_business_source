import React, { useState, useEffect } from 'react';
import {
  Card,
  Row,
  Col,
  Typography,
  Space,
  Button,
  Select,
  DatePicker,
  Statistic,
  Progress,
  Table,
  Tag,
  Avatar,
  Timeline,
  Badge,
  Tabs,
  Empty,
  Spin,
  Divider,
  Alert,
  Radio,
  List,
  Rate,
} from 'antd';
import {
  BarChartOutlined,
  LineChartOutlined,
  PieChartOutlined,
  TrophyOutlined,
  UserOutlined,
  MessageOutlined,
  ClockCircleOutlined,
  HeartOutlined,
  StarOutlined,
  ThunderboltOutlined,
  TeamOutlined,
  RiseOutlined,
  FallOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  DownloadOutlined,
  ReloadOutlined,
  FilterOutlined,
} from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import {
  getBotAnalytics,
  getBotList,
} from '../../../actions/whatsApp/EnhancedBotActions';
import styled from 'styled-components';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const { Title, Text } = Typography;
const { TabPane } = Tabs;
const { Option } = Select;
const { RangePicker } = DatePicker;

// Styled Components
const AnalyticsContainer = styled.div`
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

const MetricCard = styled(Card)`
  border-radius: 12px;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
  }

  .metric-value {
    font-size: 28px;
    font-weight: bold;
    color: ${props => props.color || '#1890ff'};
  }

  .metric-change {
    font-size: 12px;
    font-weight: 500;
  }
`;

const ChartCard = styled(Card)`
  border-radius: 12px;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

  .chart-container {
    height: 300px;
  }
`;

const InsightCard = styled(Card)`
  border-radius: 12px;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border-left: 4px solid ${props => props.borderColor || '#1890ff'};
`;

// Sample data for charts
const conversationTrendData = [
  { date: '2024-01-01', conversations: 120, resolved: 108, abandoned: 12 },
  { date: '2024-01-02', conversations: 145, resolved: 132, abandoned: 13 },
  { date: '2024-01-03', conversations: 167, resolved: 155, abandoned: 12 },
  { date: '2024-01-04', conversations: 189, resolved: 174, abandoned: 15 },
  { date: '2024-01-05', conversations: 203, resolved: 186, abandoned: 17 },
  { date: '2024-01-06', conversations: 178, resolved: 165, abandoned: 13 },
  { date: '2024-01-07', conversations: 156, resolved: 144, abandoned: 12 },
];

const intentDistributionData = [
  { name: 'Product Inquiry', value: 35, color: '#1890ff' },
  { name: 'Support Request', value: 25, color: '#52c41a' },
  { name: 'Pricing Info', value: 20, color: '#faad14' },
  { name: 'Appointment', value: 12, color: '#722ed1' },
  { name: 'Complaint', value: 8, color: '#f5222d' },
];

const performanceData = [
  { bot: 'Customer Support', conversations: 456, success: 92, rating: 4.7 },
  { bot: 'Lead Generator', conversations: 324, success: 87, rating: 4.5 },
  { bot: 'Sales Assistant', conversations: 289, success: 94, rating: 4.8 },
  { bot: 'FAQ Bot', conversations: 567, success: 89, rating: 4.3 },
  { bot: 'Appointment Bot', conversations: 234, success: 95, rating: 4.9 },
];

const BotAnalyticsDashboard = () => {
  const dispatch = useDispatch();
  const [selectedBot, setSelectedBot] = useState('all');
  const [dateRange, setDateRange] = useState(null);
  const [timeFilter, setTimeFilter] = useState('7d');
  const [activeTab, setActiveTab] = useState('overview');

  const {
    bots,
    botAnalytics,
    loading,
  } = useSelector(state => state.enhancedBots || {});

  useEffect(() => {
    dispatch(getBotList());
  }, [dispatch]);

  useEffect(() => {
    if (selectedBot && selectedBot !== 'all') {
      dispatch(getBotAnalytics({
        botId: selectedBot,
        dateRange
      }));
    }
  }, [selectedBot, dateRange, dispatch]);

  const handleRefresh = () => {
    if (selectedBot && selectedBot !== 'all') {
      dispatch(getBotAnalytics({
        botId: selectedBot,
        dateRange
      }));
    }
  };

  const performanceColumns = [
    {
      title: 'Bot Name',
      dataIndex: 'bot',
      key: 'bot',
      render: (text) => (
        <Space>
          <Avatar style={{ backgroundColor: '#1890ff' }}>
            🤖
          </Avatar>
          <Text strong>{text}</Text>
        </Space>
      ),
    },
    {
      title: 'Conversations',
      dataIndex: 'conversations',
      key: 'conversations',
      render: (value) => (
        <Badge count={value} style={{ backgroundColor: '#52c41a' }} />
      ),
    },
    {
      title: 'Success Rate',
      dataIndex: 'success',
      key: 'success',
      render: (value) => (
        <div>
          <Progress percent={value} size="small" strokeColor="#52c41a" />
          <Text style={{ fontSize: '12px' }}>{value}%</Text>
        </div>
      ),
    },
    {
      title: 'Rating',
      dataIndex: 'rating',
      key: 'rating',
      render: (rating) => (
        <Space>
          <Rate disabled defaultValue={rating} style={{ fontSize: '14px' }} />
          <Text>{rating}</Text>
        </Space>
      ),
    },
  ];

  const renderOverview = () => (
    <Row gutter={[24, 24]}>
      {/* Key Metrics */}
      <Col span={24}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <MetricCard color="#1890ff">
              <Statistic
                title="Total Conversations"
                value={botAnalytics?.totalConversations || 2456}
                prefix={<MessageOutlined />}
              />
              <div style={{ marginTop: '4px' }}>
                <span className="metric-change" style={{ color: '#52c41a', fontSize: '12px' }}>
                  <RiseOutlined /> +12.5%
                </span>
              </div>
            </MetricCard>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <MetricCard color="#52c41a">
              <Statistic
                title="Success Rate"
                value={botAnalytics?.successRate || 91.2}
                suffix="%"
                prefix={<CheckCircleOutlined />}
              />
              <div style={{ marginTop: '4px' }}>
                <span className="metric-change" style={{ color: '#52c41a', fontSize: '12px' }}>
                  <RiseOutlined /> +2.1%
                </span>
              </div>
            </MetricCard>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <MetricCard color="#faad14">
              <Statistic
                title="Avg Response Time"
                value={botAnalytics?.avgResponseTime || 1.8}
                suffix="s"
                prefix={<ThunderboltOutlined />}
              />
              <div style={{ marginTop: '4px' }}>
                <span className="metric-change" style={{ color: '#52c41a', fontSize: '12px' }}>
                  <FallOutlined /> -0.3s
                </span>
              </div>
            </MetricCard>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <MetricCard color="#722ed1">
              <Statistic
                title="User Satisfaction"
                value={botAnalytics?.userSatisfaction || 4.6}
                suffix="/5"
                prefix={<HeartOutlined />}
              />
              <div style={{ marginTop: '4px' }}>
                <span className="metric-change" style={{ color: '#52c41a', fontSize: '12px' }}>
                  <RiseOutlined /> +0.2
                </span>
              </div>
            </MetricCard>
          </Col>
        </Row>
      </Col>

      {/* Conversation Trends Chart */}
      <Col xs={24} lg={16}>
        <ChartCard
          title={
            <Space>
              <LineChartOutlined style={{ color: '#1890ff' }} />
              Conversation Trends
            </Space>
          }
          extra={
            <Radio.Group value={timeFilter} onChange={(e) => setTimeFilter(e.target.value)}>
              <Radio.Button value="7d">7 Days</Radio.Button>
              <Radio.Button value="30d">30 Days</Radio.Button>
              <Radio.Button value="90d">90 Days</Radio.Button>
            </Radio.Group>
          }
        >
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={conversationTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="date"
                  tickFormatter={(value) => new Date(value).toLocaleDateString()}
                />
                <YAxis />
                <Tooltip
                  labelFormatter={(value) => new Date(value).toLocaleDateString()}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="conversations"
                  stackId="1"
                  stroke="#1890ff"
                  fill="#1890ff"
                  fillOpacity={0.6}
                  name="Total Conversations"
                />
                <Area
                  type="monotone"
                  dataKey="resolved"
                  stackId="2"
                  stroke="#52c41a"
                  fill="#52c41a"
                  fillOpacity={0.6}
                  name="Resolved"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </Col>

      {/* Intent Distribution */}
      <Col xs={24} lg={8}>
        <ChartCard
          title={
            <Space>
              <PieChartOutlined style={{ color: '#722ed1' }} />
              Intent Distribution
            </Space>
          }
        >
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={intentDistributionData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {intentDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </Col>

      {/* Performance Insights */}
      <Col span={24}>
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={8}>
            <InsightCard borderColor="#52c41a" title="🎯 Best Performing">
              <Space direction="vertical" style={{ width: '100%' }}>
                <Text strong>Sales Assistant Bot</Text>
                <Text type="secondary">94% success rate with 4.8/5 rating</Text>
                <Progress percent={94} strokeColor="#52c41a" size="small" />
              </Space>
            </InsightCard>
          </Col>
          <Col xs={24} lg={8}>
            <InsightCard borderColor="#faad14" title="⚡ Fastest Response">
              <Space direction="vertical" style={{ width: '100%' }}>
                <Text strong>FAQ Bot</Text>
                <Text type="secondary">Average response time: 0.8 seconds</Text>
                <Progress percent={85} strokeColor="#faad14" size="small" />
              </Space>
            </InsightCard>
          </Col>
          <Col xs={24} lg={8}>
            <InsightCard borderColor="#1890ff" title="📈 Most Active">
              <Space direction="vertical" style={{ width: '100%' }}>
                <Text strong>Customer Support Bot</Text>
                <Text type="secondary">567 conversations this week</Text>
                <Progress percent={95} strokeColor="#1890ff" size="small" />
              </Space>
            </InsightCard>
          </Col>
        </Row>
      </Col>
    </Row>
  );

  const renderPerformance = () => (
    <Row gutter={[24, 24]}>
      <Col span={24}>
        <ChartCard
          title={
            <Space>
              <TrophyOutlined style={{ color: '#faad14' }} />
              Bot Performance Comparison
            </Space>
          }
        >
          <Table
            columns={performanceColumns}
            dataSource={performanceData}
            pagination={false}
            size="middle"
          />
        </ChartCard>
      </Col>

      <Col xs={24} lg={12}>
        <ChartCard
          title={
            <Space>
              <BarChartOutlined style={{ color: '#1890ff' }} />
              Conversation Volume by Bot
            </Space>
          }
        >
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="bot" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="conversations" fill="#1890ff" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </Col>

      <Col xs={24} lg={12}>
        <ChartCard
          title={
            <Space>
              <LineChartOutlined style={{ color: '#52c41a' }} />
              Success Rate Trends
            </Space>
          }
        >
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="bot" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="success"
                  stroke="#52c41a"
                  strokeWidth={3}
                  dot={{ fill: '#52c41a', strokeWidth: 2, r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </Col>
    </Row>
  );

  const renderInsights = () => (
    <Row gutter={[24, 24]}>
      <Col xs={24} lg={16}>
        <Card
          title={
            <Space>
              <TrophyOutlined style={{ color: '#faad14' }} />
              Key Insights & Recommendations
            </Space>
          }
          style={{ borderRadius: '12px' }}
        >
          <Timeline
            items={[
              {
                color: "green",
                children: (
                  <div>
                    <Text strong>🎯 High Performance Alert</Text>
                    <br />
                    <Text type="secondary">
                      Sales Assistant Bot achieved 94% success rate this week - consider applying its patterns to other bots
                    </Text>
                  </div>
                ),
              },
              {
                color: "blue",
                children: (
                  <div>
                    <Text strong>📈 Usage Spike Detected</Text>
                    <br />
                    <Text type="secondary">
                      Customer Support Bot handling 40% more conversations than usual - monitor for capacity issues
                    </Text>
                  </div>
                ),
              },
              {
                color: "orange",
                children: (
                  <div>
                    <Text strong>⚡ Response Time Improvement</Text>
                    <br />
                    <Text type="secondary">
                      Average response time improved by 15% across all bots after recent optimizations
                    </Text>
                  </div>
                ),
              },
              {
                color: "purple",
                children: (
                  <div>
                    <Text strong>💡 Optimization Opportunity</Text>
                    <br />
                    <Text type="secondary">
                      Lead Generator Bot has room for improvement in conversion rate - review conversation flows
                    </Text>
                  </div>
                ),
              },
            ]}
          />
        </Card>
      </Col>

      <Col xs={24} lg={8}>
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <Card
            title="📊 This Week's Highlights"
            style={{ borderRadius: '12px' }}
          >
            <List
              size="small"
              dataSource={[
                { metric: 'Total Conversations', value: '2,456', change: '+12.5%', positive: true },
                { metric: 'Success Rate', value: '91.2%', change: '+2.1%', positive: true },
                { metric: 'User Satisfaction', value: '4.6/5', change: '+0.2', positive: true },
                { metric: 'Response Time', value: '1.8s', change: '-0.3s', positive: true },
              ]}
              renderItem={item => (
                <List.Item>
                  <div style={{ width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Text>{item.metric}</Text>
                      <Text strong>{item.value}</Text>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <Text
                        style={{
                          color: item.positive ? '#52c41a' : '#ff4d4f',
                          fontSize: '12px'
                        }}
                      >
                        {item.positive ? <RiseOutlined /> : <FallOutlined />} {item.change}
                      </Text>
                    </div>
                  </div>
                </List.Item>
              )}
            />
          </Card>

          <Card
            title="🔥 Top Performing Intents"
            style={{ borderRadius: '12px' }}
          >
            <List
              size="small"
              dataSource={intentDistributionData}
              renderItem={item => (
                <List.Item>
                  <div style={{ width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <Text>{item.name}</Text>
                      <Text strong>{item.value}%</Text>
                    </div>
                    <Progress
                      percent={item.value}
                      size="small"
                      strokeColor={item.color}
                      showInfo={false}
                    />
                  </div>
                </List.Item>
              )}
            />
          </Card>
        </Space>
      </Col>
    </Row>
  );

  return (
    <AnalyticsContainer>
      <HeaderCard>
        <Row justify="space-between" align="middle">
          <Col>
            <Space direction="vertical" size={4}>
              <Title level={2} style={{ margin: 0, color: '#1890ff' }}>
                📊 Bot Analytics Dashboard
              </Title>
              <Text type="secondary">
                Comprehensive analytics and insights for your WhatsApp bots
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
                <Option value="all">All Bots</Option>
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
              <Button icon={<ReloadOutlined />} onClick={handleRefresh}>
                Refresh
              </Button>
              <Button icon={<DownloadOutlined />}>
                Export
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
                <TrophyOutlined />
                Performance
              </span>
            }
            key="performance"
          >
            {renderPerformance()}
          </TabPane>

          <TabPane
            tab={
              <span>
                <ThunderboltOutlined />
                Insights
              </span>
            }
            key="insights"
          >
            {renderInsights()}
          </TabPane>
        </Tabs>
      </Card>
    </AnalyticsContainer>
  );
};

export default BotAnalyticsDashboard;