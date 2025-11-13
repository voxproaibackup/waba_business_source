import React, { useState } from 'react';
import {
  Layout,
  Menu,
  Card,
  Tabs,
  Button,
  Input,
  Select,
  Space,
  Typography,
  Tag,
  Alert,
  Collapse,
  Row,
  Col,
  Badge,
  Form,
  Spin,
  message
} from 'antd';
import {
  ApiOutlined,
  ThunderboltOutlined,
  CodeOutlined,
  PlayCircleOutlined,
  CopyOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  WarningOutlined,
  DollarOutlined
} from '@ant-design/icons';
import axios from 'axios';
import './InteractiveAPIDocumentation.css';
import apiEndpointsData from './apiEndpointsData';

const { Content, Sider } = Layout;
const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;
const { Panel } = Collapse;
const { Option } = Select;

/**
 * Interactive API Documentation Component
 * Similar to LeadSquared API Docs with live testing
 */
const InteractiveAPIDocumentation = () => {
  const [selectedEndpoint, setSelectedEndpoint] = useState('templates-list');
  const [selectedLanguage, setSelectedLanguage] = useState('curl');
  const [testResponse, setTestResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [testParams, setTestParams] = useState({});
  const [testBody, setTestBody] = useState('');
  const [testHeaders, setTestHeaders] = useState({
    'Authorization': 'Bearer YOUR_TOKEN_HERE',
    'Content-Type': 'application/json'
  });

  const apiBaseUrl = 'https://apiconnect.voxprosolutions.com:8095/api/v1';

  // API Endpoints Structure - Imported from apiEndpointsData.js (132 endpoints total)
  const apiEndpoints = apiEndpointsData;

  // Generate code examples
  const generateCodeExample = (endpoint, language) => {
    const fullUrl = `${apiBaseUrl}${endpoint.path.replace('{id}', '1')}`;
    const token = testHeaders.Authorization.replace('Bearer ', '');

    switch (language) {
      case 'curl':
        if (endpoint.method === 'GET') {
          return `curl -X GET "${fullUrl}" \\
  -H "Authorization: Bearer ${token}" \\
  -H "Content-Type: application/json"`;
        } else {
          const body = endpoint.sampleRequest ? JSON.stringify(endpoint.sampleRequest, null, 2) : '{}';
          return `curl -X ${endpoint.method} "${fullUrl}" \\
  -H "Authorization: Bearer ${token}" \\
  -H "Content-Type: application/json" \\
  -d '${body}'`;
        }

      case 'javascript':
        const jsBody = endpoint.sampleRequest ? JSON.stringify(endpoint.sampleRequest, null, 2) : 'null';
        return `const axios = require('axios');

const response = await axios.${endpoint.method.toLowerCase()}(
  '${fullUrl}',
  ${endpoint.method !== 'GET' ? jsBody : 'null'},
  {
    headers: {
      'Authorization': 'Bearer ${token}',
      'Content-Type': 'application/json'
    }
  }
);

console.log(response.data);`;

      case 'python':
        const pyBody = endpoint.sampleRequest ? JSON.stringify(endpoint.sampleRequest, null, 2) : '{}';
        return `import requests

url = "${fullUrl}"
headers = {
    "Authorization": "Bearer ${token}",
    "Content-Type": "application/json"
}
${endpoint.method !== 'GET' ? `data = ${pyBody}\n` : ''}
response = requests.${endpoint.method.toLowerCase()}(url, headers=headers${endpoint.method !== 'GET' ? ', json=data' : ''})
print(response.json())`;

      case 'php':
        const phpBody = endpoint.sampleRequest ? JSON.stringify(endpoint.sampleRequest, null, 2) : '{}';
        return `<?php
$curl = curl_init();

curl_setopt_array($curl, array(
  CURLOPT_URL => "${fullUrl}",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => "${endpoint.method}",
  ${endpoint.method !== 'GET' ? `CURLOPT_POSTFIELDS => '${phpBody}',` : ''}
  CURLOPT_HTTPHEADER => array(
    "Authorization: Bearer ${token}",
    "Content-Type: application/json"
  ),
));

$response = curl_exec($curl);
curl_close($curl);

echo $response;
?>`;

      default:
        return '// Select a language';
    }
  };

  // Execute API test
  const executeTest = async () => {
    const endpoint = apiEndpoints[selectedEndpoint];
    if (!endpoint) return;

    setLoading(true);
    setTestResponse(null);

    try {
      const token = localStorage.getItem('token');
      const fullUrl = `${apiBaseUrl}${endpoint.path.replace('{id}', '1')}`;

      const config = {
        method: endpoint.method,
        url: fullUrl,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          ...testHeaders
        }
      };

      if (endpoint.method !== 'GET' && testBody) {
        config.data = JSON.parse(testBody);
      }

      const response = await axios(config);

      setTestResponse({
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
        data: response.data,
        success: true
      });

      message.success('API request successful!');
    } catch (error) {
      setTestResponse({
        status: error.response?.status || 500,
        statusText: error.response?.statusText || 'Error',
        data: error.response?.data || { error: error.message },
        success: false
      });

      message.error('API request failed!');
    } finally {
      setLoading(false);
    }
  };

  // Copy code to clipboard
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    message.success('Code copied to clipboard!');
  };

  // Render endpoint details
  const renderEndpointDetails = () => {
    const endpoint = apiEndpoints[selectedEndpoint];
    if (!endpoint) return null;

    return (
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* Header */}
        <div>
          <Space>
            <Tag color={endpoint.method === 'GET' ? 'blue' : endpoint.method === 'POST' ? 'green' : 'orange'}>
              {endpoint.method}
            </Tag>
            <Title level={3} style={{ margin: 0 }}>{endpoint.title}</Title>
            {endpoint.status === 'working' && <Tag color="success" icon={<CheckCircleOutlined />}>Working</Tag>}
            {endpoint.status === 'not-implemented' && <Tag color="error" icon={<CloseCircleOutlined />}>Not Implemented</Tag>}
          </Space>
          <Paragraph style={{ marginTop: 8 }}>{endpoint.description}</Paragraph>
        </div>

        {/* Pricing Alert */}
        {endpoint.pricing && (
          <Alert
            message="Pricing Information"
            description={endpoint.pricing}
            type={endpoint.pricing.includes('🔴') ? 'error' : 'info'}
            showIcon
            icon={<DollarOutlined />}
          />
        )}

        {/* Endpoint Path */}
        <Card size="small" title="Endpoint">
          <Space direction="vertical" style={{ width: '100%' }}>
            <Text code style={{ fontSize: 16 }}>{apiBaseUrl}{endpoint.path}</Text>
            {endpoint.uiLocation && (
              <Text type="secondary"><strong>UI Location:</strong> {endpoint.uiLocation}</Text>
            )}
          </Space>
        </Card>

        {/* Parameters */}
        {endpoint.parameters && endpoint.parameters.length > 0 && (
          <Card size="small" title="Parameters">
            {endpoint.parameters.map((param, index) => (
              <div key={index} style={{ marginBottom: 12 }}>
                <Space>
                  <Text strong>{param.name}</Text>
                  <Tag color={param.type === 'body' ? 'blue' : param.type === 'path' ? 'green' : 'purple'}>
                    {param.type}
                  </Tag>
                  {param.required && <Tag color="red">required</Tag>}
                </Space>
                <Paragraph style={{ marginLeft: 24, marginTop: 4 }}>{param.description}</Paragraph>
              </div>
            ))}
          </Card>
        )}

        {/* Try It Out */}
        <Card
          size="small"
          title={
            <Space>
              <PlayCircleOutlined />
              Try It Out
            </Space>
          }
          extra={
            <Button
              type="primary"
              icon={<ThunderboltOutlined />}
              onClick={executeTest}
              loading={loading}
            >
              Execute
            </Button>
          }
        >
          <Space direction="vertical" style={{ width: '100%' }}>
            {endpoint.method !== 'GET' && (
              <div>
                <Text strong>Request Body:</Text>
                <TextArea
                  rows={8}
                  value={testBody || (endpoint.sampleRequest ? JSON.stringify(endpoint.sampleRequest, null, 2) : '')}
                  onChange={(e) => setTestBody(e.target.value)}
                  placeholder="Enter JSON request body"
                  style={{ fontFamily: 'monospace', marginTop: 8 }}
                />
              </div>
            )}

            {testResponse && (
              <div style={{ marginTop: 16 }}>
                <Space style={{ marginBottom: 8 }}>
                  <Text strong>Response:</Text>
                  <Tag color={testResponse.success ? 'success' : 'error'}>
                    {testResponse.status} {testResponse.statusText}
                  </Tag>
                </Space>
                <pre style={{
                  background: testResponse.success ? '#f6ffed' : '#fff2f0',
                  padding: '12px',
                  borderRadius: '4px',
                  border: `1px solid ${testResponse.success ? '#b7eb8f' : '#ffccc7'}`,
                  maxHeight: '400px',
                  overflow: 'auto'
                }}>
                  {JSON.stringify(testResponse.data, null, 2)}
                </pre>
              </div>
            )}
          </Space>
        </Card>

        {/* Code Examples */}
        <Card
          size="small"
          title={
            <Space>
              <CodeOutlined />
              Code Examples
            </Space>
          }
          extra={
            <Select
              value={selectedLanguage}
              onChange={setSelectedLanguage}
              style={{ width: 150 }}
            >
              <Option value="curl">cURL</Option>
              <Option value="javascript">JavaScript</Option>
              <Option value="python">Python</Option>
              <Option value="php">PHP</Option>
            </Select>
          }
        >
          <div style={{ position: 'relative' }}>
            <pre style={{
              background: '#2d2d2d',
              color: '#f8f8f2',
              padding: '16px',
              borderRadius: '4px',
              overflow: 'auto',
              maxHeight: '400px'
            }}>
              {generateCodeExample(endpoint, selectedLanguage)}
            </pre>
            <Button
              size="small"
              icon={<CopyOutlined />}
              style={{ position: 'absolute', top: 8, right: 8 }}
              onClick={() => copyToClipboard(generateCodeExample(endpoint, selectedLanguage))}
            >
              Copy
            </Button>
          </div>
        </Card>

        {/* Sample Response */}
        {endpoint.sampleResponse && (
          <Card size="small" title="Sample Response">
            <pre style={{
              background: '#f5f5f5',
              padding: '12px',
              borderRadius: '4px',
              overflow: 'auto',
              maxHeight: '400px'
            }}>
              {JSON.stringify(endpoint.sampleResponse, null, 2)}
            </pre>
          </Card>
        )}
      </Space>
    );
  };

  // Group endpoints by category
  const groupedEndpoints = {};
  Object.keys(apiEndpoints).forEach(key => {
    const endpoint = apiEndpoints[key];
    if (!groupedEndpoints[endpoint.category]) {
      groupedEndpoints[endpoint.category] = [];
    }
    groupedEndpoints[endpoint.category].push({ key, ...endpoint });
  });

  return (
    <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      {/* Sidebar */}
      <Sider
        width={280}
        style={{ background: '#fff', overflow: 'auto', height: '100vh', position: 'fixed', left: 0 }}
        breakpoint="lg"
        collapsedWidth="0"
      >
        <div style={{ padding: '24px 16px 16px' }}>
          <Title level={4}>
            <ApiOutlined /> API Documentation
          </Title>
          <Text type="secondary">Interactive Testing</Text>
        </div>

        <Menu
          mode="inline"
          selectedKeys={[selectedEndpoint]}
          onClick={({ key }) => setSelectedEndpoint(key)}
        >
          {Object.keys(groupedEndpoints).map(category => (
            <Menu.SubMenu
              key={category}
              title={
                <Space>
                  <Text strong>{category}</Text>
                  <Badge count={groupedEndpoints[category].length} style={{ backgroundColor: '#52c41a' }} />
                </Space>
              }
            >
              {groupedEndpoints[category].map(endpoint => (
                <Menu.Item key={endpoint.key}>
                  <Space>
                    <Tag color={endpoint.method === 'GET' ? 'blue' : endpoint.method === 'POST' ? 'green' : 'orange'} style={{ minWidth: 45 }}>
                      {endpoint.method}
                    </Tag>
                    <Text ellipsis style={{ maxWidth: 150 }}>{endpoint.title}</Text>
                  </Space>
                </Menu.Item>
              ))}
            </Menu.SubMenu>
          ))}
        </Menu>
      </Sider>

      {/* Main Content */}
      <Layout style={{ marginLeft: 280 }}>
        <Content style={{ padding: '24px', minHeight: 280 }}>
          <Card>
            {renderEndpointDetails()}
          </Card>
        </Content>
      </Layout>
    </Layout>
  );
};

export default InteractiveAPIDocumentation;
