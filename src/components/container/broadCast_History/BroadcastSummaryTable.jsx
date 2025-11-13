import React, { useState, useEffect } from 'react';
import {
  Card,
  Table,
  Tag,
  Space,
  Button,
  Statistic,
  Row,
  Col,
  Tooltip,
  message,
  Badge,
} from 'antd';
import {
  DownloadOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  SyncOutlined,
  WarningOutlined,
  FileExcelOutlined,
  UsergroupAddOutlined,
  MessageOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import whatsappAPI from '../../../services/api/whatsappAPI';
import * as XLSX from 'xlsx';
import dayjs from 'dayjs';

const BroadcastSummaryTable = () => {
  const [loading, setLoading] = useState(false);
  const [broadcasts, setBroadcasts] = useState([]);
  const [stats, setStats] = useState({
    totalBroadcasts: 0,
    totalContacts: 0,
    totalSent: 0,
    totalDelivered: 0,
  });

  useEffect(() => {
    fetchBroadcasts();
  }, []);

  const fetchBroadcasts = async () => {
    try {
      setLoading(true);
      const response = await whatsappAPI.broadcasts.getAll();

      if (response.success && response.data) {
        // Backend returns array directly in data field or wrapped in broadcasts
        const campaignsData = Array.isArray(response.data) ? response.data : (response.data.broadcasts || response.data.campaigns || []);

        // Calculate stats
        const totalBroadcasts = campaignsData.length;
        const totalContacts = campaignsData.reduce((sum, b) => sum + (b.total_recipients || 0), 0);
        const totalSent = campaignsData.reduce((sum, b) => sum + (b.sent_count || 0), 0);
        const totalDelivered = campaignsData.reduce((sum, b) => sum + (b.delivered_count || 0), 0);

        setStats({
          totalBroadcasts,
          totalContacts,
          totalSent,
          totalDelivered,
        });

        setBroadcasts(campaignsData);
      }
    } catch (error) {
      console.error('Error fetching broadcasts:', error);
      message.error('Failed to load broadcast summary');
    } finally {
      setLoading(false);
    }
  };

  const exportToExcel = () => {
    try {
      const exportData = broadcasts.map((broadcast) => ({
        'Broadcast Name': broadcast.name,
        'Type': broadcast.target_type || 'N/A',
        'Template/Flow': broadcast.template_name || broadcast.flow_name || 'N/A',
        'Total Contacts': broadcast.total_recipients || 0,
        'Duplicates': broadcast.duplicates_removed || 0,
        'Sent': broadcast.sent_count || 0,
        'Delivered': broadcast.delivered_count || 0,
        'Read': broadcast.read_count || 0,
        'Failed': broadcast.failed_count || 0,
        'Opt-In': broadcast.opt_in_count || 0,
        'Opt-Out': broadcast.opt_out_count || 0,
        'Status': broadcast.status,
        'Created Date': broadcast.created_at ? dayjs(broadcast.created_at).format('YYYY-MM-DD HH:mm') : 'N/A',
        'Sent Date': broadcast.started_at ? dayjs(broadcast.started_at).format('YYYY-MM-DD HH:mm') : 'N/A',
        'Completed Date': broadcast.completed_at ? dayjs(broadcast.completed_at).format('YYYY-MM-DD HH:mm') : 'N/A',
      }));

      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Broadcast Summary');

      // Auto-size columns
      const maxWidth = exportData.reduce((w, r) => Math.max(w, r['Broadcast Name']?.length || 0), 10);
      ws['!cols'] = [
        { wch: maxWidth },
        { wch: 15 },
        { wch: 20 },
        { wch: 15 },
        { wch: 12 },
        { wch: 10 },
        { wch: 12 },
        { wch: 10 },
        { wch: 10 },
        { wch: 10 },
        { wch: 10 },
        { wch: 12 },
        { wch: 18 },
        { wch: 18 },
        { wch: 18 },
      ];

      const fileName = `Broadcast_Summary_${dayjs().format('YYYYMMDD_HHmmss')}.xlsx`;
      XLSX.writeFile(wb, fileName);
      message.success(`Exported ${broadcasts.length} broadcasts to Excel`);
    } catch (error) {
      console.error('Error exporting to Excel:', error);
      message.error('Failed to export data');
    }
  };

  const columns = [
    {
      title: 'Broadcast Name',
      dataIndex: 'name',
      key: 'name',
      width: 200,
      fixed: 'left',
      render: (text, record) => (
        <Space direction="vertical" size="small">
          <strong>{text}</strong>
          <Tag color={record.status === 'completed' ? 'green' : record.status === 'running' ? 'blue' : 'orange'}>
            {record.status?.toUpperCase()}
          </Tag>
        </Space>
      ),
    },
    {
      title: 'Type',
      dataIndex: 'target_type',
      key: 'target_type',
      width: 120,
      render: (type) => (
        <Tag color="purple">{type || 'All'}</Tag>
      ),
    },
    {
      title: 'Total Contacts',
      dataIndex: 'total_recipients',
      key: 'total_recipients',
      width: 120,
      align: 'center',
      render: (count) => (
        <Badge count={count || 0} showZero style={{ backgroundColor: '#52c41a' }} />
      ),
    },
    {
      title: 'Duplicates',
      dataIndex: 'duplicates_removed',
      key: 'duplicates_removed',
      width: 100,
      align: 'center',
      render: (count) => (
        <Tag color={count > 0 ? 'warning' : 'default'}>
          {count || 0}
        </Tag>
      ),
    },
    {
      title: 'Messages',
      key: 'messages',
      width: 250,
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="Sent">
            <Tag icon={<MessageOutlined />} color="blue">
              {record.sent_count || 0}
            </Tag>
          </Tooltip>
          <Tooltip title="Delivered">
            <Tag icon={<CheckCircleOutlined />} color="success">
              {record.delivered_count || 0}
            </Tag>
          </Tooltip>
          <Tooltip title="Read">
            <Tag icon={<EyeOutlined />} color="cyan">
              {record.read_count || 0}
            </Tag>
          </Tooltip>
          <Tooltip title="Failed">
            <Tag icon={<CloseCircleOutlined />} color="error">
              {record.failed_count || 0}
            </Tag>
          </Tooltip>
        </Space>
      ),
    },
    {
      title: 'Opt Status',
      key: 'opt_status',
      width: 150,
      render: (_, record) => (
        <Space direction="vertical" size="small">
          <Tag color="green" icon={<CheckCircleOutlined />}>
            In: {record.opt_in_count || 0}
          </Tag>
          <Tag color="red" icon={<CloseCircleOutlined />}>
            Out: {record.opt_out_count || 0}
          </Tag>
        </Space>
      ),
    },
    {
      title: 'Upload Date',
      dataIndex: 'created_at',
      key: 'created_at',
      width: 180,
      render: (date) => (
        <Space direction="vertical" size="small">
          <span>{date ? dayjs(date).format('MMM DD, YYYY') : 'N/A'}</span>
          <span style={{ fontSize: '12px', color: '#888' }}>
            {date ? dayjs(date).format('HH:mm:ss') : ''}
          </span>
        </Space>
      ),
    },
    {
      title: 'Sent Date',
      dataIndex: 'started_at',
      key: 'started_at',
      width: 180,
      render: (date) => (
        date ? (
          <Space direction="vertical" size="small">
            <span>{dayjs(date).format('MMM DD, YYYY')}</span>
            <span style={{ fontSize: '12px', color: '#888' }}>
              {dayjs(date).format('HH:mm:ss')}
            </span>
          </Space>
        ) : (
          <Tag color="default">Not Sent</Tag>
        )
      ),
    },
  ];

  return (
    <Card
      title="Broadcast Summary & Reports"
      style={{ textAlign: 'center' }}
      headStyle={{
        background: '#2d654d',
        textAlign: 'left',
        color: '#fff',
      }}
      extra={
        <Button
          type="primary"
          icon={<DownloadOutlined />}
          onClick={exportToExcel}
          disabled={broadcasts.length === 0}
          style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }}
        >
          Export Excel
        </Button>
      }
    >
      {/* Statistics Cards */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Broadcasts"
              value={stats.totalBroadcasts}
              prefix={<UsergroupAddOutlined />}
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Contacts"
              value={stats.totalContacts}
              prefix={<UsergroupAddOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Messages Sent"
              value={stats.totalSent}
              prefix={<MessageOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Delivered"
              value={stats.totalDelivered}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Data Table */}
      <Table
        columns={columns}
        dataSource={broadcasts}
        rowKey="id"
        loading={loading}
        scroll={{ x: 1500, y: 500 }}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showTotal: (total) => `Total ${total} broadcasts`,
        }}
        bordered
      />
    </Card>
  );
};

export default BroadcastSummaryTable;
