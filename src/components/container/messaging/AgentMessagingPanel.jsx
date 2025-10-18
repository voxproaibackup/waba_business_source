import React, { useState, useEffect, useRef } from 'react';
import {
  Layout,
  Card,
  Input,
  Button,
  List,
  Avatar,
  Badge,
  Typography,
  Space,
  Tooltip,
  Dropdown,
  Menu,
  Modal,
  Form,
  Select,
  Upload,
  Divider,
  Tag,
  Row,
  Col,
  Tabs,
  Alert,
  message,
  Drawer,
  Timeline,
  Statistic,
  Progress,
  Switch,
  Empty,
  Spin,
  Popover,
  Radio,
} from 'antd';
import {
  SendOutlined,
  PaperClipOutlined,
  SmileOutlined,
  MoreOutlined,
  PhoneOutlined,
  UserOutlined,
  MessageOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined,
  TemplateOutlined,
  RobotOutlined,
  TeamOutlined,
  TagOutlined,
  SearchOutlined,
  FilterOutlined,
  SortAscendingOutlined,
  ReloadOutlined,
  FileTextOutlined,
  PictureOutlined,
  FileOutlined,
  VideoCameraOutlined,
  AudioOutlined,
  LinkOutlined,
  StarOutlined,
  FlagOutlined,
  HistoryOutlined,
  SettingOutlined,
  NotificationOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  DownloadOutlined,
  ShareAltOutlined,
  CopyOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
  PlusOutlined,
  MinusOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';

const { Sider, Content } = Layout;
const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;
const { TabPane } = Tabs;
const { Dragger } = Upload;

// Styled Components
const MessagingContainer = styled(Layout)`
  height: 100vh;
  background: #f8fafc;
`;

const ConversationSider = styled(Sider)`
  background: white;
  border-right: 1px solid #e2e8f0;
  height: 100vh;
  overflow-y: auto;

  .conversation-header {
    padding: 20px;
    border-bottom: 1px solid #e2e8f0;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
  }

  .conversation-search {
    padding: 16px;
    border-bottom: 1px solid #e2e8f0;
  }

  .conversation-filters {
    padding: 12px 16px;
    border-bottom: 1px solid #e2e8f0;
    background: #f8fafc;
  }
`;

const ChatContent = styled(Content)`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: white;
`;

const ChatHeader = styled.div`
  padding: 16px 24px;
  border-bottom: 1px solid #e2e8f0;
  background: white;
  display: flex;
  justify-content: between;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const MessagesContainer = styled.div`
  flex: 1;
  padding: 16px 24px;
  overflow-y: auto;
  background: #f8fafc;
`;

const MessageInput = styled.div`
  padding: 16px 24px;
  border-top: 1px solid #e2e8f0;
  background: white;
`;

const MessageBubble = styled.div`
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 18px;
  margin-bottom: 8px;
  word-wrap: break-word;
  position: relative;

  &.incoming {
    background: white;
    border: 1px solid #e2e8f0;
    margin-right: auto;
    border-bottom-left-radius: 4px;
  }

  &.outgoing {
    background: #3b82f6;
    color: white;
    margin-left: auto;
    text-align: right;
    border-bottom-right-radius: 4px;
  }

  &.system {
    background: #f3f4f6;
    color: #6b7280;
    text-align: center;
    margin: 8px auto;
    font-size: 12px;
    border-radius: 12px;
  }

  .message-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 4px;
    font-size: 11px;
    opacity: 0.7;
  }

  .message-content {
    line-height: 1.4;
  }

  .message-actions {
    position: absolute;
    top: -8px;
    right: -8px;
    opacity: 0;
    transition: opacity 0.2s;
  }

  &:hover .message-actions {
    opacity: 1;
  }
