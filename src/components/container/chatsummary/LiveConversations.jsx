import React, { useState, useEffect, useMemo } from "react";
import {
  Row,
  Col,
  Card,
  Avatar,
  Badge,
  Input,
  Spin,
  message,
  Typography,
  Tag,
  Tooltip,
  Empty,
} from "antd";
import {
  UserOutlined,
  SearchOutlined,
  TeamOutlined,
  PhoneOutlined,
  MessageOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  LoadingOutlined,
} from "@ant-design/icons";
import axios from "axios";
import styled from "styled-components";

const { Title, Text, Paragraph } = Typography;

// Main Container
const ModernContainer = styled.div`
  padding: 24px;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: calc(100vh - 120px);
`;

// Card Wrapper
const WindowCard = styled(Card)`
  border-radius: 16px !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08) !important;
  border: none !important;
  height: calc(100vh - 180px);
  overflow: hidden;
  background: #ffffff !important;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12) !important;
  }

  .ant-card-head {
    border-bottom: 2px solid #f0f0f0 !important;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
    border-radius: 16px 16px 0 0 !important;
    padding: 20px 24px !important;
    min-height: 80px;
  }

  .ant-card-head-title {
    color: #ffffff !important;
    font-weight: 600 !important;
    font-size: 18px !important;
  }

  .ant-card-body {
    padding: 0 !important;
    height: calc(100vh - 340px);
    overflow-y: auto;

    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-track {
      background: #f1f1f1;
    }

    &::-webkit-scrollbar-thumb {
      background: #c4c4c4;
      border-radius: 3px;

      &:hover {
        background: #a0a0a0;
      }
    }
  }
`;

// Search Section
const SearchSection = styled.div`
  padding: 16px;
  background: #fafbfc;
  border-bottom: 1px solid #e8eaed;
`;

// Agent Item Card
const AgentItemCard = styled.div`
  margin: 12px;
  padding: 16px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 2px solid ${props => props.selected ? '#667eea' : 'transparent'};
  background: ${props => props.selected
    ? 'linear-gradient(135deg, #f0f4ff 0%, #e6eeff 100%)'
    : '#ffffff'};
  box-shadow: ${props => props.selected
    ? '0 4px 16px rgba(102, 126, 234, 0.15)'
    : '0 2px 8px rgba(0, 0, 0, 0.04)'};

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.2);
    border-color: #667eea;
    background: linear-gradient(135deg, #f8f9ff 0%, #f0f4ff 100%);
  }

  &:active {
    transform: translateY(0);
  }
`;

// Contact Item Card
const ContactItemCard = styled.div`
  margin: 12px;
  padding: 16px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border-left: 4px solid ${props => props.selected ? '#10b981' : 'transparent'};
  background: ${props => props.selected
    ? 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)'
    : '#ffffff'};
  box-shadow: ${props => props.selected
    ? '0 4px 16px rgba(16, 185, 129, 0.15)'
    : '0 2px 8px rgba(0, 0, 0, 0.04)'};

  &:hover {
    transform: translateX(4px);
    box-shadow: 0 6px 20px rgba(16, 185, 129, 0.2);
    border-left-color: #10b981;
    background: linear-gradient(135deg, #f0fdf9 0%, #ecfdf5 100%);
  }

  &:active {
    transform: translateX(0);
  }
`;

// Status Badge
const StatusBadgeStyled = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  background: ${props => {
    switch (props.status) {
      case 'online': return 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
      case 'busy': return 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
      case 'away': return 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)';
      default: return 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)';
    }
  }};
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);

  &::before {
    content: '';
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #ffffff;
    margin-right: 6px;
    animation: ${props => props.status === 'online' ? 'pulse 2s infinite' : 'none'};
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
`;

// Message Bubble
const MessageBubble = styled.div`
  margin: 12px 16px;
  padding: 12px 16px;
  border-radius: ${props => props.isAgent ? '16px 16px 4px 16px' : '16px 16px 16px 4px'};
  background: ${props => props.isAgent
    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    : '#ffffff'};
  color: ${props => props.isAgent ? '#ffffff' : '#1f2937'};
  max-width: 75%;
  margin-left: ${props => props.isAgent ? 'auto' : '0'};
  margin-right: ${props => props.isAgent ? '0' : 'auto'};
  box-shadow: ${props => props.isAgent
    ? '0 4px 12px rgba(102, 126, 234, 0.25)'
    : '0 2px 8px rgba(0, 0, 0, 0.08)'};
  border: ${props => props.isAgent ? 'none' : '1px solid #e5e7eb'};
  word-wrap: break-word;
  animation: fadeIn 0.3s ease-in;
  position: relative;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    ${props => props.isAgent ? 'right: -8px' : 'left: -8px'};
    width: 0;
    height: 0;
    border: 8px solid transparent;
    border-top-color: ${props => props.isAgent ? '#764ba2' : '#ffffff'};
    border-bottom: 0;
    ${props => props.isAgent ? 'border-right: 0' : 'border-left: 0'};
  }
