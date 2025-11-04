import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  startGetContactsListNames,
  startGetDelete
} from '../../../../actions/Contacts/Contacts';
import {
  Card,
  Row,
  Col,
  Button,
  Typography,
  Space,
  Tabs,
  Input,
  Tag,
  Avatar,
  Statistic,
  Empty,
  Spin,
  Popconfirm,
  message,
  Badge
} from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  DeleteOutlined,
  UserOutlined,
  PhoneOutlined,
  TeamOutlined,
  FileExcelOutlined,
  ThunderboltOutlined,
  MessageOutlined
} from '@ant-design/icons';
import styled from 'styled-components';

const { Title, Text } = Typography;
const { Search } = Input;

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

const ContactCard = styled(Card)`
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

const SourceBadge = styled(Badge)`
  .ant-badge-status-dot {
    width: 10px;
    height: 10px;
  }
`;

const ModernContacts = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const contacts = useSelector((state) => state.Contacts?.listnames?.contactResponse || []);
  const loading = useSelector((state) => state.Contacts?.listnamesload || false);
  const deleteLoading = useSelector((state) => state.Contacts?.deleteLoad || false);
  const totalCount = useSelector((state) => state.Contacts?.listnames?.count || 0);

  useEffect(() => {
    dispatch(startGetContactsListNames({}));
  }, [dispatch]);

  const handleDelete = async (id) => {
    const result = await dispatch(startGetDelete({ id }));
    if (result.meta.requestStatus === 'fulfilled') {
      message.success('Contact deleted successfully');
      dispatch(startGetContactsListNames({}));
    }
  };

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = !searchText ||
      contact.name?.toLowerCase().includes(searchText.toLowerCase()) ||
      contact.phone_number?.includes(searchText);

    const matchesTab = activeTab === 'all' ||
      (activeTab === 'broadcast' && contact.broadcast_name) ||
      (activeTab === 'agent' && contact.source === 'whatsapp' && !contact.broadcast_name) ||
      (activeTab === 'group' && contact.group_name);

    return matchesSearch && matchesTab;
  });

  const stats = {
    total: totalCount,
    broadcast: contacts.filter(c => c.broadcast_name).length,
    agent: contacts.filter(c => c.source === 'whatsapp' && !c.broadcast_name).length,
    groups: contacts.filter(c => c.group_name).length
  };

  const getSourceIcon = (contact) => {
    if (contact.broadcast_name) return <ThunderboltOutlined style={{ color: '#25D366' }} />;
    if (contact.source === 'whatsapp') return <MessageOutlined style={{ color: '#128C7E' }} />;
    if (contact.group_name) return <TeamOutlined style={{ color: '#075E54' }} />;
    return <UserOutlined />;
  };

  const getSourceColor = (contact) => {
    if (contact.broadcast_name) return 'green';
    if (contact.source === 'whatsapp') return 'blue';
    if (contact.group_name) return 'purple';
    return 'default';
  };

  const tabItems = [
    {
      key: 'all',
      label: `All Contacts (${stats.total})`,
      children: null
    },
    {
      key: 'broadcast',
      label: `Broadcast (${stats.broadcast})`,
      children: null
    },
    {
      key: 'agent',
      label: `Agent Chat (${stats.agent})`,
      children: null
    },
    {
      key: 'group',
      label: `Groups (${stats.groups})`,
      children: null
    }
  ];

  return (
    <ModernContainer>
      {/* Header Section */}
      <HeaderSection>
        <Row align="middle" justify="space-between" style={{ marginBottom: 24 }}>
          <Col>
            <Space direction="vertical" size={0}>
              <Title level={3} style={{ margin: 0, color: '#2c3e50' }}>
                <UserOutlined /> Contacts
              </Title>
              <Text type="secondary">Manage contacts from broadcasts, agents, and groups</Text>
            </Space>
          </Col>
          <Col>
            <Space>
              <ActionButton
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => navigate('/contacts')}
              >
                Import Contacts
              </ActionButton>
              <ActionButton
                icon={<FileExcelOutlined />}
                onClick={() => message.info('Export feature coming soon')}
              >
                Export
              </ActionButton>
            </Space>
          </Col>
        </Row>

        {/* Metrics */}
        <Row gutter={16}>
          <Col xs={24} sm={12} lg={6}>
            <MetricCard>
              <Statistic
                title="Total Contacts"
                value={stats.total}
                prefix={<UserOutlined />}
                valueStyle={{ color: '#25D366' }}
              />
            </MetricCard>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <MetricCard>
              <Statistic
                title="From Broadcasts"
                value={stats.broadcast}
                prefix={<ThunderboltOutlined />}
                valueStyle={{ color: '#1890ff' }}
              />
            </MetricCard>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <MetricCard>
              <Statistic
                title="Agent Chats"
                value={stats.agent}
                prefix={<MessageOutlined />}
                valueStyle={{ color: '#52c41a' }}
              />
            </MetricCard>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <MetricCard>
              <Statistic
                title="In Groups"
                value={stats.groups}
                prefix={<TeamOutlined />}
                valueStyle={{ color: '#722ed1' }}
              />
            </MetricCard>
          </Col>
        </Row>
      </HeaderSection>

      {/* Search and Filters */}
      <Card style={{ marginBottom: 24, borderRadius: 12 }}>
        <Space direction="vertical" style={{ width: '100%' }} size={16}>
          <Search
            placeholder="Search by name or phone number..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            size="large"
            allowClear
          />

          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={tabItems}
          />
        </Space>
      </Card>

      {/* Contacts List */}
      <Spin spinning={loading || deleteLoading}>
        {filteredContacts.length === 0 ? (
          <Card style={{ borderRadius: 12 }}>
            <Empty
              description={searchText ? "No contacts found" : "No contacts yet"}
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            />
          </Card>
        ) : (
          <Row gutter={[16, 16]}>
            {filteredContacts.map((contact) => (
              <Col xs={24} sm={12} lg={8} key={contact.id}>
                <ContactCard>
                  <Space direction="vertical" style={{ width: '100%' }} size={12}>
                    <Row align="middle" justify="space-between">
                      <Col>
                        <Space>
                          <Avatar
                            size={48}
                            style={{ backgroundColor: '#25D366' }}
                            icon={getSourceIcon(contact)}
                          />
                          <Space direction="vertical" size={0}>
                            <Text strong style={{ fontSize: 16 }}>
                              {contact.name}
                            </Text>
                            <Text type="secondary" style={{ fontSize: 12 }}>
                              <PhoneOutlined /> {contact.phone_number}
                            </Text>
                          </Space>
                        </Space>
                      </Col>
                      <Col>
                        <Popconfirm
                          title="Delete this contact?"
                          onConfirm={() => handleDelete(contact.id)}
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
                      </Col>
                    </Row>

                    <Space wrap>
                      <Tag color={getSourceColor(contact)}>
                        {contact.description}
                      </Tag>
                      {contact.broadcast_name && (
                        <Tag color="blue">
                          <ThunderboltOutlined /> {contact.broadcast_name}
                        </Tag>
                      )}
                      {contact.group_name && (
                        <Tag color="purple">
                          <TeamOutlined /> {contact.group_name}
                        </Tag>
                      )}
                    </Space>

                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {contact.excelHeaderList}
                    </Text>

                    <Text type="secondary" style={{ fontSize: 11 }}>
                      Added: {new Date(contact.created_at).toLocaleDateString()}
                    </Text>
                  </Space>
                </ContactCard>
              </Col>
            ))}
          </Row>
        )}
      </Spin>
    </ModernContainer>
  );
};

export default ModernContacts;
