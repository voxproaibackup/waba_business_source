import React, { useState, useEffect } from 'react';
import {
  Card,
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  Tag,
  Space,
  Typography,
  Drawer,
  List,
  Statistic,
  Row,
  Col,
  Divider,
  message,
  Popconfirm,
  Switch,
  Badge
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  PlayCircleOutlined,
  BarChartOutlined,
  BulbOutlined,
  MessageOutlined,
  SettingOutlined
} from '@ant-design/icons';
import WhatsAppAPI from '../../../services/api/whatsappAPI';

const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const IntentManagement = () => {
  const [intents, setIntents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editingIntent, setEditingIntent] = useState(null);
  const [selectedIntent, setSelectedIntent] = useState(null);
  const [analytics, setAnalytics] = useState({});
  const [form] = Form.useForm();
  const [testModalVisible, setTestModalVisible] = useState(false);
  const [testMessage, setTestMessage] = useState('');
  const [testResult, setTestResult] = useState(null);

  // Pagination state
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0
  });

  useEffect(() => {
    fetchIntents();
    fetchAnalytics();
  }, [pagination.current, pagination.pageSize]);

  const fetchIntents = async () => {
    try {
      setLoading(true);
      const response = await WhatsAppAPI.intents.getAll({
        page: pagination.current,
        limit: pagination.pageSize
      });

      if (response.success) {
        setIntents(response.data);
        setPagination(prev => ({
          ...prev,
          total: response.pagination?.total || 0
        }));
      } else {
        message.error('Failed to fetch intents');
      }
    } catch (error) {
      console.error('Error fetching intents:', error);
      message.error('Failed to fetch intents');
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const response = await WhatsAppAPI.intents.getAnalytics();
      if (response.success) {
        setAnalytics(response.data);
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  const handleCreate = () => {
    setEditingIntent(null);
    setModalVisible(true);
    form.resetFields();
  };

  const handleEdit = async (intent) => {
    try {
      setLoading(true);
      console.log('Editing intent:', intent);

      // Fetch full intent details including replies
      const response = await WhatsAppAPI.intents.getById(intent.intent_id);
      console.log('API Response:', response);

      if (response.success) {
        const fullIntent = response.data;
        console.log('Full Intent Data:', fullIntent);
        console.log('Keywords:', fullIntent.keywords);
        console.log('Replies:', fullIntent.replies);

        setEditingIntent(fullIntent);
        setModalVisible(true);

        // Populate form with all fields including replies
        const formData = {
          name: fullIntent.name,
          description: fullIntent.description,
          keywords: fullIntent.keywords?.map(k => k.keyword) || [],
          replies: fullIntent.replies?.map(r => r.content) || [],
          priority: fullIntent.priority || 5,
          is_active: fullIntent.is_active === 1
        };
        console.log('Form Data to populate:', formData);

        form.setFieldsValue(formData);
      } else {
        message.error('Failed to fetch intent details');
      }
    } catch (error) {
      console.error('Error fetching intent for edit:', error);
      message.error('Failed to load intent for editing');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (intentId) => {
    try {
      const response = await WhatsAppAPI.intents.delete(intentId);
      if (response.success) {
        message.success('Intent deleted successfully');
        fetchIntents();
        fetchAnalytics();
      } else {
        message.error('Failed to delete intent');
      }
    } catch (error) {
      console.error('Error deleting intent:', error);
      message.error('Failed to delete intent');
    }
  };

  const handleSubmit = async (values) => {
    try {
      setLoading(true);

      const intentData = {
        name: values.name,
        description: values.description,
        keywords: values.keywords || [],
        replies: (values.replies || []).map((replyContent, index) => ({
          type: 'text',
          content: replyContent,
          delay: 0
        })),
        priority: values.priority || 100,
        is_active: values.is_active ? 1 : 0
      };

      let response;
      if (editingIntent) {
        response = await WhatsAppAPI.intents.update(editingIntent.id, intentData);
      } else {
        response = await WhatsAppAPI.intents.create(intentData);
      }

      if (response.success) {
        message.success(`Intent ${editingIntent ? 'updated' : 'created'} successfully`);
        setModalVisible(false);
        form.resetFields();
        fetchIntents();
        fetchAnalytics();
      } else {
        message.error(`Failed to ${editingIntent ? 'update' : 'create'} intent`);
      }
    } catch (error) {
      console.error('Error saving intent:', error);
      message.error(`Failed to ${editingIntent ? 'update' : 'create'} intent`);
    } finally {
      setLoading(false);
    }
  };

  const handleTestIntent = async () => {
    if (!testMessage.trim()) {
      message.warning('Please enter a test message');
      return;
    }

    try {
      setLoading(true);
      const response = await WhatsAppAPI.intents.testMatch(testMessage);

      if (response.success) {
        setTestResult(response.data);
        if (response.data.has_match) {
          message.success(`Intent matched: ${response.data.matched_intent.intent_name}`);
        } else {
          message.info('No intent matched for this message');
        }
      } else {
        message.error('Failed to test intent');
      }
    } catch (error) {
      console.error('Error testing intent:', error);
      message.error('Failed to test intent');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (intent) => {
    try {
      setLoading(true);
      const response = await WhatsAppAPI.intents.getById(intent.intent_id);
      if (response.success) {
        const intentData = response.data;
        setSelectedIntent({
          ...intentData,
          intent_name: intentData.name,
          intent_status: intentData.is_active ? '1' : '0'
        });
        setDrawerVisible(true);
      } else {
        message.error('Failed to fetch intent details');
      }
    } catch (error) {
      console.error('Error fetching intent details:', error);
      message.error('Failed to fetch intent details');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: 'Intent Name',
      dataIndex: 'intent_name',
      key: 'intent_name',
      render: (text, record) => (
        <Space>
          <BulbOutlined style={{ color: record.intent_status === '1' ? '#52c41a' : '#d9d9d9' }} />
          <Text strong>{text}</Text>
        </Space>
      )
    },
    {
      title: 'Keywords',
      dataIndex: 'keywords',
      key: 'keywords',
      render: (keywords) => (
        <Space wrap>
          {keywords?.slice(0, 3).map((keyword, index) => (
            <Tag key={index} color="blue">
              {keyword.keyword}
            </Tag>
          ))}
          {keywords?.length > 3 && (
            <Tag color="default">+{keywords.length - 3} more</Tag>
          )}
        </Space>
      )
    },
    {
      title: 'Replies',
      dataIndex: 'reply_count',
      key: 'reply_count',
      render: (count) => (
        <Badge count={count} showZero style={{ backgroundColor: '#52c41a' }} />
      )
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority) => (
        <Tag color={priority <= 3 ? 'red' : priority <= 7 ? 'orange' : 'green'}>
          {priority}
        </Tag>
      )
    },
    {
      title: 'Executions',
      dataIndex: 'execution_count',
      key: 'execution_count',
      render: (count) => (
        <Statistic value={count} precision={0} />
      )
    },
    {
      title: 'Status',
      dataIndex: 'intent_status',
      key: 'status',
      render: (status) => (
        <Badge
          status={status === '1' ? 'success' : 'default'}
          text={status === '1' ? 'Active' : 'Inactive'}
        />
      )
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button
            type="text"
            icon={<EyeOutlined />}
            onClick={() => handleViewDetails(record)}
            title="View Details"
          />
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            title="Edit"
          />
          <Popconfirm
            title="Are you sure you want to delete this intent?"
            onConfirm={() => handleDelete(record.intent_id)}
            okText="Yes"
            cancelText="No"
          >
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              title="Delete"
            />
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col span={12}>
          <Title level={2}>
            <BulbOutlined style={{ marginRight: '8px' }} />
            Intent Management
          </Title>
        </Col>
        <Col span={12} style={{ textAlign: 'right' }}>
          <Space>
            <Button
              icon={<PlayCircleOutlined />}
              onClick={() => setTestModalVisible(true)}
            >
              Test Intent
            </Button>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleCreate}
            >
              Create Intent
            </Button>
          </Space>
        </Col>
      </Row>

      {/* Analytics Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Intents"
              value={analytics.total_intents || 0}
              prefix={<BulbOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Active Intents"
              value={analytics.active_intents || 0}
              prefix={<PlayCircleOutlined />}
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Keywords"
              value={analytics.total_keywords || 0}
              prefix={<MessageOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Executions"
              value={analytics.total_executions || 0}
              prefix={<BarChartOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* Intents Table */}
      <Card>
        <Table
          columns={columns}
          dataSource={intents}
          loading={loading}
          rowKey="intent_id"
          pagination={{
            ...pagination,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} intents`,
            onChange: (page, pageSize) => {
              setPagination(prev => ({
                ...prev,
                current: page,
                pageSize
              }));
            }
          }}
        />
      </Card>

      {/* Create/Edit Intent Modal */}
      <Modal
        title={editingIntent ? 'Edit Intent' : 'Create Intent'}
        open={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
        }}
        footer={null}
        width={700}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            name="name"
            label="Intent Name"
            rules={[{ required: true, message: 'Please enter intent name' }]}
          >
            <Input placeholder="e.g., Welcome Intent" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
          >
            <TextArea rows={3} placeholder="Describe what this intent does" />
          </Form.Item>

          <Form.Item
            name="keywords"
            label="Keywords"
            rules={[{ required: true, message: 'Please add at least one keyword' }]}
          >
            <Select
              mode="tags"
              placeholder="Add keywords that trigger this intent"
              style={{ width: '100%' }}
              tokenSeparators={[',']}
            />
          </Form.Item>

          <Form.Item
            name="replies"
            label="Replies"
          >
            <Select
              mode="tags"
              placeholder="Add automatic replies for this intent"
              style={{ width: '100%' }}
              tokenSeparators={[',']}
            />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="priority"
                label="Priority (1-10)"
                initialValue={5}
              >
                <Select>
                  {[...Array(10)].map((_, i) => (
                    <Option key={i + 1} value={i + 1}>
                      {i + 1} {i < 3 ? '(High)' : i > 6 ? '(Low)' : '(Medium)'}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="is_active"
                label="Status"
                valuePropName="checked"
                initialValue={true}
              >
                <Switch checkedChildren="Active" unCheckedChildren="Inactive" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setModalVisible(false)}>
                Cancel
              </Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                {editingIntent ? 'Update' : 'Create'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Intent Details Drawer */}
      <Drawer
        title="Intent Details"
        placement="right"
        width={500}
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
      >
        {selectedIntent && (
          <div>
            <Title level={4}>{selectedIntent.intent_name}</Title>
            <Text type="secondary">{selectedIntent.description}</Text>

            <Divider />

            <Title level={5}>Keywords</Title>
            <Space wrap>
              {selectedIntent.keywords?.map((keyword, index) => (
                <Tag key={index} color="blue">
                  {keyword.keyword} ({keyword.match_type})
                </Tag>
              ))}
            </Space>

            <Divider />

            <Title level={5}>Replies</Title>
            <List
              size="small"
              dataSource={selectedIntent.replies || []}
              renderItem={(reply, index) => (
                <List.Item>
                  <Space>
                    <Badge count={index + 1} />
                    <Text>{reply.content}</Text>
                    <Tag>{reply.reply_type}</Tag>
                  </Space>
                </List.Item>
              )}
            />

            <Divider />

            <Row gutter={16}>
              <Col span={12}>
                <Statistic title="Priority" value={selectedIntent.priority} />
              </Col>
              <Col span={12}>
                <Statistic title="Executions" value={selectedIntent.execution_count} />
              </Col>
            </Row>
          </div>
        )}
      </Drawer>

      {/* Test Intent Modal */}
      <Modal
        title="Test Intent Matching"
        open={testModalVisible}
        onCancel={() => {
          setTestModalVisible(false);
          setTestMessage('');
          setTestResult(null);
        }}
        footer={[
          <Button key="cancel" onClick={() => setTestModalVisible(false)}>
            Close
          </Button>,
          <Button key="test" type="primary" onClick={handleTestIntent} loading={loading}>
            Test Message
          </Button>
        ]}
      >
        <Form layout="vertical">
          <Form.Item label="Test Message">
            <TextArea
              rows={3}
              value={testMessage}
              onChange={(e) => setTestMessage(e.target.value)}
              placeholder="Enter a message to test against your intents..."
            />
          </Form.Item>
        </Form>

        {testResult && (
          <Card style={{ marginTop: '16px' }}>
            <Title level={5}>Test Result</Title>
            {testResult.has_match ? (
              <div>
                <Text>✅ <Text strong>Match Found!</Text></Text>
                <br />
                <Text>Intent: <Text code>{testResult.matched_intent.intent_name}</Text></Text>
                <br />
                <Text>Keyword: <Text code>{testResult.matched_intent.keyword_matched}</Text></Text>
                <br />
                <Text>Confidence: <Text code>{testResult.matched_intent.confidence}</Text></Text>
              </div>
            ) : (
              <Text>❌ No matching intent found</Text>
            )}
          </Card>
        )}
      </Modal>
    </div>
  );
};

export default IntentManagement;