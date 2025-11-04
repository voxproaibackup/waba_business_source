import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Card,
  Typography,
  Tabs,
  Button,
  Space,
  Row,
  Col,
  Statistic,
  Progress,
  Tag,
  Avatar,
  Divider,
  Badge,
  Alert,
  Tooltip,
  Select,
  Spin
} from 'antd';
import {
  RobotOutlined,
  FireOutlined,
  CodeOutlined,
  BarChartOutlined,
  SettingOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  ThunderboltOutlined,
  MessageOutlined,
  TrophyOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ReloadOutlined
} from '@ant-design/icons';
import { getBotList, getBotById, updateBot } from '../../../actions/whatsApp/BotActions';
import styled from 'styled-components';
import IceBreakersManager from './IceBreakersManager';
import CommandsManager from './CommandsManager';
import WorkingFlowBuilder from './WorkingFlowBuilder';
import BotSettingsManager from './BotSettingsManager';

const { Title, Text } = Typography;
const { TabPane } = Tabs;

// Styled Components
const StyledCard = styled(Card)`
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #f0f0f0;

  .ant-card-head {
    border-bottom: 1px solid #f0f0f0;
    padding: 16px 24px;
  }

  .ant-card-body {
    padding: 24px;
  }
`;

const BotStatusCard = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  padding: 24px;
  color: white;
  margin-bottom: 24px;

  .bot-avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16px;
  }

  .bot-name {
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 8px;
  }

  .bot-status {
    font-size: 14px;
    opacity: 0.9;
  }
`;

const FeatureCard = styled(Card)`
  border-radius: 8px;
  border: 1px solid #e8e9f3;
  transition: all 0.3s ease;
  text-align: center;
  cursor: pointer;

  &:hover {
    border-color: #667eea;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
    transform: translateY(-2px);
  }

  .feature-icon {
    font-size: 32px;
    color: #667eea;
    margin-bottom: 16px;
  }

  .feature-title {
    font-size: 16px;
    font-weight: 600;
    color: #2d3748;
    margin-bottom: 8px;
  }

  .feature-description {
    font-size: 14px;
    color: #64748b;
    margin-bottom: 16px;
  }

  .feature-badge {
    position: absolute;
    top: 12px;
    right: 12px;
  }
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin: 24px 0;
`;

const MetricCard = styled.div`
  background: white;
  border: 1px solid #e8e9f3;
  border-radius: 8px;
  padding: 20px;
  text-align: center;

  .metric-icon {
    font-size: 24px;
    margin-bottom: 12px;
  }

  .metric-value {
    font-size: 28px;
    font-weight: bold;
    margin-bottom: 4px;
  }

  .metric-label {
    font-size: 14px;
    color: #64748b;
  }

  .metric-change {
    font-size: 12px;
    margin-top: 4px;
  }
