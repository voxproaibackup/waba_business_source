import React, { useState } from 'react';
import { Layout, Menu, Tabs, Card, Tag, Typography, Space, Button, Input, Select, Collapse, Badge, Alert, Divider } from 'antd';
import { ApiOutlined, CodeOutlined, ThunderboltOutlined, DollarOutlined, CheckCircleOutlined, CloseCircleOutlined, WarningOutlined } from '@ant-design/icons';
import './AdminAPIDocumentation.css';

const { Content, Sider } = Layout;
const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;
const { Panel } = Collapse;

/**
 * Admin API Documentation Component
 * Complete API reference for WhatsApp Admin Panel
 */
const AdminAPIDocumentation = () => {
  const [selectedCategory, setSelectedCategory] = useState('overview');
  const [testEndpoint, setTestEndpoint] = useState(null);
  const [testResponse, setTestResponse] = useState(null);

  // API Categories
  const apiCategories = [
    { key: 'overview', label: 'Overview', icon: <ApiOutlined /> },
    { key: 'templates', label: 'Templates', icon: <CodeOutlined />, count: 13 },
    { key: 'messages', label: 'Messages', icon: <CodeOutlined />, count: 13 },
    { key: 'contacts', label: 'Contacts', icon: <CodeOutlined />, count: 8 },
    { key: 'broadcasts', label: 'Broadcasts', icon: <CodeOutlined />, count: 10 },
    { key: 'flows', label: 'Flows', icon: <CodeOutlined />, count: 9 },
    { key: 'bots', label: 'Bots', icon: <CodeOutlined />, count: 9 },
    { key: 'media', label: 'Media', icon: <CodeOutlined />, count: 6 },
    { key: 'automation', label: 'Automation', icon: <CodeOutlined />, count: 8 },
    { key: 'phone-numbers', label: 'Phone Numbers', icon: <CodeOutlined />, count: 8 },
    { key: 'quick-replies', label: 'Quick Replies', icon: <CodeOutlined />, count: 5 },
    { key: 'pricing', label: 'Pricing', icon: <DollarOutlined />, count: 4 },
  ];

  // API Endpoints Data
  const apiEndpoints = {
    overview: {
      title: 'WhatsApp Admin API - Overview',
      description: 'Complete API reference for VConnect WhatsApp Business Manager Admin Panel',
      content: (
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <Alert
            message="API Base URL"
            description={
              <Space direction="vertical">
                <Text code>https://apiconnect.voxprosolutions.com:8095/api/v1</Text>
                <Text type="secondary">All endpoints are prefixed with /whatsapp-admin</Text>
              </Space>
            }
            type="info"
            showIcon
          />

          <Card title="Authentication" size="small">
            <Paragraph>
              All API requests require JWT authentication:
            </Paragraph>
            <pre style={{ background: '#f5f5f5', padding: '12px', borderRadius: '4px' }}>
{`Authorization: Bearer YOUR_JWT_TOKEN
X-Tenant-ID: YOUR_TENANT_ID`}
            </pre>
          </Card>

          <Card title="Quick Stats" size="small">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Space>
                <Badge status="success" />
                <Text strong>Total Endpoints:</Text>
                <Text>100+</Text>
              </Space>
              <Space>
                <Badge status="success" />
                <Text strong>Categories:</Text>
                <Text>12</Text>
              </Space>
              <Space>
                <Badge status="processing" />
                <Text strong>New Namespace:</Text>
                <Text code>/api/v1/whatsapp-admin/*</Text>
              </Space>
            </Space>
          </Card>

          <Card title="🔴 Pricing Integration Points" size="small">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Alert
                message="Message Sending"
                description="Regular messages within 24h = FREE | Templates = CHARGED"
                type="warning"
                showIcon
                icon={<DollarOutlined />}
              />
              <Alert
                message="Broadcast Campaigns"
                description="Cost = Recipients × Template Price"
                type="warning"
                showIcon
                icon={<DollarOutlined />}
              />
            </Space>
          </Card>
        </Space>
      )
    },

    templates: {
      title: 'Templates API',
      description: 'Manage WhatsApp message templates',
      endpoints: [
        {
          method: 'GET',
          path: '/whatsapp-admin/templates',
          description: 'Get all templates',
          status: 'working',
          pricing: 'Free (read only)',
          example: {
            request: 'GET /api/v1/whatsapp-admin/templates',
            headers: {
              'Authorization': 'Bearer {token}',
              'X-Tenant-ID': '{tenant_id}'
            },
            response: {
              success: true,
              data: [
                {
                  id: 1,
                  name: 'welcome_message',
                  category: 'MARKETING',
                  status: 'APPROVED',
                  language: 'en'
                }
              ]
            }
          }
        },
        {
          method: 'POST',
          path: '/whatsapp-admin/templates',
          description: 'Create new template',
          status: 'working',
          pricing: 'Free (creation only, sending is charged)',
          example: {
            request: 'POST /api/v1/whatsapp-admin/templates',
            body: {
              name: 'holiday_sale',
              category: 'MARKETING',
              language: 'en',
              body_text: 'Hi {{1}}, check our holiday sale!'
            },
            response: {
              success: true,
              message: 'Template created successfully',
              data: { id: 2, status: 'PENDING' }
            }
          }
        },
        {
          method: 'POST',
          path: '/whatsapp-admin/templates/{id}/favorite',
          description: 'Toggle template favorite status',
          status: 'working',
          pricing: 'Free',
          uiLocation: 'Templates screen → Star icon'
        },
        {
          method: 'GET',
          path: '/whatsapp-admin/templates/categories',
          description: 'Get template categories',
          status: 'working',
          pricing: 'Free'
        },
        {
          method: 'POST',
          path: '/whatsapp-admin/templates/{id}/submit',
          description: 'Submit template for Meta approval',
          status: 'working',
          pricing: 'Free'
        },
        {
          method: 'GET',
          path: '/whatsapp-admin/templates/export',
          description: 'Export templates to CSV',
          status: 'needs-verification',
          pricing: 'Free'
        }
      ]
    },

    messages: {
      title: 'Messages API',
      description: 'Send and manage WhatsApp messages',
      endpoints: [
        {
          method: 'POST',
          path: '/whatsapp-admin/messages/send-text',
          description: 'Send text message',
          status: 'working',
          pricing: '🔴 FREE within 24h window | CHARGED if template used',
          uiLocation: 'WhatsApp Chat → Send button',
          example: {
            request: 'POST /api/v1/whatsapp-admin/messages/send-text',
            body: {
              to: '+1234567890',
              text: 'Hello! How can I help you?'
            },
            response: {
              success: true,
              message_id: 'wamid.123456',
              conversation_type: 'service',
              charged: false
            }
          }
        },
        {
          method: 'POST',
          path: '/whatsapp-admin/messages/send-template',
          description: 'Send template message',
          status: 'working',
          pricing: '🔴 ALWAYS CHARGED - varies by country and category',
          uiLocation: 'WhatsApp Chat → Template dropdown',
          example: {
            request: 'POST /api/v1/whatsapp-admin/messages/send-template',
            body: {
              to: '+1234567890',
              template_name: 'welcome_message',
              language: 'en',
              parameters: ['John']
            },
            response: {
              success: true,
              message_id: 'wamid.123456',
              conversation_type: 'marketing',
              charged: true,
              cost: 0.05
            }
          }
        },
        {
          method: 'POST',
          path: '/whatsapp-admin/messages/send-image',
          description: 'Send image message',
          status: 'working',
          pricing: '🔴 FREE within 24h window | CHARGED outside window',
          uiLocation: 'WhatsApp Chat → Image upload'
        },
        {
          method: 'GET',
          path: '/whatsapp-admin/messages',
          description: 'Get message history',
          status: 'working',
          pricing: 'Free (read only)'
        },
        {
          method: 'GET',
          path: '/whatsapp-admin/messages/stats',
          description: 'Get message statistics',
          status: 'working',
          pricing: 'Free (read only)'
        }
      ]
    },

    contacts: {
      title: 'Contacts API',
      description: 'Manage contact database',
      endpoints: [
        {
          method: 'GET',
          path: '/whatsapp-admin/contacts',
          description: 'Get all contacts',
          status: 'working',
          pricing: 'Free',
          uiLocation: 'Contacts screen → Load'
        },
        {
          method: 'POST',
          path: '/whatsapp-admin/contacts',
          description: 'Create new contact',
          status: 'working',
          pricing: 'Free',
          uiLocation: 'Contacts screen → Add button'
        },
        {
          method: 'POST',
          path: '/whatsapp-admin/contacts/import',
          description: 'Import contacts from CSV',
          status: 'needs-verification',
          pricing: 'Free',
          uiLocation: 'Contacts screen → Import button'
        },
        {
          method: 'GET',
          path: '/whatsapp-admin/contacts/export',
          description: 'Export contacts to CSV',
          status: 'not-implemented',
          pricing: 'Free',
          uiLocation: 'Contacts screen → Export button'
        }
      ]
    },

    broadcasts: {
      title: 'Broadcasts API',
      description: 'Manage broadcast campaigns',
      endpoints: [
        {
          method: 'POST',
          path: '/whatsapp-admin/broadcasts',
          description: 'Create broadcast campaign',
          status: 'working',
          pricing: '🔴 CRITICAL: Cost = Recipients × Template Price',
          uiLocation: 'Broadcast screen → Create button',
          example: {
            request: 'POST /api/v1/whatsapp-admin/broadcasts',
            body: {
              name: 'Holiday Sale',
              template_id: 1,
              recipients: ['+1234567890', '+0987654321']
            },
            response: {
              success: true,
              broadcast_id: 5,
              estimated_cost: 0.10,
              recipient_count: 2
            }
          }
        },
        {
          method: 'POST',
          path: '/whatsapp-admin/broadcasts/{id}/start',
          description: 'Start broadcast campaign',
          status: 'working',
          pricing: '🔴 Charges applied when started',
          uiLocation: 'Broadcast screen → Start button'
        },
        {
          method: 'GET',
          path: '/whatsapp-admin/broadcasts/{id}/stats',
          description: 'Get broadcast statistics',
          status: 'needs-verification',
          pricing: 'Free'
        }
      ]
    },

    flows: {
      title: 'Flows API',
      description: 'Manage conversation flows',
      endpoints: [
        {
          method: 'GET',
          path: '/whatsapp-admin/flows',
          description: 'Get all flows',
          status: 'working',
          pricing: 'Free',
          uiLocation: 'Flows screen → Load'
        },
        {
          method: 'POST',
          path: '/whatsapp-admin/flows',
          description: 'Create new flow',
          status: 'needs-verification',
          pricing: 'Free (configuration only)'
        },
        {
          method: 'GET',
          path: '/whatsapp-admin/flows/categories',
          description: 'Get flow categories',
          status: 'not-implemented',
          pricing: 'Free',
          note: 'Endpoint returns 404 - needs implementation'
        }
      ]
    },

    bots: {
      title: 'Bots API',
      description: 'Manage chatbots',
      endpoints: [
        {
          method: 'GET',
          path: '/whatsapp-admin/bots',
          description: 'Get all bots',
          status: 'not-implemented',
          pricing: 'Free',
          uiLocation: 'Chat Bot screen → Load',
          note: 'Endpoint returns 404 - needs implementation'
        },
        {
          method: 'POST',
          path: '/whatsapp-admin/bots',
          description: 'Create new bot',
          status: 'needs-verification',
          pricing: 'Free (bot creation)',
          uiLocation: 'Chat Bot screen → Create button'
        },
        {
          method: 'POST',
          path: '/whatsapp-admin/bots/{id}/train',
          description: 'Train bot with data',
          status: 'needs-verification',
          pricing: 'Free'
        }
      ]
    },

    media: {
      title: 'Media API',
      description: 'Manage media library',
      endpoints: [
        {
          method: 'GET',
          path: '/whatsapp-admin/media',
          description: 'Get media list',
          status: 'working',
          pricing: 'Free (storage is free)',
          uiLocation: 'Media screen → Load'
        },
        {
          method: 'POST',
          path: '/whatsapp-admin/media/upload',
          description: 'Upload media file',
          status: 'working',
          pricing: 'Free (charged only when sent in message)',
          uiLocation: 'Media screen → Upload button',
          example: {
            request: 'POST /api/v1/whatsapp-admin/media/upload',
            contentType: 'multipart/form-data',
            body: 'FormData with file field',
            response: {
              success: true,
              media_id: 'media_123',
              url: 'https://...',
              type: 'image'
            }
          }
        }
      ]
    },

    automation: {
      title: 'Automation API',
      description: 'Manage automation rules',
      endpoints: [
        {
          method: 'GET',
          path: '/whatsapp-admin/automation/rules',
          description: 'Get all automation rules',
          status: 'needs-verification',
          pricing: 'Free (read only)',
          uiLocation: 'Routing screen → Load'
        },
        {
          method: 'POST',
          path: '/whatsapp-admin/automation/rules',
          description: 'Create automation rule',
          status: 'needs-verification',
          pricing: '🔴 Automated templates = CHARGED per execution',
          uiLocation: 'Routing screen → Create button'
        }
      ]
    },

    'phone-numbers': {
      title: 'Phone Numbers API',
      description: 'Manage WhatsApp phone numbers',
      endpoints: [
        {
          method: 'GET',
          path: '/whatsapp-admin/phone-numbers',
          description: 'Get all phone numbers',
          status: 'working',
          pricing: 'Free',
          uiLocation: 'WhatsApp SignUp screen → Load'
        }
      ]
    },

    'quick-replies': {
      title: 'Quick Replies API',
      description: 'Manage quick reply shortcuts',
      endpoints: [
        {
          method: 'GET',
          path: '/whatsapp-admin/quick-replies',
          description: 'Get all quick replies',
          status: 'working',
          pricing: 'Free',
          uiLocation: 'Chat window → Quick replies panel'
        }
      ]
    },

    pricing: {
      title: 'Pricing API',
      description: 'Get pricing information',
      endpoints: [
        {
          method: 'GET',
          path: '/whatsapp-admin/pricing',
          description: 'Get pricing rates',
          status: 'needs-verification',
          pricing: 'Free (information only)'
        },
        {
          method: 'GET',
          path: '/whatsapp-admin/pricing/calculate',
          description: 'Calculate message cost',
          status: 'needs-verification',
          pricing: 'Free (calculation only)'
        }
      ]
    }
  };

  // Render status badge
  const renderStatusBadge = (status) => {
    const statusConfig = {
      'working': { color: 'success', icon: <CheckCircleOutlined />, text: 'Working' },
      'needs-verification': { color: 'warning', icon: <WarningOutlined />, text: 'Needs Verification' },
      'not-implemented': { color: 'error', icon: <CloseCircleOutlined />, text: 'Not Implemented' }
    };

    const config = statusConfig[status] || statusConfig['needs-verification'];

    return (
      <Tag color={config.color} icon={config.icon}>
        {config.text}
      </Tag>
    );
  };

  // Render endpoint card
  const renderEndpoint = (endpoint, index) => (
    <Card
      key={index}
      size="small"
      style={{ marginBottom: 16 }}
      title={
        <Space>
          <Tag color={endpoint.method === 'GET' ? 'blue' : endpoint.method === 'POST' ? 'green' : endpoint.method === 'PUT' ? 'orange' : 'red'}>
            {endpoint.method}
          </Tag>
          <Text code>{endpoint.path}</Text>
        </Space>
      }
      extra={renderStatusBadge(endpoint.status)}
    >
      <Space direction="vertical" style={{ width: '100%' }}>
        <Paragraph>{endpoint.description}</Paragraph>

        {endpoint.pricing && (
          <Alert
            message="Pricing"
            description={endpoint.pricing}
            type={endpoint.pricing.includes('🔴') ? 'error' : 'info'}
            showIcon
            icon={<DollarOutlined />}
          />
        )}

        {endpoint.uiLocation && (
          <Text type="secondary">
            <strong>UI Location:</strong> {endpoint.uiLocation}
          </Text>
        )}

        {endpoint.note && (
          <Alert message={endpoint.note} type="warning" showIcon />
        )}

        {endpoint.example && (
          <Collapse ghost>
            <Panel header="View Example" key="1">
              <Space direction="vertical" style={{ width: '100%' }}>
                <div>
                  <Text strong>Request:</Text>
                  <pre style={{ background: '#f5f5f5', padding: '12px', borderRadius: '4px' }}>
                    {endpoint.example.request}
                    {endpoint.example.body && '\n\n' + JSON.stringify(endpoint.example.body, null, 2)}
                  </pre>
                </div>
                <div>
                  <Text strong>Response:</Text>
                  <pre style={{ background: '#f5f5f5', padding: '12px', borderRadius: '4px' }}>
                    {JSON.stringify(endpoint.example.response, null, 2)}
                  </pre>
                </div>
              </Space>
            </Panel>
          </Collapse>
        )}

        <Button type="link" size="small" onClick={() => setTestEndpoint(endpoint)}>
          <ThunderboltOutlined /> Test This Endpoint
        </Button>
      </Space>
    </Card>
  );

  // Render content based on selected category
  const renderContent = () => {
    const category = apiEndpoints[selectedCategory];

    if (!category) return null;

    if (category.content) {
      return category.content;
    }

    return (
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <div>
          <Title level={3}>{category.title}</Title>
          <Paragraph type="secondary">{category.description}</Paragraph>
        </div>

        {category.endpoints && category.endpoints.map((endpoint, index) =>
          renderEndpoint(endpoint, index)
        )}
      </Space>
    );
  };

  return (
    <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      <Sider
        width={280}
        style={{ background: '#fff', padding: '24px 0' }}
        breakpoint="lg"
        collapsedWidth="0"
      >
        <div style={{ padding: '0 24px 16px' }}>
          <Title level={4}>
            <ApiOutlined /> API Documentation
          </Title>
        </div>

        <Menu
          mode="inline"
          selectedKeys={[selectedCategory]}
          onClick={({ key }) => setSelectedCategory(key)}
          items={apiCategories.map(cat => ({
            key: cat.key,
            icon: cat.icon,
            label: (
              <Space>
                {cat.label}
                {cat.count && <Badge count={cat.count} style={{ backgroundColor: '#52c41a' }} />}
              </Space>
            )
          }))}
        />
      </Sider>

      <Layout>
        <Content style={{ padding: '24px', minHeight: 280 }}>
          <Card>
            {renderContent()}
          </Card>
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminAPIDocumentation;
