import React, { useState, useEffect } from 'react';
import { Badge, Dropdown, Avatar, Spin, message, Modal, Tabs, Table, Tag, Statistic, Card, Row, Col, Select, DatePicker, Button } from 'antd';
import {
  WalletOutlined,
  PhoneOutlined,
  BarChartOutlined,
  HistoryOutlined,
  DollarOutlined,
  MessageOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  SendOutlined,
  ReloadOutlined
} from '@ant-design/icons';
import WhatsAppAPI from '../../../services/api/whatsappAPI';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;

const TopBarMeta = () => {
  const [metaData, setMetaData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalTab, setModalTab] = useState('consumption');
  const [consumptionLogs, setConsumptionLogs] = useState([]);
  const [consumptionLoading, setConsumptionLoading] = useState(false);
  const [creditHistory, setCreditHistory] = useState([]);
  const [creditLoading, setCreditLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);

  // Filters
  const [period, setPeriod] = useState('today');
  const [serviceType, setServiceType] = useState(null);

  useEffect(() => {
    fetchMetaData();
  }, []);

  const fetchMetaData = async () => {
    try {
      setLoading(true);

      // Check if token exists
      const token = localStorage.getItem('token');
      if (!token) {
        console.log('No token found, skipping meta data fetch');
        setLoading(false);
        return;
      }

      const response = await WhatsAppAPI.tenantMeta.getDashboard();
      if (response.success) {
        setMetaData(response.data);
      } else {
        console.warn('Meta data fetch unsuccessful:', response);
      }
    } catch (error) {
      console.error('Error fetching meta data:', error);
      // Only show error if it's not an auth issue
      if (error.response?.status !== 401) {
        message.error('Failed to load tenant information');
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchConsumptionLogs = async (params = {}) => {
    try {
      setConsumptionLoading(true);
      const response = await WhatsAppAPI.tenantMeta.getConsumptionLogs({
        period: period,
        service_type: serviceType,
        ...params
      });
      if (response.success) {
        setConsumptionLogs(response.data.logs);
      }
    } catch (error) {
      console.error('Error fetching consumption logs:', error);
      message.error('Failed to load consumption logs');
    } finally {
      setConsumptionLoading(false);
    }
  };

  const fetchCreditHistory = async (params = {}) => {
    try {
      setCreditLoading(true);
      const response = await WhatsAppAPI.tenantMeta.getCreditHistory(params);
      if (response.success) {
        setCreditHistory(response.data.transactions);
      }
    } catch (error) {
      console.error('Error fetching credit history:', error);
      message.error('Failed to load credit history');
    } finally {
      setCreditLoading(false);
    }
  };

  const syncPhoneNumbers = async () => {
    try {
      setSyncing(true);
      const response = await WhatsAppAPI.tenantMeta.syncPhoneNumbers();
      if (response.success) {
        // Refresh dashboard to get updated phone numbers
        await fetchMetaData();
        message.success(`Synced ${response.data.synced_count} phone number(s) from Meta`);
      }
    } catch (error) {
      console.error('Error syncing phone numbers:', error);
      message.error('Failed to sync phone numbers from Meta API');
    } finally {
      setSyncing(false);
    }
  };

  const handleMenuClick = (key) => {
    setModalTab(key);
    setModalVisible(true);

    if (key === 'consumption') {
      fetchConsumptionLogs();
    } else if (key === 'credits') {
      fetchCreditHistory();
    } else if (key === 'phones') {
      // Auto-sync phone numbers from Meta API
      syncPhoneNumbers();
    }
  };

  const consumptionColumns = [
    {
      title: 'Time',
      dataIndex: 'created_at',
      key: 'created_at',
      render: (text) => dayjs(text).format('MMM DD, YYYY HH:mm:ss'),
      width: 180
    },
    {
      title: 'Service',
      dataIndex: 'service_type',
      key: 'service_type',
      render: (type) => (
        <Tag color={type === 'whatsapp' ? 'green' : type === 'sms' ? 'blue' : 'orange'}>
          {type?.toUpperCase()}
        </Tag>
      ),
      width: 100
    },
    {
      title: 'Recipient',
      dataIndex: 'recipient',
      key: 'recipient',
      width: 150
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const colors = {
          delivered: 'green',
          sent: 'blue',
          failed: 'red',
          pending: 'orange'
        };
        const icons = {
          delivered: <CheckCircleOutlined />,
          sent: <SendOutlined />,
          failed: <CloseCircleOutlined />,
          pending: <HistoryOutlined />
        };
        return (
          <Tag icon={icons[status]} color={colors[status]}>
            {status?.toUpperCase()}
          </Tag>
        );
      },
      width: 120
    },
    {
      title: 'Cost',
      dataIndex: 'cost',
      key: 'cost',
      render: (cost) => `$${parseFloat(cost).toFixed(4)}`,
      width: 100
    }
  ];

  const creditColumns = [
    {
      title: 'Date',
      dataIndex: 'created_at',
      key: 'created_at',
      render: (text) => dayjs(text).format('MMM DD, YYYY HH:mm'),
      width: 180
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      render: (type) => (
        <Tag color={type === 'credit' ? 'green' : 'red'}>
          {type?.toUpperCase()}
        </Tag>
      ),
      width: 100
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount, record) => (
        <span style={{ color: record.type === 'credit' ? '#52c41a' : '#f5222d', fontWeight: 'bold' }}>
          {record.type === 'credit' ? '+' : '-'}${parseFloat(amount).toFixed(2)}
        </span>
      ),
      width: 120
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description'
    },
    {
      title: 'Balance After',
      dataIndex: 'balance_after',
      key: 'balance_after',
      render: (balance) => `$${parseFloat(balance).toFixed(2)}`,
      width: 150
    }
  ];

  const phoneNumbersData = metaData?.accounts?.phone_numbers?.map((phone) => ({
    key: phone.id,
    phone: phone.display_phone_number || phone.phone_number,
    name: phone.display_name || phone.verified_name || 'Unnamed',
    quality: phone.quality_rating,
    status: phone.status,
    photo: phone.profile_photo,
    messagingLimit: phone.messaging_limit,
    wabaName: phone.waba_name,
    verifiedName: phone.verified_name
  })) || [];

  const dropdownMenu = {
    items: [
      {
        key: 'consumption',
        icon: <BarChartOutlined />,
        label: 'Consumption Logs',
        onClick: () => handleMenuClick('consumption')
      },
      {
        key: 'credits',
        icon: <HistoryOutlined />,
        label: 'Credit History',
        onClick: () => handleMenuClick('credits')
      },
      {
        key: 'phones',
        icon: <PhoneOutlined />,
        label: `Phone Numbers (${metaData?.accounts?.phone_numbers_count || 0})`,
        onClick: () => handleMenuClick('phones')
      }
    ]
  };

  // If still loading on initial mount, show spinner
  if (loading && !metaData) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px' }}>
        <Spin size="small" />
      </div>
    );
  }

  // If no data and not loading, show placeholder
  if (!metaData) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '8px 16px',
        borderRadius: 8,
        border: '1px solid #e8e8e8',
        background: 'white'
      }}>
        <Badge count="$0.00" style={{ backgroundColor: '#d9d9d9' }}>
          <WalletOutlined style={{ fontSize: 20, color: '#999' }} />
        </Badge>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <PhoneOutlined style={{ fontSize: 16, color: '#999' }} />
          <span style={{ fontSize: 14, color: '#999' }}>0</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <MessageOutlined style={{ fontSize: 16, color: '#999' }} />
          <span style={{ fontSize: 14, color: '#999' }}>0</span>
        </div>
      </div>
    );
  }

  const credits = metaData.tenant.credits || 0;
  const creditsColor = credits > 100 ? '#52c41a' : credits > 50 ? '#faad14' : '#f5222d';

  return (
    <>
      <Dropdown menu={dropdownMenu} trigger={['click']} placement="bottomRight">
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          padding: '8px 16px',
          cursor: 'pointer',
          borderRadius: 8,
          transition: 'all 0.3s ease',
          border: '1px solid #e8e8e8',
          background: 'white'
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'}
        onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
        >
          {/* Credits Badge */}
          <Badge count={`$${credits.toFixed(2)}`} style={{ backgroundColor: creditsColor }}>
            <WalletOutlined style={{ fontSize: 20, color: creditsColor }} />
          </Badge>

          {/* Phone Numbers */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <PhoneOutlined style={{ fontSize: 16, color: '#1890ff' }} />
            <span style={{ fontSize: 14, fontWeight: 500 }}>
              {metaData.accounts.phone_numbers_count}
            </span>
          </div>

          {/* Today's Messages */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <MessageOutlined style={{ fontSize: 16, color: '#52c41a' }} />
            <span style={{ fontSize: 14, fontWeight: 500 }}>
              {metaData.consumption.today.total_messages}
            </span>
          </div>
        </div>
      </Dropdown>

      {/* Details Modal */}
      <Modal
        title="Tenant Dashboard"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={1000}
        styles={{ body: { padding: '24px' } }}
      >
        <Tabs activeKey={modalTab} onChange={setModalTab}>
          {/* Consumption Logs Tab */}
          <Tabs.TabPane
            tab={<span><BarChartOutlined /> Consumption Logs</span>}
            key="consumption"
          >
            <div style={{ marginBottom: 16 }}>
              <Row gutter={16}>
                <Col span={8}>
                  <Card size="small">
                    <Statistic
                      title="Total Messages"
                      value={metaData.consumption[period].total_messages}
                      prefix={<MessageOutlined />}
                    />
                  </Card>
                </Col>
                <Col span={8}>
                  <Card size="small">
                    <Statistic
                      title="Total Cost"
                      value={metaData.consumption[period].total_cost}
                      prefix="$"
                      precision={4}
                    />
                  </Card>
                </Col>
                <Col span={8}>
                  <Card size="small">
                    <Statistic
                      title="Success Rate"
                      value={metaData.consumption[period].success_rate}
                      suffix="%"
                      valueStyle={{ color: metaData.consumption[period].success_rate > 90 ? '#3f8600' : '#cf1322' }}
                    />
                  </Card>
                </Col>
              </Row>
            </div>

            <div style={{ marginBottom: 16, display: 'flex', gap: 12 }}>
              <Select
                style={{ width: 150 }}
                value={period}
                onChange={(value) => {
                  setPeriod(value);
                  fetchConsumptionLogs({ period: value });
                }}
                options={[
                  { label: 'Today', value: 'today' },
                  { label: 'This Week', value: 'week' },
                  { label: 'This Month', value: 'month' }
                ]}
              />
              <Select
                style={{ width: 150 }}
                placeholder="Service Type"
                allowClear
                value={serviceType}
                onChange={(value) => {
                  setServiceType(value);
                  fetchConsumptionLogs({ service_type: value });
                }}
                options={[
                  { label: 'WhatsApp', value: 'whatsapp' },
                  { label: 'SMS', value: 'sms' },
                  { label: 'Email', value: 'email' }
                ]}
              />
              <Button icon={<ReloadOutlined />} onClick={() => fetchConsumptionLogs()}>
                Refresh
              </Button>
            </div>

            <Table
              columns={consumptionColumns}
              dataSource={consumptionLogs}
              loading={consumptionLoading}
              pagination={{ pageSize: 10 }}
              size="small"
              scroll={{ x: 800 }}
            />
          </Tabs.TabPane>

          {/* Credit History Tab */}
          <Tabs.TabPane
            tab={<span><HistoryOutlined /> Credit History</span>}
            key="credits"
          >
            <div style={{ marginBottom: 16 }}>
              <Row gutter={16}>
                <Col span={12}>
                  <Card size="small">
                    <Statistic
                      title="Current Balance"
                      value={metaData.tenant.credits}
                      prefix={<DollarOutlined />}
                      precision={2}
                      valueStyle={{ color: creditsColor }}
                    />
                  </Card>
                </Col>
                <Col span={12}>
                  <Card size="small">
                    <Statistic
                      title="Last Recharge"
                      value={metaData.last_recharge?.amount || 0}
                      prefix="$"
                      precision={2}
                      suffix={metaData.last_recharge ? `on ${dayjs(metaData.last_recharge.date).format('MMM DD')}` : 'N/A'}
                    />
                  </Card>
                </Col>
              </Row>
            </div>

            <Table
              columns={creditColumns}
              dataSource={creditHistory}
              loading={creditLoading}
              pagination={{ pageSize: 10 }}
              size="small"
              scroll={{ x: 800 }}
            />
          </Tabs.TabPane>

          {/* Phone Numbers Tab */}
          <Tabs.TabPane
            tab={<span><PhoneOutlined /> Phone Numbers</span>}
            key="phones"
          >
            <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 14, color: '#666' }}>
                {phoneNumbersData.length} phone number(s) connected
              </div>
              <Button
                icon={<ReloadOutlined />}
                onClick={syncPhoneNumbers}
                loading={syncing}
                type="primary"
              >
                Sync from Meta
              </Button>
            </div>

            {syncing ? (
              <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                <Spin size="large" tip="Syncing phone numbers from Meta API..." />
              </div>
            ) : (
              <>
                <Row gutter={[16, 16]}>
                  {phoneNumbersData.map((phone) => (
                    <Col span={12} key={phone.key}>
                      <Card
                        size="small"
                        hoverable
                        style={{
                          borderRadius: 12,
                          border: phone.quality === 'GREEN' ? '2px solid #52c41a' : '1px solid #d9d9d9'
                        }}
                      >
                        <div style={{ display: 'flex', gap: 12 }}>
                          <div style={{ position: 'relative' }}>
                            <Avatar
                              size={56}
                              src={phone.photo}
                              style={{ backgroundColor: '#25D366' }}
                            >
                              <PhoneOutlined style={{ fontSize: 24 }} />
                            </Avatar>
                            {phone.verifiedName && phone.quality === 'GREEN' && (
                              <CheckCircleOutlined
                                style={{
                                  position: 'absolute',
                                  bottom: -2,
                                  right: -2,
                                  fontSize: 20,
                                  color: '#52c41a',
                                  background: 'white',
                                  borderRadius: '50%'
                                }}
                              />
                            )}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                              <div>
                                <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 2 }}>
                                  {phone.name}
                                </div>
                                <div style={{ color: '#666', fontSize: 13 }}>
                                  {phone.phone}
                                </div>
                              </div>
                            </div>

                            <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                              <Tag
                                icon={phone.quality === 'GREEN' ? <CheckCircleOutlined /> : phone.quality === 'YELLOW' ? <HistoryOutlined /> : <CloseCircleOutlined />}
                                color={phone.quality === 'GREEN' ? 'success' : phone.quality === 'YELLOW' ? 'warning' : 'error'}
                                style={{ fontSize: 11, margin: 0 }}
                              >
                                {phone.quality}
                              </Tag>
                              <Tag
                                color={phone.status === 'CONNECTED' ? 'processing' : phone.status === 'DISCONNECTED' ? 'default' : 'error'}
                                style={{ fontSize: 11, margin: 0 }}
                              >
                                {phone.status}
                              </Tag>
                              <Tag
                                color="blue"
                                style={{ fontSize: 11, margin: 0 }}
                                title="Message Limit Tier"
                              >
                                {phone.messagingLimit === 'TIER_UNLIMITED' ? 'UNLIMITED' :
                                 phone.messagingLimit === 'TIER_100K' ? '100K/day' :
                                 phone.messagingLimit === 'TIER_10K' ? '10K/day' :
                                 phone.messagingLimit === 'TIER_1000' ? '1K/day' :
                                 phone.messagingLimit}
                              </Tag>
                            </div>

                            {phone.wabaName && (
                              <div style={{ marginTop: 6, fontSize: 11, color: '#999' }}>
                                WABA: {phone.wabaName}
                              </div>
                            )}
                          </div>
                        </div>
                      </Card>
                    </Col>
                  ))}
                </Row>

                {phoneNumbersData.length === 0 && (
                  <div style={{ textAlign: 'center', padding: '40px 20px', color: '#999' }}>
                    <PhoneOutlined style={{ fontSize: 48, marginBottom: 16 }} />
                    <div>No phone numbers connected</div>
                    <div style={{ marginTop: 8, fontSize: 12 }}>
                      Click "Sync from Meta" to fetch phone numbers
                    </div>
                  </div>
                )}
              </>
            )}
          </Tabs.TabPane>
        </Tabs>
      </Modal>
    </>
  );
};

export default TopBarMeta;