import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { WhatsAppAPI } from '../../../services/api/whatsappAPI';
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
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedBroadcast, setSelectedBroadcast] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [broadcasts, setBroadcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [dateRange, setDateRange] = useState(null);
  const [templateSearchQuery, setTemplateSearchQuery] = useState('');
  const [templateCategoryFilter, setTemplateCategoryFilter] = useState('all');

  // Load broadcasts data from API
  useEffect(() => {
    const loadBroadcasts = async () => {
      try {
        setLoading(true);
        const broadcastData = await WhatsAppAPI.broadcasts.getAll('all', 50, 0);
        setBroadcasts(broadcastData.data || []);
      } catch (error) {
        console.error('Failed to load broadcasts:', error);
        // Keep empty array for fallback
        setBroadcasts([]);
      } finally {
        setLoading(false);
      }
    };

    loadBroadcasts();
  }, []);

  // Load templates from API
  useEffect(() => {
    const loadTemplates = async () => {
      try {
        const templateData = await WhatsAppAPI.templates.getAll();
        const templatesArray = templateData.data?.templates || templateData.templates || templateData.data || [];
        setTemplates(Array.isArray(templatesArray) ? templatesArray : []);
      } catch (error) {
        console.error('Failed to load templates:', error);
        setTemplates([]);
      }
    };

    loadTemplates();
  }, []);

  // Calculate metrics from broadcasts data
  const calculateMetrics = () => {
    const total = broadcasts.length;
    const totalSent = broadcasts.reduce((sum, b) => sum + (parseInt(b.sent_count) || 0), 0);
    const totalDelivered = broadcasts.reduce((sum, b) => sum + (parseInt(b.delivered_count) || 0), 0);
    const totalRead = broadcasts.reduce((sum, b) => sum + (parseInt(b.read_count) || 0), 0);
    const scheduled = broadcasts.filter(b => b.status === 'scheduled' || b.status === 'draft').length;

    const openRate = totalDelivered > 0 ? ((totalRead / totalDelivered) * 100).toFixed(1) : 0;

    return {
      total,
      totalSent: totalSent >= 1000000 ? `${(totalSent / 1000000).toFixed(1)}M` : totalSent >= 1000 ? `${(totalSent / 1000).toFixed(1)}K` : totalSent,
      openRate: `${openRate}%`,
      scheduled
    };
  };

  const metrics = calculateMetrics();

  // Handle broadcast actions
  const handleStart = async (broadcastId) => {
    try {
      await WhatsAppAPI.broadcasts.start(broadcastId);
      // Reload broadcasts to get updated status
      const broadcastData = await WhatsAppAPI.broadcasts.getAll('all', 50, 0);
      setBroadcasts(broadcastData.data || []);
    } catch (error) {
      console.error('Failed to start broadcast:', error);
    }
  };

  const handlePause = async (broadcastId) => {
    try {
      await WhatsAppAPI.broadcasts.pause(broadcastId);
      const broadcastData = await WhatsAppAPI.broadcasts.getAll('all', 50, 0);
      setBroadcasts(broadcastData.data || []);
      Modal.success({
        title: 'Success',
        content: 'Broadcast campaign paused successfully'
      });
    } catch (error) {
      console.error('Failed to pause broadcast:', error);
      Modal.error({
        title: 'Error',
        content: 'Failed to pause broadcast campaign'
      });
    }
  };

  const handleView = (record) => {
    setSelectedBroadcast(record);
    setModalVisible(true);
  };

  const handleEdit = (record) => {
    // Navigate to edit page with broadcast ID
    navigate('/ManageBroadCast', {
      state: {
        key: {
          id: record.id
        }
      }
    });
  };

  const handleDuplicate = async (record) => {
    try {
      const response = await WhatsAppAPI.broadcasts.duplicate(record.id);
      const broadcastData = await WhatsAppAPI.broadcasts.getAll('all', 50, 0);
      setBroadcasts(broadcastData.data || []);
      Modal.success({
        title: 'Success',
        content: `Campaign duplicated successfully`
      });
    } catch (error) {
      console.error('Failed to duplicate broadcast:', error);
      Modal.error({
        title: 'Error',
        content: 'Failed to duplicate campaign'
      });
    }
  };

  const handleDelete = (record) => {
    Modal.confirm({
      title: 'Delete Campaign',
      content: `Are you sure you want to delete "${record.name}"? This action cannot be undone.`,
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        try {
          await WhatsAppAPI.broadcasts.delete(record.id);
          const broadcastData = await WhatsAppAPI.broadcasts.getAll('all', 50, 0);
          setBroadcasts(broadcastData.data || []);
          Modal.success({
            title: 'Deleted',
            content: 'Campaign deleted successfully'
          });
        } catch (error) {
          console.error('Failed to delete broadcast:', error);
          Modal.error({
            title: 'Error',
            content: 'Failed to delete campaign'
          });
        }
      }
    });
  };

  const handleMenuClick = (key, record) => {
    switch (key) {
      case 'view':
        handleView(record);
        break;
      case 'edit':
        handleEdit(record);
        break;
      case 'duplicate':
        handleDuplicate(record);
        break;
      case 'pause':
        handlePause(record.id);
        break;
      case 'resume':
        handleStart(record.id);
        break;
      case 'delete':
        handleDelete(record);
        break;
      default:
        console.log('Unknown action:', key);
    }
  };

  const handleCreateCampaign = () => {
    navigate('/ManageBroadCast');
  };

  const handleCreateTemplate = () => {
    navigate('/templates');
  };

  // Filter templates based on search and category
  const getFilteredTemplates = () => {
    return templates.filter(template => {
      const matchesSearch = !templateSearchQuery ||
        template.name?.toLowerCase().includes(templateSearchQuery.toLowerCase()) ||
        template.category?.toLowerCase().includes(templateSearchQuery.toLowerCase());

      const matchesCategory = templateCategoryFilter === 'all' ||
        template.category?.toLowerCase() === templateCategoryFilter.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  };

  const filteredTemplates = getFilteredTemplates();

  // Filter Handlers
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    // Reload broadcasts with search filter
    loadFilteredBroadcasts({ search: e.target.value, status: statusFilter, type: typeFilter, dateRange });
  };

  const handleStatusFilterChange = (value) => {
    setStatusFilter(value);
    loadFilteredBroadcasts({ search: searchQuery, status: value, type: typeFilter, dateRange });
  };

  const handleTypeFilterChange = (value) => {
    setTypeFilter(value);
    loadFilteredBroadcasts({ search: searchQuery, status: statusFilter, type: value, dateRange });
  };

  const handleDateRangeChange = (dates) => {
    setDateRange(dates);
    loadFilteredBroadcasts({ search: searchQuery, status: statusFilter, type: typeFilter, dateRange: dates });
  };

  const loadFilteredBroadcasts = async (filters) => {
    try {
      setLoading(true);
      const params = {
        search: filters.search,
        status: filters.status !== 'all' ? filters.status : undefined,
        target_type: filters.type !== 'all' ? filters.type : undefined,
        date_from: filters.dateRange?.[0]?.format('YYYY-MM-DD'),
        date_to: filters.dateRange?.[1]?.format('YYYY-MM-DD'),
      };

      const broadcastData = await WhatsAppAPI.broadcasts.getAll(
        params.status || 'all',
        50,
        0,
        params
      );
      setBroadcasts(broadcastData.data || []);
    } catch (error) {
      console.error('Failed to load filtered broadcasts:', error);
      setBroadcasts([]);
    } finally {
      setLoading(false);
    }
  };

  // Export Handler
  const handleExportReport = () => {
    try {
      // Check if there's data to export
      if (!broadcasts || broadcasts.length === 0) {
        Modal.warning({
          title: 'No Data',
          content: 'There are no broadcast campaigns to export'
        });
        return;
      }

      // Create CSV download from current broadcast data
      const csvContent = convertToCSV(broadcasts);
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `broadcast_report_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      Modal.success({
        title: 'Export Successful',
        content: `Successfully exported ${broadcasts.length} broadcast campaign(s)`
      });
    } catch (error) {
      console.error('Export failed:', error);
      Modal.error({
        title: 'Export Failed',
        content: 'Failed to export broadcast report. Please try again.'
      });
    }
  };

  // Import Handler
  const handleImportContacts = () => {
    Modal.confirm({
      title: 'Import Contacts',
      content: (
        <div>
          <Paragraph>Upload a CSV file with contact information to import.</Paragraph>
          <Paragraph type="secondary">Required columns: name, phone_number</Paragraph>
          <Upload
            accept=".csv"
            maxCount={1}
            beforeUpload={(file) => {
              processImportFile(file);
              return false; // Prevent auto upload
            }}
          >
            <Button icon={<UploadOutlined />}>Select CSV File</Button>
          </Upload>
        </div>
      ),
      okText: 'Close',
      cancelButtonProps: { style: { display: 'none' } }
    });
  };

  const processImportFile = async (file) => {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await WhatsAppAPI.contacts.import(formData);

      Modal.success({
        title: 'Import Successful',
        content: `Successfully imported ${response.data?.imported || 0} contacts`
      });
    } catch (error) {
      console.error('Import failed:', error);
      Modal.error({
        title: 'Import Failed',
        content: error.message || 'Failed to import contacts'
      });
    }
  };

  // Helper function to convert data to CSV
  const convertToCSV = (data) => {
    if (!data || data.length === 0) return '';

    const headers = ['Campaign Name', 'Status', 'Recipients', 'Sent', 'Delivered', 'Read', 'Failed', 'Scheduled At', 'Created At'];
    const csvRows = [headers.join(',')];

    data.forEach(broadcast => {
      const row = [
        `"${broadcast.name || ''}"`,
        broadcast.status || '',
        parseInt(broadcast.total_recipients) || 0,
        parseInt(broadcast.sent_count) || 0,
        parseInt(broadcast.delivered_count) || 0,
        parseInt(broadcast.read_count) || 0,
        parseInt(broadcast.failed_count) || 0,
        broadcast.scheduled_at ? new Date(broadcast.scheduled_at).toLocaleString() : '',
        broadcast.created_at ? new Date(broadcast.created_at).toLocaleString() : ''
      ];
      csvRows.push(row.join(','));
    });

    return csvRows.join('\n');
  };

  // Mock data for fallback display - will be replaced by real API data
  const mockBroadcasts = [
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

  // Use real calculated metrics instead of hardcoded values
  const overviewMetrics = [
    { title: "Total Broadcasts", value: metrics.total, icon: <SendOutlined />, color: "#1890ff" },
    { title: "Messages Sent", value: metrics.totalSent, icon: <MessageOutlined />, color: "#52c41a" },
    { title: "Avg. Open Rate", value: metrics.openRate, icon: <EyeOutlined />, color: "#25D366" },
    { title: "Scheduled", value: metrics.scheduled, icon: <ClockCircleOutlined />, color: "#fa8c16" }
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
          <Tag color="blue">{record.target_type || 'broadcast'}</Tag>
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
      dataIndex: 'total_recipients',
      key: 'recipients',
      render: (value) => (parseInt(value) || 0).toLocaleString()
    },
    {
      title: 'Delivery Rate',
      key: 'delivery',
      render: (_, record) => {
        const totalRecipients = parseInt(record.total_recipients) || 0;
        const delivered = parseInt(record.delivered_count) || 0;
        const rate = totalRecipients > 0 ? (delivered / totalRecipients * 100) : 0;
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
        const delivered = parseInt(record.delivered_count) || 0;
        const read = parseInt(record.read_count) || 0;
        const rate = delivered > 0 ? (read / delivered * 100) : 0;
        return (
          <div>
            <Text strong style={{ color: rate > 70 ? '#52c41a' : rate > 50 ? '#fa8c16' : '#f5222d' }}>
              {Math.round(rate)}%
            </Text>
            <br />
            <Text style={{ fontSize: 12 }}>{read.toLocaleString()} read</Text>
          </div>
        );
      }
    },
    {
      title: 'Scheduled',
      dataIndex: 'scheduled_at',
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
              record.status === 'scheduled' || record.status === 'draft' ?
                { key: 'resume', label: 'Start Campaign', icon: <PlayCircleOutlined /> } :
                record.status === 'sending' ?
                { key: 'pause', label: 'Pause', icon: <PauseCircleOutlined /> } :
                { key: 'resume', label: 'Resume', icon: <PlayCircleOutlined />, disabled: record.status === 'completed' },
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
                onChange={handleSearchChange}
                value={searchQuery}
              />
              <Select value={typeFilter} onChange={handleTypeFilterChange} style={{ width: 150 }}>
                <Option value="all">All Types</Option>
                <Option value="promotional">Promotional</Option>
                <Option value="transactional">Transactional</Option>
                <Option value="informational">Informational</Option>
              </Select>
              <Select value={statusFilter} onChange={handleStatusFilterChange} style={{ width: 120 }}>
                <Option value="all">All Status</Option>
                <Option value="completed">Completed</Option>
                <Option value="sending">Sending</Option>
                <Option value="scheduled">Scheduled</Option>
                <Option value="failed">Failed</Option>
              </Select>
              <RangePicker onChange={handleDateRangeChange} value={dateRange} />
            </Space>
            <Space>
              <Button icon={<FilterOutlined />}>Advanced Filter</Button>
              <Button icon={<DownloadOutlined />} onClick={handleExportReport}>Export Report</Button>
              <ActionButton type="primary" icon={<PlusOutlined />} onClick={handleCreateCampaign}>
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
              <ActionButton type="primary" icon={<CalendarOutlined />} onClick={handleCreateCampaign}>
                Schedule New
              </ActionButton>
            </div>
          </Col>
          
          {broadcasts.filter(b => b.status === 'scheduled' || b.status === 'draft').map(broadcast => (
            <Col xs={24} lg={8} key={broadcast.id}>
              <BroadcastCard
                actions={[
                  <Button type="text" icon={<EyeOutlined />} onClick={() => handleView(broadcast)}>Preview</Button>,
                  <Button type="text" icon={<EditOutlined />} onClick={() => handleEdit(broadcast)}>Edit</Button>,
                  <Button type="text" icon={<PlayCircleOutlined />} onClick={() => handleStart(broadcast.id)}>Send Now</Button>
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
                        {(parseInt(broadcast.total_recipients) || 0).toLocaleString()} recipients
                      </Text>
                    </div>
                  }
                />

                <Divider />

                <div>
                  <Text type="secondary">Scheduled for:</Text>
                  <br />
                  <Text strong>
                    {broadcast.scheduled_at ? new Date(broadcast.scheduled_at).toLocaleString() : 'Not scheduled'}
                  </Text>
                </div>

                <div style={{ marginTop: 12 }}>
                  <Text type="secondary">Template ID:</Text>
                  <br />
                  <Text>{broadcast.template_id || '-'}</Text>
                </div>
              </BroadcastCard>
            </Col>
          ))}
          
          {broadcasts.filter(b => b.status === 'scheduled' || b.status === 'draft').length === 0 && (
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
                  value={templateSearchQuery}
                  onChange={(e) => setTemplateSearchQuery(e.target.value)}
                />
                <Select value={templateCategoryFilter} onChange={setTemplateCategoryFilter} style={{ width: 150 }}>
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

          {filteredTemplates.map((template) => (
            <Col xs={24} lg={8} key={template.id}>
              <BroadcastCard onClick={() => navigate(`/templates/${template.id}`)}>
                <Card.Meta
                  avatar={
                    <Avatar
                      icon={template.category === 'MARKETING' ? <FileTextOutlined /> : template.category === 'UTILITY' ? <BellOutlined /> : <MessageOutlined />}
                      style={{
                        background: template.category === 'MARKETING' ? '#1890ff' : template.category === 'UTILITY' ? '#52c41a' : '#fa8c16'
                      }}
                    />
                  }
                  title={template.name}
                  description={template.language || 'Template'}
                />
                <Divider />
                <div>
                  <Text type="secondary">Status: </Text>
                  <Tag color={template.status === 'APPROVED' ? 'green' : template.status === 'PENDING' ? 'orange' : 'red'}>
                    {template.status}
                  </Tag>
                  <br />
                  <Text type="secondary">Category: </Text>
                  <Text strong>{template.category}</Text>
                </div>
              </BroadcastCard>
            </Col>
          ))}

          {filteredTemplates.length === 0 && (
            <Col span={24}>
              <div style={{ textAlign: 'center', padding: 60, color: '#999' }}>
                <FileTextOutlined style={{ fontSize: 64, marginBottom: 24 }} />
                <br />
                <Title level={3} style={{ color: '#999' }}>No Templates Found</Title>
                <Paragraph style={{ color: '#999' }}>
                  {templates.length === 0
                    ? 'Create your first WhatsApp message template to get started'
                    : 'No templates match your search criteria'}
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
            <Button icon={<UploadOutlined />} onClick={handleImportContacts}>Import Contacts</Button>
            <Button icon={<CalendarOutlined />} onClick={handleCreateCampaign}>Schedule Campaign</Button>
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

      {/* View Details Modal */}
      <Modal
        title="Broadcast Campaign Details"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setModalVisible(false)}>
            Close
          </Button>,
          selectedBroadcast?.status === 'draft' || selectedBroadcast?.status === 'scheduled' ? (
            <ActionButton key="start" type="primary" icon={<PlayCircleOutlined />} onClick={() => {
              handleStart(selectedBroadcast.id);
              setModalVisible(false);
            }}>
              Start Campaign
            </ActionButton>
          ) : null
        ]}
        width={700}
      >
        {selectedBroadcast && (
          <div>
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Text type="secondary">Campaign Name</Text>
                <br />
                <Text strong>{selectedBroadcast.name}</Text>
              </Col>
              <Col span={12}>
                <Text type="secondary">Status</Text>
                <br />
                <Badge
                  status={getStatusColor(selectedBroadcast.status)}
                  text={selectedBroadcast.status.charAt(0).toUpperCase() + selectedBroadcast.status.slice(1)}
                />
              </Col>
              <Col span={12}>
                <Text type="secondary">Target Type</Text>
                <br />
                <Tag color="blue">{selectedBroadcast.target_type}</Tag>
              </Col>
              <Col span={12}>
                <Text type="secondary">Total Recipients</Text>
                <br />
                <Text strong>{(parseInt(selectedBroadcast.total_recipients) || 0).toLocaleString()}</Text>
              </Col>
              <Col span={12}>
                <Text type="secondary">Scheduled At</Text>
                <br />
                <Text>{selectedBroadcast.scheduled_at ? new Date(selectedBroadcast.scheduled_at).toLocaleString() : 'Immediate'}</Text>
              </Col>
              <Col span={12}>
                <Text type="secondary">Created At</Text>
                <br />
                <Text>{new Date(selectedBroadcast.created_at).toLocaleString()}</Text>
              </Col>
              <Col span={24}>
                <Divider />
              </Col>
              <Col span={8}>
                <Statistic
                  title="Sent"
                  value={parseInt(selectedBroadcast.sent_count) || 0}
                  prefix={<SendOutlined />}
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="Delivered"
                  value={parseInt(selectedBroadcast.delivered_count) || 0}
                  prefix={<CheckCircleOutlined />}
                  valueStyle={{ color: '#25D366' }}
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="Read"
                  value={parseInt(selectedBroadcast.read_count) || 0}
                  prefix={<EyeOutlined />}
                  valueStyle={{ color: '#1890ff' }}
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="Failed"
                  value={parseInt(selectedBroadcast.failed_count) || 0}
                  prefix={<ExclamationCircleOutlined />}
                  valueStyle={{ color: '#f5222d' }}
                />
              </Col>
            </Row>
          </div>
        )}
      </Modal>
    </ModernContainer>
  );
};

export default ModernBroadcast;