`;

const ConversationItem = styled.div`
  padding: 12px 16px;
  border-bottom: 1px solid #f1f5f9;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;

  &:hover {
    background: #f8fafc;
  }

  &.active {
    background: #e0f2fe;
    border-right: 3px solid #0ea5e9;
  }

  .conversation-avatar {
    margin-right: 12px;
  }

  .conversation-content {
    flex: 1;
    min-width: 0;
  }

  .conversation-name {
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 4px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .conversation-preview {
    color: #64748b;
    font-size: 13px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-bottom: 4px;
  }

  .conversation-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 11px;
  }

  .conversation-time {
    color: #94a3b8;
  }

  .unread-badge {
    position: absolute;
    top: 8px;
    right: 8px;
  }
`;

const TemplateQuickActions = styled.div`
  padding: 12px 16px;
  border-bottom: 1px solid #e2e8f0;
  background: #fafbfc;

  .template-buttons {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .template-btn {
    font-size: 12px;
    height: 28px;
    padding: 0 12px;
    border-radius: 14px;
  }
`;

const CustomerInfoPanel = styled.div`
  padding: 16px;
  background: white;
  border-radius: 12px;
  margin-bottom: 16px;
  border: 1px solid #e2e8f0;

  .customer-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
  }

  .customer-avatar {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 20px;
  }

  .customer-details {
    flex: 1;
  }

  .customer-name {
    font-size: 16px;
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 4px;
  }

  .customer-phone {
    color: #64748b;
    font-size: 14px;
  }

  .customer-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-top: 16px;
  }

  .stat-item {
    text-align: center;
    padding: 8px;
    background: #f8fafc;
    border-radius: 8px;
  }

  .stat-value {
    font-size: 16px;
    font-weight: 600;
    color: #3b82f6;
    display: block;
  }

  .stat-label {
    font-size: 11px;
    color: #64748b;
    margin-top: 2px;
  }