`;

// Empty State Container
const EmptyStateContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 60px 20px;
  text-align: center;
  background: linear-gradient(135deg, #fafbfc 0%, #f0f2f5 100%);

  .icon {
    font-size: 64px;
    color: #d1d5db;
    margin-bottom: 24px;
    animation: float 3s ease-in-out infinite;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
`;

// Stats Badge
const StatsBadge = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: #ffffff;
  font-size: 12px;
  font-weight: 500;
  backdrop-filter: blur(10px);

  .anticon {
    margin-right: 4px;
  }
`;

const LiveConversations = () => {
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);
  const [agents, setAgents] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState({ agents: false, contacts: false, chat: false });
  const [agentSearchTerm, setAgentSearchTerm] = useState("");
  const [contactSearchTerm, setContactSearchTerm] = useState("");

  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchAgents();
  }, []);

  useEffect(() => {
    if (selectedAgent) {
      fetchAgentContacts(selectedAgent.id);
    } else {
      setContacts([]);
      setSelectedContact(null);
      setChatHistory([]);
    }
  }, [selectedAgent]);

  useEffect(() => {
    if (selectedContact && selectedContact.phone) {
      fetchChatHistory(selectedContact.phone);
    } else {
      setChatHistory([]);
    }
  }, [selectedContact]);

  const fetchAgents = async () => {
    setLoading((prev) => ({ ...prev, agents: true }));
    try {
      const response = await axios.get(`${API_URL}/communication/chat/agents`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        setAgents(response.data.data.agents || []);
      }
    } catch (error) {
      console.error("Error fetching agents:", error);
      message.error("Failed to load agents");
    } finally {
      setLoading((prev) => ({ ...prev, agents: false }));
    }
  };

  const fetchAgentContacts = async (agentId) => {
    setLoading((prev) => ({ ...prev, contacts: true }));
    try {
      const response = await axios.get(
        `${API_URL}/communication/chat/agents/${agentId}/contacts`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        setContacts(response.data.data.contacts || []);
      }
    } catch (error) {
      console.error("Error fetching contacts:", error);
      message.error("Failed to load contacts");
    } finally {
      setLoading((prev) => ({ ...prev, contacts: false }));
    }
  };

  const fetchChatHistory = async (phoneNumber) => {
    setLoading((prev) => ({ ...prev, chat: true }));
    try {
      const response = await axios.get(
        `${API_URL}/communication/chat/contacts/${encodeURIComponent(phoneNumber)}/history`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        setChatHistory(response.data.data.messages || []);
      }
    } catch (error) {
      console.error("Error fetching chat history:", error);
      message.error("Failed to load chat history");
    } finally {
      setLoading((prev) => ({ ...prev, chat: false }));
    }
  };

  const filteredAgents = useMemo(() => {
    return agents.filter(
      (agent) =>
        agent.name.toLowerCase().includes(agentSearchTerm.toLowerCase()) ||
        (agent.email && agent.email.toLowerCase().includes(agentSearchTerm.toLowerCase()))
    );
  }, [agents, agentSearchTerm]);

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) =>
      (contact.name || contact.phone || '').toLowerCase().includes(contactSearchTerm.toLowerCase())
    );
  }, [contacts, contactSearchTerm]);

  return (
    <ModernContainer>
      <Row gutter={[24, 24]}>
        {/* Window 1: Agents */}
        <Col xs={24} lg={8}>
          <WindowCard
            title={
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <TeamOutlined style={{ fontSize: '24px' }} />
                  <span>Live Agents</span>
                </div>
                <StatsBadge>
                  <TeamOutlined />
                  {filteredAgents.length} Active
                </StatsBadge>
              </div>
            }
          >
            <SearchSection>
              <Input
                placeholder="Search agents by name or email..."
                prefix={<SearchOutlined style={{ color: '#9ca3af' }} />}
                value={agentSearchTerm}
                onChange={(e) => setAgentSearchTerm(e.target.value)}
                size="large"
                style={{ borderRadius: '10px', border: '2px solid #e5e7eb' }}
              />
            </SearchSection>

            {loading.agents ? (
              <div style={{ textAlign: 'center', padding: '80px 20px' }}>
                <Spin size="large" indicator={<LoadingOutlined style={{ fontSize: 48, color: '#667eea' }} spin />} />
                <Paragraph style={{ marginTop: 16, color: '#6b7280' }}>Loading agents...</Paragraph>
              </div>
            ) : filteredAgents.length === 0 ? (
              <EmptyStateContainer>
                <TeamOutlined className="icon" />
                <Title level={4} style={{ color: '#6b7280', marginBottom: 8 }}>No Agents Available</Title>
                <Text type="secondary">There are no agents to display at the moment</Text>
              </EmptyStateContainer>
            ) : (
              filteredAgents.map((agent) => (
                <AgentItemCard
                  key={agent.id}
                  selected={selectedAgent?.id === agent.id}
                  onClick={() => setSelectedAgent(agent)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <Badge
                      dot
                      status={agent.status === 'online' ? 'success' : agent.status === 'busy' ? 'error' : 'default'}
                      offset={[-4, 40]}
                    >
                      <Avatar
                        size={56}
                        icon={<UserOutlined />}
                        style={{
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                        }}
                      />
                    </Badge>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <Text strong style={{ display: 'block', fontSize: '16px', color: '#1f2937' }} ellipsis>
                        {agent.name}
                      </Text>
                      <Text type="secondary" style={{ fontSize: '13px', display: 'block', marginBottom: 8 }}>
                        {agent.department}
                      </Text>
                      <StatusBadgeStyled status={agent.status}>
                        {agent.status}
                      </StatusBadgeStyled>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ marginBottom: 4 }}>
                        <Text style={{ fontSize: '12px', color: '#6b7280' }}>
                          <MessageOutlined style={{ marginRight: 4, color: '#10b981' }} />
                          {agent.active_chats}
                        </Text>
                      </div>
                      <div>
                        <Text style={{ fontSize: '12px', color: '#6b7280' }}>
                          <UserOutlined style={{ marginRight: 4, color: '#3b82f6' }} />
                          {agent.total_contacts}
                        </Text>
                      </div>
                    </div>
                  </div>
                </AgentItemCard>
              ))
            )}
          </WindowCard>
        </Col>

        {/* Window 2: Contacts */}
        <Col xs={24} lg={8}>
          <WindowCard
            title={
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <UserOutlined style={{ fontSize: '24px' }} />
                  <span>Contacts</span>
                </div>
                {selectedAgent && (
                  <StatsBadge>
                    <UserOutlined />
                    {filteredContacts.length} Total
                  </StatsBadge>
                )}
              </div>
            }
          >
            {!selectedAgent ? (
              <EmptyStateContainer>
                <UserOutlined className="icon" />
                <Title level={4} style={{ color: '#6b7280', marginBottom: 8 }}>Select an Agent</Title>
                <Text type="secondary">Choose an agent from the left to view their contacts</Text>
              </EmptyStateContainer>
            ) : (
              <>
                <SearchSection>
                  <Input
                    placeholder="Search contacts..."
                    prefix={<SearchOutlined style={{ color: '#9ca3af' }} />}
                    value={contactSearchTerm}
                    onChange={(e) => setContactSearchTerm(e.target.value)}
                    size="large"
                    style={{ borderRadius: '10px', border: '2px solid #e5e7eb' }}
                  />
                </SearchSection>

                {loading.contacts ? (
                  <div style={{ textAlign: 'center', padding: '80px 20px' }}>
                    <Spin size="large" indicator={<LoadingOutlined style={{ fontSize: 48, color: '#10b981' }} spin />} />
                    <Paragraph style={{ marginTop: 16, color: '#6b7280' }}>Loading contacts...</Paragraph>
                  </div>
                ) : filteredContacts.length === 0 ? (
                  <EmptyStateContainer>
                    <UserOutlined className="icon" />
                    <Title level={4} style={{ color: '#6b7280', marginBottom: 8 }}>No Contacts</Title>
                    <Text type="secondary">This agent has no assigned contacts yet</Text>
                  </EmptyStateContainer>
                ) : (
                  filteredContacts.map((contact) => (
                    <ContactItemCard
                      key={contact.id}
                      selected={selectedContact?.id === contact.id}
                      onClick={() => setSelectedContact(contact)}
                    >
                      <div style={{ display: 'flex', alignItems: 'start', gap: '16px' }}>
                        <Avatar
                          size={48}
                          icon={<UserOutlined />}
                          style={{
                            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)',
                          }}
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                            <Text strong style={{ fontSize: '15px', color: '#1f2937' }} ellipsis>
                              {contact.name || contact.phone || 'Unknown Contact'}
                            </Text>
                            {contact.unread_count > 0 && (
                              <Badge
                                count={contact.unread_count}
                                style={{
                                  backgroundColor: '#ef4444',
                                  boxShadow: '0 2px 8px rgba(239, 68, 68, 0.4)',
                                }}
                              />
                            )}
                          </div>
                          <Text type="secondary" style={{ fontSize: '12px', display: 'flex', alignItems: 'center', marginBottom: 6 }}>
                            <PhoneOutlined style={{ marginRight: 6 }} />
                            {contact.phone}
                          </Text>
                          <Text
                            type="secondary"
                            style={{ fontSize: '13px', display: 'block', marginBottom: 4 }}
                            ellipsis={{ rows: 2 }}
                          >
                            {contact.last_message}
                          </Text>
                          {contact.last_message_time && (
                            <Text type="secondary" style={{ fontSize: '11px', display: 'flex', alignItems: 'center' }}>
                              <ClockCircleOutlined style={{ marginRight: 4 }} />
                              {new Date(contact.last_message_time).toLocaleString()}
                            </Text>
                          )}
                        </div>
                      </div>
                    </ContactItemCard>
                  ))
                )}
              </>
            )}
          </WindowCard>
        </Col>

        {/* Window 3: Chat History */}
        <Col xs={24} lg={8}>
          <WindowCard
            title={
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <MessageOutlined style={{ fontSize: '24px' }} />
                <span>{selectedContact ? selectedContact.name : 'Conversation'}</span>
              </div>
            }
          >
            {!selectedContact ? (
              <EmptyStateContainer>
                <MessageOutlined className="icon" />
                <Title level={4} style={{ color: '#6b7280', marginBottom: 8 }}>Select a Contact</Title>
                <Text type="secondary">Choose a contact to view their conversation history</Text>
              </EmptyStateContainer>
            ) : loading.chat ? (
              <div style={{ textAlign: 'center', padding: '80px 20px' }}>
                <Spin size="large" indicator={<LoadingOutlined style={{ fontSize: 48, color: '#667eea' }} spin />} />
                <Paragraph style={{ marginTop: 16, color: '#6b7280' }}>Loading messages...</Paragraph>
              </div>
            ) : chatHistory.length === 0 ? (
              <EmptyStateContainer>
                <MessageOutlined className="icon" />
                <Title level={4} style={{ color: '#6b7280', marginBottom: 8 }}>No Messages</Title>
                <Text type="secondary">No conversation history available for this contact</Text>
              </EmptyStateContainer>
            ) : (
              <div style={{ padding: '16px 0', background: '#fafbfc' }}>
                {chatHistory.map((msg, index) => (
                  <MessageBubble key={msg.id || index} isAgent={msg.sender === 'agent'}>
                    <div>
                      <Text style={{ color: msg.sender === 'agent' ? '#ffffff' : '#1f2937', fontSize: '14px' }}>
                        {msg.message}
                      </Text>
                    </div>
                    <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                      <Text
                        style={{
                          fontSize: '11px',
                          color: msg.sender === 'agent' ? 'rgba(255, 255, 255, 0.8)' : '#9ca3af',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <ClockCircleOutlined />
                        {msg.timestamp
                          ? new Date(msg.timestamp).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })
                          : ''}
                      </Text>
                    </div>
                  </MessageBubble>
                ))}
              </div>
            )}
          </WindowCard>
        </Col>
      </Row>
    </ModernContainer>
  );
};

export default LiveConversations;
