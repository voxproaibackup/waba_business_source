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
  Dropdown,
  Modal,
  Form,
  Switch,
  Divider,
  Statistic,
  Progress,
  Tooltip,
  Upload,
  Popconfirm
} from 'antd';
import {
  FileImageOutlined,
  VideoCameraOutlined,
  AudioOutlined,
  FileTextOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  FilterOutlined,
  DownloadOutlined,
  MoreOutlined,
  EyeOutlined,
  CloudUploadOutlined,
  FolderOpenOutlined,
  PushpinOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons';
import { MdPermMedia } from "react-icons/md";
import { FcDeleteDatabase } from "react-icons/fc";
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useColumnSearch } from '../../common/customTable/CustomPaginationTable';
import { pagination } from '../../common/customTable/helper';
import UniversalTable from '../../common/customTable/GlobalTable';
import AddTemplateMediaLibrary from './AddTemplateMediaLibrary';
import MediaPreview from './MediaPreview';
import showNotification from '../../common/SuccessSnac/Notification';
import dayjs from 'dayjs';
import WhatsAppAPI from '../../../services/api/whatsappAPI';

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
    color: #1f2937 !important;
    font-weight: 600 !important;
  }
`;

const FilterSection = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  border: 1px solid #e8e8e8;
`;

const ActionButton = styled(Button)`
  border-radius: 8px !important;
  font-weight: 500 !important;
  height: 40px !important;

  &.primary {
    background: #25D366 !important;
    border-color: #25D366 !important;

    &:hover {
      background: #1ea954 !important;
      border-color: #1ea954 !important;
    }
  }
`;

const MediaCard = styled.div`
  border: 1px solid #e8e8e8;
  border-radius: 12px;
  padding: 16px;
  background: white;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    border-color: #25D366;
    box-shadow: 0 4px 12px rgba(37, 211, 102, 0.15);
    transform: translateY(-2px);
  }
`;

const MediaTypeIcon = ({ type }) => {
  const iconStyle = { fontSize: '24px', marginBottom: '8px' };

  switch (type?.toLowerCase()) {
    case 'image':
      return <FileImageOutlined style={{ ...iconStyle, color: '#52c41a' }} />;
    case 'video':
      return <VideoCameraOutlined style={{ ...iconStyle, color: '#1890ff' }} />;
    case 'audio':
      return <AudioOutlined style={{ ...iconStyle, color: '#722ed1' }} />;
    case 'document':
      return <FileTextOutlined style={{ ...iconStyle, color: '#fa8c16' }} />;
    default:
      return <MdPermMedia style={{ ...iconStyle, color: '#8c8c8c' }} />;
  }
};

