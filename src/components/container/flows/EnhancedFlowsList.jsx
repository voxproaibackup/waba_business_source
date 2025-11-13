import React, { useEffect, useState } from "react";
import {
  List as AntdList,
  Card,
  Row,
  Col,
  Typography,
  Button,
  Flex,
  Input,
  Space,
  Radio,
  Dropdown,
  Menu,
  Tag,
  Avatar,
  Badge,
  Tooltip,
  Modal,
  message,
  Select,
  DatePicker,
  Statistic,
  Progress,
} from "antd";
import {
  FaEye,
  FaPlay,
  FaStop,
  FaEdit,
  FaTrash,
  FaChartLine,
  FaCopy,
  FaDownload,
} from "react-icons/fa";
import {
  MdOutlinePublish,
  MdAutoDelete,
  MdPreview,
} from "react-icons/md";
import {
  EditFilled,
  DeleteOutlined,
  EyeOutlined,
  PlayCircleOutlined,
  BarChartOutlined,
  CopyOutlined,
  DownloadOutlined,
  ExportOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  startGetFlowList,
  startPublishFlowDetails,
  startDeleteFlow,
  startTestFlow,
  startGetFlowCategories,
  startGetFlowAnalytics,
} from "../../../actions/whatsApp/Flows";
import { GlobalGreenRadioGroup } from "../../common/styles/GlobalStyles";
import styled from "styled-components";

const { Search } = Input;
const { Title, Text } = Typography;
const { Option } = Select;
const { RangePicker } = DatePicker;

// Styled Components
const FlowCard = styled(Card)`
  transition: all 0.3s ease;
  border-radius: 12px;
  overflow: hidden;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }

  .ant-card-body {
    padding: 16px;
  }
`;

const StatusBadge = styled(Badge)`
  .ant-badge-status-dot {
    width: 10px;
    height: 10px;
  }
`;

const CategoryTag = styled(Tag)`
  border-radius: 16px;
  padding: 2px 8px;
  font-size: 11px;
  font-weight: 500;
`;

const ActionButton = styled(Button)`
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

const FlowMetrics = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 8px;

  .metric {
    font-size: 11px;
    color: #666;
  }
`;

