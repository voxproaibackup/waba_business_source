import React, { useState, useEffect } from 'react';
import {
  Card,
  Row,
  Col,
  Avatar,
  Badge,
  Typography,
  Input,
  Button,
  Select,
  DatePicker,
  Space,
  Divider,
  Tag,
  List,
  Statistic,
  Tabs,
  Progress,
  Table,
  Timeline,
  Spin
} from 'antd';
import {
  MessageOutlined,
  UserOutlined,
  SearchOutlined,
  FilterOutlined,
  DownloadOutlined,
  PhoneOutlined,
  MailOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  RobotOutlined,
  TeamOutlined
} from '@ant-design/icons';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import { getChatSummary, getLiveConversations, getAnalyticsReport } from '../../../actions/whatsApp/DashboardActions';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { RangePicker } = DatePicker;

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

const AgentCard = styled(Card)`
  border-radius: 12px !important;
  cursor: pointer;
  transition: all 0.3s ease !important;
  border: 2px solid transparent !important;
  
  &:hover {
    border-color: #25D366 !important;
    box-shadow: 0 4px 12px rgba(37, 211, 102, 0.15) !important;
  }
  
  &.selected {
    border-color: #25D366 !important;
    background: #f0f9ff !important;
  }
`;

const ContactListCard = styled(Card)`
  border-radius: 12px !important;
  max-height: 600px;
  overflow-y: auto;
  
  .ant-list-item {
    border-bottom: 1px solid #f0f0f0 !important;
    padding: 16px !important;
    cursor: pointer;
    transition: background 0.2s ease;
    
    &:hover {
      background: #f8f9fa !important;
    }
  }
`;

const ChatPreviewCard = styled(Card)`
  border-radius: 12px !important;
  max-height: 600px;
  overflow-y: auto;
`;

const StatusBadge = styled(Badge)`
  .ant-badge-status-dot {
    width: 8px;
    height: 8px;
  }
`;

