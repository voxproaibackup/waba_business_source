import React, { useState, useEffect } from 'react';
import {
  Card,
  Button,
  Table,
  Modal,
  Form,
  Input,
  Select,
  Tag,
  Space,
  Typography,
  Row,
  Col,
  Tabs,
  Switch,
  Divider,
  Alert,
  List,
  Avatar,
  Badge,
  Tooltip,
  Dropdown,
  Menu,
  message,
  Popconfirm,
  Transfer,
  Tree,
  Collapse,
  Timeline,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  SettingOutlined,
  MessageOutlined,
  BranchesOutlined,
  TemplateOutlined,
  UserOutlined,
  TeamOutlined,
  RobotOutlined,
  ThunderboltOutlined,
  KeyOutlined,
  CommentOutlined,
  SendOutlined,
  ArrowRightOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined,
  FileTextOutlined,
  LinkOutlined,
  BulbOutlined,
  FilterOutlined,
  SearchOutlined,
  SortAscendingOutlined,
  PhoneOutlined, // ADD: for WABA phone number icon
} from '@ant-design/icons';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import WhatsAppAPI from '../../../services/api/whatsappAPI';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;
const { Option } = Select;
const { TabPane } = Tabs;
const { Panel } = Collapse;

// Styled Components
const IntentContainer = styled.div`
  padding: 24px;
  background: #f8fafc;
  min-height: 100vh;
`;

const HeaderSection = styled(Card)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 16px;
  margin-bottom: 24px;
  overflow: hidden;

  .ant-card-body {
    padding: 32px;
  }

  .header-content {
    color: white;
    text-align: center;
  }

  .header-title {
    color: white;
    font-size: 28px;
    font-weight: bold;
    margin-bottom: 8px;
  }

  .header-subtitle {
    color: rgba(255, 255, 255, 0.9);
    font-size: 16px;
  }
`;

const IntentCard = styled(Card)`
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;
  margin-bottom: 16px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  }

  .intent-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }

  .intent-name {
    font-size: 18px;
    font-weight: 600;
    color: #1e293b;
  }

  .intent-description {
    color: #64748b;
    margin-bottom: 16px;
  }

  .keyword-tags {
    margin-bottom: 16px;
  }

  .routing-info {
    background: #f8fafc;
    padding: 12px;
    border-radius: 8px;
    margin-bottom: 16px;
  }

  .reply-preview {
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 12px;
    background: white;
    margin-bottom: 8px;
  }
`;

const ModalForm = styled(Modal)`
  .ant-modal-content {
    border-radius: 16px;
    overflow: hidden;
  }

  .ant-modal-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    padding: 24px 32px;

    .ant-modal-title {
      color: white;
      font-size: 20px;
      font-weight: 600;
    }
  }

  .ant-modal-close-x {
    color: white;
    font-size: 18px;
  }

  .ant-modal-body {
    padding: 32px;
  }