const EnhancedFlowsList = ({ setSlectedFlow }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [selectedFlowId, setSelectedFlowId] = useState(null);
  const [previewModal, setPreviewModal] = useState(false);
  const [testModal, setTestModal] = useState(false);
  const [analyticsModal, setAnalyticsModal] = useState(false);
  const [selectedFlow, setSelectedFlow] = useState(null);

  const [filters, setFilters] = useState({
    status: "all",
    category: "all",
    searchQuery: "",
    dateRange: null,
  });

  const {
    getList,
    getLoad,
    publishLoad,
    deleteLoad,
    testLoad,
    categories,
    analytics,
    testResults,
    error
  } = useSelector((state) => state.Flows);

  const data = getList?.data || [];

  // FIXED: Issue #23 - Removed duplicate fetch, single useEffect for initial load
  useEffect(() => {
    console.log('✅ EnhancedFlowsList: Component mounted, loading flows');
    dispatch(startGetFlowList(filters));
    dispatch(startGetFlowCategories());
  }, []);

  // Reload when filters change (but not on mount)
  useEffect(() => {
    // Skip if this is the initial render (filters are default)
    if (filters.status !== 'all' || filters.category !== 'all') {
      console.log('🔄 EnhancedFlowsList: Filters changed, reloading flows...', filters);
      dispatch(startGetFlowList(filters));
    }
  }, [filters.status, filters.category]);

  useEffect(() => {
    if (error) {
      message.error(error);
    }
  }, [error]);

  const handleSelectFlow = (flow) => {
    setSlectedFlow(flow.id);
    setSelectedFlowId(flow.id);
    setSelectedFlow(flow);
  };

  const handlePublish = async (flowId) => {
    try {
      await dispatch(startPublishFlowDetails(flowId)).unwrap();
      message.success("Flow published successfully!");
      dispatch(startGetFlowList(filters));
    } catch (error) {
      message.error("Failed to publish flow");
    }
  };

  const handleDelete = async (flowId) => {
    Modal.confirm({
      title: 'Delete Flow',
      content: 'Are you sure you want to delete this flow? This action cannot be undone.',
      okText: 'Delete',
      okType: 'danger',
      onOk: async () => {
        try {
          await dispatch(startDeleteFlow(flowId)).unwrap();
          message.success("Flow deleted successfully!");
          setSelectedFlowId(null);
          setSlectedFlow(null);
        } catch (error) {
          message.error("Failed to delete flow");
        }
      },
    });
  };

  const handleTest = async (flow) => {
    setSelectedFlow(flow);
    setTestModal(true);
  };

  const handleViewAnalytics = async (flow) => {
    setSelectedFlow(flow);
    try {
      await dispatch(startGetFlowAnalytics({
        flowId: flow.id,
        dateRange: filters.dateRange
      })).unwrap();
      setAnalyticsModal(true);
    } catch (error) {
      message.error("Failed to load analytics");
    }
  };

  // FIXED: Issue #24-25 - Added missing handleDeprecate function
  const handleDeprecate = async (flowId) => {
    Modal.confirm({
      title: 'Deprecate Flow',
      content: 'Are you sure you want to deprecate this flow? Users will no longer be able to access it.',
      okText: 'Deprecate',
      okType: 'danger',
      onOk: async () => {
        try {
          // Update flow status to DEPRECATED
          await dispatch(startPublishFlowDetails({
            id: flowId,
            status: 'DEPRECATED'
          })).unwrap();
          message.success("Flow deprecated successfully!");
          dispatch(startGetFlowList(filters));
        } catch (error) {
          console.error('Error deprecating flow:', error);
          message.error("Failed to deprecate flow");
        }
      },
    });
  };

  const getStatusColor = (status) => {
    switch (status?.toUpperCase()) {
      case 'PUBLISHED': return '#52c41a';
      case 'DRAFT': return '#faad14';
      case 'DEPRECATED': return '#ff4d4f';
      default: return '#d9d9d9';
    }
  };

  const getStatusText = (status) => {
    switch (status?.toUpperCase()) {
      case 'PUBLISHED': return 'Published';
      case 'DRAFT': return 'Draft';
      case 'DEPRECATED': return 'Deprecated';
      default: return 'Unknown';
    }
  };

  const filteredData = data.filter((flow) => {
    const matchesStatus = filters.status === "all" || flow.status === filters.status;
    const matchesCategory = filters.category === "all" ||
      (Array.isArray(flow.categories) && flow.categories.includes(filters.category));
    const matchesSearch = !filters.searchQuery ||
      flow.flow_name?.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      flow.name?.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      (Array.isArray(flow.categories) &&
       flow.categories.some(cat => cat?.toLowerCase().includes(filters.searchQuery.toLowerCase())));
    return matchesStatus && matchesCategory && matchesSearch;
  });

  const radioItems = [
    { value: "all", label: "ALL" },
    { value: "PUBLISHED", label: "PUBLISHED" },
    { value: "DRAFT", label: "DRAFT" },
    { value: "DEPRECATED", label: "DEPRECATED" },
  ];

  const getActionMenu = (flow) => (
    <Menu style={{ minWidth: 180, borderRadius: 8 }}>
      <Menu.Item
        key="edit"
        icon={<EditFilled style={{ color: "#1890ff" }} />}
        onClick={() => navigate(`/screens/${flow.id}`)}
      >
        <Text type="secondary">Edit</Text>
      </Menu.Item>

      {flow.status?.toUpperCase() === "PUBLISHED" ? (
        <Menu.Item
          key="deprecate"
          icon={<MdAutoDelete style={{ color: "#ff4d4f" }} />}
          onClick={() => handleDeprecate(flow.id)}
        >
          <Text type="secondary">Deprecate</Text>
        </Menu.Item>
      ) : (
        <Menu.Item
          key="publish"
          icon={<MdOutlinePublish style={{ color: "#52c41a" }} />}
          onClick={() => handlePublish(flow.id)}
          disabled={publishLoad}
        >
          <Text type="secondary">Publish</Text>
        </Menu.Item>
      )}

      <Menu.Divider />

      <Menu.Item
        key="preview"
        icon={<EyeOutlined style={{ color: "#722ed1" }} />}
        onClick={() => setPreviewModal(true)}
      >
        <Text type="secondary">Preview</Text>
      </Menu.Item>

      <Menu.Item
        key="test"
        icon={<PlayCircleOutlined style={{ color: "#13c2c2" }} />}
        onClick={() => handleTest(flow)}
      >
        <Text type="secondary">Test Flow</Text>
      </Menu.Item>

      <Menu.Item
        key="analytics"
        icon={<BarChartOutlined style={{ color: "#fa8c16" }} />}
        onClick={() => handleViewAnalytics(flow)}
      >
        <Text type="secondary">Analytics</Text>
      </Menu.Item>

      <Menu.Item
        key="duplicate"
        icon={<CopyOutlined style={{ color: "#1890ff" }} />}
      >
        <Text type="secondary">Duplicate</Text>
      </Menu.Item>

      <Menu.Item
        key="export"
        icon={<DownloadOutlined style={{ color: "#52c41a" }} />}
      >
        <Text type="secondary">Export</Text>
      </Menu.Item>

      <Menu.Divider />

      <Menu.Item
        key="delete"
        icon={<DeleteOutlined style={{ color: "#ff4d4f" }} />}
        onClick={() => handleDelete(flow.id)}
        disabled={deleteLoad}
      >
        <Text type="danger">Delete</Text>
      </Menu.Item>
    </Menu>
  );

  return (
    <>
      {/* Header with Filters */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-lg mb-4">
        <Flex justify="space-between" align="center" className="mb-3">
          <Title level={3} className="!text-white !m-0 flex items-center">
            🌊 WhatsApp Flows Dashboard
          </Title>
          <Badge count={filteredData.length} showZero color="#52c41a">
            <Button type="primary" ghost>
              Total Flows
            </Button>
          </Badge>
        </Flex>

        <Row gutter={[16, 16]} align="middle">
          <Col flex="auto">
            <Search
              placeholder="Search flows by name or category..."
              value={filters.searchQuery}
              onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
              style={{ borderRadius: 20 }}
              size="large"
            />
          </Col>

          <Col>
            <Select
              style={{ width: 140 }}
              value={filters.category}
              onChange={(value) => setFilters({ ...filters, category: value })}
              size="large"
            >
              <Option value="all">All Categories</Option>
              {categories.map(cat => (
                <Option key={cat.id} value={cat.name}>{cat.name}</Option>
              ))}
            </Select>
          </Col>
        </Row>

        <Flex justify="center" className="mt-3">
          <GlobalGreenRadioGroup
            value={filters.status}
            options={radioItems}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            size="large"
          />
        </Flex>
      </div>

      {/* Flow Statistics */}
      <Row gutter={[16, 16]} className="mb-4">
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Flows"
              value={data.length}
              prefix={<FaChartLine />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Published"
              value={data.filter(f => f.status === 'PUBLISHED').length}
              prefix={<MdOutlinePublish />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Drafts"
              value={data.filter(f => f.status === 'DRAFT').length}
              prefix={<FaEdit />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Deprecated"
              value={data.filter(f => f.status === 'DEPRECATED').length}
              prefix={<FaTrash />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Flows List */}
      <Row justify="center">
        <Col span={24}>
          <AntdList
            grid={{ gutter: 16, xs: 1, sm: 2, md: 3, lg: 4, xl: 4, xxl: 5 }}
            loading={getLoad}
            dataSource={filteredData}
            pagination={{
              pageSize: 12,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} flows`,
            }}
            renderItem={(flow) => (
              <AntdList.Item>
                <FlowCard
                  hoverable
                  onClick={() => handleSelectFlow(flow)}
                  className={selectedFlowId === flow.id ? 'border-primary shadow-lg' : ''}
                  actions={[
                    <Dropdown
                      overlay={getActionMenu(flow)}
                      trigger={['click']}
                      placement="bottomRight"
                    >
                      <ActionButton
                        type="text"
                        icon={<FaEye />}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </Dropdown>
                  ]}
                >
                  <Card.Meta
                    avatar={
                      <StatusBadge
                        status="processing"
                        color={getStatusColor(flow.status)}
                      />
                    }
                    title={
                      <Flex justify="space-between" align="center">
                        <Text strong ellipsis style={{ maxWidth: 150 }}>
                          {flow.flow_name || flow.name || 'Untitled Flow'}
                        </Text>
                        <Tag color={getStatusColor(flow.status)} size="small">
                          {getStatusText(flow.status)}
                        </Tag>
                      </Flex>
                    }
                    description={
                      <div>
                        <Text type="secondary" ellipsis>
                          ID: {flow.id}
                        </Text>

                        {/* Categories */}
                        <div className="mt-2">
                          {Array.isArray(flow.categories) ?
                            flow.categories.slice(0, 2).map((category, index) => (
                              <CategoryTag key={index} color="blue" size="small">
                                {category}
                              </CategoryTag>
                            )) :
                            <CategoryTag color="blue" size="small">
                              {flow.categories}
                            </CategoryTag>
                          }
                          {Array.isArray(flow.categories) && flow.categories.length > 2 && (
                            <CategoryTag color="default" size="small">
                              +{flow.categories.length - 2} more
                            </CategoryTag>
                          )}
                        </div>

                        {/* Flow Metrics */}
                        <FlowMetrics>
                          <Tooltip title="Completion Rate">
                            <div className="metric">
                              📊 {flow.metrics?.completion_rate || flow.completionRate || 0}%
                            </div>
                          </Tooltip>
                          <Tooltip title="Total Interactions">
                            <div className="metric">
                              👥 {flow.metrics?.total_interactions || flow.totalInteractions || 0}
                            </div>
                          </Tooltip>
                          <Tooltip title="Avg Response Time">
                            <div className="metric">
                              ⏱️ {flow.metrics?.avg_response_time || flow.avgResponseTime || 0}s
                            </div>
                          </Tooltip>
                        </FlowMetrics>
                      </div>
                    }
                  />
                </FlowCard>
              </AntdList.Item>
            )}
          />
        </Col>
      </Row>

      {/* Test Flow Modal */}
      <Modal
        title={
          <Flex align="center" gap={8}>
            <PlayCircleOutlined style={{ color: '#13c2c2' }} />
            Test Flow: {selectedFlow?.name}
          </Flex>
        }
        open={testModal}
        onCancel={() => setTestModal(false)}
        width={600}
        footer={[
          <Button key="cancel" onClick={() => setTestModal(false)}>
            Cancel
          </Button>,
          <Button
            key="test"
            type="primary"
            loading={testLoad}
            onClick={() => {
              dispatch(startTestFlow({
                flowId: selectedFlow?.id,
                testData: { message: "Test message" }
              }));
            }}
          >
            Run Test
          </Button>,
        ]}
      >
        <div className="p-4">
          <Text>Send a test message through this flow to verify its functionality.</Text>
          <Input.TextArea
            rows={4}
            placeholder="Enter test message..."
            className="mt-3"
          />

          {testResults && (
            <div className="mt-4 p-3 bg-gray-50 rounded">
              <Text strong>Test Results:</Text>
              <pre className="mt-2 text-sm">
                {JSON.stringify(testResults, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </Modal>

      {/* Analytics Modal */}
      <Modal
        title={
          <Flex align="center" gap={8}>
            <BarChartOutlined style={{ color: '#fa8c16' }} />
            Flow Analytics: {selectedFlow?.name}
          </Flex>
        }
        open={analyticsModal}
        onCancel={() => setAnalyticsModal(false)}
        width={800}
        footer={null}
      >
        <div className="p-4">
          <Row gutter={[16, 16]}>
            <Col span={8}>
              <Card>
                <Statistic
                  title="Total Interactions"
                  value={analytics?.totalInteractions || 0}
                  prefix={<FaChartLine />}
                />
              </Card>
            </Col>
            <Col span={8}>
              <Card>
                <Statistic
                  title="Completion Rate"
                  value={analytics?.completionRate || 0}
                  suffix="%"
                  precision={1}
                />
                <Progress
                  percent={analytics?.completionRate || 0}
                  size="small"
                  strokeColor="#52c41a"
                />
              </Card>
            </Col>
            <Col span={8}>
              <Card>
                <Statistic
                  title="Avg Response Time"
                  value={analytics?.avgResponseTime || 0}
                  suffix="s"
                  precision={1}
                />
              </Card>
            </Col>
          </Row>

          <div className="mt-4">
            <Title level={5}>Performance Trends</Title>
            <div className="h-48 bg-gray-50 rounded flex items-center justify-center">
              <Text type="secondary">Chart visualization would go here</Text>
            </div>
          </div>
        </div>
      </Modal>

      {/* Preview Modal */}
      <Modal
        title={`Preview: ${selectedFlow?.name}`}
        open={previewModal}
        onCancel={() => setPreviewModal(false)}
        width={400}
        footer={null}
      >
        <div className="flow-preview p-4">
          <div className="phone-mockup mx-auto" style={{ maxWidth: 300 }}>
            <div className="bg-gray-100 rounded-lg p-4 h-96">
              <Text type="secondary">
                Flow preview would render here showing the actual WhatsApp flow interface
              </Text>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default EnhancedFlowsList;