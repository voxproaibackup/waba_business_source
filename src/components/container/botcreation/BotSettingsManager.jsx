import React, { useState, useEffect } from 'react';
import {
  Card,
  Typography,
  Form,
  Input,
  Select,
  Switch,
  Button,
  Space,
  Row,
  Col,
  message,
  Tabs,
  Divider,
  InputNumber,
  TimePicker,
  Alert,
  Tag,
  Tooltip
} from 'antd';
import {
  SettingOutlined,
  SaveOutlined,
  ReloadOutlined,
  ThunderboltOutlined,
  BellOutlined,
  LockOutlined,
  ApiOutlined,
  ClockCircleOutlined,
  GlobalOutlined,
  MessageOutlined,
  SafetyOutlined,
  InfoCircleOutlined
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
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

    .ant-card-head-title {
      color: white;
    }
  }

  .ant-card-body {
    padding: 24px;
  }
`;

const SettingsSection = styled.div`
  margin-bottom: 24px;

  .section-title {
    font-size: 16px;
    font-weight: 600;
    color: #2d3748;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
`;

const BotSettingsManager = ({ botId, botName }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState(null);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    loadSettings();
  }, [botId]);

  const loadSettings = async () => {
    if (!botId) return;

    setLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/communication/whatsapp/bots/${botId}/settings`,
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'X-Tenant-ID': localStorage.getItem('tenant_id')
          }
        }
      );

      if (response.ok) {
        const result = await response.json();
        const settingsData = result.data || result;

        setSettings(settingsData);

        // Parse JSON fields if they're strings
        const formValues = {
          ...settingsData,
          bot_config: typeof settingsData.bot_config === 'string'
            ? JSON.parse(settingsData.bot_config)
            : settingsData.bot_config || {},
          notification_settings: typeof settingsData.notification_settings === 'string'
            ? JSON.parse(settingsData.notification_settings)
            : settingsData.notification_settings || {},
        };

        form.setFieldsValue(formValues);
      }
    } catch (error) {
      console.error('Load settings error:', error);
      message.error('Failed to load bot settings');
      // Set default values on error
      form.setFieldsValue(getDefaultSettings());
    } finally {
      setLoading(false);
    }
  };

  const getDefaultSettings = () => ({
    bot_name: botName || '',
    description: '',
    language: 'en',
    timezone: 'UTC',
    is_active: true,
    bot_config: {
      greeting_message: 'Hello! How can I help you today?',
      fallback_message: 'I didn\'t understand that. Please try again or type "help" for assistance.',
      timeout_minutes: 30,
      max_retries: 3,
      enable_typing_indicator: true,
      enable_read_receipts: true,
      enable_analytics: true,
    },
    webhook_url: '',
    webhook_secret: '',
    rate_limit: 100,
    notification_settings: {
      enable_notifications: true,
      notify_on_error: true,
      notify_on_limit: true,
    }
  });

  const handleSave = async (values) => {
    try {
      setSaving(true);

      const settingsData = {
        ...values,
        bot_config: JSON.stringify(values.bot_config || {}),
        notification_settings: JSON.stringify(values.notification_settings || {}),
      };

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/communication/whatsapp/bots/${botId}/settings`,
        {
          method: settings?.id ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'X-Tenant-ID': localStorage.getItem('tenant_id')
          },
          body: JSON.stringify(settingsData)
        }
      );

      if (response.ok) {
        const result = await response.json();
        setSettings(result.data || result);
        setHasChanges(false);
        message.success('Bot settings saved successfully');
      } else {
        const error = await response.json();
        throw new Error(error.message || 'Save failed');
      }
    } catch (error) {
      console.error('Save error:', error);
      message.error(`Failed to save settings: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (settings) {
      form.setFieldsValue(settings);
    } else {
      form.setFieldsValue(getDefaultSettings());
    }
    setHasChanges(false);
    message.info('Settings reset to last saved values');
  };

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <Row justify="space-between" align="middle" style={{ marginBottom: '24px' }}>
        <Col>
          <Title level={3} style={{ margin: 0, color: '#2d3748' }}>
            <SettingOutlined style={{ color: '#667eea', marginRight: '8px' }} />
            Bot Settings
          </Title>
          <Text type="secondary">
            Configure advanced settings for {botName || 'your bot'}
          </Text>
        </Col>
        <Col>
          <Space>
            <Button
              icon={<ReloadOutlined />}
              onClick={handleReset}
              disabled={!hasChanges}
            >
              Reset
            </Button>
            <Button
              type="primary"
              icon={<SaveOutlined />}
              onClick={() => form.submit()}
              loading={saving}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none'
              }}
            >
              Save Settings
            </Button>
          </Space>
        </Col>
      </Row>

      {hasChanges && (
        <Alert
          message="Unsaved Changes"
          description="You have unsaved changes. Remember to save your settings before leaving."
          type="warning"
          showIcon
          closable
          style={{ marginBottom: '24px' }}
        />
      )}

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSave}
        onValuesChange={() => setHasChanges(true)}
        initialValues={getDefaultSettings()}
      >
        <Tabs defaultActiveKey="general" type="card">
          {/* General Settings */}
          <TabPane
            tab={
              <Space>
                <GlobalOutlined />
                General
              </Space>
            }
            key="general"
          >
            <StyledCard loading={loading}>
              <SettingsSection>
                <div className="section-title">
                  <InfoCircleOutlined style={{ color: '#667eea' }} />
                  Basic Information
                </div>

                <Row gutter={16}>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="bot_name"
                      label="Bot Name"
                      rules={[{ required: true, message: 'Please enter bot name' }]}
                    >
                      <Input placeholder="Enter bot name" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="language"
                      label="Language"
                      rules={[{ required: true }]}
                    >
                      <Select placeholder="Select language">
                        <Option value="en">English</Option>
                        <Option value="es">Spanish</Option>
                        <Option value="fr">French</Option>
                        <Option value="de">German</Option>
                        <Option value="pt">Portuguese</Option>
                        <Option value="ar">Arabic</Option>
                        <Option value="hi">Hindi</Option>
                      </Select>
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item
                  name="description"
                  label="Description"
                >
                  <TextArea
                    rows={3}
                    placeholder="Describe what this bot does"
                  />
                </Form.Item>

                <Row gutter={16}>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="timezone"
                      label="Timezone"
                    >
                      <Select placeholder="Select timezone">
                        <Option value="UTC">UTC</Option>
                        <Option value="America/New_York">Eastern Time</Option>
                        <Option value="America/Chicago">Central Time</Option>
                        <Option value="America/Denver">Mountain Time</Option>
                        <Option value="America/Los_Angeles">Pacific Time</Option>
                        <Option value="Europe/London">London</Option>
                        <Option value="Europe/Paris">Paris</Option>
                        <Option value="Asia/Dubai">Dubai</Option>
                        <Option value="Asia/Kolkata">India</Option>
                        <Option value="Asia/Singapore">Singapore</Option>
                      </Select>
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="is_active"
                      label="Bot Status"
                      valuePropName="checked"
                    >
                      <Switch checkedChildren="Active" unCheckedChildren="Inactive" />
                    </Form.Item>
                  </Col>
                </Row>
              </SettingsSection>
            </StyledCard>
          </TabPane>

          {/* Behavior Settings */}
          <TabPane
            tab={
              <Space>
                <MessageOutlined />
                Behavior
              </Space>
            }
            key="behavior"
          >
            <StyledCard loading={loading}>
              <SettingsSection>
                <div className="section-title">
                  <ThunderboltOutlined style={{ color: '#667eea' }} />
                  Bot Behavior Configuration
                </div>

                <Form.Item
                  name={['bot_config', 'greeting_message']}
                  label="Greeting Message"
                  tooltip="The first message users see when they start a conversation"
                >
                  <TextArea
                    rows={2}
                    placeholder="Hello! How can I help you today?"
                  />
                </Form.Item>

                <Form.Item
                  name={['bot_config', 'fallback_message']}
                  label="Fallback Message"
                  tooltip="Message shown when bot doesn't understand user input"
                >
                  <TextArea
                    rows={2}
                    placeholder="I didn't understand that. Please try again."
                  />
                </Form.Item>

                <Row gutter={16}>
                  <Col xs={24} md={8}>
                    <Form.Item
                      name={['bot_config', 'timeout_minutes']}
                      label="Session Timeout (minutes)"
                      tooltip="How long before an inactive conversation expires"
                    >
                      <InputNumber min={1} max={1440} style={{ width: '100%' }} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={8}>
                    <Form.Item
                      name={['bot_config', 'max_retries']}
                      label="Max Retries"
                      tooltip="Maximum number of retry attempts for failed operations"
                    >
                      <InputNumber min={1} max={10} style={{ width: '100%' }} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={8}>
                    <Form.Item
                      name="rate_limit"
                      label="Rate Limit (requests/min)"
                      tooltip="Maximum number of requests per minute"
                    >
                      <InputNumber min={10} max={1000} style={{ width: '100%' }} />
                    </Form.Item>
                  </Col>
                </Row>

                <Divider />

                <Row gutter={16}>
                  <Col xs={24} md={8}>
                    <Form.Item
                      name={['bot_config', 'enable_typing_indicator']}
                      label="Typing Indicator"
                      valuePropName="checked"
                    >
                      <Switch checkedChildren="On" unCheckedChildren="Off" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={8}>
                    <Form.Item
                      name={['bot_config', 'enable_read_receipts']}
                      label="Read Receipts"
                      valuePropName="checked"
                    >
                      <Switch checkedChildren="On" unCheckedChildren="Off" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={8}>
                    <Form.Item
                      name={['bot_config', 'enable_analytics']}
                      label="Analytics Tracking"
                      valuePropName="checked"
                    >
                      <Switch checkedChildren="On" unCheckedChildren="Off" />
                    </Form.Item>
                  </Col>
                </Row>
              </SettingsSection>
            </StyledCard>
          </TabPane>

          {/* Integration Settings */}
          <TabPane
            tab={
              <Space>
                <ApiOutlined />
                Integration
              </Space>
            }
            key="integration"
          >
            <StyledCard loading={loading}>
              <SettingsSection>
                <div className="section-title">
                  <ApiOutlined style={{ color: '#667eea' }} />
                  Webhook & API Configuration
                </div>

                <Alert
                  message="Webhook Configuration"
                  description="Configure webhooks to receive real-time bot events and integrate with external systems."
                  type="info"
                  showIcon
                  style={{ marginBottom: '16px' }}
                />

                <Form.Item
                  name="webhook_url"
                  label="Webhook URL"
                  tooltip="URL where bot events will be sent"
                  rules={[
                    { type: 'url', message: 'Please enter a valid URL' }
                  ]}
                >
                  <Input
                    placeholder="https://your-domain.com/webhook"
                    prefix={<ApiOutlined />}
                  />
                </Form.Item>

                <Form.Item
                  name="webhook_secret"
                  label={
                    <Space>
                      Webhook Secret
                      <Tag color="warning">Sensitive</Tag>
                    </Space>
                  }
                  tooltip="Secret key used to verify webhook requests"
                >
                  <Input.Password
                    placeholder="Enter webhook secret key"
                    prefix={<LockOutlined />}
                  />
                </Form.Item>

                <Alert
                  message="Security Note"
                  description="Keep your webhook secret secure. It's used to verify that requests are coming from your bot and not malicious sources."
                  type="warning"
                  showIcon
                  style={{ marginTop: '16px' }}
                />
              </SettingsSection>
            </StyledCard>
          </TabPane>

          {/* Notifications */}
          <TabPane
            tab={
              <Space>
                <BellOutlined />
                Notifications
              </Space>
            }
            key="notifications"
          >
            <StyledCard loading={loading}>
              <SettingsSection>
                <div className="section-title">
                  <BellOutlined style={{ color: '#667eea' }} />
                  Notification Preferences
                </div>

                <Paragraph type="secondary">
                  Configure when and how you receive notifications about bot activity.
                </Paragraph>

                <Form.Item
                  name={['notification_settings', 'enable_notifications']}
                  label="Enable Notifications"
                  valuePropName="checked"
                >
                  <Switch checkedChildren="Enabled" unCheckedChildren="Disabled" />
                </Form.Item>

                <Divider />

                <Form.Item
                  name={['notification_settings', 'notify_on_error']}
                  label="Error Notifications"
                  valuePropName="checked"
                  tooltip="Get notified when bot encounters errors"
                >
                  <Switch checkedChildren="On" unCheckedChildren="Off" />
                </Form.Item>

                <Form.Item
                  name={['notification_settings', 'notify_on_limit']}
                  label="Rate Limit Notifications"
                  valuePropName="checked"
                  tooltip="Get notified when rate limits are reached"
                >
                  <Switch checkedChildren="On" unCheckedChildren="Off" />
                </Form.Item>

                <Alert
                  message="Coming Soon"
                  description="Email and SMS notification options will be available in a future update."
                  type="info"
                  showIcon
                  style={{ marginTop: '16px' }}
                />
              </SettingsSection>
            </StyledCard>
          </TabPane>

          {/* Advanced Settings */}
          <TabPane
            tab={
              <Space>
                <SafetyOutlined />
                Advanced
              </Space>
            }
            key="advanced"
          >
            <StyledCard loading={loading}>
              <SettingsSection>
                <div className="section-title">
                  <SafetyOutlined style={{ color: '#667eea' }} />
                  Advanced Configuration
                </div>

                <Alert
                  message="Advanced Settings"
                  description="These settings are for advanced users. Changing them may affect bot performance."
                  type="warning"
                  showIcon
                  style={{ marginBottom: '16px' }}
                />

                <Form.Item
                  name={['bot_config', 'enable_logging']}
                  label="Enable Detailed Logging"
                  valuePropName="checked"
                  tooltip="Log all bot interactions for debugging"
                >
                  <Switch checkedChildren="On" unCheckedChildren="Off" />
                </Form.Item>

                <Form.Item
                  name={['bot_config', 'enable_debug_mode']}
                  label="Debug Mode"
                  valuePropName="checked"
                  tooltip="Enable debug mode for development and testing"
                >
                  <Switch checkedChildren="On" unCheckedChildren="Off" />
                </Form.Item>

                <Form.Item
                  name={['bot_config', 'cache_ttl']}
                  label="Cache TTL (seconds)"
                  tooltip="How long to cache bot responses"
                >
                  <InputNumber min={0} max={3600} style={{ width: '100%' }} placeholder="3600" />
                </Form.Item>

                <Divider />

                <Alert
                  message="Danger Zone"
                  description="These actions are irreversible. Please proceed with caution."
                  type="error"
                  showIcon
                />
              </SettingsSection>
            </StyledCard>
          </TabPane>
        </Tabs>
      </Form>
    </div>
  );
};

export default BotSettingsManager;
