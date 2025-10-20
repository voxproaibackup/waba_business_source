import React, { useState } from 'react';
import {
  Card,
  Row,
  Col,
  Button,
  Typography,
  Space,
  Tabs,
  Table,
  Avatar,
  Badge,
  Input,
  Select,
  DatePicker,
  Tag,
  Progress,
  Statistic,
  Timeline,
  Modal,
  Form,
  Upload,
  List,
  Divider,
  Tooltip,
  Dropdown
} from 'antd';
import {
  SendOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  PauseCircleOutlined,
  PlayCircleOutlined,
  SearchOutlined,
  FilterOutlined,
  DownloadOutlined,
  UploadOutlined,
  CalendarOutlined,
  UserOutlined,
  MessageOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  StopOutlined,
  BarChartOutlined,
  TeamOutlined,
  FileTextOutlined,
  PictureOutlined,
  VideoCameraOutlined,
  MoreOutlined,
  CopyOutlined,
  ShareAltOutlined,
  BellOutlined
} from '@ant-design/icons';
import styled from 'styled-components';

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

const BroadcastCard = styled(Card)`
  border-radius: 12px !important;
  transition: all 0.3s ease !important;
  cursor: pointer;
  
  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1) !important;
    transform: translateY(-2px);
  }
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

const ActionButton = styled(Button)`
  border-radius: 8px !important;
  
  &.ant-btn-primary {
    background: #25D366 !important;
    border-color: #25D366 !important;
  }
