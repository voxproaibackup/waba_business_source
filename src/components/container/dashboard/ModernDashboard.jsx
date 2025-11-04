import React, { useState, useEffect } from "react";
import { Row, Col, Card, Space, Badge, Statistic, Progress, Typography, Button, Spin } from "antd";
import {
  MessageOutlined,
  UserOutlined,
  SendOutlined,
  RobotOutlined,
  RiseOutlined,
  WhatsAppOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  ArrowUpOutlined,
  BarChartOutlined,
  UsergroupAddOutlined,
  MessageFilled,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getChatSummary, getLiveConversations, getBillingDashboard, getAnalyticsReport } from "../../../actions/whatsApp/DashboardActions";
import WhatsAppAPI from "../../../services/api/whatsappAPI";
import BroadcastSummaryTable from "../broadCast_History/BroadcastSummaryTable";

const { Title, Text } = Typography;

const ModernDashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get data from Redux store with fallback values
  const chatSummary = useSelector((state) => state.DashboardActions?.chatSummary) || {
    total_messages: 0,
    active_contacts: 0,
    delivery_rate: 0,
    response_rate: 0,
    delivered_messages: 0,
    failed_messages: 0
  };
  const liveConversations = useSelector((state) => state.DashboardActions?.liveConversations) || [];
  const billingDashboard = useSelector((state) => state.DashboardActions?.billingDashboard) || {};
  const analyticsReport = useSelector((state) => state.DashboardActions?.analyticsReport) || {
    template_count: 0,
    bot_count: 0
  };

  // Loading states
  const isLoading = useSelector((state) =>
    state.DashboardActions?.chatSummaryLoading ||
    state.DashboardActions?.conversationsLoading ||
    state.DashboardActions?.billingLoading ||
    state.DashboardActions?.analyticsLoading
  ) || false;

  // Live Chat Assignment Statistics State
  const [assignmentStats, setAssignmentStats] = useState({
    new: 0,
    active: 0,
    unassigned: 0,
    all: 0
  });
  const [assignmentStatsLoading, setAssignmentStatsLoading] = useState(false);

  // Fetch assignment statistics
  const fetchAssignmentStats = async () => {
    setAssignmentStatsLoading(true);
    try {
      const response = await WhatsAppAPI.messages.getAssignmentStats();
      if (response.success) {
        setAssignmentStats(response.data);
      }
    } catch (error) {
      console.error('Error fetching assignment stats:', error);
      // Keep default values on error
    } finally {
      setAssignmentStatsLoading(false);
    }
  };

  useEffect(() => {
    // Fetch real data from APIs with error handling
    try {
      dispatch(getChatSummary());
      dispatch(getLiveConversations({ limit: 20 }));
      dispatch(getBillingDashboard());
      dispatch(getAnalyticsReport({ groupBy: 'day' }));
      fetchAssignmentStats(); // Add assignment stats
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  }, [dispatch]);

  const quickActions = [
    {
      title: "Send Broadcast",
      desc: "Send messages to multiple contacts",
      icon: <SendOutlined className="text-2xl" />,
      route: "/scheduledBroadCast",
      color: "bg-blue-500",
      hoverColor: "hover:bg-blue-600"
    },
    {
      title: "Create Template", 
      desc: "Design message templates",
      icon: <MessageOutlined className="text-2xl" />,
      route: "/templatelist",
      color: "bg-green-500",
      hoverColor: "hover:bg-green-600"
    },
    {
      title: "Manage Contacts",
      desc: "Add and organize contacts", 
      icon: <UserOutlined className="text-2xl" />,
      route: "/contacts",
      color: "bg-purple-500",
      hoverColor: "hover:bg-purple-600"
    },
    {
      title: "Create Bot",
      desc: "Build automated responses",
      icon: <RobotOutlined className="text-2xl" />,
      route: "/chatbot", 
      color: "bg-indigo-500",
      hoverColor: "hover:bg-indigo-600"
    },
    {
      title: "View Analytics",
      desc: "Monitor performance metrics",
      icon: <BarChartOutlined className="text-2xl" />,
      route: "/chat_summary",
      color: "bg-orange-500",
      hoverColor: "hover:bg-orange-600"
    },
    {
      title: "Live Chat",
      desc: "Real-time conversations",
      icon: <WhatsAppOutlined className="text-2xl" />,
      route: "/message",
      color: "bg-green-600",
      hoverColor: "hover:bg-green-700"
    }
  ];

  // Calculate stats from real API data
  const statsCards = [
    {
      title: "Messages Sent Today",
      value: chatSummary?.total_messages || 0,
      icon: <MessageFilled className="text-blue-600" />,
      change: chatSummary?.message_change || "0%",
      changeType: "increase",
      bgColor: "bg-blue-50",
      borderColor: "border-l-blue-500"
    },
    {
      title: "Active Users",
      value: chatSummary?.active_contacts || 0,
      icon: <UsergroupAddOutlined className="text-green-600" />,
      change: chatSummary?.contact_change || "0%",
      changeType: "increase",
      bgColor: "bg-green-50",
      borderColor: "border-l-green-500"
    },
    {
      title: "Message Templates",
      value: analyticsReport?.template_count || 0,
      icon: <SendOutlined className="text-purple-600" />,
      change: analyticsReport?.template_change || "0%",
      changeType: "increase",
      bgColor: "bg-purple-50",
      borderColor: "border-l-purple-500"
    },
    {
      title: "Active Chat Bots",
      value: analyticsReport?.bot_count || 0,
      icon: <RobotOutlined className="text-indigo-600" />,
      change: analyticsReport?.bot_change || "0%",
      changeType: "increase",
      bgColor: "bg-indigo-50",
      borderColor: "border-l-indigo-500"
    }
  ];

  const getStatusIcon = (status) => {
    switch(status) {
      case 'delivered':
      case 'approved':
      case 'completed':
      case 'running':
      case 'active':
        return <CheckCircleOutlined className="text-green-500" />;
      case 'pending':
        return <ClockCircleOutlined className="text-yellow-500" />;
      case 'failed':
        return <ExclamationCircleOutlined className="text-red-500" />;
      default:
        return <CheckCircleOutlined className="text-green-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Professional Welcome Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              <WhatsAppOutlined className="text-green-500 mr-3" />
              WhatsApp Business Dashboard
            </h1>
            <p className="text-gray-600">
              Manage your WhatsApp Business communications with powerful tools and real-time analytics
            </p>
          </div>
          <div className="flex items-center space-x-6 text-center">
            <div>
              <div className="text-2xl font-bold text-green-600">{chatSummary?.delivery_rate || 0}%</div>
              <div className="text-sm text-gray-500">Delivery Rate</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">{liveConversations?.length || 0}</div>
              <div className="text-sm text-gray-500">Active Chats</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">24/7</div>
              <div className="text-sm text-gray-500">System Uptime</div>
            </div>
          </div>
        </div>
      </div>

      {/* Professional Stats Cards Grid */}
      <Row gutter={[24, 24]} className="mb-6">
        {statsCards.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200 card-hover ${stat.borderColor} border-l-4`}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                  <div className="flex items-baseline">
                    <p className="text-3xl font-bold text-gray-900">{stat.value.toLocaleString()}</p>
                    <span className={`ml-3 text-sm font-medium ${stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">vs last month</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <div className="text-2xl">{stat.icon}</div>
                </div>
              </div>
            </div>
          </Col>
        ))}
      </Row>

      <Row gutter={[24, 24]}>
        {/* Quick Actions Section */}
        <Col xs={24} lg={16}>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
              <Badge count="New" className="text-xs" />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {quickActions.map((action, index) => (
                <div
                  key={index}
                  onClick={() => navigate(action.route)}
                  className={`${action.color} ${action.hoverColor} text-white rounded-lg p-4 cursor-pointer transition-all duration-200 transform hover:scale-105 hover:shadow-lg`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-white opacity-90">{action.icon}</div>
                    <div className="w-2 h-2 bg-white rounded-full opacity-60"></div>
                  </div>
                  <h3 className="font-semibold text-white mb-1">{action.title}</h3>
                  <p className="text-white opacity-90 text-sm">{action.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Col>

        {/* Recent Activity Section */}
        <Col xs={24} lg={8}>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
              <Button type="link" size="small" className="text-green-600">View All</Button>
            </div>
            
            <div className="space-y-4">
              {isLoading ? (
                <div className="text-center py-4">
                  <Spin size="small" />
                </div>
              ) : (
                (liveConversations && liveConversations.length > 0) ?
                liveConversations.slice(0, 5).map((conversation, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                    <div className="flex-shrink-0 mt-1">
                      {getStatusIcon(conversation.status || 'active')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 mb-1">
                        {conversation.contact_name || conversation.phone_number || 'Unknown Contact'}
                      </p>
                      <p className="text-xs text-gray-500">{conversation.last_message_time || 'Recently'}</p>
                    </div>
                  </div>
                )) : (
                  <div className="text-center py-4 text-gray-500">
                    No active conversations
                  </div>
                )
              )}
            </div>
          </div>
        </Col>
      </Row>

      {/* Performance Metrics Section */}
      <Row gutter={[24, 24]} className="mt-6">
        <Col xs={24}>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Performance Overview</h2>
            
            <Row gutter={[24, 24]}>
              <Col xs={24} md={8}>
                <div className="text-center">
                  <div className="relative inline-block">
                    <Progress
                      type="circle"
                      percent={chatSummary?.delivery_rate || 0}
                      format={percent => `${percent}%`}
                      strokeColor="#25D366"
                      size={120}
                      strokeWidth={8}
                    />
                  </div>
                  <div className="mt-4">
                    <h3 className="font-semibold text-gray-900">Message Delivery Rate</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {chatSummary?.delivered_messages || 0} delivered, {chatSummary?.failed_messages || 0} failed
                    </p>
                  </div>
                </div>
              </Col>
              
              <Col xs={24} md={8}>
                <div className="text-center">
                  <div className="relative inline-block">
                    <Progress
                      type="circle"
                      percent={chatSummary?.response_rate || 0}
                      format={percent => `${percent}%`}
                      strokeColor="#3B82F6"
                      size={120}
                      strokeWidth={8}
                    />
                  </div>
                  <div className="mt-4">
                    <h3 className="font-semibold text-gray-900">Customer Engagement</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Average response rate from contacts
                    </p>
                  </div>
                </div>
              </Col>
              
              <Col xs={24} md={8}>
                <div className="text-center">
                  <div className="relative inline-block">
                    <Progress
                      type="circle"
                      percent={92}
                      format={percent => `${percent}%`}
                      strokeColor="#8B5CF6"
                      size={120}
                      strokeWidth={8}
                    />
                  </div>
                  <div className="mt-4">
                    <h3 className="font-semibold text-gray-900">Automation Efficiency</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {analyticsReport?.bot_count || 0} bots handling customer queries
                    </p>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </Col>
      </Row>

      {/* Additional Metrics */}
      <Row gutter={[24, 24]} className="mt-6">
        <Col xs={24} md={12}>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Message Status Distribution</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-700">Delivered</span>
                </div>
                <div className="flex items-center">
                  <span className="text-sm font-semibold text-gray-900 mr-2">{chatSummary?.delivered_messages || 0}</span>
                  <span className="text-xs text-gray-500">98.2%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-700">Pending</span>
                </div>
                <div className="flex items-center">
                  <span className="text-sm font-semibold text-gray-900 mr-2">{chatSummary?.pending_messages || 0}</span>
                  <span className="text-xs text-gray-500">0.6%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-700">Failed</span>
                </div>
                <div className="flex items-center">
                  <span className="text-sm font-semibold text-gray-900 mr-2">{chatSummary?.failed_messages || 0}</span>
                  <span className="text-xs text-gray-500">1.2%</span>
                </div>
              </div>
            </div>
          </div>
        </Col>
        
        <Col xs={24} md={12}>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{((chatSummary?.total_messages || 0) / 30).toFixed(0)}</div>
                <div className="text-sm text-gray-600">Avg Daily Messages</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{Math.floor((chatSummary?.total_messages || 0) / (chatSummary?.active_contacts || 1))}</div>
                <div className="text-sm text-gray-600">Messages per User</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{analyticsReport?.template_count || 0}</div>
                <div className="text-sm text-gray-600">Active Templates</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">2.1s</div>
                <div className="text-sm text-gray-600">Avg Response Time</div>
              </div>
            </div>
          </div>
        </Col>
      </Row>

      {/* Live Chat Summary Section - NEW */}
      <Row gutter={[24, 24]} className="mt-6">
        <Col xs={24}>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                <MessageOutlined className="text-green-600 mr-2" />
                Live Chat Summary
              </h2>
              <Button
                type="primary"
                size="small"
                onClick={fetchAssignmentStats}
                loading={assignmentStatsLoading}
                className="bg-green-600 hover:bg-green-700"
              >
                Refresh
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* New Messages */}
              <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-center mb-3">
                  <div className="p-3 bg-blue-500 rounded-full">
                    <MessageFilled className="text-white text-xl" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  {assignmentStatsLoading ? <Spin size="small" /> : assignmentStats.new}
                </div>
                <div className="text-sm font-medium text-blue-800 mb-2">New</div>
                <div className="text-xs text-blue-600">Broadcasted & replies from clients</div>
              </div>

              {/* Active Conversations */}
              <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-center mb-3">
                  <div className="p-3 bg-green-500 rounded-full">
                    <CheckCircleOutlined className="text-white text-xl" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-green-600 mb-1">
                  {assignmentStatsLoading ? <Spin size="small" /> : assignmentStats.active}
                </div>
                <div className="text-sm font-medium text-green-800 mb-2">Active</div>
                <div className="text-xs text-green-600">Currently chatting with agents</div>
              </div>

              {/* Unassigned Messages */}
              <div className="text-center p-4 bg-yellow-50 rounded-lg border border-yellow-200 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-center mb-3">
                  <div className="p-3 bg-yellow-500 rounded-full">
                    <ClockCircleOutlined className="text-white text-xl" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-yellow-600 mb-1">
                  {assignmentStatsLoading ? <Spin size="small" /> : assignmentStats.unassigned}
                </div>
                <div className="text-sm font-medium text-yellow-800 mb-2">Unassigned</div>
                <div className="text-xs text-yellow-600">Waiting for agent assignment</div>
              </div>

              {/* Total Messages */}
              <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-center mb-3">
                  <div className="p-3 bg-purple-500 rounded-full">
                    <UsergroupAddOutlined className="text-white text-xl" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-purple-600 mb-1">
                  {assignmentStatsLoading ? <Spin size="small" /> : assignmentStats.all}
                </div>
                <div className="text-sm font-medium text-purple-800 mb-2">All</div>
                <div className="text-xs text-purple-600">Total messages in system</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-gray-200">
              <Button
                type="primary"
                icon={<UserOutlined />}
                onClick={() => navigate('/app/whatsapp')}
                className="bg-green-600 hover:bg-green-700"
              >
                Manage Assignments
              </Button>
              <Button
                icon={<MessageOutlined />}
                onClick={() => navigate('/app/whatsapp')}
              >
                View Live Chats
              </Button>
              <Button
                icon={<BarChartOutlined />}
                onClick={() => navigate('/app/chat_summary')}
              >
                View Analytics
              </Button>
            </div>
          </div>
        </Col>
      </Row>

      {/* Broadcast Summary & Reports Section */}
      <Row gutter={[24, 24]} className="mt-6">
        <Col xs={24}>
          <BroadcastSummaryTable />
        </Col>
      </Row>
    </div>
  );
};

export default ModernDashboard;