export default function ModernTemplateMediaLibrary() {
  const navigate = useNavigate();
  const { getColumnSearchProps } = useColumnSearch();

  // State management
  const [openModal, setOpenModal] = useState(false);
  const [tableParams, setTableParams] = useState({ pagination });
  const [total, setTotal] = useState("0");
  const [openmedia, setOpenMedia] = useState(false);
  const [formData, setFormData] = useState({ type: "all" });
  const [view, setView] = useState({ type: "", source: "" });
  const [viewMode, setViewMode] = useState('table');

  // Template Media specific state (replaces Redux)
  const [mediaList, setMediaList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Fetch template media from API
  const fetchTemplateMedia = async () => {
    try {
      setLoading(true);
      console.log('🔍 Fetching template media with type:', formData?.type);

      const response = await WhatsAppAPI.templateMedia.getAll({
        page: tableParams?.pagination?.current || 1,
        perPage: tableParams?.pagination?.pageSize || 10,
        type: formData?.type === 'all' ? null : formData?.type,
      });

      console.log('✅ Template media loaded:', response);

      if (response.success) {
        setMediaList(response.data || []);
        setTotal(response.pagination?.total || 0);
      }
    } catch (error) {
      console.error('❌ Error loading template media:', error);
      showNotification('error', 'Failed to load template media');
    } finally {
      setLoading(false);
    }
  };

  // Load template media on mount and when params change
  useEffect(() => {
    if (!deleteLoading) {
      fetchTemplateMedia();
    }
  }, [
    tableParams?.pagination?.current,
    tableParams?.pagination?.pageSize,
    formData?.type,
    deleteLoading,
  ]);

  const handleMouseEnter = (row) => {
    setOpenMedia(true);
    setView({
      type: row?.type,
      source: row?.link,
    });
  };

  const handleDeleteConfirm = async (data) => {
    try {
      setDeleteLoading(true);
      console.log('🗑️ Deleting template media:', data?.id);

      const response = await WhatsAppAPI.templateMedia.delete(data?.id);

      if (response.success) {
        showNotification({
          type: "success",
          message: "Success",
          description: "Template Media Deleted Successfully",
        });
        // Reload the list after successful deletion
        fetchTemplateMedia();
      }
    } catch (error) {
      console.error('❌ Error deleting template media:', error);
      showNotification({
        type: "error",
        message: "Error",
        description: error.response?.data?.message || "Failed to delete template media",
      });
    } finally {
      setDeleteLoading(false);
    }
  };

  // Preserve all existing columns definition
  const mediaColumns = [
    {
      title: "SlNO",
      dataIndex: "SLNO",
      width: 50,
      sorter: true,
      key: "1",
    },
    {
      title: "MediaId",
      dataIndex: "mediaId",
      sorter: true,
      width: 200,
      key: "2",
      ...getColumnSearchProps("mediaId"),
    },
    {
      title: "MediaType",
      dataIndex: "type",
      sorter: true,
      width: 150,
      key: "3",
      ...getColumnSearchProps("type"),
      render: (type) => (
        <Space>
          <MediaTypeIcon type={type} />
          <Text>{type}</Text>
        </Space>
      ),
    },
    {
      title: "Preview",
      dataIndex: "link",
      width: 120,
      key: "4",
      render: (link, record) => (
        <Avatar
          shape="square"
          size={60}
          src={record.type === 'image' ? link : null}
          icon={<MediaTypeIcon type={record.type} />}
          style={{ cursor: 'pointer' }}
          onClick={() => handleMouseEnter(record)}
        />
      ),
    },
    {
      title: "File Name",
      dataIndex: "fileName",
      sorter: true,
      width: 250,
      key: "5",
      ...getColumnSearchProps("fileName"),
      render: (fileName) => (
        <Tooltip title={fileName}>
          <Text ellipsis style={{ maxWidth: 200 }}>
            {fileName}
          </Text>
        </Tooltip>
      ),
    },
    {
      title: "Size",
      dataIndex: "size",
      sorter: true,
      width: 100,
      key: "6",
      render: (size) => <Text>{size}</Text>,
    },
    {
      title: "Upload Date",
      dataIndex: "createdAt",
      sorter: true,
      width: 150,
      key: "7",
      render: (date) => (
        <Text>{dayjs(date).format('MMM DD, YYYY')}</Text>
      ),
    },
    {
      title: "Actions",
      dataIndex: "actions",
      width: 100,
      key: "8",
      render: (text, record) => (
        <Space>
          <Tooltip title="View">
            <Button
              type="text"
              icon={<EyeOutlined />}
              onClick={() => handleMouseEnter(record)}
              style={{ color: '#1890ff' }}
            />
          </Tooltip>
          <Tooltip title="Download">
            <Button
              type="text"
              icon={<DownloadOutlined />}
              onClick={() => window.open(record.link, '_blank')}
              style={{ color: '#52c41a' }}
            />
          </Tooltip>
          <Popconfirm
            title="Delete Media"
            description="Are you sure you want to delete this media file?"
            onConfirm={() => handleDeleteConfirm(record)}
            okText="Yes"
            cancelText="No"
            icon={<ExclamationCircleOutlined style={{ color: 'red' }} />}
          >
            <Tooltip title="Delete">
              <Button
                type="text"
                icon={<DeleteOutlined />}
                loading={deleteLoading}
                style={{ color: '#ff4d4f' }}
              />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // Statistics for the header cards
  const mediaStats = {
    total: parseInt(total) || 0,
    images: mediaList?.filter(item => item.type === 'image')?.length || 0,
    videos: mediaList?.filter(item => item.type === 'video')?.length || 0,
    documents: mediaList?.filter(item => item.type === 'document')?.length || 0,
  };

  const tabItems = [
    {
      key: 'all',
      label: (
        <Space>
          <MdPermMedia />
          All Media
        </Space>
      ),
      children: (
        <StyledCard>
          <UniversalTable
            columns={mediaColumns}
            dataSource={mediaList || []}
            pagination={{
              current: tableParams.pagination?.current,
              pageSize: tableParams.pagination?.pageSize,
              total: parseInt(total) || 0,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} items`,
            }}
            loading={loading}
            onChange={(pagination, filters, sorter) => {
              setTableParams({
                pagination,
                filters,
                ...sorter,
              });
            }}
            scroll={{ x: 1200 }}
            rowKey="id"
          />
        </StyledCard>
      ),
    },
    {
      key: 'images',
      label: (
        <Space>
          <FileImageOutlined />
          Images
        </Space>
      ),
      children: (
        <StyledCard>
          <UniversalTable
            columns={mediaColumns}
            dataSource={mediaList?.filter(item => item.type === 'image') || []}
            pagination={{
              current: tableParams.pagination?.current,
              pageSize: tableParams.pagination?.pageSize,
              total: mediaStats.images,
              showSizeChanger: true,
              showQuickJumper: true,
            }}
            loading={loading}
            onChange={(pagination, filters, sorter) => {
              setTableParams({
                pagination,
                filters,
                ...sorter,
              });
            }}
            scroll={{ x: 1200 }}
            rowKey="id"
          />
        </StyledCard>
      ),
    },
    {
      key: 'videos',
      label: (
        <Space>
          <VideoCameraOutlined />
          Videos
        </Space>
      ),
      children: (
        <StyledCard>
          <UniversalTable
            columns={mediaColumns}
            dataSource={mediaList?.filter(item => item.type === 'video') || []}
            pagination={{
              current: tableParams.pagination?.current,
              pageSize: tableParams.pagination?.pageSize,
              total: mediaStats.videos,
              showSizeChanger: true,
              showQuickJumper: true,
            }}
            loading={loading}
            onChange={(pagination, filters, sorter) => {
              setTableParams({
                pagination,
                filters,
                ...sorter,
              });
            }}
            scroll={{ x: 1200 }}
            rowKey="id"
          />
        </StyledCard>
      ),
    },
    {
      key: 'documents',
      label: (
        <Space>
          <FileTextOutlined />
          Documents
        </Space>
      ),
      children: (
        <StyledCard>
          <UniversalTable
            columns={mediaColumns}
            dataSource={mediaList?.filter(item => item.type === 'document') || []}
            pagination={{
              current: tableParams.pagination?.current,
              pageSize: tableParams.pagination?.pageSize,
              total: mediaStats.documents,
              showSizeChanger: true,
              showQuickJumper: true,
            }}
            loading={loading}
            onChange={(pagination, filters, sorter) => {
              setTableParams({
                pagination,
                filters,
                ...sorter,
              });
            }}
            scroll={{ x: 1200 }}
            rowKey="id"
          />
        </StyledCard>
      ),
    },
  ];

  return (
    <ModernContainer>
      {/* Header Section with Statistics */}
      <HeaderSection>
        <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
          <Col>
            <Space direction="vertical" size={0}>
              <Title level={2} style={{ margin: 0, color: '#2c3e50' }}>
                <MdPermMedia style={{ marginRight: 12, color: '#25D366' }} />
                Template Media Library
              </Title>
              <Text type="secondary" style={{ fontSize: 16 }}>
                Manage media files for WhatsApp templates (images, videos, documents for template creation)
              </Text>
            </Space>
          </Col>
          <Col>
            <Space>
              <ActionButton
                type="primary"
                className="primary"
                icon={<PlusOutlined />}
                size="large"
                onClick={() => setOpenModal(true)}
              >
                Upload Media
              </ActionButton>
            </Space>
          </Col>
        </Row>

        {/* Statistics Cards */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <MetricCard>
              <Statistic
                title="Total Files"
                value={mediaStats.total}
                prefix={<MdPermMedia style={{ color: '#25D366' }} />}
                valueStyle={{ color: '#25D366' }}
              />
            </MetricCard>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <MetricCard>
              <Statistic
                title="Images"
                value={mediaStats.images}
                prefix={<FileImageOutlined style={{ color: '#52c41a' }} />}
                valueStyle={{ color: '#52c41a' }}
              />
            </MetricCard>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <MetricCard>
              <Statistic
                title="Videos"
                value={mediaStats.videos}
                prefix={<VideoCameraOutlined style={{ color: '#1890ff' }} />}
                valueStyle={{ color: '#1890ff' }}
              />
            </MetricCard>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <MetricCard>
              <Statistic
                title="Documents"
                value={mediaStats.documents}
                prefix={<FileTextOutlined style={{ color: '#fa8c16' }} />}
                valueStyle={{ color: '#fa8c16' }}
              />
            </MetricCard>
          </Col>
        </Row>
      </HeaderSection>

      {/* Filter Section */}
      <FilterSection>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={8} md={6}>
            <Input
              placeholder="Search media files..."
              prefix={<SearchOutlined />}
              allowClear
              style={{ borderRadius: 8 }}
            />
          </Col>
          <Col xs={24} sm={8} md={6}>
            <Select
              placeholder="Filter by type"
              style={{ width: '100%', borderRadius: 8 }}
              allowClear
              value={formData.type}
              onChange={(value) => setFormData({ ...formData, type: value || 'all' })}
            >
              <Option value="all">All Types</Option>
              <Option value="image">Images</Option>
              <Option value="video">Videos</Option>
              <Option value="audio">Audio</Option>
              <Option value="document">Documents</Option>
            </Select>
          </Col>
          <Col xs={24} sm={8} md={6}>
            <RangePicker style={{ width: '100%', borderRadius: 8 }} />
          </Col>
          <Col xs={24} sm={24} md={6}>
            <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
              <Button icon={<FilterOutlined />} style={{ borderRadius: 8 }}>
                More Filters
              </Button>
              <Button icon={<DownloadOutlined />} style={{ borderRadius: 8 }}>
                Export
              </Button>
            </Space>
          </Col>
        </Row>
      </FilterSection>

      {/* Main Content Tabs */}
      <StyledCard>
        <Tabs
          activeKey={
            formData.type === 'all' ? 'all' :
            formData.type === 'image' ? 'images' :
            formData.type === 'video' ? 'videos' :
            formData.type === 'document' ? 'documents' :
            'all'
          }
          items={tabItems}
          size="large"
          style={{ minHeight: 400 }}
          onChange={(key) => {
            const typeMap = {
              'all': 'all',
              'images': 'image',
              'videos': 'video',
              'documents': 'document'
            };
            const newType = typeMap[key] || 'all';
            console.log('🔍 Tab changed to:', key, '→ API type:', newType);
            setFormData({ ...formData, type: newType });
          }}
        />
      </StyledCard>

      {/* Upload Modal */}
      <Modal
        open={openModal}
        onCancel={() => setOpenModal(false)}
        footer={null}
        width={800}
        title="Upload Media"
      >
        <AddTemplateMediaLibrary
          close={() => setOpenModal(false)}
          onUploadSuccess={() => {
            console.log('🔄 Refreshing template media list after upload...');
            fetchTemplateMedia();
          }}
        />
      </Modal>

      <MediaPreview
        open={openmedia}
        setOpen={setOpenMedia}
        view={view}
      />
    </ModernContainer>
  );
}