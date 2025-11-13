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
  Dropdown,
  Modal,
  Form,
  Switch,
  Divider,
  Statistic,
  Progress,
  Tooltip
} from 'antd';
import {
  UserOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  FilterOutlined,
  DownloadOutlined,
  MoreOutlined,
  TeamOutlined,
  CrownOutlined,
  SafetyOutlined,
  MailOutlined,
  PhoneOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  UserAddOutlined,
  UsergroupAddOutlined,
  LockOutlined,
  UnlockOutlined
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

const UserCard = styled(Card)`
  border-radius: 12px !important;
  transition: all 0.3s ease !important;
  
  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1) !important;
    transform: translateY(-2px);
  }
`;

const ModernUsers = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userMetrics, setUserMetrics] = useState({
    total: 0,
    active: 0,
    newThisMonth: 0,
    inactive: 0
  });
  const [activityLog, setActivityLog] = useState([]);
  const [activityLoading, setActivityLoading] = useState(false);

  useEffect(() => {
    fetchUsers();
    fetchUserMetrics();
    if (activeTab === 'activity') {
      fetchActivityLog();
    }
  }, [activeTab]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await WhatsAppAPI.users.getAll();
      setUsers(response.data || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      // Show empty state instead of mock data
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserMetrics = async () => {
    try {
      const response = await WhatsAppAPI.users.getMetrics();
      if (response.data) {
        setUserMetrics({
          total: response.data.total || 0,
          active: response.data.active || 0,
          newThisMonth: response.data.new_this_month || 0,
          inactive: response.data.inactive || 0
        });
      }
    } catch (error) {
      console.error('Error fetching user metrics:', error);
    }
  };

  const fetchActivityLog = async () => {
    try {
      setActivityLoading(true);
      const response = await WhatsAppAPI.users.getActivity(null, 50, 0);
      setActivityLog(response.data || []);
    } catch (error) {
      console.error('Error fetching activity log:', error);
      setActivityLog([]);
    } finally {
      setActivityLoading(false);
    }
  };

  // Action Handlers
  const handleAddUser = () => {
    navigate('/app/users/add');
  };

  const handleEditUser = (userId) => {
    navigate(`/app/users/edit/${userId}`);
  };

  const handleDeleteUser = async (userId) => {
    Modal.confirm({
      title: 'Confirm Delete',
      content: 'Are you sure you want to delete this user?',
      icon: <ExclamationCircleOutlined />,
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        try {
          await WhatsAppAPI.users.delete(userId);
          Modal.success({
            content: 'User deleted successfully'
          });
          fetchUsers(); // Refresh list
        } catch (error) {
          Modal.error({
            title: 'Delete Failed',
            content: error.message || 'Failed to delete user'
          });
        }
      }
    });
  };

  const handleExport = async () => {
    try {
      const response = await WhatsAppAPI.users.export();
      // Create download link from blob response
      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `users_export_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url); // Clean up
      Modal.success({
        content: 'Users exported successfully'
      });
    } catch (error) {
      Modal.error({
        title: 'Export Failed',
        content: error.message || 'Failed to export users'
      });
    }
  };

  const handleBulkImport = () => {
    // Navigate to bulk import page or open import modal
    Modal.info({
      title: 'Bulk Import',
      content: 'Bulk import functionality - Upload CSV file to import multiple users',
    });
  };

  const handleResetPassword = async (userId, userEmail) => {
    Modal.confirm({
      title: 'Reset Password',
      content: `Are you sure you want to reset the password for ${userEmail}?`,
      icon: <ExclamationCircleOutlined />,
      okText: 'Reset',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        try {
          const response = await WhatsAppAPI.users.resetPassword(userId);
          Modal.success({
            title: 'Password Reset',
            content: response.message || 'Password has been reset successfully. New password has been sent to the user.'
          });
        } catch (error) {
          Modal.error({
            title: 'Reset Failed',
            content: error.message || 'Failed to reset password'
          });
        }
      }
    });
  };

  const handlePermissions = async (userId) => {
    Modal.info({
      title: 'Update Permissions',
      content: 'Permission management interface coming soon. This will allow you to configure granular user permissions.',
      okText: 'OK'
    });
    // TODO: Implement permissions modal with WhatsAppAPI.users.updatePermissions()
  };

  const overviewMetrics = [
    { title: "Total Users", value: userMetrics.total, icon: <TeamOutlined />, color: "#1890ff" },
    { title: "Active Users", value: userMetrics.active, icon: <CheckCircleOutlined />, color: "#52c41a" },
    { title: "New This Month", value: userMetrics.newThisMonth, icon: <UserAddOutlined />, color: "#25D366" },
    { title: "Inactive Users", value: userMetrics.inactive, icon: <ExclamationCircleOutlined />, color: "#fa8c16" }
  ];

  // Calculate role distribution from actual users data
  const roleDistribution = React.useMemo(() => {
    if (!users || users.length === 0) return [];

    const roleCounts = users.reduce((acc, user) => {
      const role = user.role || 'Unknown';
      acc[role] = (acc[role] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(roleCounts).map(([role, count]) => ({
      role,
      count,
      percentage: Math.round((count / users.length) * 100)
    }));
  }, [users]);

  const columns = [
    {
      title: 'User',
      key: 'user',
      render: (_, record) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Avatar src={record.avatar} icon={<UserOutlined />} size={40} />
          <div style={{ marginLeft: 12 }}>
            <Text strong>{record.name}</Text>
            <br />
            <Text type="secondary" style={{ fontSize: 12 }}>{record.email}</Text>
          </div>
        </div>
      )
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      render: (role) => {
        const colors = {
          'Admin': 'red',
          'Manager': 'blue', 
          'Agent': 'green',
          'Viewer': 'orange'
        };
        return <Tag color={colors[role]}>{role}</Tag>;
      }
    },
    {
      title: 'Department',
      dataIndex: 'department',
      key: 'department'
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Badge 
          status={status === 'active' ? 'success' : 'default'} 
          text={status.charAt(0).toUpperCase() + status.slice(1)}
        />
      )
    },
    {
      title: 'Last Login',
      dataIndex: 'lastLogin',
      key: 'lastLogin',
      render: (date) => new Date(date).toLocaleDateString()
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Dropdown
          menu={{
            items: [
              { key: 'edit', label: 'Edit', icon: <EditOutlined /> },
              { key: 'permissions', label: 'Permissions', icon: <SafetyOutlined /> },
              { key: 'reset', label: 'Reset Password', icon: <LockOutlined /> },
              { key: 'delete', label: 'Delete', icon: <DeleteOutlined />, danger: true }
            ],
            onClick: (e) => {
              if (e.key === 'edit') {
                handleEditUser(record.id);
              } else if (e.key === 'delete') {
                handleDeleteUser(record.id);
              } else if (e.key === 'permissions') {
                handlePermissions(record.id);
              } else if (e.key === 'reset') {
                handleResetPassword(record.id, record.email);
              }
            }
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
            <StyledCard title="User Activity">
              <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>
                <TeamOutlined style={{ fontSize: 48, marginBottom: 16 }} />
                <br />
                <Title level={4} style={{ color: '#999' }}>User Activity Chart</Title>
                <Paragraph style={{ color: '#999' }}>
                  View user login patterns and activity trends
                </Paragraph>
              </div>
            </StyledCard>
          </Col>
          
          <Col xs={24} lg={8}>
            <StyledCard title="Role Distribution">
              <Space direction="vertical" style={{ width: '100%' }}>
                {roleDistribution.map((item, index) => (
                  <div key={index} style={{ marginBottom: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <Text>{item.role}</Text>
                      <Text strong>{item.count} users</Text>
                    </div>
                    <Progress 
                      percent={item.percentage} 
                      strokeColor="#25D366"
                      size="small"
                    />
                  </div>
                ))}
              </Space>
            </StyledCard>
          </Col>
        </Row>
      )
    },
    {
      key: 'users',
      label: 'User Management',
      children: (
        <div>
          <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between' }}>
            <Space>
              <Input 
                placeholder="Search users..." 
                prefix={<SearchOutlined />} 
                style={{ width: 300 }}
              />
              <Select defaultValue="all" style={{ width: 120 }}>
                <Option value="all">All Roles</Option>
                <Option value="admin">Admin</Option>
                <Option value="manager">Manager</Option>
                <Option value="agent">Agent</Option>
              </Select>
              <Select defaultValue="active" style={{ width: 120 }}>
                <Option value="all">All Status</Option>
                <Option value="active">Active</Option>
                <Option value="inactive">Inactive</Option>
              </Select>
            </Space>
            <Space>
              <Button icon={<FilterOutlined />}>Filter</Button>
              <Button icon={<DownloadOutlined />} onClick={handleExport}>Export</Button>
              <ActionButton type="primary" icon={<UserAddOutlined />} onClick={handleAddUser}>
                Add User
              </ActionButton>
            </Space>
          </div>
          
          <StyledCard>
            <Table
              dataSource={users}
              columns={columns}
              rowKey="id"
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total) => `Total ${total} users`
              }}
            />
          </StyledCard>
        </div>
      )
    },
    {
      key: 'roles',
      label: 'Roles & Permissions',
      children: (
        <Row gutter={[24, 24]}>
          <Col span={24}>
            <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between' }}>
              <Title level={4}>Role Management</Title>
              <ActionButton type="primary" icon={<PlusOutlined />}>
                Create Role
              </ActionButton>
            </div>
          </Col>
          
          {['Admin', 'Manager', 'Agent', 'Viewer'].map((role, index) => (
            <Col xs={24} lg={12} key={index}>
              <UserCard
                title={
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Space>
                      <CrownOutlined style={{ color: '#25D366' }} />
                      <Text strong>{role}</Text>
                      <Tag>{roleDistribution[index]?.count} users</Tag>
                    </Space>
                    <Button type="text" icon={<EditOutlined />} />
                  </div>
                }
              >
                <div>
                  <Text type="secondary">Permissions:</Text>
                  <div style={{ marginTop: 8 }}>
                    <Space wrap>
                      <Tag color="green">Read</Tag>
                      {role !== 'Viewer' && <Tag color="blue">Write</Tag>}
                      {(role === 'Admin' || role === 'Manager') && <Tag color="red">Delete</Tag>}
                      {role === 'Admin' && <Tag color="purple">Manage Users</Tag>}
                    </Space>
                  </div>
                  
                  <Divider />
                  
                  <Text type="secondary">Description:</Text>
                  <br />
                  <Text>
                    {role === 'Admin' && 'Full system access with user management capabilities'}
                    {role === 'Manager' && 'Departmental management with read/write access'}
                    {role === 'Agent' && 'Standard user access for daily operations'}
                    {role === 'Viewer' && 'Read-only access to view data and reports'}
                  </Text>
                </div>
              </UserCard>
            </Col>
          ))}
        </Row>
      )
    },
    {
      key: 'activity',
      label: 'Activity Log',
      children: (
        <Row gutter={[24, 24]}>
          <Col span={24}>
            <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between' }}>
              <Space>
                <RangePicker />
                <Select defaultValue="all" style={{ width: 150 }}>
                  <Option value="all">All Activities</Option>
                  <Option value="login">Login</Option>
                  <Option value="logout">Logout</Option>
                  <Option value="create">Create</Option>
                  <Option value="update">Update</Option>
                  <Option value="delete">Delete</Option>
                </Select>
              </Space>
              <Button icon={<DownloadOutlined />}>Export Log</Button>
            </div>
          </Col>

          <Col span={24}>
            <StyledCard title="Recent Activity">
              <Table
                dataSource={activityLog}
                loading={activityLoading}
                rowKey="id"
                columns={[
                  {
                    title: 'User',
                    key: 'user',
                    render: (_, record) => (
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar icon={<UserOutlined />} size={32} />
                        <div style={{ marginLeft: 12 }}>
                          <Text>{record.first_name} {record.last_name}</Text>
                          <br />
                          <Text type="secondary" style={{ fontSize: 12 }}>{record.user_id}</Text>
                        </div>
                      </div>
                    )
                  },
                  {
                    title: 'Action',
                    dataIndex: 'action',
                    key: 'action',
                    render: (action) => {
                      const actionColors = {
                        'login': 'green',
                        'logout': 'orange',
                        'create': 'blue',
                        'update': 'cyan',
                        'delete': 'red',
                        'view': 'default'
                      };
                      return <Tag color={actionColors[action] || 'default'}>{action?.toUpperCase()}</Tag>;
                    }
                  },
                  {
                    title: 'Entity',
                    key: 'entity',
                    render: (_, record) => (
                      <div>
                        <Text>{record.entity_type}</Text>
                        {record.entity_id && (
                          <>
                            <br />
                            <Text type="secondary" style={{ fontSize: 12 }}>ID: {record.entity_id}</Text>
                          </>
                        )}
                      </div>
                    )
                  },
                  {
                    title: 'Description',
                    dataIndex: 'description',
                    key: 'description',
                    ellipsis: true
                  },
                  {
                    title: 'IP Address',
                    dataIndex: 'ip_address',
                    key: 'ip_address'
                  },
                  {
                    title: 'Timestamp',
                    dataIndex: 'created_at',
                    key: 'created_at',
                    render: (date) => new Date(date).toLocaleString()
                  }
                ]}
                pagination={{
                  pageSize: 20,
                  showSizeChanger: true,
                  showTotal: (total) => `Total ${total} activities`
                }}
              />
            </StyledCard>
          </Col>
        </Row>
      )
    },
    {
      key: 'teams',
      label: 'Teams',
      children: (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <TeamOutlined style={{ fontSize: 64, color: '#25D366', marginBottom: 24 }} />
          <Title level={3}>Team Management</Title>
          <Paragraph style={{ fontSize: 16, marginBottom: 32, color: '#666' }}>
            Create and manage agent teams for routing and assignment
          </Paragraph>
          <ActionButton
            type="primary"
            size="large"
            icon={<UsergroupAddOutlined />}
            onClick={() => navigate('/app/teams')}
          >
            Go to Teams Management
          </ActionButton>
        </div>
      )
    }
  ];

  return (
    <ModernContainer>
      <HeaderSection>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <Title level={2} style={{ margin: 0, color: '#2c3e50' }}>
              <TeamOutlined style={{ marginRight: 12 }} />
              User Management
            </Title>
            <Paragraph style={{ margin: '8px 0 0', color: '#6b7280' }}>
              Manage users, roles, permissions, and monitor user activity
            </Paragraph>
          </div>
          
          <Space>
            <Button icon={<UsergroupAddOutlined />} onClick={handleBulkImport}>Bulk Import</Button>
            <ActionButton type="primary" icon={<UserAddOutlined />} onClick={handleAddUser}>
              Add New User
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
    </ModernContainer>
  );
};

export default ModernUsers;