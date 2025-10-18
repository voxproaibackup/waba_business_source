import React, { useState, useEffect } from 'react';
import {
  Card,
  Form,
  Input,
  Button,
  Space,
  Typography,
  Divider,
  message,
  Row,
  Col,
  Switch,
  Tag,
  Alert,
  Spin
} from 'antd';
import {
  ApiOutlined,
  SaveOutlined,
  ReloadOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons';
import axios from 'axios';

const { Title, Text, Paragraph } = Typography;

const ConfigureAPIs = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [testingConnection, setTestingConnection] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState(null);
  const [apiConfig, setApiConfig] = useState({
    inbound_url: '',
    outbound_url: '',
    webhook_url: '',
    is_active: true,
    timeout: 30,
    retry_attempts: 3
  });

  // Get tenant info from localStorage
  const tenantId = localStorage.getItem('tenant_id') || '4'; // Default to test tenant
  const apiBaseUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    loadAPIConfiguration();
  }, []);

  const loadAPIConfiguration = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${apiBaseUrl}/communication/whatsapp/api-config/${tenantId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.data.success) {
        const config = response.data.data;
        setApiConfig(config);
        form.setFieldsValue(config);
      }
    } catch (error) {
      console.error('Failed to load API configuration:', error);
      // Set default values if no configuration exists
      form.setFieldsValue(apiConfig);
    } finally {
      setLoading(false);
    }
  };

  const saveConfiguration = async (values) => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(`${apiBaseUrl}/communication/whatsapp/api-config/${tenantId}`, values, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.data.success) {
        message.success('API configuration saved successfully!');
        setApiConfig(values);
      } else {
        message.error('Failed to save configuration');
      }
    } catch (error) {
      console.error('Save configuration error:', error);
      message.error('Failed to save API configuration');
    } finally {
      setLoading(false);
    }
  };

  const testConnection = async () => {
    setTestingConnection(true);
    try {
      const token = localStorage.getItem('token');
      const values = form.getFieldsValue();

      const response = await axios.post(`${apiBaseUrl}/communication/whatsapp/test-connection/${tenantId}`, values, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.data.success) {
        setConnectionStatus('success');
        message.success('Connection test successful!');
      } else {
        setConnectionStatus('error');
        message.error('Connection test failed');
      }
    } catch (error) {
      console.error('Connection test error:', error);
      setConnectionStatus('error');
      message.error('Failed to test connection');
    } finally {
      setTestingConnection(false);
    }
  };

  const resetToDefaults = () => {
    const defaults = {
      inbound_url: '',
      outbound_url: '',
      webhook_url: '',
      is_active: true,
      timeout: 30,
      retry_attempts: 3
    };
    form.setFieldsValue(defaults);
    setConnectionStatus(null);
  };

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <Card>
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <ApiOutlined style={{ fontSize: '48px', color: '#1890ff', marginBottom: '16px' }} />
            <Title level={2}>Configure APIs</Title>
            <Paragraph type="secondary">
              Set up your WhatsApp Business API endpoints for inbound and outbound message handling
            </Paragraph>
          </div>

          {/* Connection Status */}
          {connectionStatus && (
            <Alert
              message={connectionStatus === 'success' ? 'Connection Successful' : 'Connection Failed'}
              description={
                connectionStatus === 'success'
                  ? 'Your API endpoints are properly configured and responding.'
                  : 'Please check your API endpoints and try again.'
              }
              type={connectionStatus === 'success' ? 'success' : 'error'}
              icon={connectionStatus === 'success' ? <CheckCircleOutlined /> : <ExclamationCircleOutlined />}
              showIcon
              style={{ marginBottom: '16px' }}
            />
          )}

          <Spin spinning={loading}>
            <Form
              form={form}
              layout="vertical"
              onFinish={saveConfiguration}
              initialValues={apiConfig}
              size="large"
            >
              <Row gutter={[24, 16]}>
                {/* Inbound API Configuration */}
                <Col span={24}>
                  <Card type="inner" title="Inbound API Configuration" size="small">
                    <Form.Item
                      label="Inbound Webhook URL"
                      name="inbound_url"
                      rules={[
                        { required: true, message: 'Please enter the inbound webhook URL' },
                        { type: 'url', message: 'Please enter a valid URL' }
                      ]}
                    >
                      <Input
                        placeholder="https://your-domain.com/api/whatsapp/inbound"
                        prefix={<ApiOutlined />}
                      />
                    </Form.Item>
                    <Text type="secondary">
                      This URL will receive incoming WhatsApp messages from Meta's webhook
                    </Text>
                  </Card>
                </Col>

                {/* Outbound API Configuration */}
                <Col span={24}>
                  <Card type="inner" title="Outbound API Configuration" size="small">
                    <Form.Item
                      label="Outbound API URL"
                      name="outbound_url"
                      rules={[
                        { required: true, message: 'Please enter the outbound API URL' },
                        { type: 'url', message: 'Please enter a valid URL' }
                      ]}
                    >
                      <Input
                        placeholder="https://your-domain.com/api/whatsapp/send"
                        prefix={<ApiOutlined />}
                      />
                    </Form.Item>
                    <Text type="secondary">
                      This URL will be used to send outgoing WhatsApp messages
                    </Text>
                  </Card>
                </Col>

                {/* Webhook Configuration */}
                <Col span={24}>
                  <Card type="inner" title="Status Webhook Configuration" size="small">
                    <Form.Item
                      label="Status Webhook URL"
                      name="webhook_url"
                      rules={[
                        { type: 'url', message: 'Please enter a valid URL' }
                      ]}
                    >
                      <Input
                        placeholder="https://your-domain.com/api/whatsapp/status"
                        prefix={<ApiOutlined />}
                      />
                    </Form.Item>
                    <Text type="secondary">
                      Optional: Receive message delivery status updates
                    </Text>
                  </Card>
                </Col>

                {/* Advanced Settings */}
                <Col span={24}>
                  <Card type="inner" title="Advanced Settings" size="small">
                    <Row gutter={16}>
                      <Col span={8}>
                        <Form.Item
                          label="Request Timeout (seconds)"
                          name="timeout"
                          rules={[{ required: true, type: 'number', min: 5, max: 120 }]}
                        >
                          <Input type="number" min={5} max={120} />
                        </Form.Item>
                      </Col>
                      <Col span={8}>
                        <Form.Item
                          label="Retry Attempts"
                          name="retry_attempts"
                          rules={[{ required: true, type: 'number', min: 0, max: 10 }]}
                        >
                          <Input type="number" min={0} max={10} />
                        </Form.Item>
                      </Col>
                      <Col span={8}>
                        <Form.Item
                          label="Enable Configuration"
                          name="is_active"
                          valuePropName="checked"
                        >
                          <Switch
                            checkedChildren="Active"
                            unCheckedChildren="Inactive"
                          />
                        </Form.Item>
                      </Col>
                    </Row>
                  </Card>
                </Col>
              </Row>

              <Divider />

              {/* Action Buttons */}
              <Row justify="center" gutter={16}>
                <Col>
                  <Button
                    type="primary"
                    htmlType="submit"
                    icon={<SaveOutlined />}
                    loading={loading}
                    size="large"
                  >
                    Save Configuration
                  </Button>
                </Col>
                <Col>
                  <Button
                    type="default"
                    onClick={testConnection}
                    icon={<CheckCircleOutlined />}
                    loading={testingConnection}
                    size="large"
                  >
                    Test Connection
                  </Button>
                </Col>
                <Col>
                  <Button
                    type="default"
                    onClick={resetToDefaults}
                    icon={<ReloadOutlined />}
                    size="large"
                  >
                    Reset to Defaults
                  </Button>
                </Col>
              </Row>

              {/* Help Information */}
              <Card type="inner" title="Configuration Help" size="small" style={{ marginTop: '24px' }}>
                <Row gutter={16}>
                  <Col span={8}>
                    <Tag color="blue">Inbound URL</Tag>
                    <Text>Receives messages from WhatsApp users</Text>
                  </Col>
                  <Col span={8}>
                    <Tag color="green">Outbound URL</Tag>
                    <Text>Sends messages to WhatsApp users</Text>
                  </Col>
                  <Col span={8}>
                    <Tag color="orange">Webhook URL</Tag>
                    <Text>Receives delivery status updates</Text>
                  </Col>
                </Row>
              </Card>
            </Form>
          </Spin>
        </Space>
      </Card>
    </div>
  );
};

export default ConfigureAPIs;