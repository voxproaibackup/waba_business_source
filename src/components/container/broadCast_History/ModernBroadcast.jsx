import React, { useState, useEffect } from 'react';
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
  Divider,
  Tooltip,
  Dropdown,
  message,
  Spin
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
  CalendarOutlined,
  MessageOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  BarChartOutlined,
  FileTextOutlined,
  CopyOutlined,
  MoreOutlined
} from '@ant-design/icons';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  startGetBroadCastList,
  startGetDeleteBroadCaste,
  startDuplicateBroadCast,
  startBroadCastCampaign,
  startPauseBroadCast,
} from '../../../actions/BroadCastHistory/BroadCastHistory';
import { startGetWhatsAppTemplates } from '../../../actions/whatsApp/WhatsApp';
import showNotification from '../../common/SuccessSnac/Notification';
import ContactListReports from '../user/Contacts/ContactListReports';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { confirm } = Modal;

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
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedBroadcast, setSelectedBroadcast] = useState(null);
  const [detailsModalVisible, setDetailsModalVisible] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [templateSearch, setTemplateSearch] = useState('');
  const [templateCategory, setTemplateCategory] = useState('all');

  // Redux selectors - FIXED: Correct case matching Redux store
  const broadCastListData = useSelector((state) => state.BroadCastHistory?.BroadCastList || {});
  const broadCastList = broadCastListData?.broadCastResponse || []; // Extract campaigns from response
  const loading = useSelector((state) => state.BroadCastHistory?.BroadCastListLoad || false);
  const whatsApptemplates = useSelector((state) => state.WhatsApp?.whatsAppTemplates);

  // Debug log to console
  console.log("=== MODERN BROADCAST DEBUG ===");
  console.log("Broadcast List Data:", broadCastListData);
  console.log("Broadcast Campaigns:", broadCastList);
  console.log("Campaign Count:", broadCastList?.length);
  console.log("Loading:", loading);

  const [filteredBroadcasts, setFilteredBroadcasts] = useState([]);
  const [filteredTemplates, setFilteredTemplates] = useState([]);
  const [overviewMetrics, setOverviewMetrics] = useState([
    { title: "Total Broadcasts", value: 0, icon: <SendOutlined />, color: "#1890ff" },
    { title: "Messages Sent", value: "0", icon: <MessageOutlined />, color: "#52c41a" },
    { title: "Avg. Open Rate", value: "0%", icon: <EyeOutlined />, color: "#25D366" },
    { title: "Scheduled", value: 0, icon: <ClockCircleOutlined />, color: "#fa8c16" }
  ]);

  // FIXED: Only fetch broadcasts on mount, templates on tab activation
  useEffect(() => {
    fetchBroadcasts();
    // Templates fetched only when Templates tab is activated
  }, []);

  // FIXED: Fetch templates only when Templates tab is activated
  useEffect(() => {
    if (activeTab === 'templates' && (!whatsApptemplates || !whatsApptemplates.wabaTemplate)) {
      fetchTemplates();
    }
  }, [activeTab]);

  const fetchBroadcasts = () => {
    dispatch(startGetBroadCastList({
      limit: 100,
      offset: 0
    }));
  };

  const fetchTemplates = () => {
    dispatch(startGetWhatsAppTemplates());
  };

  // Calculate metrics when broadCastList changes
  useEffect(() => {
    if (broadCastList && broadCastList.length > 0) {
      const totalBroadcasts = broadCastList.length;
      const totalSent = broadCastList.reduce((sum, b) => sum + (b.sent_count || 0), 0);
      const totalOpened = broadCastList.reduce((sum, b) => sum + (b.read_count || 0), 0);
      const scheduledCount = broadCastList.filter(b => b.status === 'scheduled').length;
      const avgOpenRate = totalSent > 0 ? ((totalOpened / totalSent) * 100).toFixed(0) : 0;

      setOverviewMetrics([
        { title: "Total Broadcasts", value: totalBroadcasts, icon: <SendOutlined />, color: "#1890ff" },
        { title: "Messages Sent", value: totalSent > 1000 ? `${(totalSent / 1000).toFixed(1)}K` : totalSent, icon: <MessageOutlined />, color: "#52c41a" },
        { title: "Avg. Open Rate", value: `${avgOpenRate}%`, icon: <EyeOutlined />, color: "#25D366" },
        { title: "Scheduled", value: scheduledCount, icon: <ClockCircleOutlined />, color: "#fa8c16" }
      ]);
    }
  }, [broadCastList]);

  // Apply filters to broadcasts
  useEffect(() => {
    let filtered = [...broadCastList];

    // Search filter - FIXED: use broadCastName field
    if (searchText) {
      filtered = filtered.filter(b =>
        b.broadCastName?.toLowerCase().includes(searchText.toLowerCase()) ||
        b.name?.toLowerCase().includes(searchText.toLowerCase()) ||
        b.template_name?.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(b => b.status === statusFilter);
    }

    // Type filter - FIXED: use targetChannel field
    if (typeFilter !== 'all') {
      filtered = filtered.filter(b =>
        b.targetChannel === typeFilter || b.target_type === typeFilter
      );
    }

    setFilteredBroadcasts(filtered);
  }, [broadCastList, searchText, statusFilter, typeFilter]);

  // Apply template filters
  useEffect(() => {
    if (whatsApptemplates?.wabaTemplate) {
      let filtered = whatsApptemplates.wabaTemplate.filter(t =>
        t.status === 'APPROVED' || t.status === 'approved'
      );

      // Search filter
      if (templateSearch) {
        filtered = filtered.filter(t =>
          t.name?.toLowerCase().includes(templateSearch.toLowerCase())
        );
      }

      // Category filter
      if (templateCategory !== 'all') {
        filtered = filtered.filter(t => t.category === templateCategory);
      }

      setFilteredTemplates(filtered);
    }
  }, [whatsApptemplates, templateSearch, templateCategory]);

  // Action Handlers - Using EXACT SAME Redux actions as old BroadCastHistory.jsx
  const handleViewDetails = (record) => {
    setSelectedBroadcast(record);
    setDetailsModalVisible(true);
  };

  const handleEdit = (record) => {
    // Same navigation as old component
    navigate("/ManageBroadCast", { state: { key: record } });
  };

  const handleDuplicate = (record) => {
    // Same Redux action as old component
    dispatch(startDuplicateBroadCast(record.id)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: "Broadcast duplicated successfully",
        });
        fetchBroadcasts();
      }
    });
  };

  const handleStartResume = (record) => {
    // Same Redux action as old component
    dispatch(startBroadCastCampaign(record.id)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: `Broadcast ${record.status === 'paused' ? 'resumed' : 'started'} successfully`,
        });
        fetchBroadcasts();
      }
    });
  };

  const handlePause = (record) => {
    // Same Redux action as old component
    dispatch(startPauseBroadCast(record.id)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: "Broadcast paused successfully",
        });
        fetchBroadcasts();
      }
    });
  };

  const handleDelete = (record) => {
    confirm({
      title: 'Delete Broadcast',
      icon: <ExclamationCircleOutlined />,
      content: `Are you sure you want to delete "${record.broadCastName || record.name || 'this campaign'}"? This action cannot be undone.`,
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: () => {
        // Same Redux action as old component
        dispatch(startGetDeleteBroadCaste({ id: record.id })).then((res) => {
          if (res.meta.requestStatus === "fulfilled") {
            showNotification({
              type: "success",
              message: "Success",
              description: "Broadcast deleted successfully",
            });
            fetchBroadcasts();
          }
        });
      }
    });
  };

  const handleMenuClick = (key, record) => {
    switch (key) {
      case 'view':
        handleViewDetails(record);
        break;
      case 'edit':
        handleEdit(record);
        break;
      case 'duplicate':
        handleDuplicate(record);
        break;
      case 'pause':
        handlePause(record);
        break;
      case 'resume':
        handleStartResume(record);
        break;
      case 'delete':
        handleDelete(record);
        break;
      default:
        break;
    }
  };

  const handleCreateCampaign = () => {
    // Same navigation as old component
    navigate('/ManageBroadCast');
  };

  const handleCreateTemplate = () => {
    navigate('/createtemplate');
  };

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

  const columns = [
    {
      title: 'Campaign',
      key: 'campaign',
      render: (_, record) => (
        <div>
          <Text strong>{record.broadCastName || record.name || 'Untitled Campaign'}</Text>
          <br />
          <Tag color="blue">{record.targetChannel || record.broadCastType || 'all'}</Tag>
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
          text={status?.charAt(0).toUpperCase() + status?.slice(1)}
        />
      )
    },
    {
      title: 'Recipients',
      dataIndex: 'total_recipients',
      key: 'total_recipients',
      render: (value) => (value || 0).toLocaleString()
    },
    {
      title: 'Delivery Rate',
      key: 'delivery',
      render: (_, record) => {
        const total = record.total_recipients || 0;
        const delivered = record.delivered_count || 0;
        const rate = total > 0 ? (delivered / total * 100) : 0;
        return (
          <div>
            <Progress percent={Math.round(rate)} size="small" strokeColor="#25D366" />
            <Text style={{ fontSize: 12 }}>{delivered.toLocaleString()} delivered</Text>
          </div>
        );
      }
    },
    {
      title: 'Open Rate',
      key: 'openRate',
      render: (_, record) => {
        const delivered = record.delivered_count || 0;
        const opened = record.read_count || 0;
        const rate = delivered > 0 ? (opened / delivered * 100) : 0;
        return (
          <div>
            <Text strong style={{ color: rate > 70 ? '#52c41a' : rate > 50 ? '#fa8c16' : '#f5222d' }}>
              {Math.round(rate)}%
            </Text>
            <br />
            <Text style={{ fontSize: 12 }}>{opened.toLocaleString()} opened</Text>
          </div>
        );
      }
    },
    {
      title: 'Scheduled',
      dataIndex: 'scheduleDateTime',
      key: 'scheduleDateTime',
      render: (date, record) => {
        const scheduleDate = date || record.scheduled_at;
        return scheduleDate ? new Date(scheduleDate).toLocaleDateString() : '-';
      }
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Dropdown
          menu={{
            items: [
              { key: 'view', label: 'View Details', icon: <EyeOutlined /> },
              {
                key: 'edit',
                label: 'Edit',
                icon: <EditOutlined />,
                disabled: ['completed', 'sending'].includes(record.status) // Disable for completed and sending
              },
              { key: 'duplicate', label: 'Duplicate', icon: <CopyOutlined /> },
              record.status === 'scheduled' || record.status === 'sending' ?
                { key: 'pause', label: 'Pause', icon: <PauseCircleOutlined /> } :
                {
                  key: 'resume',
                  label: record.status === 'completed' ? 'Restart' : 'Resume', // ✅ "Restart" for completed
                  icon: <PlayCircleOutlined />
                  // ✅ No disabled - always enabled to allow restarting
                },
              { key: 'delete', label: 'Delete', icon: <DeleteOutlined />, danger: true }
            ],
            onClick: ({ key }) => handleMenuClick(key, record)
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
            <StyledCard title="Recent Activity">
              <Timeline
                items={broadCastList.slice(0, 3).map(broadcast => ({
                  color: broadcast.status === 'completed' ? 'green' : broadcast.status === 'sending' ? 'blue' : 'orange',
                  children: (
                    <>
                      <Text strong>{broadcast.broadCastName || broadcast.name || 'Untitled'}</Text>
                      <br />
                      <Text type="secondary">{(broadcast.total_recipients || 0).toLocaleString()} recipients</Text>
                    </>
                  )
                }))}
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
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                allowClear
              />
              <Select
                value={typeFilter}
                onChange={setTypeFilter}
                style={{ width: 150 }}
              >
                <Option value="all">All Types</Option>
                <Option value="all">All Contacts</Option>
                <Option value="list">Contact List</Option>
                <Option value="manual">Manual</Option>
              </Select>
              <Select
                value={statusFilter}
                onChange={setStatusFilter}
                style={{ width: 120 }}
              >
                <Option value="all">All Status</Option>
                <Option value="completed">Completed</Option>
                <Option value="sending">Sending</Option>
                <Option value="scheduled">Scheduled</Option>
                <Option value="failed">Failed</Option>
                <Option value="paused">Paused</Option>
                <Option value="draft">Draft</Option>
              </Select>
            </Space>
            <Space>
              <ActionButton type="primary" icon={<PlusOutlined />} onClick={handleCreateCampaign}>
                Create Campaign
              </ActionButton>
            </Space>
          </div>

          <StyledCard>
            <Table
              dataSource={filteredBroadcasts}
              columns={columns}
              rowKey="id"
              loading={loading}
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
              <ActionButton type="primary" icon={<CalendarOutlined />} onClick={handleCreateCampaign}>
                Schedule New
              </ActionButton>
            </div>
          </Col>

          {broadCastList.filter(b => b.status === 'scheduled').map(broadcast => (
            <Col xs={24} lg={8} key={broadcast.id}>
              <BroadcastCard
                actions={[
                  <Button key="view" type="text" icon={<EyeOutlined />} onClick={() => handleViewDetails(broadcast)}>Preview</Button>,
                  <Button key="edit" type="text" icon={<EditOutlined />} onClick={() => handleEdit(broadcast)}>Edit</Button>,
                  <Button key="send" type="text" icon={<PlayCircleOutlined />} onClick={() => handleStartResume(broadcast)}>Send Now</Button>
                ]}
              >
                <Card.Meta
                  avatar={
                    <Avatar
                      icon={<CalendarOutlined />}
                      style={{ background: '#fa8c16' }}
                    />
                  }
                  title={broadcast.broadCastName || broadcast.name || 'Untitled Campaign'}
                  description={
                    <div>
                      <Tag color="orange">SCHEDULED</Tag>
                      <br />
                      <Text type="secondary">
                        {(broadcast.total_recipients || 0).toLocaleString()} recipients
                      </Text>
                    </div>
                  }
                />

                <Divider />

                <div>
                  <Text type="secondary">Scheduled for:</Text>
                  <br />
                  <Text strong>
                    {broadcast.scheduleDateTime || broadcast.scheduled_at ? new Date(broadcast.scheduleDateTime || broadcast.scheduled_at).toLocaleString() : 'N/A'}
                  </Text>
                </div>

                <div style={{ marginTop: 12 }}>
                  <Text type="secondary">Template:</Text>
                  <br />
                  <Text>{broadcast.selectTemplate || broadcast.template_name || 'N/A'}</Text>
                </div>
              </BroadcastCard>
            </Col>
          ))}

          {broadCastList.filter(b => b.status === 'scheduled').length === 0 && (
            <Col span={24}>
              <div style={{ textAlign: 'center', padding: 60, color: '#999' }}>
                <CalendarOutlined style={{ fontSize: 64, marginBottom: 24 }} />
                <br />
                <Title level={3} style={{ color: '#999' }}>No Scheduled Broadcasts</Title>
                <Paragraph style={{ color: '#999' }}>
                  Schedule your first broadcast campaign to reach your audience
                </Paragraph>
                <ActionButton type="primary" icon={<CalendarOutlined />} onClick={handleCreateCampaign}>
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
                  value={templateSearch}
                  onChange={(e) => setTemplateSearch(e.target.value)}
                  allowClear
                />
                <Select
                  value={templateCategory}
                  onChange={setTemplateCategory}
                  style={{ width: 150 }}
                >
                  <Option value="all">All Categories</Option>
                  <Option value="MARKETING">Marketing</Option>
                  <Option value="UTILITY">Utility</Option>
                  <Option value="AUTHENTICATION">Authentication</Option>
                </Select>
              </Space>
              <ActionButton type="primary" icon={<PlusOutlined />} onClick={handleCreateTemplate}>
                Create Template
              </ActionButton>
            </div>
          </Col>

          {filteredTemplates.length > 0 ? (
            filteredTemplates.map(template => (
              <Col xs={24} lg={8} key={template.id}>
                <BroadcastCard onClick={() => navigate('/templatelist')}>
                  <Card.Meta
                    avatar={<Avatar icon={<FileTextOutlined />} style={{ background: '#1890ff' }} />}
                    title={template.name}
                    description={
                      <div>
                        <Tag color="green">{template.status}</Tag>
                        <Tag>{template.category}</Tag>
                        <br />
                        <Text type="secondary">{template.language || 'en'}</Text>
                      </div>
                    }
                  />
                </BroadcastCard>
              </Col>
            ))
          ) : (
            <Col span={24}>
              <div style={{ textAlign: 'center', padding: 60, color: '#999' }}>
                <FileTextOutlined style={{ fontSize: 64, marginBottom: 24 }} />
                <br />
                <Title level={3} style={{ color: '#999' }}>No Approved Templates</Title>
                <Paragraph style={{ color: '#999' }}>
                  Create and get your templates approved by Meta to start broadcasting
                </Paragraph>
                <ActionButton type="primary" icon={<PlusOutlined />} onClick={handleCreateTemplate}>
                  Create Template
                </ActionButton>
              </div>
            </Col>
          )}
        </Row>
      )
    }
  ];

  return (
    <Spin spinning={loading} tip="Loading...">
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
              <Button icon={<CalendarOutlined />} onClick={() => setActiveTab('scheduled')}>
                Scheduled
              </Button>
              <ActionButton type="primary" icon={<PlusOutlined />} onClick={handleCreateCampaign}>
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

        {/* Details Modal - Shows Campaign Details + Contact Reports */}
        <Modal
          title={
            <Space>
              <EyeOutlined />
              <span>Broadcast Campaign Details</span>
            </Space>
          }
          open={detailsModalVisible}
          onCancel={() => setDetailsModalVisible(false)}
          footer={[
            <Button key="close" onClick={() => setDetailsModalVisible(false)}>
              Close
            </Button>
          ]}
          width={1200}
          style={{ top: 20 }}
        >
          {selectedBroadcast && (
            <div>
              {/* Campaign Summary Stats */}
              <Card size="small" style={{ marginBottom: 24, background: '#f5f5f5' }}>
                <Row gutter={[16, 16]}>
                  <Col span={12}>
                    <Text strong>Campaign Name:</Text>
                    <br />
                    <Text style={{ fontSize: 16 }}>{selectedBroadcast.broadCastName || selectedBroadcast.name || 'Untitled Campaign'}</Text>
                  </Col>
                  <Col span={12}>
                    <Text strong>Status:</Text>
                    <br />
                    <Badge
                      status={getStatusColor(selectedBroadcast.status)}
                      text={selectedBroadcast.status?.toUpperCase()}
                    />
                  </Col>
                  <Col span={6}>
                    <Statistic title="Total Recipients" value={selectedBroadcast.total_recipients || 0} />
                  </Col>
                  <Col span={6}>
                    <Statistic title="Delivered" value={selectedBroadcast.delivered_count || 0} valueStyle={{ color: '#52c41a' }} />
                  </Col>
                  <Col span={6}>
                    <Statistic title="Read" value={selectedBroadcast.read_count || 0} valueStyle={{ color: '#1890ff' }} />
                  </Col>
                  <Col span={6}>
                    <Statistic title="Failed" value={selectedBroadcast.failed_count || 0} valueStyle={{ color: '#f5222d' }} />
                  </Col>
                  <Col span={12}>
                    <Text strong>Template:</Text>
                    <br />
                    <Text>{selectedBroadcast.selectTemplate || selectedBroadcast.template_name || 'N/A'}</Text>
                  </Col>
                  <Col span={12}>
                    <Text strong>Target Type:</Text>
                    <br />
                    <Tag color="blue">{selectedBroadcast.target_type || selectedBroadcast.targetChannel || 'manual'}</Tag>
                  </Col>
                </Row>
              </Card>

              {/* Contact Reports - Detailed Recipient List */}
              <Divider orientation="left">
                <Space>
                  <FileTextOutlined />
                  <Text strong>Contact Reports (Recipient Details)</Text>
                </Space>
              </Divider>
              <ContactListReports broadCastId={selectedBroadcast.id} />
            </div>
          )}
        </Modal>
      </ModernContainer>
    </Spin>
  );
};

export default ModernBroadcast;
