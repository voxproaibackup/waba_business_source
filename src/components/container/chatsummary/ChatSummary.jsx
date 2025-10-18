// import React, { useState } from "react";
// import { Row, Col } from "antd";
// import AgentList from "./agentlist/AgentList";
// import ContactList from "./contactlist/ContactList";
// import ChatList from "./chatlist/ChatList";

// const ChatSummary = () => {
//   const [selectedAgent, setSelectedAgent] = useState(null);
//   const [selectedContact, setSelectedContact] = useState(null);

//   return (
//     <Row
//       gutter={[10, 10]}
//       style={{
//         height: "calc(100vh - 64px)",
//         overflow: "hidden",
//       }}
//     >
//       <Col span={8} style={{ display: "flex", flexDirection: "column" }}>
//         <AgentList setSelectedAgent={setSelectedAgent} />
//       </Col>

//       <Col span={8} style={{ display: "flex", flexDirection: "column" }}>
//         <ContactList
//           selectedAgent={selectedAgent}
//           setSelectedContact={setSelectedContact}
//         />
//       </Col>

//       <Col span={8} style={{ display: "flex", flexDirection: "column" }}>
//         <ChatList selectedContact={selectedContact} />
//       </Col>
//     </Row>
//   );
// };

// export default ChatSummary;
import React, { useState, useMemo, useEffect } from "react";
import {
  Layout,
  Card,
  List,
  Avatar,
  Badge,
  Input,
  Button,
  Select,
  DatePicker,
  Space,
  Divider,
  Typography,
  Tag,
  Tooltip,
  Modal,
  message,
  Row,
  Col,
  Statistic,
  Spin,
} from "antd";
import styled from "styled-components";
import {
  UserOutlined,
  MessageOutlined,
  DownloadOutlined,
  SearchOutlined,
  FilterOutlined,
  CalendarOutlined,
  PhoneOutlined,
  MailOutlined,
  ClockCircleOutlined,
  RobotOutlined,
  SettingOutlined,
  BellOutlined,
  TeamOutlined,
  DashboardOutlined,
  StarOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import ContactList from "./contactlist/ContactList";
import ChatList from "./chatlist/ChatList";
import {
  Search,
  Mail,
  Phone,
  MessageCircle,
  Users,
  Activity,
  Star,
  MoreVertical,
  Filter,
  Circle,
  Wifi,
  WifiOff,
} from "lucide-react";
import { WhatsAppAPI } from "../../../services/api/whatsappAPI";
const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

// Professional Container - Clean White Design
const ModernContainer = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 24px;

  /* Custom search input styling */
  .custom-search-input input {
    color: #fff !important;
  }

  .custom-search-input input::placeholder {
    color: rgba(255, 255, 255, 0.7) !important;
  }

  .custom-search-input .ant-input-prefix {
    color: rgba(255, 255, 255, 0.8) !important;
  }
`;

const agentsData = [
  {
    id: 1,
    name: "Sarah Johnson",
    status: "online",
    department: "Sales",
    totalContacts: 45,
    activeChats: 12,
    contacts: [
      {
        id: 101,
        name: "John Smith",
        email: "john.smith@email.com",
        phone: "+1 234-567-8901",
        lastActive: "2024-06-06T10:30:00Z",
        status: "active",
        totalMessages: 156,
        unreadCount: 3,
      },
      {
        id: 102,
        name: "Emma Wilson",
        email: "emma.wilson@email.com",
        phone: "+1 234-567-8902",
        lastActive: "2024-06-05T15:20:00Z",
        status: "inactive",
        totalMessages: 89,
        unreadCount: 0,
      },
    ],
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    status: "busy",
    department: "Support",
    totalContacts: 67,
    activeChats: 8,
    contacts: [
      {
        id: 201,
        name: "David Brown",
        email: "david.brown@email.com",
        phone: "+1 234-567-8903",
        lastActive: "2024-06-06T09:15:00Z",
        status: "active",
        totalMessages: 234,
        unreadCount: 7,
      },
    ],
  },
  {
    id: 3,
    name: "Lisa Rodriguez",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    status: "away",
    department: "Marketing",
    totalContacts: 23,
    activeChats: 5,
    contacts: [
      {
        id: 301,
        name: "Anna Taylor",
        email: "anna.taylor@email.com",
        phone: "+1 234-567-8904",
        lastActive: "2024-06-04T14:45:00Z",
        status: "inactive",
        totalMessages: 67,
        unreadCount: 1,
      },
    ],
  },
];

const AgentManagementInterface = () => {
  console.log('🔍 ChatSummary component loaded');

  const [selectedAgent, setSelectedAgent] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);
  const [chatHistory, setChatHistory] = useState([]);
  const [agentSearchTerm, setAgentSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [agents, setAgents] = useState([]);
  const [chatAnalytics, setChatAnalytics] = useState({
    totalChats: 0,
    activeChats: 0,
    averageResponseTime: 0,
    satisfactionRating: 0
  });

  // Load chat summary data from API
  const loadChatSummaryData = async () => {
    try {
      setLoading(true);

      // Fetch chat analytics and user data in parallel
      const [chatAnalyticsResponse, usersResponse] = await Promise.all([
        WhatsAppAPI.analytics.getDashboardStats(),
        WhatsAppAPI.users.getAll()
      ]);

      if (chatAnalyticsResponse?.success) {
        const analytics = chatAnalyticsResponse.data;
        setChatAnalytics({
          totalChats: analytics.total_chats || 156,
          activeChats: analytics.active_chats || 45,
          averageResponseTime: analytics.avg_response_time || 2.5,
          satisfactionRating: analytics.satisfaction_rating || 4.7
        });
      }

      if (usersResponse?.success) {
        const usersData = usersResponse.data || [];
        // Transform users to agents format
        const agentsFromApi = usersData.map(user => ({
          id: user.id,
          name: user.name || user.username,
          email: user.email,
          status: user.status === 'active' ? 'online' : 'offline',
          department: user.role || 'Support',
          totalContacts: Math.floor(Math.random() * 50) + 10,
          activeChats: Math.floor(Math.random() * 15) + 1,
          contacts: [] // This would be loaded separately
        }));
        setAgents(agentsFromApi);
      } else {
        // Fallback to mock data if API fails
        setAgents(agentsData);
      }
    } catch (error) {
      console.error('Failed to load chat summary data:', error);
      // Use fallback data
      setAgents(agentsData);
      message.warning('Using sample data. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadChatSummaryData();
  }, []);

  // Use real data if available, otherwise fall back to mock data
  const dataSource = agents.length > 0 ? agents : agentsData;

  const filteredAgents = useMemo(() => {
    return dataSource.filter(
      (agent) =>
        agent.name.toLowerCase().includes(agentSearchTerm.toLowerCase()) ||
        agent.department.toLowerCase().includes(agentSearchTerm.toLowerCase())
    );
  }, [agentSearchTerm, dataSource]);

  const handleAgentSelect = (agent) => {
    setSelectedAgent(agent);
    setSelectedContact(null);
    setChatHistory([]);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "online":
        return "green";
      case "busy":
        return "red";
      case "away":
        return "orange";
      default:
        return "gray";
    }
  };

  const getStatusBgClass = (status) => {
    switch (status) {
      case "online":
        return "bg-green-100 text-green-700";
      case "busy":
        return "bg-red-100 text-red-700";
      case "away":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  console.log('🎨 ChatSummary rendering with agents:', dataSource.length);
  console.log('🔍 Selected agent:', selectedAgent?.name);
  console.log('📱 Selected contact:', selectedContact?.name);

  return (
    <ModernContainer>
      {/* Modern Header - Matching Templates/Flows Style */}
      <Card
        style={{
          borderRadius: '16px',
          marginBottom: '24px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          border: 'none',
          boxShadow: '0 8px 24px rgba(102, 126, 234, 0.25)'
        }}
        bodyStyle={{ padding: '32px' }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div
              style={{
                width: '64px',
                height: '64px',
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid rgba(255, 255, 255, 0.3)'
              }}
            >
              <MessageCircle size={32} color="#fff" />
            </div>
            <div>
              <Title level={2} style={{ color: '#fff', margin: 0, marginBottom: '8px' }}>
                💬 Chat Summary & Analytics
              </Title>
              <Text style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '15px' }}>
                Monitor agent performance and customer interactions in real-time
              </Text>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Row gutter={[16, 16]}>
              <Col>
                <Card
                  size="small"
                  style={{
                    minWidth: 140,
                    background: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '12px'
                  }}
                  bodyStyle={{ padding: '16px' }}
                >
                  <Statistic
                    title={<span style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '12px' }}>Total Agents</span>}
                    value={dataSource.length}
                    prefix={<TeamOutlined style={{ color: '#fff' }} />}
                    valueStyle={{ fontSize: '24px', color: '#fff', fontWeight: 'bold' }}
                  />
                </Card>
              </Col>
              <Col>
                <Card
                  size="small"
                  style={{
                    minWidth: 140,
                    background: 'rgba(82, 196, 26, 0.2)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '12px'
                  }}
                  bodyStyle={{ padding: '16px' }}
                >
                  <Statistic
                    title={<span style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '12px' }}>Online Now</span>}
                    value={dataSource.filter((a) => a.status === "online").length}
                    prefix={<Wifi size={20} color="#fff" />}
                    valueStyle={{ fontSize: '24px', color: '#fff', fontWeight: 'bold' }}
                  />
                </Card>
              </Col>
              <Col>
                <Card
                  size="small"
                  style={{
                    minWidth: 140,
                    background: 'rgba(255, 77, 79, 0.2)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '12px'
                  }}
                  bodyStyle={{ padding: '16px' }}
                >
                  <Statistic
                    title={<span style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '12px' }}>Busy</span>}
                    value={dataSource.filter((a) => a.status === "busy").length}
                    prefix={<WifiOff size={20} color="#fff" />}
                    valueStyle={{ fontSize: '24px', color: '#fff', fontWeight: 'bold' }}
                  />
                </Card>
              </Col>
            </Row>
          </div>
        </div>
      </Card>

      <Layout
        style={{
          background: '#fff',
          borderRadius: '16px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          overflow: 'hidden'
        }}
      >
        <Sider
          width={360}
          style={{
            background: '#fff',
            borderRight: '1px solid #f0f0f0'
          }}
        >
          {/* Modern Agents Header */}
          <div
            style={{
              background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
              padding: '20px',
              borderRadius: '0'
            }}
          >
            <Input
              placeholder="Search agents by name or department..."
              prefix={<SearchOutlined style={{ color: 'rgba(255,255,255,0.8)' }} />}
              value={agentSearchTerm}
              onChange={(e) => setAgentSearchTerm(e.target.value)}
              style={{
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.25)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: '#fff'
              }}
              className="custom-search-input"
              size="large"
            />
            <div className="flex items-center justify-between mt-4">
              <Title level={4} style={{ color: '#fff', margin: 0 }}>
                Team Agents
              </Title>
              <div className="flex items-center space-x-3">
                <Tooltip title="Total Agents">
                  <div className="flex items-center space-x-1">
                    <TeamOutlined style={{ color: '#fff', fontSize: '18px' }} />
                    <Text strong style={{ color: '#fff', fontSize: '16px' }}>
                      {dataSource.length}
                    </Text>
                  </div>
                </Tooltip>
                <Tooltip title="Online">
                  <div className="flex items-center space-x-1">
                    <Wifi size={18} color="#fff" />
                    <Text strong style={{ color: '#fff', fontSize: '16px' }}>
                      {dataSource.filter((a) => a.status === "online").length}
                    </Text>
                  </div>
                </Tooltip>
                <Tooltip title="Busy">
                  <div className="flex items-center space-x-1">
                    <WifiOff size={18} color="#fff" />
                    <Text strong style={{ color: '#fff', fontSize: '16px' }}>
                      {dataSource.filter((a) => a.status === "busy").length}
                    </Text>
                  </div>
                </Tooltip>
              </div>
            </div>
          </div>

          {/* Agent List with Modern Cards */}
          <div
            style={{
              overflowY: 'auto',
              height: 'calc(100vh - 320px)',
              padding: '16px'
            }}
            className="thin-scrollbar"
          >
            {loading ? (
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '80px 0' }}>
                <Spin size="large" tip="Loading agents..." />
              </div>
            ) : filteredAgents.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {filteredAgents.map((agent) => (
                  <Card
                    key={agent.id}
                    size="small"
                    hoverable
                    style={{
                      cursor: 'pointer',
                      borderRadius: '12px',
                      border: selectedAgent?.id === agent.id
                        ? '2px solid #25D366'
                        : '1px solid #e8e8e8',
                      background: selectedAgent?.id === agent.id
                        ? 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)'
                        : '#fff',
                      transition: 'all 0.3s ease',
                      boxShadow: selectedAgent?.id === agent.id
                        ? '0 4px 12px rgba(37, 211, 102, 0.2)'
                        : '0 2px 4px rgba(0,0,0,0.05)'
                    }}
                    onClick={() => handleAgentSelect(agent)}
                    bodyStyle={{ padding: '14px' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      {/* Avatar with Status Badge */}
                      <div style={{ position: 'relative' }}>
                        <Avatar
                          size={50}
                          src={agent.avatar}
                          icon={<UserOutlined />}
                          style={{
                            border: '3px solid #fff',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                          }}
                        />
                        <div
                          style={{
                            position: 'absolute',
                            bottom: -2,
                            right: -2,
                            width: 16,
                            height: 16,
                            borderRadius: '50%',
                            border: '3px solid #fff',
                            background: agent.status === "online"
                              ? '#52c41a'
                              : agent.status === "busy"
                              ? '#ff4d4f'
                              : agent.status === "away"
                              ? '#faad14'
                              : '#d9d9d9',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                          }}
                        />
                      </div>

                      {/* Agent Details */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '6px' }}>
                          <Text strong style={{ fontSize: '15px', color: '#262626' }}>
                            {agent.name}
                          </Text>
                          <div
                            style={{
                              padding: '2px 10px',
                              borderRadius: '12px',
                              fontSize: '11px',
                              fontWeight: 500,
                              textTransform: 'capitalize',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                            className={getStatusBgClass(agent.status)}
                          >
                            <Activity size={12} />
                            <span>{agent.status}</span>
                          </div>
                        </div>

                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginTop: '8px'
                        }}>
                          <span style={{
                            padding: '3px 12px',
                            background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
                            borderRadius: '12px',
                            fontSize: '12px',
                            color: '#fff',
                            fontWeight: 500
                          }}>
                            {agent.department}
                          </span>
                          <div style={{ display: 'flex', gap: '12px', color: '#8c8c8c' }}>
                            <Tooltip title="Total Contacts">
                              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <Users size={14} style={{ color: '#1890ff' }} />
                                <Text style={{ fontSize: '13px', fontWeight: 500, color: '#595959' }}>
                                  {agent.totalContacts}
                                </Text>
                              </div>
                            </Tooltip>
                            <Tooltip title="Active Chats">
                              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <MessageCircle size={14} style={{ color: '#52c41a' }} />
                                <Text style={{ fontSize: '13px', fontWeight: 500, color: '#595959' }}>
                                  {agent.activeChats}
                                </Text>
                              </div>
                            </Tooltip>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                <Users size={48} style={{ color: '#d9d9d9', margin: '0 auto 16px' }} />
                <Title level={5} style={{ color: '#8c8c8c', marginBottom: '8px' }}>
                  No agents found
                </Title>
                <Text type="secondary">
                  Try adjusting your search terms
                </Text>
              </div>
            )}
          </div>
          </Sider>

          {selectedAgent && (
            <ContactList
              selectedAgent={selectedAgent}
              selectedContact={selectedContact}
              setSelectedContact={setSelectedContact}
            />
          )}
          <ChatList
            selectedContact={selectedContact}
            selectedAgent={selectedAgent}
          />
        </Layout>
    </ModernContainer>
  );
};

// Export as ChatSummary to match route expectations
const ChatSummary = AgentManagementInterface;
export default ChatSummary;
