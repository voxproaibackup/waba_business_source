import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  Card,
  Typography,
  Button,
  Space,
  Row,
  Col,
  Modal,
  Form,
  Input,
  Select,
  Drawer,
  Badge,
  Tag,
  message,
  Popconfirm,
  Tooltip,
  Alert,
  Steps,
  Timeline,
  Progress,
  Tabs,
  Divider
} from 'antd';
import {
  PlusOutlined,
  PlayCircleOutlined,
  SaveOutlined,
  UndoOutlined,
  RedoOutlined,
  DeleteOutlined,
  SettingOutlined,
  BugOutlined,
  ThunderboltOutlined,
  MessageOutlined,
  QuestionCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  CodeOutlined,
  ApartmentOutlined,
  FireOutlined,
  RobotOutlined
} from '@ant-design/icons';
import styled from 'styled-components';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;
const { TabPane } = Tabs;

// Styled Components
const FlowBuilderContainer = styled.div`
  height: calc(100vh - 120px);
  display: flex;
  background: #f8f9fa;
  border-radius: 12px;
  overflow: hidden;
`;

const NodePalette = styled.div`
  width: 280px;
  background: white;
  border-right: 1px solid #e8e9f3;
  padding: 16px;
  overflow-y: auto;

  .node-category {
    margin-bottom: 24px;
  }

  .category-title {
    font-size: 14px;
    font-weight: 600;
    color: #2d3748;
    margin-bottom: 12px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .node-item {
    display: flex;
    align-items: center;
    padding: 12px;
    background: #f8f9fa;
    border: 1px solid #e8e9f3;
    border-radius: 8px;
    margin-bottom: 8px;
    cursor: grab;
    transition: all 0.2s ease;

    &:hover {
      border-color: #667eea;
      background: #f0f4ff;
      transform: translateY(-1px);
    }

    &:active {
      cursor: grabbing;
    }

    .node-icon {
      font-size: 20px;
      margin-right: 12px;
      width: 24px;
      text-align: center;
    }

    .node-info {
      flex: 1;
    }

    .node-name {
      font-weight: 500;
      color: #2d3748;
      margin-bottom: 2px;
    }

    .node-description {
      font-size: 12px;
      color: #64748b;
    }
  }
`;

const FlowCanvas = styled.div`
  flex: 1;
  position: relative;
  background: white;
  background-image:
    radial-gradient(circle, #e2e8f0 1px, transparent 1px);
  background-size: 20px 20px;
`;

const CanvasHeader = styled.div`
  position: absolute;
  top: 16px;
  left: 16px;
  right: 16px;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  padding: 12px 16px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const SimulatorPanel = styled.div`
  width: 350px;
  background: white;
  border-left: 1px solid #e8e9f3;
  display: flex;
  flex-direction: column;
`;

const SimulatorHeader = styled.div`
  padding: 16px;
  border-bottom: 1px solid #e8e9f3;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;

  .simulator-title {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 4px;
  }

  .simulator-subtitle {
    font-size: 12px;
    opacity: 0.9;
  }
`;

const SimulatorContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px;
`;

const StepCard = styled.div`
  background: ${props =>
    props.status === 'success' ? '#f6ffed' :
    props.status === 'error' ? '#fff2f0' :
    props.status === 'running' ? '#f0f4ff' : '#fafafa'
  };
  border: 1px solid ${props =>
    props.status === 'success' ? '#b7eb8f' :
    props.status === 'error' ? '#ffccc7' :
    props.status === 'running' ? '#adc6ff' : '#d9d9d9'
  };
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;

  .step-header {
    display: flex;
    justify-content: between;
    align-items: center;
    margin-bottom: 8px;
  }

  .step-content {
    font-size: 14px;
    color: #2d3748;
  }

  .step-variables {
    margin-top: 8px;
    padding: 8px;
    background: rgba(0, 0, 0, 0.02);
    border-radius: 4px;
    font-family: 'Monaco', 'Menlo', monospace;
    font-size: 12px;
  }
`;

