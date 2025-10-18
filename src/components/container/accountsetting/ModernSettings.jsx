import React, { useState } from 'react';
import {
  Card,
  Row,
  Col,
  Button,
  Typography,
  Space,
  Tabs,
  Form,
  Input,
  Switch,
  Select,
  Avatar,
  Upload,
  Divider,
  List,
  Badge,
  Tag,
  Alert,
  Slider,
  TimePicker,
  Checkbox,
  Radio,
  InputNumber,
  ColorPicker,
  notification
} from 'antd';
import {
  SettingOutlined,
  UserOutlined,
  SafetyOutlined,
  BellOutlined,
  ApiOutlined,
  TeamOutlined,
  GlobalOutlined,
  LockOutlined,
  KeyOutlined,
  CameraOutlined,
  SaveOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
  MailOutlined,
  PhoneOutlined,
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined,
  CloudOutlined,
  DatabaseOutlined,
  WifiOutlined
} from '@ant-design/icons';
import styled from 'styled-components';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { Password } = Input;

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

const SettingSection = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  border: 1px solid #e8e8e8;
`;

const ActionButton = styled(Button)`
  border-radius: 8px !important;
  
  &.ant-btn-primary {
    background: #25D366 !important;
    border-color: #25D366 !important;
  }
`;

const ProfileCard = styled(Card)`
  text-align: center;
  border-radius: 12px !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06) !important;
  border: 1px solid #e8e8e8 !important;
