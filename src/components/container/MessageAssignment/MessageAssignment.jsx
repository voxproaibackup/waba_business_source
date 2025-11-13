import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Card,
  Row,
  Col,
  Badge,
  Button,
  Select,
  Empty,
  Spin,
  message,
  Avatar,
  Tag,
  Tooltip,
  Statistic,
  Space,
  Input,
  Modal,
  Tabs
} from 'antd';
import {
  UserOutlined,
  PhoneOutlined,
  ClockCircleOutlined,
  MessageOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  ReloadOutlined,
  SearchOutlined,
  RobotOutlined,
  TeamOutlined,
  WarningOutlined
} from '@ant-design/icons';
import axios from 'axios';
import { WhatsAppAPI } from '../../../services/api/whatsappAPI';
import socketService from '../../../services/websocket/socketService';
import './MessageAssignment.css';

const { Option } = Select;
const { Search } = Input;

const MessageAssignment = () => {
  const dispatch = useDispatch();
  const [unassignedMessages, setUnassignedMessages] = useState([]);
  const [assignedMessages, setAssignedMessages] = useState([]);
  const [autoRoutedMessages, setAutoRoutedMessages] = useState([]);
  const [afterHoursMessages, setAfterHoursMessages] = useState([]);
  const [escalatedMessages, setEscalatedMessages] = useState([]);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [assignLoading, setAssignLoading] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [activeTab, setActiveTab] = useState('manual');

  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');
  const userId = localStorage.getItem('user_id');
  const isAdmin = userRole?.toLowerCase() === 'admin';

  // Fetch unassigned messages (Admin only) - Using new assignment queue API
  const fetchUnassignedMessages = async () => {
    if (!isAdmin) return;

    setLoading(true);
    try {
      const response = await WhatsAppAPI.users.getAssignmentQueue();

      if (response.success && response.data) {
        setUnassignedMessages(response.data.queue || []);
      }
    } catch (error) {
      console.error('Error fetching assignment queue:', error);
      const errorMsg = error.response?.data?.message || error.message || 'Failed to load assignment queue';
      message.error(`Assignment Queue Error: ${errorMsg}`);
      // Fallback to old API
      try {
        const fallbackResponse = await axios.get(
          `${API_URL}/communication/whatsapp/messages/unassigned?page=1&limit=50`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        );
        if (fallbackResponse.data.success) {
          setUnassignedMessages(fallbackResponse.data.data || []);
        }
      } catch (fallbackError) {
        console.error('Fallback error:', fallbackError);
      }
    } finally {
      setLoading(false);
    }
  };

  // Fetch agent's assigned messages (Agent only)
  const fetchAgentMessages = async () => {
    if (isAdmin || !userId) return;

    setLoading(true);
    try {
      const response = await axios.get(
        `${API_URL}/communication/whatsapp/messages/agent/${userId}?page=1&limit=50&status=all`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success) {
        setAssignedMessages(response.data.data || []);
      }
    } catch (error) {
      console.error('Error fetching agent messages:', error);
      message.error('Failed to load your assigned messages');
    } finally {
      setLoading(false);
    }
  };

  // Fetch auto-routed messages (Admin only)
  const fetchAutoRoutedMessages = async () => {
    if (!isAdmin) return;

    setLoading(true);
    try {
      const response = await axios.get(
        `${API_URL}/communication/whatsapp/messages?assignment_status=AUTO_ROUTED,BOT_HANDLED&page=1&limit=50`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success) {
        setAutoRoutedMessages(response.data.data || []);
      }
    } catch (error) {
      console.error('Error fetching auto-routed messages:', error);
      message.error('Failed to load auto-routed messages');
    } finally {
      setLoading(false);
    }
  };

  // Fetch after-hours messages (Admin only)
  const fetchAfterHoursMessages = async () => {
    if (!isAdmin) return;

    setLoading(true);
    try {
      const response = await axios.get(
        `${API_URL}/communication/whatsapp/messages?assignment_status=AFTER_HOURS&page=1&limit=50`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success) {
        setAfterHoursMessages(response.data.data || []);
      }
    } catch (error) {
      console.error('Error fetching after-hours messages:', error);
      message.error('Failed to load after-hours messages');
    } finally {
      setLoading(false);
    }
  };

  // Fetch escalated messages (Admin only)
  const fetchEscalatedMessages = async () => {
    if (!isAdmin) return;

    setLoading(true);
    try {
      const response = await axios.get(
        `${API_URL}/communication/whatsapp/messages?assignment_status=ESCALATED&page=1&limit=50`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success) {
        setEscalatedMessages(response.data.data || []);
      }
    } catch (error) {
      console.error('Error fetching escalated messages:', error);
      message.error('Failed to load escalated messages');
    } finally {
      setLoading(false);
    }
  };

  // Fetch list of available agents with online status (Admin only)
  const fetchAgents = async () => {
    if (!isAdmin) return;

    try {
      const response = await WhatsAppAPI.users.getAvailableAgents();

      if (response.success && response.data) {
        // Combine all agents with status indicator
        const allAgents = [
          ...(response.data.online || []).map(a => ({ ...a, status: 'online' })),
          ...(response.data.away || []).map(a => ({ ...a, status: 'away' })),
          ...(response.data.busy || []).map(a => ({ ...a, status: 'busy' })),
          ...(response.data.offline || []).map(a => ({ ...a, status: 'offline' }))
        ];
        setAgents(allAgents);
      }
    } catch (error) {
      console.error('Error fetching agents:', error);
      // Fallback to old API if new one fails
      try {
        const response = await axios.get(
          `${API_URL}/users?role=user&status=active`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        );
        if (response.data.success) {
          setAgents(response.data.data || []);
        }
      } catch (fallbackError) {
        console.error('Fallback fetch agents error:', fallbackError);
      }
    }
  };

  // Assign message to agent - Using new assignment API
  const handleAssignMessage = async (messageId, agentId, agentName) => {
    setAssignLoading({ ...assignLoading, [messageId]: true });

    try {
      const response = await WhatsAppAPI.users.assignMessage(messageId, agentId);

      if (response.success) {
        message.success(`Message assigned to ${agentName} successfully`);
        // Refresh unassigned messages
        fetchUnassignedMessages();
        fetchAgents(); // Refresh agent list to update their status
      }
    } catch (error) {
      console.error('Error assigning message:', error);
      message.error(error.response?.data?.message || 'Failed to assign message');
      // Fallback to old API
      try {
        const fallbackResponse = await axios.post(
          `${API_URL}/communication/whatsapp/messages/${messageId}/assign`,
          { agent_id: parseInt(agentId) },
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        );
        if (fallbackResponse.data.success) {
          message.success(`Message assigned to ${agentName} successfully`);
          fetchUnassignedMessages();
        }
      } catch (fallbackError) {
        console.error('Fallback assign error:', fallbackError);
      }
    } finally {
      setAssignLoading({ ...assignLoading, [messageId]: false });
    }
  };

  // Initial load and tab change handler
  useEffect(() => {
    if (isAdmin) {
      fetchAgents();

      // Load data based on active tab
      if (activeTab === 'manual') {
        fetchUnassignedMessages();
      } else if (activeTab === 'auto-routed') {
        fetchAutoRoutedMessages();
      } else if (activeTab === 'after-hours') {
        fetchAfterHoursMessages();
      } else if (activeTab === 'escalated') {
        fetchEscalatedMessages();
      }
    } else {
      fetchAgentMessages();
    }
  }, [activeTab]);

  // Format timestamp
  const formatTime = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  // Get message preview
  const getMessagePreview = (content, type) => {
    if (!content) return 'No content';

    try {
      if (typeof content === 'string') {
        const parsed = JSON.parse(content);
        if (parsed.text) return parsed.text;
      }
      return content.substring(0, 100);
    } catch {
      return content.substring(0, 100);
    }
  };

  // Helper function to get status badge
  const getStatusBadge = (status) => {
    const statusConfig = {
      'AUTO_ROUTED': { color: 'blue', icon: <RobotOutlined />, text: 'Auto-Routed' },
      'BOT_HANDLED': { color: 'cyan', icon: <RobotOutlined />, text: 'Bot Handled' },
      'AFTER_HOURS': { color: 'orange', icon: <ClockCircleOutlined />, text: 'After Hours' },
      'ESCALATED': { color: 'red', icon: <WarningOutlined />, text: 'Escalated' },
      'UNASSIGNED': { color: 'gold', icon: <ExclamationCircleOutlined />, text: 'Unassigned' },
      'ASSIGNED': { color: 'green', icon: <CheckCircleOutlined />, text: 'Assigned' },
      'ACTIVE': { color: 'processing', icon: <MessageOutlined />, text: 'Active' },
    };

    const config = statusConfig[status] || { color: 'default', icon: null, text: status };
    return (
      <Tag color={config.color} icon={config.icon}>
        {config.text}
      </Tag>
    );
  };

  // Filter messages by search term
  const filteredUnassignedMessages = unassignedMessages.filter(msg =>
    msg.from_number?.includes(searchTerm) ||
    msg.to_number?.includes(searchTerm) ||
    getMessagePreview(msg.content, msg.type).toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAssignedMessages = assignedMessages.filter(msg =>
    msg.from_number?.includes(searchTerm) ||
    msg.to_number?.includes(searchTerm) ||
    getMessagePreview(msg.content, msg.type).toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAutoRoutedMessages = autoRoutedMessages.filter(msg =>
    msg.from_number?.includes(searchTerm) ||
    msg.to_number?.includes(searchTerm) ||
    getMessagePreview(msg.content, msg.type).toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAfterHoursMessages = afterHoursMessages.filter(msg =>
    msg.from_number?.includes(searchTerm) ||
    msg.to_number?.includes(searchTerm) ||
    getMessagePreview(msg.content, msg.type).toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredEscalatedMessages = escalatedMessages.filter(msg =>
    msg.from_number?.includes(searchTerm) ||
    msg.to_number?.includes(searchTerm) ||
    getMessagePreview(msg.content, msg.type).toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Admin View
  if (isAdmin) {
    return (
      <div className="message-assignment-container">
        <div className="assignment-header">
          <h2>
            <MessageOutlined /> Message Assignment & Routing
          </h2>
          <Space>
            <Search
              placeholder="Search messages..."
              allowClear
              enterButton={<SearchOutlined />}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: 300 }}
            />
            <Button
              type="primary"
              icon={<ReloadOutlined />}
              onClick={() => {
                if (activeTab === 'manual') fetchUnassignedMessages();
                else if (activeTab === 'auto-routed') fetchAutoRoutedMessages();
                else if (activeTab === 'after-hours') fetchAfterHoursMessages();
                else if (activeTab === 'escalated') fetchEscalatedMessages();
              }}
              loading={loading}
            >
              Refresh
            </Button>
          </Space>
        </div>

        <Row gutter={[16, 16]} className="assignment-stats">
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Manual Queue"
                value={unassignedMessages.length}
                prefix={<TeamOutlined />}
                valueStyle={{ color: '#faad14' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Auto-Routed"
                value={autoRoutedMessages.length}
                prefix={<RobotOutlined />}
                valueStyle={{ color: '#1890ff' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="After Hours"
                value={afterHoursMessages.length}
                prefix={<ClockCircleOutlined />}
                valueStyle={{ color: '#fa8c16' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Available Agents"
                value={agents.length}
                prefix={<UserOutlined />}
                valueStyle={{ color: '#52c41a' }}
              />
            </Card>
          </Col>
        </Row>

        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={[
            {
              key: 'manual',
              label: (
                <span>
                  <TeamOutlined /> Manual Queue ({unassignedMessages.length})
                </span>
              ),
              children: null
            },
            {
              key: 'auto-routed',
              label: (
                <span>
                  <RobotOutlined /> Auto-Routed ({autoRoutedMessages.length})
                </span>
              ),
              children: null
            },
            {
              key: 'after-hours',
              label: (
                <span>
                  <ClockCircleOutlined /> After Hours ({afterHoursMessages.length})
                </span>
              ),
              children: null
            },
            {
              key: 'escalated',
              label: (
                <span>
                  <WarningOutlined /> Escalated ({escalatedMessages.length})
                </span>
              ),
              children: null
            }
          ]}
        />

        <div className="messages-list">
          {loading ? (
            <div className="loading-spinner">
              <Spin size="large" tip="Loading messages..." />
            </div>
          ) : activeTab === 'manual' && filteredUnassignedMessages.length === 0 ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="No unassigned messages in manual queue"
            />
          ) : activeTab === 'auto-routed' && filteredAutoRoutedMessages.length === 0 ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="No auto-routed messages"
            />
          ) : activeTab === 'after-hours' && filteredAfterHoursMessages.length === 0 ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="No after-hours messages"
            />
          ) : activeTab === 'escalated' && filteredEscalatedMessages.length === 0 ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="No escalated messages"
            />
          ) : (
            <Row gutter={[16, 16]}>
              {(activeTab === 'manual' ? filteredUnassignedMessages :
                activeTab === 'auto-routed' ? filteredAutoRoutedMessages :
                activeTab === 'after-hours' ? filteredAfterHoursMessages :
                filteredEscalatedMessages).map((msg) => (
                <Col xs={24} sm={24} md={12} lg={8} key={msg.id}>
                  <Card
                    className="message-card"
                    hoverable
                    actions={activeTab === 'manual' ? [
                      <Select
                        placeholder="Assign to agent"
                        style={{ width: '100%' }}
                        loading={assignLoading[msg.message_id]}
                        onChange={(agentId) => {
                          const agent = agents.find(a => a.id == agentId);
                          handleAssignMessage(msg.message_id, agentId, agent?.name || agent?.email);
                        }}
                      >
                        {agents.map((agent) => (
                          <Option key={agent.id} value={agent.id}>
                            <UserOutlined /> {agent.name || agent.email}
                          </Option>
                        ))}
                      </Select>
                    ] : []}
                  >
                    <div className="message-header">
                      <Avatar icon={<UserOutlined />} />
                      <div className="message-meta">
                        <div className="phone-number">
                          <PhoneOutlined /> {msg.direction === 'INBOUND' ? msg.from_number : msg.to_number}
                        </div>
                        <div className="timestamp">
                          <ClockCircleOutlined /> {formatTime(msg.created_at)}
                        </div>
                      </div>
                    </div>
                    <div className="message-content">
                      {getStatusBadge(msg.assignment_status)}
                      <Tag color={msg.direction === 'INBOUND' ? 'blue' : 'green'}>
                        {msg.direction}
                      </Tag>
                      <Tag color={msg.type === 'TEXT' ? 'default' : 'purple'}>
                        {msg.type}
                      </Tag>
                      <p>{getMessagePreview(msg.content, msg.type)}</p>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </div>
      </div>
    );
  }

  // Agent View
  return (
    <div className="message-assignment-container">
      <div className="assignment-header">
        <h2>
          <MessageOutlined /> My Assigned Messages
        </h2>
        <Space>
          <Search
            placeholder="Search messages..."
            allowClear
            enterButton={<SearchOutlined />}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: 300 }}
          />
          <Button
            type="primary"
            icon={<ReloadOutlined />}
            onClick={fetchAgentMessages}
            loading={loading}
          >
            Refresh
          </Button>
        </Space>
      </div>

      <Row gutter={[16, 16]} className="assignment-stats">
        <Col xs={24} sm={12} md={8}>
          <Card>
            <Statistic
              title="Total Assigned"
              value={assignedMessages.length}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Card>
            <Statistic
              title="Active Conversations"
              value={assignedMessages.filter(m => m.assignment_status === 'ACTIVE').length}
              prefix={<MessageOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Card>
            <Statistic
              title="Pending Response"
              value={assignedMessages.filter(m => m.assignment_status === 'ASSIGNED').length}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
      </Row>

      <div className="assigned-messages-list">
        {loading ? (
          <div className="loading-spinner">
            <Spin size="large" tip="Loading your messages..." />
          </div>
        ) : filteredAssignedMessages.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="No messages assigned to you yet"
          />
        ) : (
          <Row gutter={[16, 16]}>
            {filteredAssignedMessages.map((msg) => (
              <Col xs={24} sm={24} md={12} lg={8} key={msg.id}>
                <Card
                  className="message-card"
                  hoverable
                >
                  <div className="message-header">
                    <Avatar icon={<UserOutlined />} />
                    <div className="message-meta">
                      <div className="phone-number">
                        <PhoneOutlined /> {msg.direction === 'INBOUND' ? msg.from_number : msg.to_number}
                      </div>
                      <div className="timestamp">
                        <ClockCircleOutlined /> {formatTime(msg.created_at)}
                      </div>
                    </div>
                  </div>
                  <div className="message-content">
                    <Tag color={msg.direction === 'INBOUND' ? 'blue' : 'green'}>
                      {msg.direction}
                    </Tag>
                    <Tag color={msg.assignment_status === 'ACTIVE' ? 'success' : 'warning'}>
                      {msg.assignment_status}
                    </Tag>
                    <p>{getMessagePreview(msg.content, msg.type)}</p>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>
    </div>
  );
};

export default MessageAssignment;
