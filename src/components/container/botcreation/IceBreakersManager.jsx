import React, { useState, useEffect } from 'react';
import {
  Card,
  Typography,
  Button,
  Form,
  Input,
  Select,
  Modal,
  Table,
  Space,
  Tag,
  Popconfirm,
  message,
  Tooltip,
  Row,
  Col,
  Avatar,
  Switch,
  InputNumber,
  Divider,
  Empty
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  FireOutlined,
  MessageOutlined,
  FileTextOutlined,
  ApartmentOutlined,
  SettingOutlined,
  BarChartOutlined,
  DragOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined
} from '@ant-design/icons';
import styled from 'styled-components';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

// Styled Components
const StyledCard = styled(Card)`
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #f0f0f0;

  .ant-card-head {
    border-bottom: 1px solid #f0f0f0;
    padding: 16px 24px;
  }

  .ant-card-body {
    padding: 24px;
  }
`;

const StyledModal = styled(Modal)`
  .ant-modal-header {
    border-radius: 8px 8px 0 0;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }

  .ant-modal-title {
    color: white;
    font-weight: 600;
  }
`;

const IceBreakerCard = styled(Card)`
  border-radius: 8px;
  border: 1px solid #e8e9f3;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    border-color: #667eea;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
    transform: translateY(-2px);
  }

  .ant-card-body {
    padding: 16px;
  }
`;

const IconSelector = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
  margin: 16px 0;

  .icon-option {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px;
    border: 2px solid #f0f0f0;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      border-color: #667eea;
      background: #f8f9ff;
    }

    &.selected {
      border-color: #667eea;
      background: #667eea;
      color: white;
    }
  }
`;

const StatsCard = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  padding: 20px;
  color: white;
  text-align: center;

  .stat-number {
    font-size: 28px;
    font-weight: bold;
    margin-bottom: 4px;
  }

  .stat-label {
    font-size: 14px;
    opacity: 0.9;
  }
`;