`;

const IntentManagement = () => {
  const dispatch = useDispatch();

  // State management
  const [intents, setIntents] = useState([]);
  const [selectedIntent, setSelectedIntent] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('create'); // 'create', 'edit', 'view'
  const [form] = Form.useForm();
  const [keywords, setKeywords] = useState([]);
  const [replies, setReplies] = useState([]);
  const [routing, setRouting] = useState(null);
  const [wabaAccounts, setWabaAccounts] = useState([]); // ADD: WABA accounts dropdown

  // Redux selectors
  const templateLibrary = useSelector(state => state.TemplateLibrary?.templates) || [];
  const teams = useSelector(state => state.Teams?.teams) || [];
  const agents = useSelector(state => state.Agents?.agents) || [];
  const flows = useSelector(state => state.Flows?.flows) || [];
  const bots = useSelector(state => state.BotActions?.bots) || [];

  // Fetch intents from API
  const [loading, setLoading] = useState(false);

  const fetchIntents = async () => {
    try {
      setLoading(true);
      console.log('🔍 Fetching intents from API...');
      const response = await WhatsAppAPI.intents.getAll({ page: 1, limit: 100 });
      console.log('📥 API Response:', response);

      if (response.success) {
        console.log('✅ Intents data:', response.data);
        console.log('📊 Number of intents:', response.data?.length);
        setIntents(response.data || []);
      } else {
        console.error('❌ API returned success=false:', response);
        message.error('Failed to load intents');
      }
    } catch (error) {
      console.error('💥 Error fetching intents:', error);
      console.error('Error details:', error.response?.data || error.message);
      message.error('Failed to load intents');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIntents();
  }, []);

  // ADD: Fetch WABA accounts for dropdown
  useEffect(() => {
    const fetchWabaAccounts = async () => {
      try {
        const response = await WhatsAppAPI.get('/waba-accounts');
        if (response.data.success) {
          setWabaAccounts(response.data.data || []);
        }
      } catch (error) {
        console.error('Error fetching WABA accounts:', error);
      }
    };
    fetchWabaAccounts();
  }, []);

  // Handler functions
  const handleCreateIntent = () => {
    setModalType('create');
    setSelectedIntent(null);
    setKeywords([]);
    setReplies([]);
    setRouting(null);
    form.resetFields();
    setModalOpen(true);
  };

  const handleEditIntent = async (intent) => {
    try {
      setLoading(true);

      // Fetch full intent details from API
      const response = await WhatsAppAPI.intents.getById(intent.intent_id || intent.id);

      if (response.success) {
        const fullIntent = response.data;

        setModalType('edit');
        setSelectedIntent(fullIntent);

        // Extract keywords as array of strings for the form
        const keywordStrings = fullIntent.keywords?.map(k => k.keyword) || [];
        setKeywords(keywordStrings);

        // Extract replies with content strings for display
        const replyObjects = fullIntent.replies || [];
        setReplies(replyObjects);

        setRouting(fullIntent.routing || null);

        form.setFieldsValue({
          name: fullIntent.name,
          description: fullIntent.description,
          priority: fullIntent.priority || 100,
          is_active: fullIntent.is_active === 1,
          waba_account_id: fullIntent.waba_account_id, // ADD: WABA phone number selection
        });

        setModalOpen(true);
      } else {
        message.error('Failed to load intent details');
      }
    } catch (error) {
      console.error('Error fetching intent for edit:', error);
      message.error('Failed to load intent for editing');
    } finally {
      setLoading(false);
    }
  };

  const handleViewIntent = (intent) => {
    setSelectedIntent(intent);
    setModalType('view');
    setModalOpen(true);
  };

  const handleSaveIntent = async (values) => {
    try {
      setLoading(true);
      console.log('💾 Saving intent with values:', values);
      console.log('📝 Keywords:', keywords);
      console.log('💬 Replies:', replies);
      console.log('🔀 Routing:', routing);

      const intentData = {
        name: values.name,
        description: values.description,
        waba_account_id: values.waba_account_id, // ADD: WABA phone number selection
        keywords: keywords,
        replies: replies.map((reply) => ({
          type: reply.type || 'text',
          content: reply.content || reply,
          delay: reply.delay || 0
        })),
        priority: values.priority || 100,
        is_active: values.is_active ? 1 : 0,
        routing: routing
      };

      console.log('📦 Intent data to send:', intentData);

      let response;
      if (modalType === 'create') {
        // Create new intent
        console.log('➕ Creating new intent...');
        response = await WhatsAppAPI.intents.create(intentData);
        console.log('📥 Create response:', response);
        if (response.success) {
          message.success('Intent created successfully');
          fetchIntents(); // Reload the list
        } else {
          console.error('❌ Create failed:', response);
          message.error('Failed to create intent');
        }
      } else {
        // Update existing intent
        console.log('✏️ Updating intent ID:', selectedIntent.id);
        response = await WhatsAppAPI.intents.update(selectedIntent.id, intentData);
        console.log('📥 Update response:', response);
        if (response.success) {
          message.success('Intent updated successfully');
          fetchIntents(); // Reload the list
        } else {
          console.error('❌ Update failed:', response);
          message.error('Failed to update intent');
        }
      }

      setModalOpen(false);
      form.resetFields();
      setKeywords([]);
      setReplies([]);
      setRouting(null);
    } catch (error) {
      message.error('Failed to save intent');
      console.error('💥 Save intent error:', error);
      console.error('Error details:', error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteIntent = async (intentId) => {
    try {
      setLoading(true);
      const response = await WhatsAppAPI.intents.delete(intentId);

      if (response.success) {
        message.success('Intent deleted successfully');
        fetchIntents(); // Reload the list
      } else {
        message.error('Failed to delete intent');
      }
    } catch (error) {
      console.error('Error deleting intent:', error);
      message.error('Failed to delete intent');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleIntent = (intentId) => {
    setIntents(intents.map(intent =>
      intent.id === intentId
        ? { ...intent, is_active: !intent.is_active }
        : intent
    ));
    message.success('Intent status updated');
  };

  const addKeyword = (keyword) => {
    if (keyword && !keywords.includes(keyword)) {
      setKeywords([...keywords, keyword]);
    }
  };

  const removeKeyword = (keyword) => {
    setKeywords(keywords.filter(k => k !== keyword));
  };

  const addReply = () => {
    setReplies([...replies, { type: 'text', content: '', delay: 0 }]);
  };

  const updateReply = (index, field, value) => {
    const updatedReplies = [...replies];
    updatedReplies[index][field] = value;
    setReplies(updatedReplies);
  };

  const removeReply = (index) => {
    setReplies(replies.filter((_, i) => i !== index));
  };

  // Table columns
  const columns = [
    {
      title: 'Intent',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div>
          <div style={{ fontWeight: 600, marginBottom: '4px' }}>{text}</div>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            {record.description}
          </Text>
        </div>
      ),
    },
    {
      title: 'Keywords',
      dataIndex: 'keywords',
      key: 'keywords',
      render: (keywords) => (
        <div>
          {keywords.slice(0, 2).map(keyword => (
            <Tag key={keyword} size="small" style={{ marginBottom: '2px' }}>
              {keyword}
            </Tag>
          ))}
          {keywords.length > 2 && (
            <Tag size="small" color="blue">+{keywords.length - 2}</Tag>
          )}
        </div>
      ),
    },
    {
      title: 'Routing',
      dataIndex: 'routing',
      key: 'routing',
      render: (routing) => {
        if (!routing) return <Text type="secondary">No routing</Text>;

        const icons = {
          team: <TeamOutlined />,
          agent: <UserOutlined />,
          bot: <RobotOutlined />,
          flow: <BranchesOutlined />,
        };

        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {icons[routing.type]}
            <Text>{routing.type}</Text>
          </div>
        );
      },
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority) => (
        <Tag color={priority >= 100 ? 'red' : priority >= 50 ? 'orange' : 'green'}>
          {priority}
        </Tag>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'is_active',
      key: 'is_active',
      render: (is_active) => (
        <Badge
          status={is_active ? 'success' : 'default'}
          text={is_active ? 'Active' : 'Inactive'}
        />
      ),
    },
    {
      title: 'Performance',
      dataIndex: 'stats',
      key: 'stats',
      render: (stats) => (
        <div>
          <div style={{ fontSize: '12px' }}>
            <Text type="secondary">Matches: </Text>
            <Text strong>{stats.matched_count}</Text>
          </div>
          <div style={{ fontSize: '12px' }}>
            <Text type="secondary">Success: </Text>
            <Text strong>{stats.success_rate}%</Text>
          </div>
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 150,
      render: (_, record) => (
        <Space>
          <Tooltip title="View Details">
            <Button size="small" icon={<EyeOutlined />} onClick={() => handleViewIntent(record)} />
          </Tooltip>
          <Tooltip title="Edit Intent">
            <Button size="small" icon={<EditOutlined />} onClick={() => handleEditIntent(record)} />
          </Tooltip>
          <Dropdown
            overlay={
              <Menu>
                <Menu.Item
                  key="toggle"
                  icon={record.is_active ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
                  onClick={() => handleToggleIntent(record.id)}
                >
                  {record.is_active ? 'Deactivate' : 'Activate'}
                </Menu.Item>
                <Menu.Item
                  key="duplicate"
                  icon={<LinkOutlined />}
                >
                  Duplicate
                </Menu.Item>
                <Menu.Divider />
                <Menu.Item
                  key="delete"
                  icon={<DeleteOutlined />}
                  danger
                  onClick={() => {
                    Modal.confirm({
                      title: 'Delete Intent',
                      content: `Are you sure you want to delete "${record.name}"?`,
                      okText: 'Delete',
                      okType: 'danger',
                      onOk: () => handleDeleteIntent(record.id),
                    });
                  }}
                >
                  Delete
                </Menu.Item>
              </Menu>
            }
            trigger={['click']}
          >
            <Button size="small" icon={<SettingOutlined />} />
          </Dropdown>
        </Space>
      ),
    },
  ];

  return (
    <IntentContainer>
      {/* Header Section */}
      <HeaderSection>
        <div className="header-content">
          <div className="header-title">
            <BulbOutlined style={{ marginRight: '16px' }} />
            Intent Management & Routing
          </div>
          <div className="header-subtitle">
            Configure intelligent intent recognition with template library integration and advanced routing
          </div>
        </div>
      </HeaderSection>

      {/* Main Content */}
      <Card>
        <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Title level={4} style={{ margin: 0 }}>Intent Configuration</Title>
          <Space>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleCreateIntent}
            >
              Create Intent
            </Button>
            <Button icon={<FilterOutlined />}>
              Filter
            </Button>
            <Button icon={<SortAscendingOutlined />}>
              Sort
            </Button>
          </Space>
        </div>

        <Table
          columns={columns}
          dataSource={intents}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} intents`,
          }}
        />
      </Card>

      {/* Intent Modal */}
      <ModalForm
        title={
          modalType === 'create' ? 'Create New Intent' :
          modalType === 'edit' ? 'Edit Intent' : 'Intent Details'
        }
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        footer={modalType === 'view' ? [
          <Button key="close" onClick={() => setModalOpen(false)}>
            Close
          </Button>
        ] : [
          <Button key="cancel" onClick={() => setModalOpen(false)}>
            Cancel
          </Button>,
          <Button key="save" type="primary" onClick={() => form.submit()}>
            {modalType === 'create' ? 'Create Intent' : 'Update Intent'}
          </Button>
        ]}
        width={800}
      >
        {modalType === 'view' ? (
          // View Mode
          <div>
            <Tabs defaultActiveKey="overview">
              <TabPane tab="Overview" key="overview">
                <div style={{ marginBottom: '24px' }}>
                  <Title level={5}>Intent Information</Title>
                  <Row gutter={16}>
                    <Col span={12}>
                      <p><strong>Name:</strong> {selectedIntent?.name}</p>
                      <p><strong>Description:</strong> {selectedIntent?.description}</p>
                      <p><strong>Priority:</strong> {selectedIntent?.priority}</p>
                    </Col>
                    <Col span={12}>
                      <p><strong>Status:</strong> <Badge status={selectedIntent?.is_active ? 'success' : 'default'} text={selectedIntent?.is_active ? 'Active' : 'Inactive'} /></p>
                      <p><strong>Matches:</strong> {selectedIntent?.stats?.matched_count}</p>
                      <p><strong>Success Rate:</strong> {selectedIntent?.stats?.success_rate}%</p>
                    </Col>
                  </Row>
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <Title level={5}>Keywords</Title>
                  <div>
                    {selectedIntent?.keywords?.map(keyword => (
                      <Tag key={keyword} color="blue" style={{ marginBottom: '4px' }}>
                        {keyword}
                      </Tag>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <Title level={5}>Routing Configuration</Title>
                  {selectedIntent?.routing ? (
                    <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '8px' }}>
                      <p><strong>Type:</strong> {selectedIntent.routing.type}</p>
                      <p><strong>Target:</strong> {selectedIntent.routing.target_id}</p>
                      {selectedIntent.routing.conditions?.length > 0 && (
                        <p><strong>Conditions:</strong> {selectedIntent.routing.conditions.join(', ')}</p>
                      )}
                    </div>
                  ) : (
                    <Alert message="No routing configured" type="info" />
                  )}
                </div>
              </TabPane>

              <TabPane tab="Replies" key="replies">
                <List
                  dataSource={selectedIntent?.replies || []}
                  renderItem={(reply, index) => (
                    <List.Item>
                      <Card size="small" style={{ width: '100%' }}>
                        <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center' }}>
                          <div style={{ flex: 1 }}>
                            <Tag color="blue">{reply.type}</Tag>
                            <div style={{ marginTop: '8px' }}>
                              {reply.type === 'text' && <Text>{reply.content}</Text>}
                              {reply.type === 'template' && <Text>Template: {reply.template_id}</Text>}
                            </div>
                          </div>
                          {reply.delay > 0 && (
                            <div style={{ textAlign: 'right' }}>
                              <Text type="secondary" style={{ fontSize: '12px' }}>
                                Delay: {reply.delay}s
                              </Text>
                            </div>
                          )}
                        </div>
                      </Card>
                    </List.Item>
                  )}
                />
              </TabPane>

              <TabPane tab="Analytics" key="analytics">
                <Row gutter={16}>
                  <Col span={8}>
                    <Card size="small">
                      <Statistic
                        title="Total Matches"
                        value={selectedIntent?.stats?.matched_count || 0}
                        prefix={<MessageOutlined />}
                      />
                    </Card>
                  </Col>
                  <Col span={8}>
                    <Card size="small">
                      <Statistic
                        title="Success Rate"
                        value={selectedIntent?.stats?.success_rate || 0}
                        suffix="%"
                        prefix={<CheckCircleOutlined />}
                      />
                    </Card>
                  </Col>
                  <Col span={8}>
                    <Card size="small">
                      <Statistic
                        title="Priority"
                        value={selectedIntent?.priority || 0}
                        prefix={<ThunderboltOutlined />}
                      />
                    </Card>
                  </Col>
                </Row>

                <Card title="Recent Activity" style={{ marginTop: '16px' }}>
                  <Timeline>
                    <Timeline.Item color="green">
                      <p>Intent activated</p>
                      <p style={{ color: '#999', fontSize: '12px' }}>2 hours ago</p>
                    </Timeline.Item>
                    <Timeline.Item color="blue">
                      <p>First keyword match</p>
                      <p style={{ color: '#999', fontSize: '12px' }}>1 hour ago</p>
                    </Timeline.Item>
                    <Timeline.Item color="orange">
                      <p>Template reply sent successfully</p>
                      <p style={{ color: '#999', fontSize: '12px' }}>30 minutes ago</p>
                    </Timeline.Item>
                  </Timeline>
                </Card>
              </TabPane>
            </Tabs>
          </div>
        ) : (
          // Create/Edit Mode
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSaveIntent}
          >
            <Tabs defaultActiveKey="basic">
              <TabPane tab="Basic Information" key="basic">
                <Form.Item
                  label="Intent Name"
                  name="name"
                  rules={[{ required: true, message: 'Please enter intent name' }]}
                >
                  <Input placeholder="e.g., Order Status Inquiry" />
                </Form.Item>

                <Form.Item
                  label="WhatsApp Business Phone Number"
                  name="waba_account_id"
                  rules={[{ required: true, message: 'Please select WABA phone number' }]}
                  extra="Select the WhatsApp number to send automated messages from"
                >
                  <Select
                    placeholder="Select WhatsApp phone number to send from"
                    loading={!wabaAccounts.length}
                    showSearch
                    optionFilterProp="children"
                  >
                    {wabaAccounts.map(waba => (
                      <Option key={waba.id} value={waba.id}>
                        <Space>
                          <PhoneOutlined />
                          <span>{waba.phone_number} - {waba.name}</span>
                          <Tag color={waba.status === 'CONNECTED' ? 'green' : 'red'}>
                            {waba.status}
                          </Tag>
                        </Space>
                      </Option>
                    ))}
                  </Select>
                </Form.Item>

                <Form.Item
                  label="Description"
                  name="description"
                  rules={[{ required: true, message: 'Please enter description' }]}
                >
                  <TextArea rows={3} placeholder="Describe what this intent handles..." />
                </Form.Item>

                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item
                      label="Priority"
                      name="priority"
                      rules={[{ required: true, message: 'Please enter priority' }]}
                    >
                      <Input type="number" placeholder="1-100" />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      label="Active"
                      name="is_active"
                      valuePropName="checked"
                    >
                      <Switch checkedChildren="Active" unCheckedChildren="Inactive" defaultChecked />
                    </Form.Item>
                  </Col>
                </Row>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ fontWeight: 600, marginBottom: '8px', display: 'block' }}>
                    Keywords
                  </label>
                  <Input.Search
                    placeholder="Enter keyword and press Enter"
                    onSearch={addKeyword}
                    style={{ marginBottom: '12px' }}
                  />
                  <div>
                    {keywords.map(keyword => (
                      <Tag
                        key={keyword}
                        closable
                        onClose={() => removeKeyword(keyword)}
                        style={{ marginBottom: '4px' }}
                      >
                        {keyword}
                      </Tag>
                    ))}
                  </div>
                </div>
              </TabPane>

              <TabPane tab="Replies" key="replies">
                <div style={{ marginBottom: '16px' }}>
                  <Button type="dashed" icon={<PlusOutlined />} onClick={addReply} block>
                    Add Reply
                  </Button>
                </div>

                {replies.map((reply, index) => (
                  <Card
                    key={index}
                    size="small"
                    style={{ marginBottom: '16px' }}
                    title={`Reply ${index + 1}`}
                    extra={
                      <Button
                        size="small"
                        icon={<DeleteOutlined />}
                        onClick={() => removeReply(index)}
                        danger
                      />
                    }
                  >
                    <Row gutter={16}>
                      <Col span={8}>
                        <Select
                          value={reply.type}
                          onChange={(value) => updateReply(index, 'type', value)}
                          style={{ width: '100%' }}
                        >
                          <Option value="text">Text Message</Option>
                          <Option value="template">Template</Option>
                          <Option value="image">Image</Option>
                          <Option value="document">Document</Option>
                        </Select>
                      </Col>
                      <Col span={12}>
                        {reply.type === 'text' && (
                          <TextArea
                            value={reply.content}
                            onChange={(e) => updateReply(index, 'content', e.target.value)}
                            placeholder="Enter message content..."
                            rows={2}
                          />
                        )}
                        {reply.type === 'template' && (
                          <Select
                            value={reply.template_id}
                            onChange={(value) => updateReply(index, 'template_id', value)}
                            placeholder="Select template from library"
                            style={{ width: '100%' }}
                            showSearch
                          >
                            {templateLibrary.map(template => (
                              <Option key={template.id} value={template.id}>
                                {template.name}
                              </Option>
                            ))}
                          </Select>
                        )}
                      </Col>
                      <Col span={4}>
                        <Input
                          type="number"
                          value={reply.delay}
                          onChange={(e) => updateReply(index, 'delay', parseInt(e.target.value) || 0)}
                          placeholder="Delay (s)"
                          addonAfter="s"
                        />
                      </Col>
                    </Row>
                  </Card>
                ))}
              </TabPane>

              <TabPane tab="Routing" key="routing">
                <Alert
                  message="Routing Configuration"
                  description="Configure where conversations matching this intent should be routed."
                  type="info"
                  style={{ marginBottom: '24px' }}
                />

                <Row gutter={16}>
                  <Col span={12}>
                    <label style={{ fontWeight: 600, marginBottom: '8px', display: 'block' }}>
                      Route to
                    </label>
                    <Select
                      value={routing?.type}
                      onChange={(value) => setRouting({ ...routing, type: value, target_id: null })}
                      placeholder="Select routing type"
                      style={{ width: '100%' }}
                    >
                      <Option value="team">Team</Option>
                      <Option value="agent">Agent</Option>
                      <Option value="bot">Bot</Option>
                      <Option value="flow">Flow</Option>
                    </Select>
                  </Col>
                  <Col span={12}>
                    <label style={{ fontWeight: 600, marginBottom: '8px', display: 'block' }}>
                      Target
                    </label>
                    <Select
                      value={routing?.target_id}
                      onChange={(value) => setRouting({ ...routing, target_id: value })}
                      placeholder="Select target"
                      style={{ width: '100%' }}
                      disabled={!routing?.type}
                    >
                      {routing?.type === 'team' && teams.map(team => (
                        <Option key={team.id} value={team.id}>{team.name}</Option>
                      ))}
                      {routing?.type === 'agent' && agents.map(agent => (
                        <Option key={agent.id} value={agent.id}>{agent.name}</Option>
                      ))}
                      {routing?.type === 'bot' && bots.map(bot => (
                        <Option key={bot.id} value={bot.id}>{bot.name}</Option>
                      ))}
                      {routing?.type === 'flow' && flows.map(flow => (
                        <Option key={flow.id} value={flow.id}>{flow.name}</Option>
                      ))}
                    </Select>
                  </Col>
                </Row>

                <div style={{ marginTop: '24px' }}>
                  <label style={{ fontWeight: 600, marginBottom: '8px', display: 'block' }}>
                    Routing Conditions
                  </label>
                  <Select
                    mode="multiple"
                    value={routing?.conditions || []}
                    onChange={(value) => setRouting({ ...routing, conditions: value })}
                    placeholder="Select conditions"
                    style={{ width: '100%' }}
                  >
                    <Option value="working_hours">Working Hours Only</Option>
                    <Option value="agent_available">Agent Available</Option>
                    <Option value="priority_customer">Priority Customer</Option>
                    <Option value="escalation">Escalation Required</Option>
                  </Select>
                </div>

                {routing && (
                  <div style={{ marginTop: '24px', padding: '16px', background: '#f8fafc', borderRadius: '8px' }}>
                    <Title level={5}>Routing Preview</Title>
                    <p>
                      When customers send messages matching this intent, they will be routed to{' '}
                      <strong>{routing.type}</strong> with conditions: {routing.conditions?.join(', ') || 'None'}
                    </p>
                  </div>
                )}
              </TabPane>
            </Tabs>
          </Form>
        )}
      </ModalForm>
    </IntentContainer>
  );
};

export default IntentManagement;