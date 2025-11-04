import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  Row,
  Col,
  Button,
  Typography,
  Space,
  Modal,
  Form,
  Input,
  Select,
  Tag,
  Avatar,
  Statistic,
  Empty,
  Spin,
  Popconfirm,
  message,
  Transfer
} from 'antd';
import {
  PlusOutlined,
  TeamOutlined,
  UserOutlined,
  EditOutlined,
  DeleteOutlined,
  UsergroupAddOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';
import axios from 'axios';
import styled from 'styled-components';

const { Title, Text } = Typography;
const { TextArea } = Input;

const API_URL = import.meta.env.VITE_API_URL;

// Modern Styled Components
const ModernContainer = styled.div`
  background: #f8f9fa;
  padding: 24px;
  min-height: calc(100vh - 120px);
`;

const HeaderSection = styled.div`
  background: white;
  padding: 24px;
  border-radius: 12px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  border: 1px solid #e8e8e8;
`;

const TeamCard = styled(Card)`
  border-radius: 12px !important;
  transition: all 0.3s ease !important;
  cursor: pointer;
  margin-bottom: 16px;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1) !important;
    transform: translateY(-2px);
  }

  .ant-card-body {
    padding: 20px !important;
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

const ModernTeams = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [teams, setTeams] = useState([]);
  const [users, setUsers] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTeam, setEditingTeam] = useState(null);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchTeams();
    fetchUsers();
  }, []);

  const fetchTeams = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/teams`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (response.data.success) {
        setTeams(response.data.data || []);
      }
    } catch (error) {
      message.error('Failed to fetch teams');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_URL}/users`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (response.data.success) {
        // Filter only agents
        const agents = (response.data.data || []).filter(u => u.role === 'agent' || u.role === 'user');
        setUsers(agents);
      }
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  const handleCreate = () => {
    setEditingTeam(null);
    setSelectedUsers([]);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (team) => {
    setEditingTeam(team);
    form.setFieldsValue({
      name: team.name,
      description: team.description
    });
    setSelectedUsers(team.members || []);
    setModalVisible(true);
  };

  const handleDelete = async (teamId) => {
    try {
      await axios.delete(`${API_URL}/teams/${teamId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      message.success('Team deleted successfully');
      fetchTeams();
    } catch (error) {
      message.error('Failed to delete team');
    }
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const payload = {
        ...values,
        members: selectedUsers
      };

      if (editingTeam) {
        await axios.put(`${API_URL}/teams/${editingTeam.id}`, payload, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        message.success('Team updated successfully');
      } else {
        await axios.post(`${API_URL}/teams`, payload, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        message.success('Team created successfully');
      }

      setModalVisible(false);
      fetchTeams();
    } catch (error) {
      message.error('Failed to save team');
    }
  };

  const stats = {
    total: teams.length,
    totalAgents: teams.reduce((sum, team) => sum + (team.member_count || 0), 0),
    activeTeams: teams.filter(t => t.member_count > 0).length
  };

  return (
    <ModernContainer>
      {/* Header Section */}
      <HeaderSection>
        <Row align="middle" justify="space-between" style={{ marginBottom: 24 }}>
          <Col>
            <Space direction="vertical" size={0}>
              <Title level={3} style={{ margin: 0, color: '#2c3e50' }}>
                <TeamOutlined /> Teams Management
              </Title>
              <Text type="secondary">Create and manage agent teams for routing</Text>
            </Space>
          </Col>
          <Col>
            <ActionButton
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleCreate}
              size="large"
            >
              Create Team
            </ActionButton>
          </Col>
        </Row>

        {/* Metrics */}
        <Row gutter={16}>
          <Col xs={24} sm={8}>
            <MetricCard>
              <Statistic
                title="Total Teams"
                value={stats.total}
                prefix={<TeamOutlined />}
                valueStyle={{ color: '#25D366' }}
              />
            </MetricCard>
          </Col>
          <Col xs={24} sm={8}>
            <MetricCard>
              <Statistic
                title="Active Teams"
                value={stats.activeTeams}
                prefix={<CheckCircleOutlined />}
                valueStyle={{ color: '#1890ff' }}
              />
            </MetricCard>
          </Col>
          <Col xs={24} sm={8}>
            <MetricCard>
              <Statistic
                title="Total Agents"
                value={stats.totalAgents}
                prefix={<UserOutlined />}
                valueStyle={{ color: '#52c41a' }}
              />
            </MetricCard>
          </Col>
        </Row>
      </HeaderSection>

      {/* Teams List */}
      <Spin spinning={loading}>
        {teams.length === 0 ? (
          <Card style={{ borderRadius: 12 }}>
            <Empty
              description="No teams yet"
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            >
              <ActionButton type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
                Create Your First Team
              </ActionButton>
            </Empty>
          </Card>
        ) : (
          <Row gutter={[16, 16]}>
            {teams.map((team) => (
              <Col xs={24} sm={12} lg={8} key={team.id}>
                <TeamCard>
                  <Space direction="vertical" style={{ width: '100%' }} size={12}>
                    <Row align="middle" justify="space-between">
                      <Col>
                        <Space>
                          <Avatar
                            size={48}
                            style={{ backgroundColor: team.color || '#25D366' }}
                            icon={<TeamOutlined />}
                          />
                          <Space direction="vertical" size={0}>
                            <Text strong style={{ fontSize: 16 }}>
                              {team.name}
                            </Text>
                            <Text type="secondary" style={{ fontSize: 12 }}>
                              <UserOutlined /> {team.member_count || 0} agents
                            </Text>
                          </Space>
                        </Space>
                      </Col>
                      <Col>
                        <Space>
                          <Button
                            type="text"
                            icon={<EditOutlined />}
                            onClick={() => handleEdit(team)}
                            size="small"
                          />
                          <Popconfirm
                            title="Delete this team?"
                            onConfirm={() => handleDelete(team.id)}
                            okText="Yes"
                            cancelText="No"
                          >
                            <Button
                              type="text"
                              danger
                              icon={<DeleteOutlined />}
                              size="small"
                            />
                          </Popconfirm>
                        </Space>
                      </Col>
                    </Row>

                    <Text type="secondary" style={{ fontSize: 13 }}>
                      {team.description || 'No description'}
                    </Text>

                    {team.member_names && team.member_names.length > 0 && (
                      <Space wrap>
                        {team.member_names.slice(0, 3).map((name, idx) => (
                          <Tag key={idx} color="blue">
                            {name}
                          </Tag>
                        ))}
                        {team.member_names.length > 3 && (
                          <Tag>+{team.member_names.length - 3} more</Tag>
                        )}
                      </Space>
                    )}
                  </Space>
                </TeamCard>
              </Col>
            ))}
          </Row>
        )}
      </Spin>

      {/* Create/Edit Team Modal */}
      <Modal
        title={
          <Space>
            <UsergroupAddOutlined />
            <span>{editingTeam ? 'Edit Team' : 'Create New Team'}</span>
          </Space>
        }
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={handleSubmit}
        okText={editingTeam ? 'Update' : 'Create'}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Team Name"
            rules={[{ required: true, message: 'Please enter team name' }]}
          >
            <Input placeholder="e.g., Customer Support Team" prefix={<TeamOutlined />} />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
          >
            <TextArea
              rows={3}
              placeholder="Brief description of this team's purpose"
            />
          </Form.Item>

          <Form.Item label="Select Agents">
            <Select
              mode="multiple"
              placeholder="Select agents for this team"
              value={selectedUsers}
              onChange={setSelectedUsers}
              style={{ width: '100%' }}
              optionFilterProp="children"
            >
              {users.map(user => (
                <Select.Option key={user.id} value={user.id}>
                  <Space>
                    <Avatar size="small" icon={<UserOutlined />} />
                    <span>{user.username || user.email}</span>
                    <Tag color="blue">{user.role}</Tag>
                  </Space>
                </Select.Option>
              ))}
            </Select>
            <Text type="secondary" style={{ fontSize: 12 }}>
              Selected: {selectedUsers.length} agent(s)
            </Text>
          </Form.Item>
        </Form>
      </Modal>
    </ModernContainer>
  );
};

export default ModernTeams;