const IceBreakersManager = ({ botId, botName }) => {
  const [iceBreakers, setIceBreakers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingIceBreaker, setEditingIceBreaker] = useState(null);
  const [form] = Form.useForm();
  const [analytics, setAnalytics] = useState(null);

  // Icon options for ice breakers
  const iconOptions = [
    { key: 'message', icon: <MessageOutlined />, label: 'Message' },
    { key: 'fire', icon: <FireOutlined />, label: 'Popular' },
    { key: 'template', icon: <FileTextOutlined />, label: 'Template' },
    { key: 'apartment', icon: <ApartmentOutlined />, label: 'Business' },
    { key: 'setting', icon: <SettingOutlined />, label: 'Service' },
    { key: 'chart', icon: <BarChartOutlined />, label: 'Analytics' }
  ];

  useEffect(() => {
    loadIceBreakers();
    loadAnalytics();
  }, [botId]);

  const loadIceBreakers = async () => {
    if (!botId) return;

    setLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/communication/whatsapp/bots/${botId}/ice-breakers`,
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'application/json',
            'X-Tenant-ID': localStorage.getItem('tenant_id'),
            'X-User-ID': localStorage.getItem('userId'),
            'X-User-Role': localStorage.getItem('role') || 'admin'
          }
        }
      );

      if (response.ok) {
        const result = await response.json();
        setIceBreakers(result.data || []);
      } else {
        throw new Error('Failed to fetch ice breakers');
      }
    } catch (error) {
      console.error('Load ice breakers error:', error);
      message.error('Failed to load ice breakers');
      setIceBreakers([]);
    } finally {
      setLoading(false);
    }
  };

  const loadAnalytics = async () => {
    if (!botId) return;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/communication/whatsapp/bots/${botId}/ice-breakers/analytics`,
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'application/json',
            'X-Tenant-ID': localStorage.getItem('tenant_id'),
            'X-User-ID': localStorage.getItem('userId'),
            'X-User-Role': localStorage.getItem('role') || 'admin'
          }
        }
      );

      if (response.ok) {
        const result = await response.json();
        setAnalytics(result.data || null);
      }
    } catch (error) {
      console.error('Load analytics error:', error);
    }
  };

  const handleCreateIceBreaker = () => {
    setEditingIceBreaker(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEditIceBreaker = (iceBreaker) => {
    setEditingIceBreaker(iceBreaker);
    form.setFieldsValue(iceBreaker);
    setModalVisible(true);
  };

  const handleDeleteIceBreaker = async (id) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/communication/whatsapp/bots/${botId}/ice-breakers/${id}`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'application/json',
            'X-Tenant-ID': localStorage.getItem('tenant_id'),
            'X-User-ID': localStorage.getItem('userId'),
            'X-User-Role': localStorage.getItem('role') || 'admin'
          }
        }
      );

      if (response.ok) {
        setIceBreakers(prev => prev.filter(ib => ib.id !== id));
        message.success('Ice breaker deleted successfully');
      } else {
        throw new Error('Delete failed');
      }
    } catch (error) {
      console.error('Delete error:', error);
      message.error('Failed to delete ice breaker');
    }
  };

  const handleSubmit = async (values) => {
    try {
      setLoading(true);

      const url = editingIceBreaker
        ? `${import.meta.env.VITE_API_URL}/communication/whatsapp/bots/${botId}/ice-breakers/${editingIceBreaker.id}`
        : `${import.meta.env.VITE_API_URL}/communication/whatsapp/bots/${botId}/ice-breakers`;

      const method = editingIceBreaker ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'X-Tenant-ID': localStorage.getItem('tenant_id'),
          'X-User-ID': localStorage.getItem('userId'),
          'X-User-Role': localStorage.getItem('role') || 'admin'
        },
        body: JSON.stringify({
          ...values,
          display_order: editingIceBreaker?.display_order || iceBreakers.length + 1
        })
      });

      if (response.ok) {
        const result = await response.json();

        if (editingIceBreaker) {
          setIceBreakers(prev => prev.map(ib =>
            ib.id === editingIceBreaker.id ? result.data : ib
          ));
          message.success('Ice breaker updated successfully');
        } else {
          setIceBreakers(prev => [...prev, result.data]);
          message.success('Ice breaker created successfully');
        }

        setModalVisible(false);
        form.resetFields();
      } else {
        const error = await response.json();
        throw new Error(error.message || 'Save failed');
      }
    } catch (error) {
      console.error('Save error:', error);
      message.error(`Failed to save ice breaker: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (id, active) => {
    try {
      const iceBreaker = iceBreakers.find(ib => ib.id === id);
      if (!iceBreaker) return;

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/communication/whatsapp/bots/${botId}/ice-breakers/${id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'X-Tenant-ID': localStorage.getItem('tenant_id'),
            'X-User-ID': localStorage.getItem('userId'),
            'X-User-Role': localStorage.getItem('role') || 'admin'
          },
          body: JSON.stringify({
            ...iceBreaker,
            is_active: active ? 1 : 0
          })
        }
      );

      if (response.ok) {
        setIceBreakers(prev => prev.map(ib =>
          ib.id === id ? { ...ib, is_active: active ? 1 : 0 } : ib
        ));
        message.success(`Ice breaker ${active ? 'activated' : 'deactivated'}`);
      } else {
        throw new Error('Toggle failed');
      }
    } catch (error) {
      console.error('Toggle error:', error);
      message.error('Failed to update ice breaker status');
    }
  };

  const getIconComponent = (iconKey) => {
    const iconOption = iconOptions.find(opt => opt.key === iconKey);
    return iconOption ? iconOption.icon : <MessageOutlined />;
  };

  const columns = [
    {
      title: 'Ice Breaker',
      key: 'icebreaker',
      render: (_, record) => (
        <Space>
          <Avatar
            icon={getIconComponent(record.icon)}
            style={{
              backgroundColor: record.is_active ? '#52c41a' : '#d9d9d9',
              color: 'white'
            }}
          />
          <div>
            <Text strong>{record.title}</Text>
            <br />
            <Text type="secondary" style={{ fontSize: '12px' }}>
              {record.subtitle}
            </Text>
          </div>
        </Space>
      )
    },
    {
      title: 'Button Text',
      dataIndex: 'button_text',
      key: 'button_text',
      render: (text) => (
        <Tag color="blue">{text}</Tag>
      )
    },
    {
      title: 'Trigger Type',
      dataIndex: 'trigger_type',
      key: 'trigger_type',
      render: (type) => {
        const colors = {
          text: 'green',
          template: 'blue',
          flow: 'purple',
          action: 'orange'
        };
        return <Tag color={colors[type]}>{type.toUpperCase()}</Tag>;
      }
    },
    {
      title: 'Usage',
      dataIndex: 'usage_count',
      key: 'usage_count',
      sorter: (a, b) => a.usage_count - b.usage_count,
      render: (count) => (
        <Text strong style={{ color: '#667eea' }}>{count}</Text>
      )
    },
    {
      title: 'Status',
      dataIndex: 'is_active',
      key: 'is_active',
      render: (active, record) => (
        <Switch
          size="small"
          checked={active === 1}
          onChange={(checked) => handleToggleActive(record.id, checked)}
        />
      )
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Tooltip title="Edit">
            <Button
              type="text"
              size="small"
              icon={<EditOutlined />}
              onClick={() => handleEditIceBreaker(record)}
            />
          </Tooltip>
          <Popconfirm
            title="Delete ice breaker?"
            description="This action cannot be undone."
            onConfirm={() => handleDeleteIceBreaker(record.id)}
            okText="Delete"
            cancelText="Cancel"
            okButtonProps={{ danger: true }}
          >
            <Tooltip title="Delete">
              <Button
                type="text"
                size="small"
                danger
                icon={<DeleteOutlined />}
              />
            </Tooltip>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <Row justify="space-between" align="middle" style={{ marginBottom: '24px' }}>
        <Col>
          <Title level={3} style={{ margin: 0, color: '#2d3748' }}>
            <FireOutlined style={{ color: '#667eea', marginRight: '8px' }} />
            Ice Breakers
          </Title>
          <Text type="secondary">
            Conversation starters for {botName || 'your bot'}
          </Text>
        </Col>
        <Col>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleCreateIceBreaker}
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '8px'
            }}
          >
            Add Ice Breaker
          </Button>
        </Col>
      </Row>

      {/* Analytics Cards */}
      {analytics && (
        <Row gutter={16} style={{ marginBottom: '24px' }}>
          <Col xs={24} sm={12} md={6}>
            <StatsCard>
              <div className="stat-number">{analytics.total_usage}</div>
              <div className="stat-label">Total Usage</div>
            </StatsCard>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <StatsCard style={{ background: 'linear-gradient(135deg, #52c41a 0%, #73d13d 100%)' }}>
              <div className="stat-number">{analytics.active_ice_breakers}</div>
              <div className="stat-label">Active</div>
            </StatsCard>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <StatsCard style={{ background: 'linear-gradient(135deg, #fa8c16 0%, #ffa940 100%)' }}>
              <div className="stat-number">{analytics.avg_response_time}ms</div>
              <div className="stat-label">Avg Response</div>
            </StatsCard>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <StatsCard style={{ background: 'linear-gradient(135deg, #1890ff 0%, #40a9ff 100%)' }}>
              <div className="stat-number">{analytics.success_rate}%</div>
              <div className="stat-label">Success Rate</div>
            </StatsCard>
          </Col>
        </Row>
      )}

      {/* Ice Breakers Grid View for Active Ones */}
      {iceBreakers.filter(ib => ib.is_active === 1).length > 0 && (
        <StyledCard title="Active Ice Breakers" style={{ marginBottom: '24px' }}>
          <Row gutter={[16, 16]}>
            {iceBreakers.filter(ib => ib.is_active === 1).map((iceBreaker) => (
              <Col xs={24} sm={12} md={8} lg={6} key={iceBreaker.id}>
                <IceBreakerCard
                  size="small"
                  onClick={() => handleEditIceBreaker(iceBreaker)}
                >
                  <Space direction="vertical" size="small" style={{ width: '100%' }}>
                    <div style={{ textAlign: 'center' }}>
                      <Avatar
                        size="large"
                        icon={getIconComponent(iceBreaker.icon)}
                        style={{
                          backgroundColor: '#667eea',
                          marginBottom: '8px'
                        }}
                      />
                    </div>
                    <Text strong style={{ textAlign: 'center', display: 'block' }}>
                      {iceBreaker.title}
                    </Text>
                    <Text type="secondary" style={{
                      fontSize: '12px',
                      textAlign: 'center',
                      display: 'block'
                    }}>
                      {iceBreaker.subtitle}
                    </Text>
                    <div style={{ textAlign: 'center' }}>
                      <Tag color="blue" style={{ fontSize: '11px' }}>
                        {iceBreaker.button_text}
                      </Tag>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <Text type="secondary" style={{ fontSize: '11px' }}>
                        Used {iceBreaker.usage_count} times
                      </Text>
                    </div>
                  </Space>
                </IceBreakerCard>
              </Col>
            ))}
          </Row>
        </StyledCard>
      )}

      {/* Complete Ice Breakers Table */}
      <StyledCard title="All Ice Breakers">
        {iceBreakers.length > 0 ? (
          <Table
            columns={columns}
            dataSource={iceBreakers}
            rowKey="id"
            loading={loading}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total) => `Total ${total} ice breakers`
            }}
          />
        ) : (
          <Empty
            description="No ice breakers created yet"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          >
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleCreateIceBreaker}
            >
              Create First Ice Breaker
            </Button>
          </Empty>
        )}
      </StyledCard>

      {/* Create/Edit Modal */}
      <StyledModal
        title={
          <Space>
            <FireOutlined />
            {editingIceBreaker ? 'Edit Ice Breaker' : 'Create New Ice Breaker'}
          </Space>
        }
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          style={{ marginTop: '20px' }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="title"
                label="Title"
                rules={[
                  { required: true, message: 'Please enter a title' },
                  { max: 255, message: 'Title cannot exceed 255 characters' }
                ]}
              >
                <Input placeholder="Enter ice breaker title" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="button_text"
                label="Button Text"
                rules={[
                  { required: true, message: 'Please enter button text' },
                  { max: 100, message: 'Button text cannot exceed 100 characters' }
                ]}
              >
                <Input placeholder="Enter button text" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="subtitle"
            label="Subtitle (Optional)"
            rules={[
              { max: 255, message: 'Subtitle cannot exceed 255 characters' }
            ]}
          >
            <Input placeholder="Enter subtitle" />
          </Form.Item>

          <Form.Item
            name="icon"
            label="Icon"
            initialValue="message"
          >
            <div>
              <Text type="secondary" style={{ fontSize: '12px' }}>
                Select an icon for your ice breaker
              </Text>
              <IconSelector>
                {iconOptions.map((option) => (
                  <div
                    key={option.key}
                    className={`icon-option ${form.getFieldValue('icon') === option.key ? 'selected' : ''}`}
                    onClick={() => form.setFieldsValue({ icon: option.key })}
                  >
                    {option.icon}
                  </div>
                ))}
              </IconSelector>
            </div>
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="trigger_type"
                label="Trigger Type"
                rules={[{ required: true, message: 'Please select a trigger type' }]}
                initialValue="text"
              >
                <Select placeholder="Select trigger type">
                  <Option value="text">Text Response</Option>
                  <Option value="template">Message Template</Option>
                  <Option value="flow">Automation Flow</Option>
                  <Option value="action">Custom Action</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="display_order"
                label="Display Order"
                initialValue={0}
              >
                <InputNumber
                  min={0}
                  max={100}
                  placeholder="Order"
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="trigger_content"
            label="Trigger Content"
            rules={[{ required: true, message: 'Please enter trigger content' }]}
          >
            <TextArea
              rows={4}
              placeholder="Enter the content that will be triggered when users click this ice breaker"
            />
          </Form.Item>

          <Form.Item
            name="is_active"
            label="Status"
            valuePropName="checked"
            initialValue={true}
          >
            <Switch
              checkedChildren={<CheckCircleOutlined />}
              unCheckedChildren={<CloseCircleOutlined />}
            />
            <Text style={{ marginLeft: '8px' }}>Active</Text>
          </Form.Item>

          <Divider />

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setModalVisible(false)}>
                Cancel
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none'
                }}
              >
                {editingIceBreaker ? 'Update' : 'Create'} Ice Breaker
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </StyledModal>
    </div>
  );
};

export default IceBreakersManager;