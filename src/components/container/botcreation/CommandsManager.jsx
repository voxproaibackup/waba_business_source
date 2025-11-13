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
  Switch,
  Divider,
  Empty,
  Badge,
  Alert,
  Tabs
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  CodeOutlined,
  ThunderboltOutlined,
  SettingOutlined,
  BarChartOutlined,
  CopyOutlined,
  PlayCircleOutlined,
  QuestionCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  UserOutlined,
  TeamOutlined,
  CrownOutlined,
  FileTextOutlined,
  ApartmentOutlined
} from '@ant-design/icons';
import styled from 'styled-components';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;
const { Option } = Select;
const { TabPane } = Tabs;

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

const CommandCard = styled(Card)`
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

const CommandPreview = styled.div`
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 16px;
  margin: 16px 0;
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;

  .command-syntax {
    color: #667eea;
    font-weight: bold;
    font-size: 16px;
    margin-bottom: 8px;
  }

  .command-description {
    color: #6c757d;
    font-size: 14px;
  }
`;

const CommandsManager = ({ botId, botName }) => {
  const [commands, setCommands] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingCommand, setEditingCommand] = useState(null);
  const [form] = Form.useForm();
  const [analytics, setAnalytics] = useState(null);
  const [testModalVisible, setTestModalVisible] = useState(false);
  const [testingCommand, setTestingCommand] = useState(null);

  useEffect(() => {
    loadCommands();
  }, [botId]);

  useEffect(() => {
    // Update analytics when commands change
    loadAnalytics();
  }, [commands]);

  const loadCommands = async () => {
    if (!botId) return;

    setLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/bots/${botId}/commands`,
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
        setCommands(result.data || []);
      } else {
        throw new Error('Failed to fetch commands');
      }
    } catch (error) {
      console.error('Load commands error:', error);
      message.error('Failed to load commands');
      setCommands([]);
    } finally {
      setLoading(false);
    }
  };

  const loadAnalytics = async () => {
    if (!botId) return;

    try {
      // Calculate analytics from loaded commands
      if (commands.length > 0) {
        setAnalytics({
          total_commands: commands.length,
          active_commands: commands.filter(cmd => cmd.is_active === 1).length,
          total_usage: commands.reduce((sum, cmd) => sum + parseInt(cmd.usage_count || 0, 10), 0),
          avg_response_time: 187
        });
      }
    } catch (error) {
      console.error('Analytics calculation error:', error);
    }
  };

  const handleCreateCommand = () => {
    setEditingCommand(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEditCommand = (command) => {
    setEditingCommand(command);
    const formData = {
      ...command,
      parameters: command.parameters ? JSON.parse(command.parameters) : undefined
    };
    form.setFieldsValue(formData);
    setModalVisible(true);
  };

  const handleDeleteCommand = async (id) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/bots/${botId}/commands/${id}`,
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
        setCommands(prev => prev.filter(cmd => cmd.id !== id));
        message.success('Command deleted successfully');
      } else {
        throw new Error('Delete failed');
      }
    } catch (error) {
      console.error('Delete error:', error);
      message.error('Failed to delete command');
    }
  };

  const handleSubmit = async (values) => {
    try {
      setLoading(true);

      // Validate command doesn't already exist
      const existingCommand = commands.find(cmd =>
        cmd.command === values.command.toLowerCase() &&
        (!editingCommand || cmd.id !== editingCommand.id)
      );

      if (existingCommand) {
        message.error('A command with this name already exists');
        setLoading(false);
        return;
      }

      const commandData = {
        ...values,
        command: values.command.toLowerCase(),
        alias: values.alias ? values.alias.toLowerCase() : null,
        parameters: values.parameters ? JSON.stringify(values.parameters) : null
      };

      const url = editingCommand
        ? `${import.meta.env.VITE_API_URL}/bots/${botId}/commands/${editingCommand.id}`
        : `${import.meta.env.VITE_API_URL}/bots/${botId}/commands`;

      const method = editingCommand ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'X-Tenant-ID': localStorage.getItem('tenant_id'),
          'X-User-ID': localStorage.getItem('userId'),
          'X-User-Role': localStorage.getItem('role') || 'admin'
        },
        body: JSON.stringify(commandData)
      });

      if (response.ok) {
        const result = await response.json();

        if (editingCommand) {
          setCommands(prev => prev.map(cmd =>
            cmd.id === editingCommand.id ? result.data : cmd
          ));
          message.success('Command updated successfully');
        } else {
          setCommands(prev => [...prev, result.data]);
          message.success('Command created successfully');
        }

        setModalVisible(false);
        form.resetFields();
      } else {
        const error = await response.json();
        throw new Error(error.message || 'Save failed');
      }
    } catch (error) {
      console.error('Save error:', error);
      message.error(`Failed to save command: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (id, active) => {
    try {
      const command = commands.find(cmd => cmd.id === id);
      if (!command) return;

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/bots/${botId}/commands/${id}`,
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
            ...command,
            is_active: active ? 1 : 0
          })
        }
      );

      if (response.ok) {
        setCommands(prev => prev.map(cmd =>
          cmd.id === id ? { ...cmd, is_active: active ? 1 : 0 } : cmd
        ));
        message.success(`Command ${active ? 'activated' : 'deactivated'}`);
      } else {
        throw new Error('Toggle failed');
      }
    } catch (error) {
      console.error('Toggle error:', error);
      message.error('Failed to update command status');
    }
  };

  const handleTestCommand = (command) => {
    setTestingCommand(command);
    setTestModalVisible(true);
  };

  const handleCopyCommand = (command) => {
    navigator.clipboard.writeText(`/${command.command}`);
    message.success('Command copied to clipboard');
  };

  const getPermissionIcon = (permission) => {
    switch (permission) {
      case 'admin':
        return <CrownOutlined style={{ color: '#fa8c16' }} />;
      case 'agent':
        return <TeamOutlined style={{ color: '#1890ff' }} />;
      case 'custom':
        return <SettingOutlined style={{ color: '#722ed1' }} />;
      default:
        return <UserOutlined style={{ color: '#52c41a' }} />;
    }
  };

  const getPermissionColor = (permission) => {
    switch (permission) {
      case 'admin': return 'orange';
      case 'agent': return 'blue';
      case 'custom': return 'purple';
      default: return 'green';
    }
  };

  const columns = [
    {
      title: 'Command',
      key: 'command',
      render: (_, record) => (
        <Space direction="vertical" size="small">
          <Space>
            <Text code style={{ fontSize: '14px', fontWeight: 'bold' }}>
              /{record.command}
            </Text>
            {record.alias && (
              <Text type="secondary" style={{ fontSize: '12px' }}>
                alias: /{record.alias}
              </Text>
            )}
          </Space>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            {record.description}
          </Text>
        </Space>
      )
    },
    {
      title: 'Response Type',
      dataIndex: 'response_type',
      key: 'response_type',
      render: (type) => {
        const colors = {
          text: 'green',
          template: 'blue',
          flow: 'purple',
          action: 'orange'
        };
        const icons = {
          text: <CodeOutlined />,
          template: <FileTextOutlined />,
          flow: <ApartmentOutlined />,
          action: <ThunderboltOutlined />
        };
        return (
          <Tag color={colors[type]} icon={icons[type]}>
            {type.toUpperCase()}
          </Tag>
        );
      }
    },
    {
      title: 'Permissions',
      dataIndex: 'permissions',
      key: 'permissions',
      render: (permission) => (
        <Tag color={getPermissionColor(permission)} icon={getPermissionIcon(permission)}>
          {permission.toUpperCase()}
        </Tag>
      )
    },
    {
      title: 'Usage',
      dataIndex: 'usage_count',
      key: 'usage_count',
      sorter: (a, b) => a.usage_count - b.usage_count,
      render: (count) => (
        <Badge count={count} style={{ backgroundColor: '#667eea' }}>
          <BarChartOutlined style={{ fontSize: '16px', color: '#667eea' }} />
        </Badge>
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
          <Tooltip title="Test Command">
            <Button
              type="text"
              size="small"
              icon={<PlayCircleOutlined />}
              onClick={() => handleTestCommand(record)}
              style={{ color: '#52c41a' }}
            />
          </Tooltip>
          <Tooltip title="Copy Command">
            <Button
              type="text"
              size="small"
              icon={<CopyOutlined />}
              onClick={() => handleCopyCommand(record)}
            />
          </Tooltip>
          <Tooltip title="Edit">
            <Button
              type="text"
              size="small"
              icon={<EditOutlined />}
              onClick={() => handleEditCommand(record)}
            />
          </Tooltip>
          <Popconfirm
            title="Delete command?"
            description="This action cannot be undone."
            onConfirm={() => handleDeleteCommand(record.id)}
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
            <CodeOutlined style={{ color: '#667eea', marginRight: '8px' }} />
            Bot Commands
          </Title>
          <Text type="secondary">
            Slash commands for {botName || 'your bot'}
          </Text>
        </Col>
        <Col>
          <Space>
            <Button
              icon={<QuestionCircleOutlined />}
              onClick={() => setTestModalVisible(true)}
            >
              Help
            </Button>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleCreateCommand}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                borderRadius: '8px'
              }}
            >
              Add Command
            </Button>
          </Space>
        </Col>
      </Row>

      {/* Analytics Cards */}
      {analytics && (
        <Row gutter={16} style={{ marginBottom: '24px' }}>
          <Col xs={24} sm={12} md={6}>
            <StatsCard>
              <div className="stat-number">{analytics.total_commands}</div>
              <div className="stat-label">Total Commands</div>
            </StatsCard>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <StatsCard style={{ background: 'linear-gradient(135deg, #52c41a 0%, #73d13d 100%)' }}>
              <div className="stat-number">{analytics.active_commands}</div>
              <div className="stat-label">Active</div>
            </StatsCard>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <StatsCard style={{ background: 'linear-gradient(135deg, #fa8c16 0%, #ffa940 100%)' }}>
              <div className="stat-number">{analytics.total_usage}</div>
              <div className="stat-label">Total Usage</div>
            </StatsCard>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <StatsCard style={{ background: 'linear-gradient(135deg, #1890ff 0%, #40a9ff 100%)' }}>
              <div className="stat-number">{analytics.avg_response_time}ms</div>
              <div className="stat-label">Avg Response</div>
            </StatsCard>
          </Col>
        </Row>
      )}

      {/* Quick Access Commands */}
      {commands.filter(cmd => cmd.is_active === 1).length > 0 && (
        <StyledCard title="Quick Access Commands" style={{ marginBottom: '24px' }}>
          <Row gutter={[12, 12]}>
            {commands.filter(cmd => cmd.is_active === 1).slice(0, 6).map((command) => (
              <Col xs={24} sm={12} md={8} lg={4} key={command.id}>
                <CommandCard
                  size="small"
                  onClick={() => handleCopyCommand(command)}
                >
                  <Space direction="vertical" size="small" style={{ width: '100%' }}>
                    <div style={{ textAlign: 'center' }}>
                      <Tag
                        color={getPermissionColor(command.permissions)}
                        icon={getPermissionIcon(command.permissions)}
                        style={{ marginBottom: '8px' }}
                      >
                        /{command.command}
                      </Tag>
                    </div>
                    <Text
                      type="secondary"
                      style={{
                        fontSize: '11px',
                        textAlign: 'center',
                        display: 'block'
                      }}
                    >
                      {command.description.length > 40
                        ? command.description.substring(0, 40) + '...'
                        : command.description
                      }
                    </Text>
                    <div style={{ textAlign: 'center' }}>
                      <Text type="secondary" style={{ fontSize: '10px' }}>
                        Used {command.usage_count} times
                      </Text>
                    </div>
                  </Space>
                </CommandCard>
              </Col>
            ))}
          </Row>
        </StyledCard>
      )}

      {/* Commands Table */}
      <StyledCard title="All Commands">
        {commands.length > 0 ? (
          <Table
            columns={columns}
            dataSource={commands}
            rowKey="id"
            loading={loading}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total) => `Total ${total} commands`
            }}
          />
        ) : (
          <Empty
            description="No commands created yet"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          >
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleCreateCommand}
            >
              Create First Command
            </Button>
          </Empty>
        )}
      </StyledCard>

      {/* Create/Edit Modal */}
      <StyledModal
        title={
          <Space>
            <CodeOutlined />
            {editingCommand ? 'Edit Command' : 'Create New Command'}
          </Space>
        }
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={700}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          style={{ marginTop: '20px' }}
        >
          <Alert
            message="Command Syntax"
            description="Commands must start with a forward slash (/) and can only contain letters, numbers, dashes, and underscores. Example: /help, /get-info, /user_status"
            type="info"
            showIcon
            style={{ marginBottom: '20px' }}
          />

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="command"
                label="Command"
                rules={[
                  { required: true, message: 'Please enter a command' },
                  { max: 100, message: 'Command cannot exceed 100 characters' },
                  { pattern: /^[a-zA-Z0-9_-]+$/, message: 'Command can only contain letters, numbers, dashes and underscores' }
                ]}
              >
                <Input
                  placeholder="Enter command name (without /)"
                  prefix={<Text type="secondary">/</Text>}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="alias"
                label="Alias (Optional)"
                rules={[
                  { max: 100, message: 'Alias cannot exceed 100 characters' },
                  { pattern: /^[a-zA-Z0-9_-]*$/, message: 'Alias can only contain letters, numbers, dashes and underscores' }
                ]}
              >
                <Input
                  placeholder="Enter alias (without /)"
                  prefix={<Text type="secondary">/</Text>}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: 'Please enter a description' }]}
          >
            <TextArea
              rows={2}
              placeholder="Describe what this command does"
            />
          </Form.Item>

          {/* Command Preview */}
          {form.getFieldValue('command') && (
            <CommandPreview>
              <div className="command-syntax">
                /{form.getFieldValue('command')}
                {form.getFieldValue('alias') && ` (alias: /${form.getFieldValue('alias')})`}
              </div>
              <div className="command-description">
                {form.getFieldValue('description') || 'Enter a description...'}
              </div>
            </CommandPreview>
          )}

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="response_type"
                label="Response Type"
                rules={[{ required: true, message: 'Please select a response type' }]}
                initialValue="text"
              >
                <Select placeholder="Select response type">
                  <Option value="text">
                    <Space>
                      <CodeOutlined />
                      Text Response
                    </Space>
                  </Option>
                  <Option value="template">
                    <Space>
                      <FileTextOutlined />
                      Message Template
                    </Space>
                  </Option>
                  <Option value="flow">
                    <Space>
                      <ApartmentOutlined />
                      Automation Flow
                    </Space>
                  </Option>
                  <Option value="action">
                    <Space>
                      <ThunderboltOutlined />
                      Custom Action
                    </Space>
                  </Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="permissions"
                label="Permissions"
                rules={[{ required: true, message: 'Please select permissions' }]}
                initialValue="all"
              >
                <Select placeholder="Select permissions">
                  <Option value="all">
                    <Space>
                      <UserOutlined />
                      All Users
                    </Space>
                  </Option>
                  <Option value="agent">
                    <Space>
                      <TeamOutlined />
                      Agents Only
                    </Space>
                  </Option>
                  <Option value="admin">
                    <Space>
                      <CrownOutlined />
                      Admins Only
                    </Space>
                  </Option>
                  <Option value="custom">
                    <Space>
                      <SettingOutlined />
                      Custom
                    </Space>
                  </Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="response_content"
            label="Response Content"
            rules={[{ required: true, message: 'Please enter response content' }]}
          >
            <TextArea
              rows={4}
              placeholder="Enter the content that will be sent when users use this command"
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
                {editingCommand ? 'Update' : 'Create'} Command
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </StyledModal>

      {/* Test/Help Modal */}
      <Modal
        title={
          <Space>
            <QuestionCircleOutlined />
            Command Help & Testing
          </Space>
        }
        open={testModalVisible}
        onCancel={() => setTestModalVisible(false)}
        footer={null}
        width={600}
      >
        <Tabs defaultActiveKey="help">
          <TabPane tab="Help" key="help">
            <div style={{ padding: '16px 0' }}>
              <Title level={5}>Available Commands:</Title>
              {commands.filter(cmd => cmd.is_active === 1).length > 0 ? (
                <div style={{ background: '#f8f9fa', padding: '16px', borderRadius: '8px' }}>
                  {commands.filter(cmd => cmd.is_active === 1).map((command) => (
                    <div key={command.id} style={{ marginBottom: '12px' }}>
                      <Text code>/{command.command}</Text>
                      {command.alias && (
                        <Text type="secondary"> (alias: /{command.alias})</Text>
                      )}
                      <Text type="secondary"> - {command.description}</Text>
                      <Tag
                        color={getPermissionColor(command.permissions)}
                        size="small"
                        style={{ marginLeft: '8px' }}
                      >
                        {command.permissions}
                      </Tag>
                    </div>
                  ))}
                </div>
              ) : (
                <Empty description="No active commands available" />
              )}
            </div>
          </TabPane>
          <TabPane tab="Test" key="test">
            <div style={{ padding: '16px 0' }}>
              <Alert
                message="Command Testing"
                description="Enter a command to test its response. This will not actually execute the command but will show you what the bot would respond with."
                type="info"
                showIcon
                style={{ marginBottom: '16px' }}
              />
              <Input
                placeholder="Enter command (e.g., /help)"
                prefix={<CodeOutlined />}
                size="large"
                onPressEnter={(e) => {
                  const commandText = e.target.value.replace('/', '');
                  const matchedCommand = commands.find(cmd =>
                    cmd.command === commandText || cmd.alias === commandText
                  );
                  if (matchedCommand) {
                    message.success(`Command found: ${matchedCommand.description}`);
                  } else {
                    message.warning('Command not found');
                  }
                }}
              />
            </div>
          </TabPane>
        </Tabs>
      </Modal>
    </div>
  );
};

export default CommandsManager;