`;

const ModernBroadcast = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedBroadcast, setSelectedBroadcast] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Mock data
  const broadcasts = [
    {
      id: 1,
      name: "Summer Sale Announcement",
      status: "completed",
      type: "promotional",
      recipients: 15420,
      delivered: 14856,
      opened: 11284,
      clicked: 2847,
      template: "Summer Sale Template",
      scheduledAt: "2024-06-01T10:00:00Z",
      sentAt: "2024-06-01T10:00:00Z",
      completedAt: "2024-06-01T10:45:00Z",
      created: "2024-05-30"
    },
    {
      id: 2,
      name: "Order Update Notification",
      status: "sending",
      type: "transactional",
      recipients: 8234,
      delivered: 7890,
      opened: 6234,
      clicked: 1567,
      template: "Order Status Template",
      scheduledAt: "2024-06-06T14:30:00Z",
      sentAt: "2024-06-06T14:30:00Z",
      completedAt: null,
      created: "2024-06-06"
    },
    {
      id: 3,
      name: "Weekly Newsletter",
      status: "scheduled",
      type: "informational",
      recipients: 22156,
      delivered: 0,
      opened: 0,
      clicked: 0,
      template: "Newsletter Template",
      scheduledAt: "2024-06-10T09:00:00Z",
      sentAt: null,
      completedAt: null,
      created: "2024-06-05"
    }
  ];

  const overviewMetrics = [
    { title: "Total Broadcasts", value: 156, icon: <SendOutlined />, color: "#1890ff" },
    { title: "Messages Sent", value: "2.4M", icon: <MessageOutlined />, color: "#52c41a" },
    { title: "Avg. Open Rate", value: "78%", icon: <EyeOutlined />, color: "#25D366" },
    { title: "Scheduled", value: 12, icon: <ClockCircleOutlined />, color: "#fa8c16" }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'success';
      case 'sending': return 'processing';
      case 'scheduled': return 'warning';
      case 'failed': return 'error';
      case 'paused': return 'default';
      default: return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircleOutlined />;
      case 'sending': return <SendOutlined />;
      case 'scheduled': return <ClockCircleOutlined />;
      case 'failed': return <ExclamationCircleOutlined />;
      case 'paused': return <PauseCircleOutlined />;
      default: return <ClockCircleOutlined />;
    }
  };

  const columns = [
    {
      title: 'Campaign',
      key: 'campaign',
      render: (_, record) => (
        <div>
          <Text strong>{record.name}</Text>
          <br />
          <Tag color="blue">{record.type}</Tag>
        </div>
      )
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Badge 
          status={getStatusColor(status)} 
          text={status.charAt(0).toUpperCase() + status.slice(1)}
        />
      )
    },
    {
      title: 'Recipients',
      dataIndex: 'recipients',
      key: 'recipients',
      render: (value) => value.toLocaleString()
    },
    {
      title: 'Delivery Rate',
      key: 'delivery',
      render: (_, record) => {
        const rate = record.recipients > 0 ? (record.delivered / record.recipients * 100) : 0;
        return (
          <div>
            <Progress percent={Math.round(rate)} size="small" strokeColor="#25D366" />
            <Text style={{ fontSize: 12 }}>{record.delivered.toLocaleString()} delivered</Text>
          </div>
        );
      }
    },
    {
      title: 'Open Rate',
      key: 'openRate',
      render: (_, record) => {
        const rate = record.delivered > 0 ? (record.opened / record.delivered * 100) : 0;
        return (
          <div>
            <Text strong style={{ color: rate > 70 ? '#52c41a' : rate > 50 ? '#fa8c16' : '#f5222d' }}>
              {Math.round(rate)}%
            </Text>
            <br />
            <Text style={{ fontSize: 12 }}>{record.opened.toLocaleString()} opened</Text>
          </div>
        );
      }
    },
    {
      title: 'Scheduled',
      dataIndex: 'scheduledAt',
      key: 'scheduledAt',
      render: (date) => date ? new Date(date).toLocaleDateString() : '-'
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Dropdown
          menu={{
            items: [
              { key: 'view', label: 'View Details', icon: <EyeOutlined /> },
              { key: 'edit', label: 'Edit', icon: <EditOutlined />, disabled: record.status === 'completed' },
              { key: 'duplicate', label: 'Duplicate', icon: <CopyOutlined /> },
              record.status === 'scheduled' ? 
                { key: 'pause', label: 'Pause', icon: <PauseCircleOutlined /> } :
                { key: 'resume', label: 'Resume', icon: <PlayCircleOutlined />, disabled: record.status === 'completed' },
              { key: 'delete', label: 'Delete', icon: <DeleteOutlined />, danger: true }
            ]
          }}
        >
          <Button type="text" icon={<MoreOutlined />} />
        </Dropdown>
      )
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
                  prefix={
                    <div style={{ color: metric.color }}>
                      {metric.icon}
                    </div>
                  }
                />
              </MetricCard>
            </Col>
          ))}
          
          <Col xs={24} lg={16}>
            <StyledCard title="Recent Broadcast Performance">
              <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>
                <BarChartOutlined style={{ fontSize: 48, marginBottom: 16 }} />
                <br />
                <Title level={4} style={{ color: '#999' }}>Performance Analytics</Title>
                <Paragraph style={{ color: '#999' }}>
                  Track delivery rates, open rates, and engagement metrics over time
                </Paragraph>
              </div>
            </StyledCard>
          </Col>
          
          <Col xs={24} lg={8}>
            <StyledCard title="Broadcast Activity">
              <Timeline
                items={[
                  {
                    color: 'green',
                    children: (
                      <>
                        <Text strong>Summer Sale completed</Text>
                        <br />
                        <Text type="secondary">15,420 recipients - 2 hours ago</Text>
                      </>
                    )
                  },
                  {
                    color: 'blue',
                    children: (
                      <>
                        <Text strong>Order Updates sending</Text>
                        <br />
                        <Text type="secondary">8,234 recipients - In progress</Text>
                      </>
                    )
                  },
                  {
                    color: 'orange',
                    children: (
                      <>
                        <Text strong>Newsletter scheduled</Text>
                        <br />
                        <Text type="secondary">22,156 recipients - Jun 10, 9:00 AM</Text>
                      </>
                    )
                  }
                ]}
              />
            </StyledCard>
          </Col>
        </Row>
      )
    },
    {
      key: 'campaigns',
      label: 'Campaigns',
      children: (
        <div>
          <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <Space wrap>
              <Input
                placeholder="Search campaigns..."
                prefix={<SearchOutlined />}
                style={{ width: 300 }}
              />
              <Select defaultValue="all" style={{ width: 150 }}>
                <Option value="all">All Types</Option>
                <Option value="promotional">Promotional</Option>
                <Option value="transactional">Transactional</Option>
                <Option value="informational">Informational</Option>
              </Select>
              <Select defaultValue="all" style={{ width: 120 }}>
                <Option value="all">All Status</Option>
                <Option value="completed">Completed</Option>
                <Option value="sending">Sending</Option>
                <Option value="scheduled">Scheduled</Option>
                <Option value="failed">Failed</Option>
              </Select>
              <RangePicker />
            </Space>
            <Space>
              <Button icon={<FilterOutlined />}>Advanced Filter</Button>
              <Button icon={<DownloadOutlined />}>Export Report</Button>
              <ActionButton type="primary" icon={<PlusOutlined />}>
                Create Campaign
              </ActionButton>
            </Space>
          </div>
          
          <StyledCard>
            <Table
              dataSource={broadcasts}
              columns={columns}
              rowKey="id"
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total) => `Total ${total} campaigns`
              }}
            />
          </StyledCard>
        </div>
      )
    },
    {
      key: 'scheduled',
      label: 'Scheduled',
      children: (
        <Row gutter={[24, 24]}>
          <Col span={24}>
            <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between' }}>
              <Title level={4}>Scheduled Broadcasts</Title>
              <ActionButton type="primary" icon={<CalendarOutlined />}>
                Schedule New
              </ActionButton>
            </div>
          </Col>
          
          {broadcasts.filter(b => b.status === 'scheduled').map(broadcast => (
            <Col xs={24} lg={8} key={broadcast.id}>
              <BroadcastCard
                actions={[
                  <Button type="text" icon={<EyeOutlined />}>Preview</Button>,
                  <Button type="text" icon={<EditOutlined />}>Edit</Button>,
                  <Button type="text" icon={<PlayCircleOutlined />}>Send Now</Button>
                ]}
              >
                <Card.Meta
                  avatar={
                    <Avatar 
                      icon={<CalendarOutlined />}
                      style={{ background: '#fa8c16' }}
                    />
                  }
                  title={broadcast.name}
                  description={
                    <div>
                      <Tag color="orange">SCHEDULED</Tag>
                      <br />
                      <Text type="secondary">
                        {broadcast.recipients.toLocaleString()} recipients
                      </Text>
                    </div>
                  }
                />
                
                <Divider />
                
                <div>
                  <Text type="secondary">Scheduled for:</Text>
                  <br />
                  <Text strong>
                    {new Date(broadcast.scheduledAt).toLocaleString()}
                  </Text>
                </div>
                
                <div style={{ marginTop: 12 }}>
                  <Text type="secondary">Template:</Text>
                  <br />
                  <Text>{broadcast.template}</Text>
                </div>
              </BroadcastCard>
            </Col>
          ))}
          
          {broadcasts.filter(b => b.status === 'scheduled').length === 0 && (
            <Col span={24}>
              <div style={{ textAlign: 'center', padding: 60, color: '#999' }}>
                <CalendarOutlined style={{ fontSize: 64, marginBottom: 24 }} />
                <br />
                <Title level={3} style={{ color: '#999' }}>No Scheduled Broadcasts</Title>
                <Paragraph style={{ color: '#999' }}>
                  Schedule your first broadcast campaign to reach your audience
                </Paragraph>
                <ActionButton type="primary" icon={<CalendarOutlined />}>
                  Schedule Broadcast
                </ActionButton>
              </div>
            </Col>
          )}
        </Row>
      )
    },
    {
      key: 'templates',
      label: 'Templates',
      children: (
        <Row gutter={[24, 24]}>
          <Col span={24}>
            <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between' }}>
              <Space>
                <Input
                  placeholder="Search templates..."
                  prefix={<SearchOutlined />}
                  style={{ width: 300 }}
                />
                <Select defaultValue="all" style={{ width: 150 }}>
                  <Option value="all">All Categories</Option>
                  <Option value="promotional">Promotional</Option>
                  <Option value="transactional">Transactional</Option>
                  <Option value="utility">Utility</Option>
                </Select>
              </Space>
              <ActionButton type="primary" icon={<PlusOutlined />}>
                Create Template
              </ActionButton>
            </div>
          </Col>
          
          <Col xs={24} lg={8}>
            <BroadcastCard>
              <Card.Meta
                avatar={<Avatar icon={<FileTextOutlined />} style={{ background: '#1890ff' }} />}
                title="Promotional Template"
                description="Perfect for sales and marketing campaigns"
              />
              <Divider />
              <div>
                <Text type="secondary">Usage: </Text>
                <Text strong>45 campaigns</Text>
                <br />
                <Text type="secondary">Avg. Open Rate: </Text>
                <Text strong style={{ color: '#52c41a' }}>84%</Text>
              </div>
            </BroadcastCard>
          </Col>
          
          <Col xs={24} lg={8}>
            <BroadcastCard>
              <Card.Meta
                avatar={<Avatar icon={<BellOutlined />} style={{ background: '#52c41a' }} />}
                title="Order Updates"
                description="Transactional updates for orders"
              />
              <Divider />
              <div>
                <Text type="secondary">Usage: </Text>
                <Text strong>128 campaigns</Text>
                <br />
                <Text type="secondary">Avg. Open Rate: </Text>
                <Text strong style={{ color: '#52c41a' }}>92%</Text>
              </div>
            </BroadcastCard>
          </Col>
          
          <Col xs={24} lg={8}>
            <BroadcastCard>
              <Card.Meta
                avatar={<Avatar icon={<MessageOutlined />} style={{ background: '#fa8c16' }} />}
                title="Newsletter Template"
                description="Weekly updates and announcements"
              />
              <Divider />
              <div>
                <Text type="secondary">Usage: </Text>
                <Text strong>23 campaigns</Text>
                <br />
                <Text type="secondary">Avg. Open Rate: </Text>
                <Text strong style={{ color: '#fa8c16' }}>67%</Text>
              </div>
            </BroadcastCard>
          </Col>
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
              <SendOutlined style={{ marginRight: 12 }} />
              Broadcast Campaigns
            </Title>
            <Paragraph style={{ margin: '8px 0 0', color: '#6b7280' }}>
              Create, schedule, and manage your WhatsApp broadcast campaigns
            </Paragraph>
          </div>
          
          <Space>
            <Button icon={<UploadOutlined />}>Import Contacts</Button>
            <Button icon={<CalendarOutlined />}>Schedule Campaign</Button>
            <ActionButton type="primary" icon={<PlusOutlined />}>
              Create Broadcast
            </ActionButton>
          </Space>
        </div>
      </HeaderSection>

      <StyledCard>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={tabItems}
          size="large"
        />
      </StyledCard>
    </ModernContainer>
  );
};

export default ModernBroadcast;