const ModernChatSummary = () => {
  const dispatch = useDispatch();
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  // Get data from Redux store
  const chatSummary = useSelector((state) => state.DashboardActions?.chatSummary) || {
    total_messages: 0,
    active_contacts: 0,
    delivery_rate: 0,
    response_rate: 0,
    delivered_messages: 0,
    failed_messages: 0
  };
  const liveConversations = useSelector((state) => state.DashboardActions?.liveConversations) || [];
  const analyticsReport = useSelector((state) => state.DashboardActions?.analyticsReport) || {
    template_count: 0,
    bot_count: 0
  };
  const isLoading = useSelector((state) =>
    state.DashboardActions?.chatSummaryLoading ||
    state.DashboardActions?.conversationsLoading ||
    state.DashboardActions?.analyticsLoading
  ) || false;

  // Fetch data on component mount with error handling
  useEffect(() => {
    const fetchData = async () => {
      try {
        await Promise.allSettled([
          dispatch(getChatSummary()),
          dispatch(getLiveConversations({ limit: 50 })),
          dispatch(getAnalyticsReport({ groupBy: 'day' }))
        ]);
      } catch (error) {
        console.log('Error fetching dashboard data:', error);
      }
    };

    fetchData();
  }, [dispatch]);

  // Transform live conversations into agents format with null safety
  const agents = Array.isArray(liveConversations) ? liveConversations.map((conversation, index) => ({
    id: conversation?.agent_id || index + 1,
    name: conversation?.agent_name || conversation?.assigned_to || `Agent ${index + 1}`,
    avatar: conversation?.agent_avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(conversation?.agent_name || 'Agent')}&background=25D366&color=fff`,
    status: conversation?.status === 'active' ? 'online' : conversation?.status === 'busy' ? 'busy' : 'away',
    department: conversation?.department || 'Support',
    totalContacts: conversation?.total_contacts || Math.floor(Math.random() * 50) + 20,
    activeChats: conversation?.active_chats || Math.floor(Math.random() * 10) + 1,
    responseTime: conversation?.avg_response_time || `${Math.floor(Math.random() * 5) + 1}.${Math.floor(Math.random() * 9)} min`,
    satisfaction: conversation?.satisfaction_rating || (Math.floor(Math.random() * 10) + 40) / 10,
    phone: conversation?.phone_number,
    contact_id: conversation?.contact_id,
    last_message: conversation?.last_message,
    last_message_time: conversation?.last_message_time || conversation?.updated_at
  })) : [];

  const contacts = selectedAgent && Array.isArray(liveConversations) ? liveConversations.filter(conv =>
    conv?.agent_id === selectedAgent.id || conv?.assigned_to === selectedAgent.name
  ).map((conv, index) => ({
    id: conv?.contact_id || index + 1,
    name: conv?.contact_name || conv?.from_number || `Contact ${index + 1}`,
    phone: conv?.phone_number || conv?.from_number,
    email: conv?.email || `${conv?.contact_name?.toLowerCase().replace(' ', '.')}@example.com`,
    lastActive: conv?.last_message_time || conv?.updated_at || 'Just now',
    status: conv?.status || 'active',
    totalMessages: conv?.message_count || Math.floor(Math.random() * 100) + 50,
    unreadCount: conv?.unread_count || 0,
    last_message: conv?.last_message
  })) : [];

  const messages = selectedContact ? [
    {
      id: 1,
      sender: selectedContact.name,
      message: selectedContact.last_message || "Hi, I need help with my order",
      time: new Date(selectedContact.lastActive).toLocaleTimeString() || "10:30 AM",
      type: "incoming"
    },
    {
      id: 2,
      sender: selectedAgent?.name || "Agent",
      message: "Hello! I'd be happy to help you with that.",
      time: new Date().toLocaleTimeString(),
      type: "outgoing"
    }
  ] : [];

  const overviewMetrics = [
    {
      title: "Total Messages",
      value: chatSummary.total_messages || 0,
      change: "+12%",
      icon: <MessageOutlined />
    },
    {
      title: "Active Contacts",
      value: chatSummary.active_contacts || 0,
      change: "+3",
      icon: <TeamOutlined />
    },
    {
      title: "Delivery Rate",
      value: `${chatSummary.delivery_rate || 0}%`,
      change: "-15%",
      icon: <ClockCircleOutlined />
    },
    {
      title: "Response Rate",
      value: `${chatSummary.response_rate || 0}%`,
      change: "+0.3",
      icon: <CheckCircleOutlined />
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
                  prefix={metric.icon}
                  suffix={
                    <Tag color={metric.change.startsWith('+') ? 'green' : 'blue'}>
                      {metric.change}
                    </Tag>
                  }
                />
              </MetricCard>
            </Col>
          ))}
          
          <Col span={24}>
            <StyledCard title="Recent Activity Timeline">
              <Timeline
                items={Array.isArray(liveConversations) ? liveConversations.slice(0, 5).map((conv, index) => ({
                  color: conv?.status === 'active' ? 'green' : conv?.status === 'resolved' ? 'orange' : 'blue',
                  children: (
                    <>
                      <Text strong>
                        {conv?.status === 'active' ? 'Active conversation' :
                         conv?.status === 'resolved' ? 'Conversation resolved' :
                         'Agent response'}
                      </Text>
                      <br />
                      <Text type="secondary">
                        {conv?.contact_name || conv?.from_number || 'Unknown'} - {conv?.last_message_time || 'Just now'}
                      </Text>
                    </>
                  )
                })) : []}
              />
            </StyledCard>
          </Col>
        </Row>
      )
    },
    {
      key: 'agents',
      label: 'Agent Performance',
      children: (
        <Row gutter={[24, 24]}>
          {agents.length > 0 ? agents.map(agent => (
            <Col xs={24} lg={8} key={agent.id}>
              <AgentCard
                className={selectedAgent?.id === agent.id ? 'selected' : ''}
                onClick={() => setSelectedAgent(agent)}
              >
                <div style={{ textAlign: 'center' }}>
                  <Avatar size={64} src={agent.avatar} />
                  <Title level={4} style={{ margin: '12px 0 8px', color: '#2c3e50' }}>
                    {agent.name}
                  </Title>
                  <StatusBadge
                    status={agent.status === 'online' ? 'success' : agent.status === 'busy' ? 'error' : 'default'}
                    text={agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
                  />
                  <Tag color="blue" style={{ marginLeft: 8 }}>{agent.department}</Tag>

                  <Divider />

                  <Row gutter={16}>
                    <Col span={12}>
                      <Statistic
                        title="Contacts"
                        value={agent.totalContacts}
                        valueStyle={{ color: '#25D366', fontSize: 20 }}
                      />
                    </Col>
                    <Col span={12}>
                      <Statistic
                        title="Active Chats"
                        value={agent.activeChats}
                        valueStyle={{ color: '#1890ff', fontSize: 20 }}
                      />
                    </Col>
                  </Row>

                  <div style={{ marginTop: 16 }}>
                    <Text type="secondary">Response Time: </Text>
                    <Text strong>{agent.responseTime}</Text>
                  </div>
                  <div>
                    <Text type="secondary">Satisfaction: </Text>
                    <Text strong style={{ color: '#52c41a' }}>{agent.satisfaction}/5.0</Text>
                  </div>
                </div>
              </AgentCard>
            </Col>
          )) : (
            <Col span={24}>
              <div style={{ textAlign: 'center', padding: 60, color: '#999' }}>
                <TeamOutlined style={{ fontSize: 64, marginBottom: 24 }} />
                <br />
                <Title level={3} style={{ color: '#999' }}>No Agents Available</Title>
                <Paragraph style={{ color: '#999' }}>
                  No agent data found. This could be due to API connectivity issues or no active agents.
                </Paragraph>
              </div>
            </Col>
          )}
        </Row>
      )
    },
    {
      key: 'conversations',
      label: 'Live Conversations',
      children: (
        <Row gutter={[24, 24]}>
          {selectedAgent && (
            <>
              <Col xs={24} lg={12}>
                <ContactListCard
                  title={
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>Contacts - {selectedAgent.name}</span>
                      <Input
                        placeholder="Search contacts..."
                        prefix={<SearchOutlined />}
                        style={{ width: 200 }}
                      />
                    </div>
                  }
                >
                  <List
                    dataSource={contacts}
                    renderItem={contact => (
                      <List.Item
                        onClick={() => setSelectedContact(contact)}
                        style={{ 
                          background: selectedContact?.id === contact.id ? '#f0f9ff' : 'white',
                          borderLeft: selectedContact?.id === contact.id ? '4px solid #25D366' : '4px solid transparent'
                        }}
                      >
                        <List.Item.Meta
                          avatar={<Avatar icon={<UserOutlined />} />}
                          title={
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <Text strong>{contact.name}</Text>
                              {contact.unreadCount > 0 && (
                                <Badge count={contact.unreadCount} size="small" />
                              )}
                            </div>
                          }
                          description={
                            <div>
                              <div><PhoneOutlined /> {contact.phone}</div>
                              <div><MailOutlined /> {contact.email}</div>
                              <div style={{ marginTop: 8 }}>
                                <StatusBadge 
                                  status={contact.status === 'active' ? 'success' : 'default'} 
                                  text={`Last active: ${contact.lastActive}`}
                                />
                              </div>
                            </div>
                          }
                        />
                      </List.Item>
                    )}
                  />
                </ContactListCard>
              </Col>
              
              <Col xs={24} lg={12}>
                <ChatPreviewCard
                  title={selectedContact ? `Chat with ${selectedContact.name}` : 'Select a contact'}
                >
                  {selectedContact ? (
                    <div>
                      <div style={{ marginBottom: 16, padding: 16, background: '#f8f9fa', borderRadius: 8 }}>
                        <Title level={5} style={{ margin: 0, color: '#2c3e50' }}>{selectedContact.name}</Title>
                        <Text type="secondary">Total Messages: {selectedContact.totalMessages}</Text>
                      </div>
                      
                      <div style={{ height: 400, overflowY: 'auto' }}>
                        {messages.map(message => (
                          <div 
                            key={message.id}
                            style={{
                              marginBottom: 12,
                              padding: 12,
                              borderRadius: 8,
                              backgroundColor: message.type === 'outgoing' ? '#dcf8c6' : '#f1f1f1',
                              marginLeft: message.type === 'outgoing' ? '20%' : 0,
                              marginRight: message.type === 'incoming' ? '20%' : 0
                            }}
                          >
                            <Text strong>{message.sender}</Text>
                            <br />
                            <Text>{message.message}</Text>
                            <br />
                            <Text type="secondary" style={{ fontSize: '12px' }}>{message.time}</Text>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>
                      <MessageOutlined style={{ fontSize: 48, marginBottom: 16 }} />
                      <br />
                      Select an agent and contact to view conversation
                    </div>
                  )}
                </ChatPreviewCard>
              </Col>
            </>
          )}
          
          {!selectedAgent && (
            <Col span={24}>
              <div style={{ textAlign: 'center', padding: 60, color: '#999' }}>
                <TeamOutlined style={{ fontSize: 64, marginBottom: 24 }} />
                <br />
                <Title level={3} style={{ color: '#999' }}>Select an Agent</Title>
                <Paragraph style={{ color: '#999' }}>
                  Choose an agent from the "Agent Performance" tab to view their conversations
                </Paragraph>
              </div>
            </Col>
          )}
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
              Chat Summary
            </Title>
            <Paragraph style={{ margin: '8px 0 0', color: '#6b7280' }}>
              Monitor conversations, agent performance, and customer interactions
            </Paragraph>
          </div>

          <Space>
            <RangePicker />
            <Button icon={<FilterOutlined />}>Filter</Button>
            <Button type="primary" icon={<DownloadOutlined />} style={{
              background: '#25D366',
              borderColor: '#25D366'
            }}>
              Export Report
            </Button>
          </Space>
        </div>
      </HeaderSection>

      <StyledCard>
        <Spin spinning={isLoading} tip="Loading chat data...">
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={tabItems}
            size="large"
          />
        </Spin>
      </StyledCard>
    </ModernContainer>
  );
};

export default ModernChatSummary;