`;

const ModernSettings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [form] = Form.useForm();

  const handleSave = () => {
    notification.success({
      message: 'Settings Saved',
      description: 'Your settings have been updated successfully.',
      placement: 'topRight'
    });
  };

  const tabItems = [
    {
      key: 'profile',
      label: 'Profile',
      icon: <UserOutlined />,
      children: (
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={8}>
            <ProfileCard title="Profile Picture">
              <Avatar size={120} src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" />
              <br /><br />
              <Upload showUploadList={false}>
                <ActionButton icon={<CameraOutlined />}>
                  Change Photo
                </ActionButton>
              </Upload>
            </ProfileCard>
          </Col>
          
          <Col xs={24} lg={16}>
            <StyledCard title="Personal Information">
              <Form form={form} layout="vertical">
                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item label="First Name" name="firstName" initialValue="John">
                      <Input placeholder="Enter first name" />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="Last Name" name="lastName" initialValue="Smith">
                      <Input placeholder="Enter last name" />
                    </Form.Item>
                  </Col>
                </Row>
                
                <Form.Item label="Email" name="email" initialValue="john.smith@company.com">
                  <Input prefix={<MailOutlined />} placeholder="Enter email" />
                </Form.Item>
                
                <Form.Item label="Phone" name="phone" initialValue="+1 234-567-8901">
                  <Input prefix={<PhoneOutlined />} placeholder="Enter phone number" />
                </Form.Item>
                
                <Form.Item label="Department" name="department" initialValue="IT">
                  <Select placeholder="Select department">
                    <Option value="IT">IT</Option>
                    <Option value="Sales">Sales</Option>
                    <Option value="Support">Support</Option>
                    <Option value="Marketing">Marketing</Option>
                  </Select>
                </Form.Item>
                
                <Form.Item label="Bio" name="bio">
                  <Input.TextArea 
                    rows={3} 
                    placeholder="Tell us about yourself..."
                    maxLength={200}
                    showCount
                  />
                </Form.Item>
                
                <Form.Item>
                  <ActionButton type="primary" icon={<SaveOutlined />} onClick={handleSave}>
                    Save Changes
                  </ActionButton>
                </Form.Item>
              </Form>
            </StyledCard>
          </Col>
        </Row>
      )
    },
    {
      key: 'security',
      label: 'Security',
      icon: <SafetyOutlined />,
      children: (
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={12}>
            <StyledCard title="Password Settings">
              <Form layout="vertical">
                <Form.Item label="Current Password">
                  <Password placeholder="Enter current password" />
                </Form.Item>
                <Form.Item label="New Password">
                  <Password placeholder="Enter new password" />
                </Form.Item>
                <Form.Item label="Confirm Password">
                  <Password placeholder="Confirm new password" />
                </Form.Item>
                <Form.Item>
                  <ActionButton type="primary" icon={<LockOutlined />}>
                    Update Password
                  </ActionButton>
                </Form.Item>
              </Form>
            </StyledCard>
            
            <StyledCard title="Two-Factor Authentication" style={{ marginTop: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div>
                  <Text strong>Enable 2FA</Text>
                  <br />
                  <Text type="secondary">Add an extra layer of security</Text>
                </div>
                <Switch defaultChecked />
              </div>
              
              <Alert
                message="2FA is currently enabled"
                description="Your account is protected with two-factor authentication."
                type="success"
                showIcon
                style={{ marginBottom: 16 }}
              />
              
              <ActionButton icon={<KeyOutlined />}>
                View Recovery Codes
              </ActionButton>
            </StyledCard>
          </Col>
          
          <Col xs={24} lg={12}>
            <StyledCard title="Login Sessions">
              <List
                dataSource={[
                  { location: 'New York, USA', device: 'Chrome on Windows', time: 'Current session', active: true },
                  { location: 'London, UK', device: 'Safari on iPhone', time: '2 hours ago', active: false },
                  { location: 'Tokyo, Japan', device: 'Firefox on Mac', time: '1 day ago', active: false }
                ]}
                renderItem={item => (
                  <List.Item
                    actions={[
                      item.active ? 
                        <Badge status="success" text="Active" /> : 
                        <Button type="text" danger icon={<DeleteOutlined />}>End</Button>
                    ]}
                  >
                    <List.Item.Meta
                      title={item.device}
                      description={`${item.location} • ${item.time}`}
                    />
                  </List.Item>
                )}
              />
            </StyledCard>
            
            <StyledCard title="Security Alerts" style={{ marginTop: 24 }}>
              <div style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <Text>Email notifications for login attempts</Text>
                  <Switch defaultChecked />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <Text>SMS alerts for suspicious activity</Text>
                  <Switch />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text>Browser notifications</Text>
                  <Switch defaultChecked />
                </div>
              </div>
            </StyledCard>
          </Col>
        </Row>
      )
    },
    {
      key: 'notifications',
      label: 'Notifications',
      icon: <BellOutlined />,
      children: (
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={12}>
            <StyledCard title="Email Notifications">
              <List
                dataSource={[
                  { title: 'New messages', description: 'Get notified when you receive new messages', enabled: true },
                  { title: 'Weekly reports', description: 'Receive weekly activity summaries', enabled: true },
                  { title: 'System updates', description: 'Important system updates and maintenance', enabled: false },
                  { title: 'Marketing emails', description: 'Product updates and feature announcements', enabled: false }
                ]}
                renderItem={item => (
                  <List.Item
                    actions={[<Switch defaultChecked={item.enabled} />]}
                  >
                    <List.Item.Meta
                      title={item.title}
                      description={item.description}
                    />
                  </List.Item>
                )}
              />
            </StyledCard>
          </Col>
          
          <Col xs={24} lg={12}>
            <StyledCard title="Push Notifications">
              <List
                dataSource={[
                  { title: 'Real-time messages', description: 'Instant notifications for new messages', enabled: true },
                  { title: 'Mentions', description: 'When someone mentions you in a conversation', enabled: true },
                  { title: 'Bot alerts', description: 'Chatbot errors and important events', enabled: true },
                  { title: 'Team updates', description: 'Team member activities and changes', enabled: false }
                ]}
                renderItem={item => (
                  <List.Item
                    actions={[<Switch defaultChecked={item.enabled} />]}
                  >
                    <List.Item.Meta
                      title={item.title}
                      description={item.description}
                    />
                  </List.Item>
                )}
              />
            </StyledCard>
            
            <StyledCard title="Notification Schedule" style={{ marginTop: 24 }}>
              <Form layout="vertical">
                <Form.Item label="Quiet Hours">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <TimePicker defaultValue={null} format="HH:mm" />
                    <Text>to</Text>
                    <TimePicker defaultValue={null} format="HH:mm" />
                  </div>
                  <Text type="secondary">No notifications during these hours</Text>
                </Form.Item>
                
                <Form.Item label="Weekend Notifications">
                  <Switch />
                  <br />
                  <Text type="secondary">Receive notifications on weekends</Text>
                </Form.Item>
              </Form>
            </StyledCard>
          </Col>
        </Row>
      )
    },
    {
      key: 'integrations',
      label: 'Integrations',
      icon: <ApiOutlined />,
      children: (
        <Row gutter={[24, 24]}>
          <Col span={24}>
            <Alert
              message="API Integration"
              description="Connect external services and applications with your WhatsApp Business account."
              type="info"
              showIcon
              style={{ marginBottom: 24 }}
            />
          </Col>
          
          <Col xs={24} lg={8}>
            <StyledCard title="WhatsApp Business API">
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <Avatar size={48} style={{ background: '#25D366' }}>WA</Avatar>
                <br /><br />
                <Badge status="success" text="Connected" />
              </div>
              <Divider />
              <Text type="secondary">Phone Number:</Text>
              <br />
              <Text strong>+1 234-567-8900</Text>
              <br /><br />
              <Text type="secondary">Business Profile:</Text>
              <br />
              <Text strong>Verified</Text>
              <br /><br />
              <ActionButton>Configure</ActionButton>
            </StyledCard>
          </Col>
          
          <Col xs={24} lg={8}>
            <StyledCard title="CRM Integration">
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <Avatar size={48} style={{ background: '#1890ff' }}>CRM</Avatar>
                <br /><br />
                <Badge status="default" text="Not Connected" />
              </div>
              <Divider />
              <Paragraph type="secondary">
                Connect your CRM to sync contacts and conversation history.
              </Paragraph>
              <ActionButton type="primary">Connect CRM</ActionButton>
            </StyledCard>
          </Col>
          
          <Col xs={24} lg={8}>
            <StyledCard title="Analytics Tools">
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <Avatar size={48} style={{ background: '#fa8c16' }}>GA</Avatar>
                <br /><br />
                <Badge status="processing" text="Partial" />
              </div>
              <Divider />
              <Text type="secondary">Events Tracked:</Text>
              <br />
              <Text strong>12,847</Text>
              <br /><br />
              <Text type="secondary">Last Sync:</Text>
              <br />
              <Text strong>2 hours ago</Text>
              <br /><br />
              <ActionButton>Manage</ActionButton>
            </StyledCard>
          </Col>
          
          <Col span={24}>
            <StyledCard title="Webhooks">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <Title level={5}>Webhook Endpoints</Title>
                <ActionButton type="primary" icon={<PlusOutlined />}>Add Webhook</ActionButton>
              </div>
              
              <List
                dataSource={[
                  { url: 'https://api.example.com/webhook/messages', events: ['message.received', 'message.sent'], status: 'active' },
                  { url: 'https://crm.example.com/whatsapp/webhook', events: ['contact.created'], status: 'inactive' }
                ]}
                renderItem={item => (
                  <List.Item
                    actions={[
                      <Tag color={item.status === 'active' ? 'green' : 'default'}>{item.status}</Tag>,
                      <Button type="text" icon={<EditOutlined />} />,
                      <Button type="text" danger icon={<DeleteOutlined />} />
                    ]}
                  >
                    <List.Item.Meta
                      title={item.url}
                      description={`Events: ${item.events.join(', ')}`}
                    />
                  </List.Item>
                )}
              />
            </StyledCard>
          </Col>
        </Row>
      )
    },
    {
      key: 'preferences',
      label: 'Preferences',
      icon: <SettingOutlined />,
      children: (
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={12}>
            <StyledCard title="General Preferences">
              <Form layout="vertical">
                <Form.Item label="Language">
                  <Select defaultValue="en" style={{ width: '100%' }}>
                    <Option value="en">English</Option>
                    <Option value="es">Spanish</Option>
                    <Option value="fr">French</Option>
                    <Option value="de">German</Option>
                  </Select>
                </Form.Item>
                
                <Form.Item label="Timezone">
                  <Select defaultValue="utc-5" style={{ width: '100%' }}>
                    <Option value="utc-8">Pacific Time (UTC-8)</Option>
                    <Option value="utc-5">Eastern Time (UTC-5)</Option>
                    <Option value="utc+0">GMT (UTC+0)</Option>
                    <Option value="utc+1">Central European Time (UTC+1)</Option>
                  </Select>
                </Form.Item>
                
                <Form.Item label="Date Format">
                  <Radio.Group defaultValue="mm/dd/yyyy">
                    <Radio value="mm/dd/yyyy">MM/DD/YYYY</Radio>
                    <Radio value="dd/mm/yyyy">DD/MM/YYYY</Radio>
                    <Radio value="yyyy-mm-dd">YYYY-MM-DD</Radio>
                  </Radio.Group>
                </Form.Item>
                
                <Form.Item label="Theme">
                  <Radio.Group defaultValue="light">
                    <Radio value="light">Light</Radio>
                    <Radio value="dark">Dark</Radio>
                    <Radio value="auto">Auto</Radio>
                  </Radio.Group>
                </Form.Item>
              </Form>
            </StyledCard>
          </Col>
          
          <Col xs={24} lg={12}>
            <StyledCard title="Chat Preferences">
              <Form layout="vertical">
                <Form.Item>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <Text>Auto-save drafts</Text>
                    <Switch defaultChecked />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <Text>Show typing indicators</Text>
                    <Switch defaultChecked />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <Text>Enable message sounds</Text>
                    <Switch />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <Text>Auto-translate messages</Text>
                    <Switch />
                  </div>
                </Form.Item>
                
                <Form.Item label="Default Message Templates">
                  <Select mode="multiple" placeholder="Select templates" style={{ width: '100%' }}>
                    <Option value="greeting">Welcome Greeting</Option>
                    <Option value="away">Away Message</Option>
                    <Option value="closing">Closing Message</Option>
                  </Select>
                </Form.Item>
                
                <Form.Item label="Message Retention">
                  <Select defaultValue="90" style={{ width: '100%' }}>
                    <Option value="30">30 days</Option>
                    <Option value="90">90 days</Option>
                    <Option value="365">1 year</Option>
                    <Option value="forever">Forever</Option>
                  </Select>
                </Form.Item>
              </Form>
            </StyledCard>
            
            <StyledCard title="Performance" style={{ marginTop: 24 }}>
              <div style={{ marginBottom: 16 }}>
                <Text>Chat history to load</Text>
                <Slider 
                  defaultValue={50}
                  min={10}
                  max={100}
                  marks={{
                    10: '10',
                    50: '50',
                    100: '100'
                  }}
                />
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <Text>Enable hardware acceleration</Text>
                <Switch defaultChecked />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text>Optimize for low bandwidth</Text>
                <Switch />
              </div>
            </StyledCard>
          </Col>
        </Row>
      )
    }
  ];

  return (
    <ModernContainer>
      <HeaderSection>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <Title level={2} style={{ margin: 0, color: '#2c3e50' }}>
              <SettingOutlined style={{ marginRight: 12 }} />
              Settings
            </Title>
            <Paragraph style={{ margin: '8px 0 0', color: '#6b7280' }}>
              Manage your account preferences, security, and integrations
            </Paragraph>
          </div>
          
          <Space>
            <Button icon={<InfoCircleOutlined />}>Help</Button>
            <ActionButton type="primary" icon={<SaveOutlined />}>
              Save All Changes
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
          tabPosition="left"
        />
      </StyledCard>
    </ModernContainer>
  );
};

export default ModernSettings;