`;

const AgentMessagingPanel = () => {
  const dispatch = useDispatch();
  const messagesEndRef = useRef(null);

  // State management
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [siderCollapsed, setSiderCollapsed] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [templateModalVisible, setTemplateModalVisible] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  // Redux selectors
  const currentAgent = useSelector(state => state.Auth?.user) || {};
  const templateLibrary = useSelector(state => state.TemplateLibrary?.templates) || [];
  const teams = useSelector(state => state.Teams?.teams) || [];

  // Mock data
  useEffect(() => {
    const mockConversations = [
      {
        id: 1,
        customer: {
          name: 'John Smith',
          phone: '+1 (555) 123-4567',
          avatar_url: null,
          total_conversations: 12,
          last_active: '2 minutes ago',
          status: 'active'
        },
        last_message: {
          content: 'I need help with my order status',
          timestamp: '2024-01-15T10:30:00Z',
          type: 'incoming'
        },
        unread_count: 2,
        status: 'open',
        assigned_agent: 'You',
        tags: ['urgent', 'order-inquiry'],
        priority: 'high'
      },
      {
        id: 2,
        customer: {
          name: 'Sarah Johnson',
          phone: '+1 (555) 987-6543',
          avatar_url: null,
          total_conversations: 8,
          last_active: '5 minutes ago',
          status: 'active'
        },
        last_message: {
          content: 'Thank you for your help!',
          timestamp: '2024-01-15T10:25:00Z',
          type: 'incoming'
        },
        unread_count: 0,
        status: 'resolved',
        assigned_agent: 'You',
        tags: ['product-info'],
        priority: 'medium'
      },
      {
        id: 3,
        customer: {
          name: 'Mike Davis',
          phone: '+1 (555) 456-7890',
          avatar_url: null,
          total_conversations: 3,
          last_active: '15 minutes ago',
          status: 'away'
        },
        last_message: {
          content: 'Can you call me back?',
          timestamp: '2024-01-15T10:15:00Z',
          type: 'incoming'
        },
        unread_count: 1,
        status: 'pending',
        assigned_agent: 'Unassigned',
        tags: ['callback-request'],
        priority: 'medium'
      }
    ];

    const mockMessages = [
      {
        id: 1,
        conversation_id: 1,
        content: 'Hello! I placed an order yesterday and wanted to check the status.',
        type: 'incoming',
        timestamp: '2024-01-15T10:25:00Z',
        sender: 'customer'
      },
      {
        id: 2,
        conversation_id: 1,
        content: 'Hi John! I\'d be happy to help you check your order status. Could you please provide your order number?',
        type: 'outgoing',
        timestamp: '2024-01-15T10:26:00Z',
        sender: 'agent'
      },
      {
        id: 3,
        conversation_id: 1,
        content: 'Sure! It\'s #ORD-12345',
        type: 'incoming',
        timestamp: '2024-01-15T10:27:00Z',
        sender: 'customer'
      },
      {
        id: 4,
        conversation_id: 1,
        content: 'Thank you! Let me check that for you...',
        type: 'outgoing',
        timestamp: '2024-01-15T10:27:30Z',
        sender: 'agent'
      },
      {
        id: 5,
        conversation_id: 1,
        content: 'Great news! Your order #ORD-12345 is currently being prepared and will ship today. You\'ll receive a tracking number via SMS once it\'s dispatched.',
        type: 'outgoing',
        timestamp: '2024-01-15T10:28:00Z',
        sender: 'agent'
      },
      {
        id: 6,
        conversation_id: 1,
        content: 'I need help with my order status',
        type: 'incoming',
        timestamp: '2024-01-15T10:30:00Z',
        sender: 'customer'
      }
    ];

    setConversations(mockConversations);
    setMessages(mockMessages);
    setSelectedConversation(mockConversations[0]);
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Filter conversations
  const filteredConversations = conversations.filter(conv => {
    const matchesFilter = selectedFilter === 'all' ||
      (selectedFilter === 'unread' && conv.unread_count > 0) ||
      (selectedFilter === 'assigned' && conv.assigned_agent === 'You') ||
      (selectedFilter === 'unassigned' && conv.assigned_agent === 'Unassigned') ||
      (selectedFilter === 'urgent' && conv.priority === 'high');

    const matchesSearch = !searchQuery ||
      conv.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.customer.phone.includes(searchQuery) ||
      conv.last_message.content.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // Get messages for selected conversation
  const conversationMessages = messages.filter(msg =>
    msg.conversation_id === selectedConversation?.id
  );

  // Handle sending message
  const handleSendMessage = async () => {
    if (!messageInput.trim() || !selectedConversation) return;

    const newMessage = {
      id: Date.now(),
      conversation_id: selectedConversation.id,
      content: messageInput,
      type: 'outgoing',
      timestamp: new Date().toISOString(),
      sender: 'agent'
    };

    setMessages([...messages, newMessage]);
    setMessageInput('');

    // Update conversation last message
    setConversations(conversations.map(conv =>
      conv.id === selectedConversation.id
        ? {
            ...conv,
            last_message: {
              content: messageInput,
              timestamp: new Date().toISOString(),
              type: 'outgoing'
            }
          }
        : conv
    ));

    // Simulate API call
    try {
      // await dispatch(sendMessage({ conversationId: selectedConversation.id, content: messageInput }));
      message.success('Message sent successfully');
    } catch (error) {
      message.error('Failed to send message');
    }
  };

  // Handle template selection
  const handleSelectTemplate = (template) => {
    setMessageInput(template.body_text);
    setTemplateModalVisible(false);
  };

  // Handle file upload
  const handleFileUpload = (info) => {
    const { status } = info.file;
    if (status === 'done') {
      message.success(`${info.file.name} file uploaded successfully.`);
      // Handle file upload logic
    } else if (status === 'error') {
      message.error(`${info.file.name} file upload failed.`);
    }
  };

  // Quick template buttons
  const quickTemplates = [
    { id: 'greeting', text: 'Hi! How can I help you today?' },
    { id: 'checking', text: 'Let me check that for you...' },
    { id: 'thanks', text: 'Thank you for contacting us!' },
    { id: 'followup', text: 'Is there anything else I can help with?' }
  ];

  const renderConversationItem = (conversation) => (
    <ConversationItem
      key={conversation.id}
      className={selectedConversation?.id === conversation.id ? 'active' : ''}
      onClick={() => setSelectedConversation(conversation)}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start' }}>
        <Avatar
          size={40}
          icon={<UserOutlined />}
          src={conversation.customer.avatar_url}
          className="conversation-avatar"
        />
        <div className="conversation-content">
          <div className="conversation-name">
            <span>{conversation.customer.name}</span>
            {conversation.priority === 'high' && (
              <Tag color="red" size="small">Urgent</Tag>
            )}
          </div>
          <div className="conversation-preview">
            {conversation.last_message.content}
          </div>
          <div className="conversation-meta">
            <span className="conversation-time">
              {new Date(conversation.last_message.timestamp).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <Badge status={conversation.customer.status === 'active' ? 'success' : 'default'} />
              {conversation.tags.map(tag => (
                <Tag key={tag} size="small" color="blue">{tag}</Tag>
              ))}
            </div>
          </div>
        </div>
      </div>
      {conversation.unread_count > 0 && (
        <Badge
          count={conversation.unread_count}
          className="unread-badge"
          style={{ backgroundColor: '#3b82f6' }}
        />
      )}
    </ConversationItem>
  );

  const renderMessage = (message) => (
    <div key={message.id} style={{ marginBottom: '12px' }}>
      <MessageBubble className={message.type}>
        <div className="message-header">
          <span>
            {message.sender === 'agent' ? 'You' : selectedConversation?.customer.name}
          </span>
          <span>
            {new Date(message.timestamp).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </span>
        </div>
        <div className="message-content">
          {message.content}
        </div>
        <div className="message-actions">
          <Dropdown
            overlay={
              <Menu>
                <Menu.Item key="copy" icon={<CopyOutlined />}>
                  Copy
                </Menu.Item>
                <Menu.Item key="quote" icon={<MessageOutlined />}>
                  Quote
                </Menu.Item>
                <Menu.Item key="delete" icon={<DeleteOutlined />} danger>
                  Delete
                </Menu.Item>
              </Menu>
            }
            trigger={['click']}
          >
            <Button
              size="small"
              type="text"
              icon={<MoreOutlined />}
              style={{ background: 'rgba(0,0,0,0.1)', color: 'white' }}
            />
          </Dropdown>
        </div>
      </MessageBubble>
    </div>
  );

  return (
    <MessagingContainer>
      {/* Conversations Sidebar */}
      <ConversationSider
        width={320}
        collapsed={siderCollapsed}
        collapsedWidth={0}
        breakpoint="lg"
        onBreakpoint={(broken) => setSiderCollapsed(broken)}
      >
        <div className="conversation-header">
          <Title level={4} style={{ color: 'white', margin: 0 }}>
            Conversations
          </Title>
          <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>
            {conversations.length} total • {conversations.filter(c => c.unread_count > 0).length} unread
          </Text>
        </div>

        <div className="conversation-search">
          <Input
            placeholder="Search conversations..."
            prefix={<SearchOutlined />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="conversation-filters">
          <Radio.Group
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value)}
            size="small"
            style={{ width: '100%' }}
          >
            <Radio.Button value="all">All</Radio.Button>
            <Radio.Button value="unread">
              Unread <Badge count={conversations.filter(c => c.unread_count > 0).length} />
            </Radio.Button>
            <Radio.Button value="assigned">Assigned</Radio.Button>
            <Radio.Button value="urgent">Urgent</Radio.Button>
          </Radio.Group>
        </div>

        <List
          dataSource={filteredConversations}
          renderItem={renderConversationItem}
          style={{ height: 'calc(100vh - 200px)', overflowY: 'auto' }}
        />
      </ConversationSider>

      {/* Chat Content */}
      <ChatContent>
        {selectedConversation ? (
          <>
            {/* Chat Header */}
            <ChatHeader>
              <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                <Button
                  type="text"
                  icon={siderCollapsed ? <ArrowRightOutlined /> : <ArrowLeftOutlined />}
                  onClick={() => setSiderCollapsed(!siderCollapsed)}
                  style={{ marginRight: '16px' }}
                />
                <Avatar
                  size={40}
                  icon={<UserOutlined />}
                  src={selectedConversation.customer.avatar_url}
                  style={{ marginRight: '12px' }}
                />
                <div>
                  <div style={{ fontWeight: 600, fontSize: '16px' }}>
                    {selectedConversation.customer.name}
                  </div>
                  <div style={{ color: '#64748b', fontSize: '14px' }}>
                    {selectedConversation.customer.phone} •
                    <Badge
                      status={selectedConversation.customer.status === 'active' ? 'success' : 'default'}
                      text={selectedConversation.customer.status}
                      style={{ marginLeft: '8px' }}
                    />
                  </div>
                </div>
              </div>

              <Space>
                <Tooltip title="Customer Info">
                  <Button
                    icon={<EyeOutlined />}
                    onClick={() => setDrawerVisible(true)}
                  />
                </Tooltip>
                <Tooltip title="Call Customer">
                  <Button icon={<PhoneOutlined />} />
                </Tooltip>
                <Tooltip title="Assign to Team">
                  <Button icon={<TeamOutlined />} />
                </Tooltip>
                <Dropdown
                  overlay={
                    <Menu>
                      <Menu.Item key="history" icon={<HistoryOutlined />}>
                        View History
                      </Menu.Item>
                      <Menu.Item key="notes" icon={<FileTextOutlined />}>
                        Add Notes
                      </Menu.Item>
                      <Menu.Item key="tags" icon={<TagOutlined />}>
                        Manage Tags
                      </Menu.Item>
                      <Menu.Divider />
                      <Menu.Item key="close" icon={<CheckCircleOutlined />}>
                        Close Conversation
                      </Menu.Item>
                    </Menu>
                  }
                  trigger={['click']}
                >
                  <Button icon={<MoreOutlined />} />
                </Dropdown>
              </Space>
            </ChatHeader>

            {/* Quick Templates */}
            <TemplateQuickActions>
              <div className="template-buttons">
                {quickTemplates.map(template => (
                  <Button
                    key={template.id}
                    size="small"
                    className="template-btn"
                    onClick={() => setMessageInput(template.text)}
                  >
                    {template.text}
                  </Button>
                ))}
                <Button
                  size="small"
                  className="template-btn"
                  icon={<TemplateOutlined />}
                  onClick={() => setTemplateModalVisible(true)}
                >
                  More Templates
                </Button>
              </div>
            </TemplateQuickActions>

            {/* Messages Container */}
            <MessagesContainer>
              {conversationMessages.length > 0 ? (
                <>
                  {conversationMessages.map(renderMessage)}
                  {isTyping && (
                    <MessageBubble className="incoming">
                      <div className="message-content">
                        <Text type="secondary">Customer is typing...</Text>
                      </div>
                    </MessageBubble>
                  )}
                  <div ref={messagesEndRef} />
                </>
              ) : (
                <div style={{ textAlign: 'center', marginTop: '40px' }}>
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description="No messages yet"
                  />
                </div>
              )}
            </MessagesContainer>

            {/* Message Input */}
            <MessageInput>
              <Row gutter={8}>
                <Col flex="auto">
                  <Input.Group compact>
                    <Input
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      placeholder="Type your message..."
                      onPressEnter={handleSendMessage}
                      style={{ width: 'calc(100% - 100px)' }}
                    />
                    <Upload
                      action="/api/upload"
                      onChange={handleFileUpload}
                      showUploadList={false}
                    >
                      <Button icon={<PaperClipOutlined />} />
                    </Upload>
                    <Button icon={<SmileOutlined />} />
                  </Input.Group>
                </Col>
                <Col>
                  <Button
                    type="primary"
                    icon={<SendOutlined />}
                    onClick={handleSendMessage}
                    disabled={!messageInput.trim()}
                  >
                    Send
                  </Button>
                </Col>
              </Row>
            </MessageInput>
          </>
        ) : (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100%',
            flexDirection: 'column'
          }}>
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={
                <div>
                  <Title level={4} type="secondary">Select a conversation</Title>
                  <Text type="secondary">Choose a conversation from the sidebar to start messaging</Text>
                </div>
              }
            />
          </div>
        )}
      </ChatContent>

      {/* Customer Info Drawer */}
      <Drawer
        title="Customer Information"
        placement="right"
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        width={400}
      >
        {selectedConversation && (
          <div>
            <CustomerInfoPanel>
              <div className="customer-header">
                <div className="customer-avatar">
                  <UserOutlined />
                </div>
                <div className="customer-details">
                  <div className="customer-name">{selectedConversation.customer.name}</div>
                  <div className="customer-phone">{selectedConversation.customer.phone}</div>
                </div>
              </div>

              <div className="customer-stats">
                <div className="stat-item">
                  <span className="stat-value">{selectedConversation.customer.total_conversations}</span>
                  <div className="stat-label">Conversations</div>
                </div>
                <div className="stat-item">
                  <span className="stat-value">4.8</span>
                  <div className="stat-label">Rating</div>
                </div>
                <div className="stat-item">
                  <span className="stat-value">12d</span>
                  <div className="stat-label">Customer</div>
                </div>
              </div>
            </CustomerInfoPanel>

            <Card title="Conversation History" size="small" style={{ marginBottom: '16px' }}>
              <Timeline size="small">
                <Timeline.Item color="green">
                  <Text strong>Conversation started</Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    2 hours ago
                  </Text>
                </Timeline.Item>
                <Timeline.Item color="blue">
                  <Text strong>First response sent</Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    1 hour ago
                  </Text>
                </Timeline.Item>
                <Timeline.Item color="orange">
                  <Text strong>Issue resolved</Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    30 minutes ago
                  </Text>
                </Timeline.Item>
              </Timeline>
            </Card>

            <Card title="Tags & Notes" size="small">
              <Space wrap style={{ marginBottom: '12px' }}>
                {selectedConversation.tags.map(tag => (
                  <Tag key={tag} color="blue" closable>
                    {tag}
                  </Tag>
                ))}
                <Button size="small" type="dashed" icon={<PlusOutlined />}>
                  Add Tag
                </Button>
              </Space>
              <TextArea
                placeholder="Add notes about this customer..."
                rows={3}
                style={{ marginTop: '8px' }}
              />
            </Card>
          </div>
        )}
      </Drawer>

      {/* Template Selection Modal */}
      <Modal
        title="Select Template"
        open={templateModalVisible}
        onCancel={() => setTemplateModalVisible(false)}
        footer={null}
        width={600}
      >
        <List
          dataSource={templateLibrary.slice(0, 10)}
          renderItem={(template) => (
            <List.Item
              actions={[
                <Button
                  key="use"
                  type="primary"
                  size="small"
                  onClick={() => handleSelectTemplate(template)}
                >
                  Use Template
                </Button>
              ]}
            >
              <List.Item.Meta
                title={template.name}
                description={template.description}
              />
              <div style={{ maxWidth: '300px', color: '#64748b', fontSize: '12px' }}>
                {template.body_text.substring(0, 100)}...
              </div>
            </List.Item>
          )}
        />
      </Modal>
    </MessagingContainer>
  );
};

export default AgentMessagingPanel;