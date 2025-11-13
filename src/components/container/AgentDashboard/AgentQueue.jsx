import React, { useState, useEffect } from 'react';
import {
  Card,
  List,
  Avatar,
  Badge,
  Tag,
  Empty,
  Spin,
  Button,
  Typography,
  Space,
  Tooltip,
  message as antMessage
} from 'antd';
import {
  MessageOutlined,
  ClockCircleOutlined,
  PhoneOutlined,
  ReloadOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';
import axios from 'axios';
import socketService from '../../../services/websocket/socketService';
import './AgentQueue.css';

const { Text, Title } = Typography;

/**
 * Agent Queue Component
 * Shows messages assigned to the current agent
 * Real-time updates via WebSocket
 */
const AgentQueue = ({ onConversationSelect }) => {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem('token');

  // Fetch agent's assigned conversations
  const fetchConversations = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API_URL}/whatsapp-agents/conversations`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success) {
        setConversations(response.data.data.conversations || []);
      }
    } catch (error) {
      console.error('Error fetching agent conversations:', error);
      const errorMsg = error.response?.data?.message || 'Failed to load conversations';
      antMessage.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Initialize WebSocket and fetch conversations
  useEffect(() => {
    // Connect to WebSocket
    const socket = socketService.connect();
    if (socket) {
      setConnected(true);

      // Listen for new message assignments
      socketService.on('message_assigned', (data) => {
        console.log('📨 New message assigned to agent:', data);
        antMessage.success(`New conversation assigned from ${data.phone_number || 'customer'}`);
        fetchConversations(); // Refresh conversations
      });

      // Listen for new incoming messages
      socketService.on('new_message', (data) => {
        console.log('📨 New message received:', data);
        fetchConversations(); // Refresh to update unread count
      });

      // Listen for message status updates
      socketService.on('message_status_update', (data) => {
        console.log('✅ Message status updated:', data);
        // Update conversation without full refresh
        setConversations(prev => prev.map(conv => {
          if (conv.phone_number === data.phone_number) {
            return { ...conv, unread_count: Math.max(0, (conv.unread_count || 0) - 1) };
          }
          return conv;
        }));
      });
    }

    // Initial fetch
    fetchConversations();

    // Cleanup on unmount
    return () => {
      socketService.off('message_assigned');
      socketService.off('new_message');
      socketService.off('message_status_update');
    };
  }, []);

  // Format time ago
  const formatTimeAgo = (timestamp) => {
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
  const getMessagePreview = (content) => {
    if (!content) return 'No message';

    try {
      const parsed = typeof content === 'string' ? JSON.parse(content) : content;
      if (parsed.text) return parsed.text;
      if (parsed.type) return `📎 ${parsed.type}`;
      return content.substring(0, 50);
    } catch {
      return content.substring(0, 50);
    }
  };

  return (
    <Card
      title={
        <Space>
          <MessageOutlined style={{ color: '#25D366' }} />
          <Title level={5} style={{ margin: 0 }}>My Conversations</Title>
          {connected && (
            <Badge status="success" text="Live" />
          )}
        </Space>
      }
      extra={
        <Button
          icon={<ReloadOutlined />}
          onClick={fetchConversations}
          loading={loading}
          size="small"
        >
          Refresh
        </Button>
      }
      className="agent-queue-card"
    >
      <Spin spinning={loading}>
        {conversations.length === 0 ? (
          <Empty
            description="No conversations assigned yet"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        ) : (
          <List
            dataSource={conversations}
            renderItem={(conversation) => (
              <List.Item
                key={conversation.phone_number}
                onClick={() => onConversationSelect && onConversationSelect(conversation)}
                style={{ cursor: 'pointer' }}
                className="conversation-item"
              >
                <List.Item.Meta
                  avatar={
                    <Badge count={conversation.unread_count || 0} offset={[-5, 5]}>
                      <Avatar
                        size={48}
                        style={{ backgroundColor: '#25D366' }}
                        icon={<PhoneOutlined />}
                      >
                        {conversation.name?.charAt(0)?.toUpperCase() || 'C'}
                      </Avatar>
                    </Badge>
                  }
                  title={
                    <Space>
                      <Text strong>{conversation.name || conversation.phone_number}</Text>
                      {conversation.unread_count > 0 && (
                        <Badge
                          count={conversation.unread_count}
                          style={{ backgroundColor: '#25D366' }}
                        />
                      )}
                    </Space>
                  }
                  description={
                    <Space direction="vertical" size={2} style={{ width: '100%' }}>
                      <Text ellipsis style={{ maxWidth: '300px' }}>
                        {getMessagePreview(conversation.last_message)}
                      </Text>
                      <Space size={8}>
                        <ClockCircleOutlined style={{ fontSize: 12 }} />
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          {formatTimeAgo(conversation.last_message_time)}
                        </Text>
                        <Tag color="blue" style={{ fontSize: 11 }}>
                          {conversation.total_messages} messages
                        </Tag>
                      </Space>
                    </Space>
                  }
                />
              </List.Item>
            )}
          />
        )}
      </Spin>
    </Card>
  );
};

export default AgentQueue;
