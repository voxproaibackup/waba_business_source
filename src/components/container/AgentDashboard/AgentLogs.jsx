import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import {
  Card,
  Row,
  Col,
  Typography,
  Table,
  Tag,
  Space,
  Button,
  Select,
  DatePicker,
  Badge,
  Avatar,
  Tooltip,
  Timeline,
  Statistic,
  Input,
  Divider,
  Spin
} from 'antd';
import {
  ClockCircleOutlined,
  MessageOutlined,
  UserOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  FileImageOutlined,
  SendOutlined,
  PhoneOutlined,
  SearchOutlined,
  FilterOutlined,
  ReloadOutlined,
  HistoryOutlined
} from '@ant-design/icons';
import styled from 'styled-components';
import dayjs from 'dayjs';
import WhatsAppAPI from '../../../services/api/whatsappAPI';

const { Title, Text } = Typography;
const { Option } = Select;
const { RangePicker } = DatePicker;

// WhatsApp Business Theme Colors
const WhatsAppTheme = {
  primary: '#075E54',
  secondary: '#128C7E',
  accent: '#25D366',
  light: '#DCF8C6',
  dark: '#075E54',
  gray: '#F0F0F0'
};

// Styled Components
const LogsContainer = styled.div`
  padding: 0;
  background: ${WhatsAppTheme.gray};
  min-height: calc(100vh - 120px);
`;

const StyledCard = styled(Card)`
  border-radius: 12px;
  border: 1px solid #E8F5E8;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 16px;

  .ant-card-head {
    background: linear-gradient(135deg, ${WhatsAppTheme.primary} 0%, ${WhatsAppTheme.secondary} 100%);
    border-radius: 12px 12px 0 0;
    border-bottom: 2px solid ${WhatsAppTheme.accent};
  }

  .ant-card-head-title {
    color: white;
    font-weight: 600;
  }

  .ant-card-extra {
    color: white;
  }
`;

const ActivityTimeline = styled(Timeline)`
  .ant-timeline-item-content {
    margin-left: 20px;
  }

  .ant-timeline-item-head {
    background: ${WhatsAppTheme.accent};
    border-color: ${WhatsAppTheme.accent};
  }
`;

const FilterBar = styled.div`
  background: white;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid #E8F5E8;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
`;