`;


const BotBuilderHub = ({ botId: initialBotId, onBotSelect }) => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedBotId, setSelectedBotId] = useState(initialBotId || null);
  const [metrics, setMetrics] = useState(null);

  // Get data from Redux store with defensive checks
  const botsData = useSelector((state) => state.BotActions?.bots);
  const bots = Array.isArray(botsData) ? botsData : [];
  const currentBot = useSelector((state) => state.BotActions?.currentBot);
  const isLoadingList = useSelector((state) => state.BotActions?.loading?.list) || false;
  const isLoadingDetails = useSelector((state) => state.BotActions?.loading?.details) || false;
  const errorState = useSelector((state) => state.BotActions?.error);

  // Find selected bot from list - use the bot data we already have
  const botData = selectedBotId ?
    bots.find(bot => bot.id === selectedBotId) :
    (bots.length > 0 ? bots[0] : null);

  // Debug logging (can be removed in production)
  // console.log('Bot Selection Debug:', {
  //   selectedBotId,
  //   selectedBotIdType: typeof selectedBotId,
  //   currentBot: currentBot?.id,
  //   botData: botData?.id,
  //   botDataName: botData?.name,
  //   botsCount: bots.length,
  //   availableBots: bots.map(b => ({ id: b.id, name: b.name, type: typeof b.id }))
  // });

  // Use ONLY real API data - NO mock data
  // Safely extract primitive values to prevent rendering objects
  const getMetricsFromAPI = (bot) => {
    if (!bot || typeof bot !== 'object') return null;

    // Safely extract primitive values only
    const safeNumber = (value) => {
      const num = Number(value);
      return isNaN(num) ? null : num;
    };

    // Return only actual data from API - no fallbacks to mock values
    return {
      total_interactions: safeNumber(bot.total_interactions),
      ice_breaker_usage: safeNumber(bot.ice_breaker_usage),
      command_usage: safeNumber(bot.command_usage),
      success_rate: safeNumber(bot.success_rate),
      avg_response_time: safeNumber(bot.avg_response_time),
      active_conversations: safeNumber(bot.active_conversations),
      satisfaction_score: safeNumber(bot.satisfaction_score),
      performance_trend: safeNumber(bot.performance_trend)
    };
  };

  useEffect(() => {
    // Load bot list on component mount
    dispatch(getBotList({ limit: 50 }));
  }, [dispatch]);

  useEffect(() => {
    // Auto-select first bot if none selected and bots are loaded
    if (!selectedBotId && bots.length > 0) {
      setSelectedBotId(bots[0].id);
    }
  }, [selectedBotId, bots]);

  useEffect(() => {
    // Update metrics when bot data changes
    if (botData) {
      setMetrics(getMetricsFromAPI(botData));
    }
  }, [botData]);

  const handleToggleBotStatus = async () => {
    try {
      if (!selectedBotId) return;

      // Update bot status via Redux action - pass object with botId and botData
      const newStatus = botData?.is_active ? 'inactive' : 'active';
      dispatch(updateBot({
        botId: selectedBotId,
        botData: {
          is_active: !botData?.is_active,
          status: newStatus
        }
      }));
    } catch (error) {
      console.error('Failed to toggle bot status');
    }
  };

  const handleOpenFlowBuilder = () => {
    if (!selectedBotId) {
      console.warn('No bot selected');
      return;
    }

    // Open Flow Builder in new tab for full-screen experience
    const flowBuilderUrl = `/botcreation/flow-builder/${selectedBotId}`;
    window.open(flowBuilderUrl, '_blank', 'noopener,noreferrer');
  };

  const handleTabChange = (key) => {
    // If Flow Builder tab is clicked, open in new tab instead of switching
    if (key === 'flow_builder') {
      handleOpenFlowBuilder();
      return; // Don't change the active tab
    }

    // For other tabs, switch normally
    setActiveTab(key);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#52c41a';
      case 'inactive': return '#d9d9d9';
      case 'training': return '#fa8c16';
      default: return '#d9d9d9';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return 'Active & Running';
      case 'inactive': return 'Inactive';
      case 'training': return 'Training Mode';
      default: return 'Unknown';
    }
  };

  // Show loading only if we're actually loading and have no bots
  if (isLoadingList && bots.length === 0) {
    return (
      <div style={{ padding: '24px', textAlign: 'center' }}>
        <RobotOutlined style={{ fontSize: '48px', color: '#d9d9d9' }} />
        <div style={{ marginTop: '16px' }}>Loading bot data...</div>
      </div>
    );
  }

  // Show loading when switching bots
  if (isLoadingDetails && selectedBotId) {
    return (
      <div style={{ padding: '24px', textAlign: 'center' }}>
        <Spin size="large" />
        <div style={{ marginTop: '16px' }}>Loading bot details...</div>
      </div>
    );
  }

  // Show error if there's an error state
  if (errorState && !isLoadingList) {
    const errorMessage = typeof errorState === 'string'
      ? errorState
      : errorState?.message || 'Failed to load bots';

    return (
      <div style={{ padding: '24px' }}>
        <Alert
          message="Error Loading Bots"
          description={errorMessage}
          type="error"
          showIcon
          action={
            <Button size="small" onClick={() => dispatch(getBotList({ limit: 50 }))}>
              <ReloadOutlined /> Retry
            </Button>
          }
        />
      </div>
    );
  }

  // If no bots exist, show a message
  if (!isLoadingList && bots.length === 0) {
    return (
      <div style={{ padding: '24px', textAlign: 'center' }}>
        <RobotOutlined style={{ fontSize: '48px', color: '#d9d9d9' }} />
        <div style={{ marginTop: '16px' }}>No bots found. Create a bot first.</div>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px' }}>
      {/* Bot Selector - Added to show all created bots */}
      {bots.length > 0 && (
        <Card style={{ marginBottom: '24px' }}>
          <Row align="middle" justify="space-between">
            <Col>
              <Space>
                <RobotOutlined style={{ fontSize: '16px', color: '#667eea' }} />
                <span style={{ fontWeight: '600' }}>Select Bot to Edit:</span>
              </Space>
            </Col>
            <Col>
              <Select
                style={{ minWidth: '200px' }}
                placeholder="Choose a bot"
                value={selectedBotId}
                onChange={(value) => {
                  console.log('Selected bot ID:', value);
                  setSelectedBotId(value); // Keep as number, don't parse
                  // No need for additional API call - we use data from bots list
                }}
                loading={isLoadingList}
                showSearch
                optionFilterProp="children"
                filterOption={(input, option) =>
                  option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                }
              >
                {bots.map(bot => (
                  <Select.Option key={bot.id} value={bot.id}>
                    <Space>
                      <Badge status={bot.is_active ? 'processing' : 'default'} />
                      {bot.name || bot.bot_name || `Bot ${bot.id}`}
                      <span style={{ color: '#666', fontSize: '12px' }}>
                        (ID: {bot.id})
                      </span>
                    </Space>
                  </Select.Option>
                ))}
              </Select>
            </Col>
          </Row>
        </Card>
      )}


      {/* Bot Status Header - Show when bot is selected */}
      {selectedBotId && botData && (
        <BotStatusCard>
          <Row align="middle" gutter={24}>
            <Col>
              <div className="bot-avatar">
                <RobotOutlined style={{ fontSize: '40px', color: 'white' }} />
              </div>
            </Col>
            <Col flex={1}>
              <div className="bot-name">
                {botData?.name || botData?.bot_name || 'Bot Name'}
                <span style={{ fontSize: '14px', fontWeight: 'normal', opacity: 0.8, marginLeft: '8px' }}>
                  (ID: {botData?.id || 'N/A'})
                </span>
              </div>
              <div className="bot-status">
                <Badge
                  status={botData?.is_active ? 'processing' : 'default'}
                  text={getStatusText(botData?.status || 'active')}
                />
                <span style={{ marginLeft: '16px' }}>
                  Created {botData?.created_at ? new Date(botData.created_at).toLocaleDateString() : 'Recently'}
                </span>
              </div>
            </Col>
            <Col>
              <Space direction="vertical" size="middle">
                <Button
                  type="primary"
                  size="large"
                  icon={botData?.is_active ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
                  onClick={handleToggleBotStatus}
                  style={{
                    background: botData?.is_active ? '#fa8c16' : '#52c41a',
                    border: 'none'
                  }}
                  disabled={!botData}
                >
                  {botData?.is_active ? 'Pause Bot' : 'Activate Bot'}
                </Button>
                <Button
                  size="large"
                  style={{ color: 'white', borderColor: 'white' }}
                  icon={<SettingOutlined />}
                >
                  Bot Settings
                </Button>
              </Space>
            </Col>
          </Row>
        </BotStatusCard>
      )}

      {/* Metrics Overview - Bot Performance Metrics */}
      {metrics && (
        <MetricsGrid>
          <MetricCard>
            <div className="metric-icon" style={{ color: '#667eea' }}>
              <MessageOutlined />
            </div>
            <div className="metric-value">
              {metrics?.total_interactions != null
                ? String(metrics.total_interactions).toLocaleString()
                : 'N/A'}
            </div>
            <div className="metric-label">Total Interactions</div>
            {metrics?.performance_trend != null && (
              <div className="metric-change" style={{ color: '#52c41a' }}>
                {metrics.performance_trend > 0 ? '+' : ''}{String(metrics.performance_trend)}% trend
              </div>
            )}
          </MetricCard>

          <MetricCard>
            <div className="metric-icon" style={{ color: '#52c41a' }}>
              <CheckCircleOutlined />
            </div>
            <div className="metric-value">
              {metrics?.success_rate != null ? `${String(metrics.success_rate)}%` : 'N/A'}
            </div>
            <div className="metric-label">Success Rate</div>
            {metrics?.success_rate != null && (
              <div className="metric-change" style={{ color: '#52c41a' }}>
                Success rate: {String(metrics.success_rate)}%
              </div>
            )}
          </MetricCard>

          <MetricCard>
            <div className="metric-icon" style={{ color: '#fa8c16' }}>
              <ClockCircleOutlined />
            </div>
            <div className="metric-value">
              {metrics?.avg_response_time != null ? `${String(metrics.avg_response_time)}s` : 'N/A'}
            </div>
            <div className="metric-label">Avg Response Time</div>
            {metrics?.avg_response_time != null && (
              <div className="metric-change" style={{ color: '#666' }}>
                Response time: {String(metrics.avg_response_time)}s
              </div>
            )}
          </MetricCard>

          <MetricCard>
            <div className="metric-icon" style={{ color: '#722ed1' }}>
              <TrophyOutlined />
            </div>
            <div className="metric-value">
              {metrics?.satisfaction_score != null ? String(metrics.satisfaction_score) : 'N/A'}
            </div>
            <div className="metric-label">Satisfaction Score</div>
            {metrics?.satisfaction_score != null && (
              <div className="metric-change" style={{ color: '#666' }}>
                Out of 5.0 scale
              </div>
            )}
          </MetricCard>
        </MetricsGrid>
      )}

      {/* Main Tabs */}
      <StyledCard>
        <Tabs
          activeKey={activeTab}
          onChange={handleTabChange}
          size="large"
          type="card"
        >
          <TabPane
            tab={
              <Space>
                <BarChartOutlined />
                Overview
              </Space>
            }
            key="overview"
          >
            <div style={{ padding: '24px 0' }}>
              <Title level={4} style={{ marginBottom: '24px' }}>
                Bot Components Overview
              </Title>

              <Row gutter={[24, 24]}>
                <Col xs={24} sm={12} md={8}>
                  <FeatureCard onClick={() => setActiveTab('ice_breakers')}>
                    <Badge.Ribbon text={`${String(botData?.ice_breakers_count || 0)} Active`} color="blue">
                      <div className="feature-icon">
                        <FireOutlined />
                      </div>
                      <div className="feature-title">Ice Breakers</div>
                      <div className="feature-description">
                        Conversation starters to engage users instantly
                      </div>
                      <Progress
                        percent={85}
                        size="small"
                        strokeColor="#667eea"
                        showInfo={false}
                      />
                      <Text type="secondary" style={{ fontSize: '12px' }}>
                        85% completion rate
                      </Text>
                    </Badge.Ribbon>
                  </FeatureCard>
                </Col>

                <Col xs={24} sm={12} md={8}>
                  <FeatureCard onClick={() => setActiveTab('commands')}>
                    <Badge.Ribbon text={`${String(botData?.commands_count || 0)} Commands`} color="purple">
                      <div className="feature-icon">
                        <CodeOutlined />
                      </div>
                      <div className="feature-title">Bot Commands</div>
                      <div className="feature-description">
                        Slash commands for quick actions and responses
                      </div>
                      <Progress
                        percent={92}
                        size="small"
                        strokeColor="#722ed1"
                        showInfo={false}
                      />
                      <Text type="secondary" style={{ fontSize: '12px' }}>
                        92% success rate
                      </Text>
                    </Badge.Ribbon>
                  </FeatureCard>
                </Col>

                <Col xs={24} sm={12} md={8}>
                  <FeatureCard onClick={handleOpenFlowBuilder}>
                    <Badge.Ribbon text="Full Screen" color="green">
                      <div className="feature-icon">
                        <ThunderboltOutlined />
                      </div>
                      <div className="feature-title">Flow Builder</div>
                      <div className="feature-description">
                        Visual conversation flows and automation
                      </div>
                      <Progress
                        percent={100}
                        size="small"
                        strokeColor="#52c41a"
                        showInfo={false}
                      />
                      <Text type="secondary" style={{ fontSize: '12px' }}>
                        Opens in new tab for full-screen experience
                      </Text>
                    </Badge.Ribbon>
                  </FeatureCard>
                </Col>
              </Row>

              <Divider />

              <Row gutter={[24, 24]} style={{ marginTop: '32px' }}>
                <Col xs={24} md={12}>
                  <StyledCard title="Recent Activity" size="small">
                    <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Text>Ice breakers triggered</Text>
                        <Tag color="blue">
                          {String(metrics?.ice_breaker_usage || botData?.ice_breaker_usage || 0)}
                        </Tag>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Text>Commands executed</Text>
                        <Tag color="purple">
                          {String(metrics?.command_usage || botData?.command_usage || 0)}
                        </Tag>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Text>Active conversations</Text>
                        <Tag color="green">
                          {String(metrics?.active_conversations || 0)}
                        </Tag>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Text>Success rate</Text>
                        <Tag color="green">
                          {botData?.success_rate != null ? `${String(botData.success_rate)}%` : 'N/A'}
                        </Tag>
                      </div>
                    </Space>
                  </StyledCard>
                </Col>

                <Col xs={24} md={12}>
                  <StyledCard title="Performance Insights" size="small">
                    <Alert
                      message="Great Performance!"
                      description="Your bot is performing excellently with high engagement rates and fast response times."
                      type="success"
                      showIcon
                      style={{ marginBottom: '16px' }}
                    />
                    <Space direction="vertical" size="small" style={{ width: '100%' }}>
                      <div>
                        <Text type="secondary">Average Response Time</Text>
                        <div>
                          <Text strong>{botData?.avg_response_time ? `${botData.avg_response_time}s` : 'N/A'}</Text>
                          {botData?.performance_trend && (
                            <Text type="success" style={{ marginLeft: '8px', fontSize: '12px' }}>
                              {botData.performance_trend > 0 ? '↑' : '↓'} {Math.abs(botData.performance_trend)}% trend
                            </Text>
                          )}
                        </div>
                      </div>
                      <div>
                        <Text type="secondary">User Satisfaction</Text>
                        <div>
                          <Text strong>{metrics?.satisfaction_score ? `${metrics.satisfaction_score}/5.0` : 'N/A'}</Text>
                          {metrics?.satisfaction_score && (
                            <Text type="secondary" style={{ marginLeft: '8px', fontSize: '12px' }}>
                              out of 5.0
                            </Text>
                          )}
                        </div>
                      </div>
                    </Space>
                  </StyledCard>
                </Col>
              </Row>
            </div>
          </TabPane>

          <TabPane
            tab={
              <Space>
                <FireOutlined />
                Ice Breakers
                <Badge count={Number(botData?.ice_breakers_count) || 0} size="small" />
              </Space>
            }
            key="ice_breakers"
          >
            <IceBreakersManager
              botId={selectedBotId}
              botName={String(botData?.name || botData?.bot_name || '')}
            />
          </TabPane>

          <TabPane
            tab={
              <Space>
                <CodeOutlined />
                Commands
                <Badge count={Number(botData?.commands_count) || 0} size="small" />
              </Space>
            }
            key="commands"
          >
            <CommandsManager
              botId={selectedBotId}
              botName={String(botData?.name || botData?.bot_name || '')}
            />
          </TabPane>

          <TabPane
            tab={
              <Space>
                <ThunderboltOutlined />
                Flow Builder
                <Badge count="Full Screen" size="small" style={{ backgroundColor: '#52c41a' }} />
              </Space>
            }
            key="flow_builder"
          >
            {/* This tab opens in a new window - content is handled by handleTabChange */}
            <Alert
              message="Flow Builder Opens in New Tab"
              description="The Flow Builder opens in a new browser tab for full-screen experience. Click the tab again to open it."
              type="info"
              showIcon
              action={
                <Button type="primary" size="small" onClick={handleOpenFlowBuilder}>
                  Open Flow Builder
                </Button>
              }
            />
          </TabPane>

          <TabPane
            tab={
              <Space>
                <BarChartOutlined />
                Analytics
              </Space>
            }
            key="analytics"
          >
            <div style={{ padding: '24px 0', textAlign: 'center' }}>
              <ThunderboltOutlined style={{ fontSize: '64px', color: '#d9d9d9' }} />
              <Title level={4} style={{ color: '#64748b', marginTop: '16px' }}>
                Detailed Analytics
              </Title>
              <Text type="secondary">
                Comprehensive analytics and reporting dashboard coming soon
              </Text>
            </div>
          </TabPane>

          <TabPane
            tab={
              <Space>
                <SettingOutlined />
                Settings
              </Space>
            }
            key="settings"
          >
            <BotSettingsManager
              botId={selectedBotId}
              botName={String(botData?.name || botData?.bot_name || '')}
            />
          </TabPane>
        </Tabs>
      </StyledCard>
    </div>
  );
};

export default BotBuilderHub;