const VisualFlowBuilder = ({ botId, botName, onSave }) => {
  const [flows, setFlows] = useState([]);
  const [currentFlow, setCurrentFlow] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [simulatorVisible, setSimulatorVisible] = useState(true);
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [simulationSteps, setSimulationSteps] = useState([]);
  const [form] = Form.useForm();
  const canvasRef = useRef(null);

  // Node types for the palette
  const nodeTypes = [
    {
      category: 'Triggers',
      nodes: [
        {
          type: 'start',
          name: 'Start',
          description: 'Flow entry point',
          icon: <PlayCircleOutlined style={{ color: '#52c41a' }} />,
          color: '#52c41a'
        },
        {
          type: 'keyword_trigger',
          name: 'Keyword Trigger',
          description: 'Trigger on specific words',
          icon: <CodeOutlined style={{ color: '#1890ff' }} />,
          color: '#1890ff'
        },
        {
          type: 'ice_breaker_trigger',
          name: 'Ice Breaker',
          description: 'Trigger from ice breaker',
          icon: <FireOutlined style={{ color: '#fa8c16' }} />,
          color: '#fa8c16'
        }
      ]
    },
    {
      category: 'Messages',
      nodes: [
        {
          type: 'text_message',
          name: 'Text Message',
          description: 'Send text response',
          icon: <MessageOutlined style={{ color: '#722ed1' }} />,
          color: '#722ed1'
        },
        {
          type: 'template_message',
          name: 'Template Message',
          description: 'Send template message',
          icon: <ApartmentOutlined style={{ color: '#13c2c2' }} />,
          color: '#13c2c2'
        },
        {
          type: 'media_message',
          name: 'Media Message',
          description: 'Send image/video/audio',
          icon: <ThunderboltOutlined style={{ color: '#eb2f96' }} />,
          color: '#eb2f96'
        }
      ]
    },
    {
      category: 'Logic',
      nodes: [
        {
          type: 'condition',
          name: 'Condition',
          description: 'Branch based on condition',
          icon: <QuestionCircleOutlined style={{ color: '#fa541c' }} />,
          color: '#fa541c'
        },
        {
          type: 'user_input',
          name: 'User Input',
          description: 'Wait for user response',
          icon: <MessageOutlined style={{ color: '#52c41a' }} />,
          color: '#52c41a'
        },
        {
          type: 'delay',
          name: 'Delay',
          description: 'Wait before next step',
          icon: <CloseCircleOutlined style={{ color: '#faad14' }} />,
          color: '#faad14'
        }
      ]
    },
    {
      category: 'Actions',
      nodes: [
        {
          type: 'webhook',
          name: 'Webhook',
          description: 'Call external API',
          icon: <ThunderboltOutlined style={{ color: '#1890ff' }} />,
          color: '#1890ff'
        },
        {
          type: 'save_data',
          name: 'Save Data',
          description: 'Store user information',
          icon: <SettingOutlined style={{ color: '#722ed1' }} />,
          color: '#722ed1'
        },
        {
          type: 'human_handoff',
          name: 'Human Handoff',
          description: 'Transfer to agent',
          icon: <RobotOutlined style={{ color: '#fa8c16' }} />,
          color: '#fa8c16'
        }
      ]
    },
    {
      category: 'End Points',
      nodes: [
        {
          type: 'end_success',
          name: 'End (Success)',
          description: 'Successful completion',
          icon: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
          color: '#52c41a'
        },
        {
          type: 'end_error',
          name: 'End (Error)',
          description: 'Error termination',
          icon: <CloseCircleOutlined style={{ color: '#ff4d4f' }} />,
          color: '#ff4d4f'
        }
      ]
    }
  ];

  // Sample flow data
  const sampleFlows = [
    {
      id: 1,
      name: 'Welcome Flow',
      description: 'Greet new users and provide options',
      flow_type: 'conversation',
      is_active: true,
      is_published: true,
      created_at: '2024-01-20T10:30:00Z',
      flow_data: {
        nodes: [
          {
            id: 'start-1',
            type: 'start',
            position: { x: 100, y: 100 },
            data: { label: 'Start' }
          },
          {
            id: 'msg-1',
            type: 'text_message',
            position: { x: 300, y: 100 },
            data: {
              label: 'Welcome Message',
              message: 'Welcome to our service! How can I help you today?',
              message_type: 'text'
            }
          },
          {
            id: 'input-1',
            type: 'user_input',
            position: { x: 500, y: 100 },
            data: {
              label: 'Get User Choice',
              prompt: 'Please choose an option:',
              input_type: 'choice',
              options: ['Get Info', 'Support', 'Pricing'],
              variable_name: 'user_choice'
            }
          },
          {
            id: 'end-1',
            type: 'end_success',
            position: { x: 700, y: 100 },
            data: { label: 'End' }
          }
        ],
        edges: [
          { id: 'e1', source: 'start-1', target: 'msg-1' },
          { id: 'e2', source: 'msg-1', target: 'input-1' },
          { id: 'e3', source: 'input-1', target: 'end-1' }
        ]
      }
    },
    {
      id: 2,
      name: 'Support Flow',
      description: 'Handle customer support requests',
      flow_type: 'automation',
      is_active: true,
      is_published: false,
      created_at: '2024-01-19T15:45:00Z',
      flow_data: {
        nodes: [
          {
            id: 'start-2',
            type: 'start',
            position: { x: 100, y: 150 },
            data: { label: 'Start Support' }
          },
          {
            id: 'condition-1',
            type: 'condition',
            position: { x: 300, y: 150 },
            data: {
              label: 'Check Business Hours',
              condition: 'business_hours == true',
              condition_type: 'variable'
            }
          },
          {
            id: 'msg-support',
            type: 'text_message',
            position: { x: 500, y: 100 },
            data: {
              label: 'Connect to Agent',
              message: 'Connecting you to our support team...',
              message_type: 'text'
            }
          },
          {
            id: 'msg-offline',
            type: 'text_message',
            position: { x: 500, y: 200 },
            data: {
              label: 'Offline Message',
              message: 'We are currently offline. Please leave a message.',
              message_type: 'text'
            }
          }
        ],
        edges: [
          { id: 'e1', source: 'start-2', target: 'condition-1' },
          {
            id: 'e2',
            source: 'condition-1',
            target: 'msg-support',
            data: { condition: 'true' }
          },
          {
            id: 'e3',
            source: 'condition-1',
            target: 'msg-offline',
            data: { condition: 'false' }
          }
        ]
      }
    }
  ];

  useEffect(() => {
    loadFlows();
  }, [botId]);

  const loadFlows = async () => {
    setLoading(true);
    try {
      // Simulate API call - replace with actual API
      setTimeout(() => {
        setFlows(sampleFlows);
        if (sampleFlows.length > 0) {
          setCurrentFlow(sampleFlows[0]);
        }
        setLoading(false);
      }, 500);
    } catch (error) {
      message.error('Failed to load flows');
      setLoading(false);
    }
  };

  const handleCreateFlow = () => {
    setModalVisible(true);
    form.resetFields();
  };

  const handleCreateSubmit = async (values) => {
    try {
      setLoading(true);

      const newFlow = {
        id: Date.now(),
        ...values,
        flow_data: {
          nodes: [
            {
              id: 'start-' + Date.now(),
              type: 'start',
              position: { x: 100, y: 100 },
              data: { label: 'Start' }
            }
          ],
          edges: []
        },
        is_active: true,
        is_published: false,
        created_at: new Date().toISOString()
      };

      setFlows(prev => [newFlow, ...prev]);
      setCurrentFlow(newFlow);
      setModalVisible(false);
      message.success('Flow created successfully');
    } catch (error) {
      message.error('Failed to create flow');
    } finally {
      setLoading(false);
    }
  };

  const handleSimulateFlow = async () => {
    if (!currentFlow) {
      message.warning('Please select a flow to simulate');
      return;
    }

    setSimulationRunning(true);
    setSimulationSteps([]);

    try {
      // Simulate API call to backend simulator
      const simulationData = {
        flow_id: currentFlow.id,
        start_node_id: 'start-1',
        test_data: {
          user_name: 'Test User',
          phone_number: '+1234567890',
          business_hours: true
        },
        phone_number: '+1234567890'
      };

      // Simulate progressive execution
      const steps = [
        {
          step: 1,
          node_id: 'start-1',
          node_type: 'start',
          result: { output: 'Flow started', success: true },
          status: 'success'
        },
        {
          step: 2,
          node_id: 'msg-1',
          node_type: 'text_message',
          result: {
            output: 'Welcome to our service! How can I help you today?',
            message_type: 'text',
            success: true
          },
          status: 'success'
        },
        {
          step: 3,
          node_id: 'input-1',
          node_type: 'user_input',
          result: {
            output: 'Please choose an option:',
            simulated_input: 'Get Info',
            input_type: 'choice',
            success: true
          },
          status: 'success'
        },
        {
          step: 4,
          node_id: 'end-1',
          node_type: 'end_success',
          result: { output: 'Flow completed successfully', success: true },
          status: 'success'
        }
      ];

      // Simulate progressive execution with delays
      for (const step of steps) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        setSimulationSteps(prev => [...prev, step]);
      }

      message.success('Flow simulation completed successfully');
    } catch (error) {
      message.error('Flow simulation failed');
    } finally {
      setSimulationRunning(false);
    }
  };

  const handleSaveFlow = async () => {
    if (!currentFlow) {
      message.warning('No flow to save');
      return;
    }

    try {
      setLoading(true);
      // Simulate API call to save flow
      setTimeout(() => {
        message.success('Flow saved successfully');
        setLoading(false);
        if (onSave) {
          onSave(currentFlow);
        }
      }, 500);
    } catch (error) {
      message.error('Failed to save flow');
      setLoading(false);
    }
  };

  const handlePublishFlow = async () => {
    if (!currentFlow) {
      message.warning('No flow to publish');
      return;
    }

    try {
      setLoading(true);
      // Simulate API call to publish flow
      setTimeout(() => {
        setCurrentFlow(prev => ({ ...prev, is_published: true }));
        setFlows(prev => prev.map(flow =>
          flow.id === currentFlow.id
            ? { ...flow, is_published: true }
            : flow
        ));
        message.success('Flow published successfully');
        setLoading(false);
      }, 500);
    } catch (error) {
      message.error('Failed to publish flow');
      setLoading(false);
    }
  };

  const renderNodePalette = () => (
    <NodePalette>
      <div style={{ marginBottom: '16px' }}>
        <Title level={5} style={{ margin: 0, color: '#2d3748' }}>
          <ApartmentOutlined style={{ marginRight: '8px' }} />
          Node Palette
        </Title>
        <Text type="secondary" style={{ fontSize: '12px' }}>
          Drag nodes to canvas
        </Text>
      </div>

      {nodeTypes.map((category) => (
        <div key={category.category} className="node-category">
          <div className="category-title">{category.category}</div>
          {category.nodes.map((node) => (
            <div
              key={node.type}
              className="node-item"
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('application/reactflow', node.type);
                e.dataTransfer.effectAllowed = 'move';
              }}
            >
              <div className="node-icon">{node.icon}</div>
              <div className="node-info">
                <div className="node-name">{node.name}</div>
                <div className="node-description">{node.description}</div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </NodePalette>
  );

  const renderSimulator = () => (
    <SimulatorPanel>
      <SimulatorHeader>
        <div className="simulator-title">
          <BugOutlined style={{ marginRight: '8px' }} />
          Flow Simulator
        </div>
        <div className="simulator-subtitle">
          Test your flow logic
        </div>
      </SimulatorHeader>

      <SimulatorContent>
        <Space direction="vertical" style={{ width: '100%' }} size="middle">
          {/* Simulator Controls */}
          <Card size="small" title="Simulation Controls">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Button
                type="primary"
                icon={<PlayCircleOutlined />}
                onClick={handleSimulateFlow}
                loading={simulationRunning}
                block
                style={{
                  background: 'linear-gradient(135deg, #52c41a 0%, #73d13d 100%)',
                  border: 'none'
                }}
              >
                {simulationRunning ? 'Running Simulation...' : 'Start Simulation'}
              </Button>

              <Row gutter={8}>
                <Col span={12}>
                  <Button
                    size="small"
                    icon={<UndoOutlined />}
                    onClick={() => setSimulationSteps([])}
                    block
                  >
                    Reset
                  </Button>
                </Col>
                <Col span={12}>
                  <Button
                    size="small"
                    icon={<SettingOutlined />}
                    block
                  >
                    Settings
                  </Button>
                </Col>
              </Row>
            </Space>
          </Card>

          {/* Test Data Input */}
          <Card size="small" title="Test Data">
            <Form size="small" layout="vertical">
              <Form.Item label="Phone Number">
                <Input placeholder="+1234567890" size="small" />
              </Form.Item>
              <Form.Item label="User Name">
                <Input placeholder="Test User" size="small" />
              </Form.Item>
              <Form.Item label="Business Hours">
                <Select placeholder="Select" size="small">
                  <Option value={true}>Yes</Option>
                  <Option value={false}>No</Option>
                </Select>
              </Form.Item>
            </Form>
          </Card>

          {/* Simulation Results */}
          <Card
            size="small"
            title={
              <Space>
                Execution Steps
                {simulationSteps.length > 0 && (
                  <Badge count={simulationSteps.length} size="small" />
                )}
              </Space>
            }
          >
            {simulationSteps.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
                <RobotOutlined style={{ fontSize: '32px', marginBottom: '8px' }} />
                <div>Run simulation to see results</div>
              </div>
            ) : (
              <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                {simulationSteps.map((step, index) => (
                  <StepCard key={index} status={step.status}>
                    <div className="step-header">
                      <Space>
                        <Badge
                          count={step.step}
                          size="small"
                          style={{ backgroundColor: '#667eea' }}
                        />
                        <Text strong>{step.node_type.replace('_', ' ').toUpperCase()}</Text>
                      </Space>
                      {step.status === 'success' && (
                        <CheckCircleOutlined style={{ color: '#52c41a' }} />
                      )}
                    </div>
                    <div className="step-content">
                      {step.result?.output || 'No output'}
                    </div>
                    {step.result?.simulated_input && (
                      <div className="step-variables">
                        <Text code>Input: {step.result.simulated_input}</Text>
                      </div>
                    )}
                  </StepCard>
                ))}
              </div>
            )}
          </Card>

          {/* Simulation Summary */}
          {simulationSteps.length > 0 && (
            <Card size="small" title="Summary">
              <Row gutter={[8, 8]}>
                <Col span={12}>
                  <Card size="small" style={{ textAlign: 'center' }}>
                    <Text type="secondary">Total Steps</Text>
                    <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#667eea' }}>
                      {simulationSteps.length}
                    </div>
                  </Card>
                </Col>
                <Col span={12}>
                  <Card size="small" style={{ textAlign: 'center' }}>
                    <Text type="secondary">Success Rate</Text>
                    <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#52c41a' }}>
                      {Math.round((simulationSteps.filter(s => s.status === 'success').length / simulationSteps.length) * 100)}%
                    </div>
                  </Card>
                </Col>
              </Row>
            </Card>
          )}
        </Space>
      </SimulatorContent>
    </SimulatorPanel>
  );

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <Row justify="space-between" align="middle" style={{ marginBottom: '24px' }}>
        <Col>
          <Title level={3} style={{ margin: 0, color: '#2d3748' }}>
            <ApartmentOutlined style={{ color: '#667eea', marginRight: '8px' }} />
            Visual Flow Builder
          </Title>
          <Text type="secondary">
            Create conversation flows for {botName || 'your bot'}
          </Text>
        </Col>
        <Col>
          <Space>
            <Select
              value={currentFlow?.id}
              style={{ width: 200 }}
              placeholder="Select Flow"
              onChange={(value) => {
                const selected = flows.find(f => f.id === value);
                setCurrentFlow(selected);
              }}
            >
              {flows.map(flow => (
                <Option key={flow.id} value={flow.id}>
                  <Space>
                    {flow.name}
                    {flow.is_published && <Badge status="success" />}
                  </Space>
                </Option>
              ))}
            </Select>
            <Button
              icon={<PlusOutlined />}
              onClick={handleCreateFlow}
            >
              New Flow
            </Button>
            <Button
              type="primary"
              icon={<SaveOutlined />}
              onClick={handleSaveFlow}
              loading={loading}
            >
              Save
            </Button>
            {currentFlow && !currentFlow.is_published && (
              <Button
                icon={<PlayCircleOutlined />}
                onClick={handlePublishFlow}
                loading={loading}
                style={{ background: '#52c41a', color: 'white', border: 'none' }}
              >
                Publish
              </Button>
            )}
          </Space>
        </Col>
      </Row>

      {/* Flow Builder Interface */}
      <FlowBuilderContainer>
        {/* Node Palette */}
        {renderNodePalette()}

        {/* Canvas Area */}
        <FlowCanvas ref={canvasRef}>
          <CanvasHeader>
            <Space>
              {currentFlow && (
                <>
                  <Title level={5} style={{ margin: 0 }}>
                    {currentFlow.name}
                  </Title>
                  <Tag color={currentFlow.is_published ? 'green' : 'orange'}>
                    {currentFlow.is_published ? 'Published' : 'Draft'}
                  </Tag>
                  <Tag color="blue">{currentFlow.flow_type}</Tag>
                </>
              )}
            </Space>

            <Space>
              <Tooltip title="Undo">
                <Button icon={<UndoOutlined />} size="small" />
              </Tooltip>
              <Tooltip title="Redo">
                <Button icon={<RedoOutlined />} size="small" />
              </Tooltip>
              <Tooltip title="Toggle Simulator">
                <Button
                  icon={<BugOutlined />}
                  size="small"
                  type={simulatorVisible ? 'primary' : 'default'}
                  onClick={() => setSimulatorVisible(!simulatorVisible)}
                />
              </Tooltip>
            </Space>
          </CanvasHeader>

          {/* Canvas Content */}
          <div style={{
            position: 'absolute',
            top: '80px',
            left: '16px',
            right: '16px',
            bottom: '16px',
            background: 'white',
            borderRadius: '8px',
            border: '2px dashed #d9d9d9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {currentFlow ? (
              <div style={{ textAlign: 'center' }}>
                <ApartmentOutlined style={{ fontSize: '64px', color: '#d9d9d9' }} />
                <div style={{ marginTop: '16px', fontSize: '18px', color: '#999' }}>
                  ReactFlow Canvas
                </div>
                <Text type="secondary">
                  Drag nodes from the palette to build your flow
                </Text>
                <div style={{ marginTop: '16px' }}>
                  <Button
                    type="primary"
                    icon={<PlayCircleOutlined />}
                    onClick={handleSimulateFlow}
                    size="large"
                  >
                    Test Flow
                  </Button>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center' }}>
                <ApartmentOutlined style={{ fontSize: '64px', color: '#d9d9d9' }} />
                <div style={{ marginTop: '16px', fontSize: '18px', color: '#999' }}>
                  Select or create a flow to start building
                </div>
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={handleCreateFlow}
                  size="large"
                  style={{ marginTop: '16px' }}
                >
                  Create New Flow
                </Button>
              </div>
            )}
          </div>
        </FlowCanvas>

        {/* Simulator Panel */}
        {simulatorVisible && renderSimulator()}
      </FlowBuilderContainer>

      {/* Create Flow Modal */}
      <Modal
        title={
          <Space>
            <ApartmentOutlined />
            Create New Flow
          </Space>
        }
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={500}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCreateSubmit}
          style={{ marginTop: '20px' }}
        >
          <Form.Item
            name="name"
            label="Flow Name"
            rules={[
              { required: true, message: 'Please enter a flow name' },
              { max: 255, message: 'Name cannot exceed 255 characters' }
            ]}
          >
            <Input placeholder="Enter flow name" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
          >
            <TextArea
              rows={3}
              placeholder="Describe what this flow does"
            />
          </Form.Item>

          <Form.Item
            name="flow_type"
            label="Flow Type"
            rules={[{ required: true, message: 'Please select a flow type' }]}
            initialValue="conversation"
          >
            <Select placeholder="Select flow type">
              <Option value="conversation">Conversation</Option>
              <Option value="automation">Automation</Option>
              <Option value="webhook">Webhook</Option>
              <Option value="escalation">Escalation</Option>
            </Select>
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
                Create Flow
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default VisualFlowBuilder;