export default function AgentLogs() {
  const userInfo = useSelector(state => state.userSlice?.user);
  const agentId = userInfo?.id || localStorage.getItem('user_id') || localStorage.getItem('agent_id');

  console.log('📋 AgentLogs: agentId:', agentId);

  const [loading, setLoading] = useState(false);
  const [activities, setActivities] = useState([]);
  const [filteredActivities, setFilteredActivities] = useState([]);
  const [dateRange, setDateRange] = useState([]);
  const [activityType, setActivityType] = useState('all');
  const [searchText, setSearchText] = useState('');

  // Fetch real agent activities from API
  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    setLoading(true);
    const effectiveAgentId = agentId || 13; // Fallback to agent ID 13
    console.log('📋 AgentLogs: Fetching for agent:', effectiveAgentId);
    try {
      // Fetch agent messages using working getAgentMessages endpoint
      const messagesResponse = await WhatsAppAPI.messages.getAgentMessages(effectiveAgentId, 'all', 100, 0);

      if (messagesResponse.success && messagesResponse.data) {
        const messages = messagesResponse.data.messages || messagesResponse.data || [];

        // Convert messages to activity format
        const messageActivities = messages.map(msg => {
          const isOutbound = msg.direction === 'outbound';
          const isSent = msg.status === 'delivered';

          return {
            id: msg.id,
            type: isOutbound ? 'message_sent' : 'message_received',
            description: isOutbound
              ? `Sent WhatsApp message to ${msg.to_number || 'customer'}`
              : `Received WhatsApp message from ${msg.from_number || 'customer'}`,
            timestamp: dayjs(msg.created_at),
            details: {
              phone: msg.from_number || msg.to_number,
              message_type: msg.message_type || 'text',
              status: msg.status,
              direction: msg.direction
            },
            status: isSent ? 'success' : 'info'
          };
        });

        setActivities(messageActivities);
        setFilteredActivities(messageActivities);
      }
    } catch (error) {
      console.error('Error fetching agent activities:', error);
      setActivities([]);
      setFilteredActivities([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter activities based on search and filters
  useEffect(() => {
    let filtered = [...activities];

    // Filter by type
    if (activityType !== 'all') {
      filtered = filtered.filter(activity => activity.type === activityType);
    }

    // Filter by date range
    if (dateRange.length === 2) {
      filtered = filtered.filter(activity =>
        activity.timestamp &&
        typeof activity.timestamp.isAfter === 'function' &&
        activity.timestamp.isAfter(dateRange[0].startOf('day')) &&
        activity.timestamp.isBefore(dateRange[1].endOf('day'))
      );
    }

    // Filter by search text
    if (searchText) {
      filtered = filtered.filter(activity =>
        activity.description.toLowerCase().includes(searchText.toLowerCase()) ||
        JSON.stringify(activity.details).toLowerCase().includes(searchText.toLowerCase())
      );
    }

    setFilteredActivities(filtered);
  }, [activities, activityType, dateRange, searchText]);

  const getActivityIcon = (type) => {
    switch (type) {
      case 'message_sent':
        return <SendOutlined style={{ color: WhatsAppTheme.accent }} />;
      case 'message_received':
        return <MessageOutlined style={{ color: '#2196F3' }} />;
      default:
        return <ExclamationCircleOutlined style={{ color: '#FF5722' }} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return '#4CAF50';
      case 'error': return '#F44336';
      case 'warning': return '#FF9800';
      case 'info': return '#2196F3';
      default: return '#9E9E9E';
    }
  };

  const activityTypes = [
    { value: 'all', label: 'All Activities' },
    { value: 'message_sent', label: 'Messages Sent' },
    { value: 'message_received', label: 'Messages Received' }
  ];

  // Statistics for current day
  const todayStats = {
    totalActivities: filteredActivities.filter(a => a.timestamp && typeof a.timestamp.isAfter === 'function' && a.timestamp.isAfter(dayjs().startOf('day'))).length,
    messagesSent: filteredActivities.filter(a => a.type === 'message_sent' && a.timestamp && typeof a.timestamp.isAfter === 'function' && a.timestamp.isAfter(dayjs().startOf('day'))).length,
    messagesReceived: filteredActivities.filter(a => a.type === 'message_received' && a.timestamp && typeof a.timestamp.isAfter === 'function' && a.timestamp.isAfter(dayjs().startOf('day'))).length,
    chatsActive: new Set(filteredActivities.filter(a => a.timestamp && typeof a.timestamp.isAfter === 'function' && a.timestamp.isAfter(dayjs().startOf('day'))).map(a => a.details?.phone)).size
  };

  return (
    <LogsContainer>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <Title level={2} style={{ color: WhatsAppTheme.primary, margin: 0 }}>
          <HistoryOutlined /> Agent Activity Logs
        </Title>
        <Text type="secondary" style={{ fontSize: '16px' }}>
          Track your daily activities and performance metrics
        </Text>
      </div>

      {/* Today's Statistics */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Activities"
              value={todayStats.totalActivities}
              prefix={<ClockCircleOutlined style={{ color: WhatsAppTheme.primary }} />}
              valueStyle={{ color: WhatsAppTheme.primary }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Messages Sent"
              value={todayStats.messagesSent}
              prefix={<SendOutlined style={{ color: WhatsAppTheme.accent }} />}
              valueStyle={{ color: WhatsAppTheme.accent }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Messages Received"
              value={todayStats.messagesReceived}
              prefix={<MessageOutlined style={{ color: '#2196F3' }} />}
              valueStyle={{ color: '#2196F3' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Active Chats"
              value={todayStats.chatsActive}
              prefix={<UserOutlined style={{ color: '#4CAF50' }} />}
              valueStyle={{ color: '#4CAF50' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters */}
      <FilterBar>
        <Row gutter={[16, 16]} align="middle">
          <Col span={6}>
            <Input
              placeholder="Search activities..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col span={4}>
            <Select
              style={{ width: '100%' }}
              placeholder="Activity Type"
              value={activityType}
              onChange={setActivityType}
            >
              {activityTypes.map(type => (
                <Option key={type.value} value={type.value}>
                  {type.label}
                </Option>
              ))}
            </Select>
          </Col>
          <Col span={6}>
            <RangePicker
              style={{ width: '100%' }}
              value={dateRange}
              onChange={setDateRange}
              placeholder={['Start Date', 'End Date']}
            />
          </Col>
          <Col span={8}>
            <Space>
              <Button
                icon={<ReloadOutlined />}
                onClick={loadActivities}
                loading={loading}
              >
                Refresh
              </Button>
              <Button
                icon={<FilterOutlined />}
                onClick={() => {
                  setActivityType('all');
                  setDateRange([]);
                  setSearchText('');
                }}
              >
                Clear Filters
              </Button>
            </Space>
          </Col>
        </Row>
      </FilterBar>

      {/* Activity Timeline */}
      <StyledCard
        title={
          <Space>
            <HistoryOutlined />
            <span>Recent Activities ({filteredActivities.length})</span>
          </Space>
        }
        extra={
          <Badge
            count={filteredActivities.length}
            style={{ backgroundColor: WhatsAppTheme.accent }}
          />
        }
        loading={loading}
      >
        <ActivityTimeline>
          {filteredActivities.map((activity) => (
            <Timeline.Item
              key={activity.id}
              dot={getActivityIcon(activity.type)}
              color={getStatusColor(activity.status)}
            >
              <div style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <Text strong style={{ fontSize: '14px', color: WhatsAppTheme.dark }}>
                      {activity.description}
                    </Text>
                    <div style={{ marginTop: '4px' }}>
                      <Text type="secondary" style={{ fontSize: '12px' }}>
                        {activity.timestamp && typeof activity.timestamp.format === 'function' && typeof activity.timestamp.fromNow === 'function'
                          ? `${activity.timestamp.format('HH:mm:ss')} • ${activity.timestamp.fromNow()}`
                          : (activity.timestamp ? String(activity.timestamp) : 'N/A')}
                      </Text>
                    </div>
                  </div>
                  <Tag color={getStatusColor(activity.status)} style={{ marginLeft: '8px' }}>
                    {activity.status.toUpperCase()}
                  </Tag>
                </div>

                {/* Activity Details */}
                {activity.details && (
                  <div style={{
                    marginTop: '8px',
                    padding: '8px 12px',
                    background: WhatsAppTheme.light,
                    borderRadius: '6px',
                    fontSize: '12px'
                  }}>
                    {Object.entries(activity.details).map(([key, value]) => (
                      <div key={key}>
                        <Text strong>{key.replace('_', ' ').toUpperCase()}: </Text>
                        <Text>{value}</Text>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Timeline.Item>
          ))}
        </ActivityTimeline>

        {filteredActivities.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <ExclamationCircleOutlined style={{ fontSize: '48px', color: '#ccc', marginBottom: '16px' }} />
            <Text type="secondary">No activities found for the selected criteria</Text>
          </div>
        )}
      </StyledCard>
    </LogsContainer>
  );
}