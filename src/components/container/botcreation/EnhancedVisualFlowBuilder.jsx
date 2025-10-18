import React, { useState, useCallback, useEffect, useRef } from 'react';
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  MiniMap,
  Background,
  BackgroundVariant,
  Panel,
  MarkerType,
} from 'reactflow';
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
  Divider,
  Switch,
  InputNumber,
  Radio,
  Collapse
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
  RobotOutlined,
  ExportOutlined,
  ImportOutlined,
  CopyOutlined,
  DownloadOutlined,
  UploadOutlined
} from '@ant-design/icons';
import styled from 'styled-components';
import { WhatsAppAPI } from '../../../services/api/whatsappAPI';

// Import React Flow styles
import 'reactflow/dist/style.css';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;
const { TabPane } = Tabs;
const { Panel: CollapsePanel } = Collapse;

// Styled Components for enhanced design
const FlowBuilderContainer = styled.div`
  height: calc(100vh - 120px);
  display: flex;
  background: #f8f9fa;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
`;

const NodePalette = styled.div`
  width: 300px;
  background: white;
  border-right: 1px solid #e8e9f3;
  padding: 16px;
  overflow-y: auto;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);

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
    padding: 8px 12px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 6px;
  }

  .node-item {
    display: flex;
    align-items: center;
    padding: 12px;
    background: #f8f9fa;
    border: 2px solid #e8e9f3;
    border-radius: 8px;
    margin-bottom: 8px;
    cursor: grab;
    transition: all 0.3s ease;

    &:hover {
      border-color: #667eea;
      background: #f0f4ff;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
    }

    &:active {
      cursor: grabbing;
      transform: translateY(0);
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
`;

const PropertiesPanel = styled.div`
  width: 350px;
  background: white;
  border-left: 1px solid #e8e9f3;
  display: flex;
  flex-direction: column;
  box-shadow: -2px 0 8px rgba(0, 0, 0, 0.1);
`;

const PropertiesHeader = styled.div`
  padding: 16px;
  border-bottom: 1px solid #e8e9f3;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;

  .properties-title {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 4px;
  }

  .properties-subtitle {
    font-size: 12px;
    opacity: 0.9;
  }
`;

const PropertiesContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px;
`;

// Custom Node Components
const StartNode = ({ data, isConnectable }) => {
  return (
    <div style={{
      padding: '12px 16px',
      borderRadius: '8px',
      border: '2px solid #52c41a',
      background: 'linear-gradient(135deg, #52c41a 0%, #73d13d 100%)',
      color: 'white',
      minWidth: '120px',
      textAlign: 'center',
      boxShadow: '0 4px 12px rgba(82, 196, 26, 0.3)'
    }}>
      <PlayCircleOutlined style={{ fontSize: '16px', marginRight: '8px' }} />
      <strong>{data.label}</strong>
    </div>
  );
};

const MessageNode = ({ data, isConnectable }) => {
  return (
    <div style={{
      padding: '12px 16px',
      borderRadius: '8px',
      border: '2px solid #722ed1',
      background: 'white',
      minWidth: '160px',
      boxShadow: '0 4px 12px rgba(114, 46, 209, 0.15)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
        <MessageOutlined style={{ color: '#722ed1', marginRight: '8px' }} />
        <strong style={{ color: '#2d3748' }}>{data.label}</strong>
      </div>
      <div style={{ fontSize: '12px', color: '#64748b' }}>
        {data.message?.substring(0, 50)}...
      </div>
    </div>
  );
};

const ConditionNode = ({ data, isConnectable }) => {
  return (
    <div style={{
      padding: '12px 16px',
      borderRadius: '8px',
      border: '2px solid #fa541c',
      background: 'white',
      minWidth: '140px',
      textAlign: 'center',
      boxShadow: '0 4px 12px rgba(250, 84, 28, 0.15)'
    }}>
      <QuestionCircleOutlined style={{ color: '#fa541c', fontSize: '16px', marginRight: '8px' }} />
      <strong style={{ color: '#2d3748' }}>{data.label}</strong>
      <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>
        {data.condition}
      </div>
    </div>
  );
};

const EndNode = ({ data, isConnectable }) => {
  const isSuccess = data.type === 'success';
  const color = isSuccess ? '#52c41a' : '#ff4d4f';

  return (
    <div style={{
      padding: '12px 16px',
      borderRadius: '8px',
      border: `2px solid ${color}`,
      background: `linear-gradient(135deg, ${color} 0%, ${isSuccess ? '#73d13d' : '#ff7875'} 100%)`,
      color: 'white',
      minWidth: '120px',
      textAlign: 'center',
      boxShadow: `0 4px 12px ${isSuccess ? 'rgba(82, 196, 26, 0.3)' : 'rgba(255, 77, 79, 0.3)'}`
    }}>
      {isSuccess ?
        <CheckCircleOutlined style={{ fontSize: '16px', marginRight: '8px' }} /> :
        <CloseCircleOutlined style={{ fontSize: '16px', marginRight: '8px' }} />
      }
      <strong>{data.label}</strong>
    </div>
  );
};

// Node type mappings
const nodeTypes = {
  start: StartNode,
  message: MessageNode,
  condition: ConditionNode,
  end: EndNode,
};

const EnhancedVisualFlowBuilder = ({ botId, botName, onSave }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [flows, setFlows] = useState([]);
  const [currentFlow, setCurrentFlow] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [propertiesVisible, setPropertiesVisible] = useState(true);
  const [simulatorVisible, setSimulatorVisible] = useState(false);
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [simulationSteps, setSimulationSteps] = useState([]);
  const [form] = Form.useForm();
  const [nodeForm] = Form.useForm();
  const reactFlowInstance = useRef(null);

  // Define available node types for the palette
  const nodePaletteItems = [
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
          type: 'webhook_trigger',
          name: 'Webhook Trigger',
          description: 'External API trigger',
          icon: <ThunderboltOutlined style={{ color: '#fa8c16' }} />,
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

  // Initialize with sample flow
  useEffect(() => {
    const initialNodes = [
      {
        id: '1',
        type: 'start',
        position: { x: 250, y: 25 },
        data: { label: 'Start' },
      },
      {
        id: '2',
        type: 'message',
        position: { x: 250, y: 125 },
        data: {
          label: 'Welcome Message',
          message: 'Welcome to our WhatsApp bot! How can I help you today?',
          messageType: 'text'
        },
      },
      {
        id: '3',
        type: 'condition',
        position: { x: 250, y: 225 },
        data: {
          label: 'Check Intent',
          condition: 'user_intent == "support"',
          conditionType: 'intent'
        },
      },
      {
        id: '4',
        type: 'message',
        position: { x: 100, y: 325 },
        data: {
          label: 'Support Message',
          message: 'I\'ll connect you with our support team.',
          messageType: 'text'
        },
      },
      {
        id: '5',
        type: 'message',
        position: { x: 400, y: 325 },
        data: {
          label: 'General Help',
          message: 'Here are some things I can help you with...',
          messageType: 'text'
        },
      },
      {
        id: '6',
        type: 'end',
        position: { x: 250, y: 425 },
        data: { label: 'End', type: 'success' },
      },
    ];

    const initialEdges = [
      {
        id: 'e1-2',
        source: '1',
        target: '2',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.ArrowClosed },
      },
      {
        id: 'e2-3',
        source: '2',
        target: '3',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.ArrowClosed },
      },
      {
        id: 'e3-4',
        source: '3',
        target: '4',
        sourceHandle: 'true',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.ArrowClosed },
        label: 'Support',
        labelStyle: { fontSize: 12, fontWeight: 600 },
        labelBgStyle: { fill: '#52c41a', color: 'white', fillOpacity: 0.9 },
      },
      {
        id: 'e3-5',
        source: '3',
        target: '5',
        sourceHandle: 'false',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.ArrowClosed },
        label: 'Other',
        labelStyle: { fontSize: 12, fontWeight: 600 },
        labelBgStyle: { fill: '#faad14', color: 'white', fillOpacity: 0.9 },
      },
      {
        id: 'e4-6',
        source: '4',
        target: '6',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.ArrowClosed },
      },
      {
        id: 'e5-6',
        source: '5',
        target: '6',
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.ArrowClosed },
      },
    ];

    setNodes(initialNodes);
    setEdges(initialEdges);
  }, []);

  // Handle connections between nodes
  const onConnect = useCallback((params) => {
    const newEdge = {
      ...params,
      type: 'smoothstep',
      animated: true,
      markerEnd: { type: MarkerType.ArrowClosed },
    };
    setEdges((eds) => addEdge(newEdge, eds));
  }, [setEdges]);

  // Handle drag and drop from palette
  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback((event) => {
    event.preventDefault();

    const reactFlowBounds = event.target.getBoundingClientRect();
    const type = event.dataTransfer.getData('application/reactflow');

    if (typeof type === 'undefined' || !type) {
      return;
    }

    const position = {
      x: event.clientX - reactFlowBounds.left,
      y: event.clientY - reactFlowBounds.top,
    };

    const newNode = {
      id: `${Date.now()}`,
      type: type.includes('start') ? 'start' :
            type.includes('message') ? 'message' :
            type.includes('condition') ? 'condition' :
            type.includes('end') ? 'end' : 'default',
      position,
      data: {
        label: type.replace('_', ' ').toUpperCase(),
        type: type
      },
    };

    setNodes((nds) => nds.concat(newNode));
  }, [setNodes]);

  // Handle node selection for properties panel
  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node);
    nodeForm.setFieldsValue(node.data);
  }, [nodeForm]);

  // Update node properties
  const updateNodeProperties = (values) => {
    if (!selectedNode) return;

    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === selectedNode.id) {
          return {
            ...node,
            data: {
              ...node.data,
              ...values,
            },
          };
        }
        return node;
      })
    );

    setSelectedNode({
      ...selectedNode,
      data: { ...selectedNode.data, ...values }
    });
  };

  // Save flow
  const handleSaveFlow = async () => {
    if (!currentFlow && nodes.length === 0) {
      message.warning('No flow to save');
      return;
    }

    try {
      setLoading(true);

      const flowData = {
        nodes: nodes,
        edges: edges,
        viewport: reactFlowInstance.current?.getViewport() || { x: 0, y: 0, zoom: 1 }
      };

      // Here you would save to backend
      console.log('Saving flow:', flowData);

      message.success('Flow saved successfully');
      if (onSave) {
        onSave(flowData);
      }
    } catch (error) {
      message.error('Failed to save flow');
    } finally {
      setLoading(false);
    }
  };

  // Export flow
  const handleExportFlow = () => {
    const flowData = {
      nodes: nodes,
      edges: edges,
      name: currentFlow?.name || 'Untitled Flow',
      botId: botId,
      exported_at: new Date().toISOString()
    };

    const dataStr = JSON.stringify(flowData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

    const exportFileDefaultName = `flow-${Date.now()}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();

    message.success('Flow exported successfully');
  };

  // Simulate flow execution
  const handleSimulateFlow = async () => {
    if (nodes.length === 0) {
      message.warning('No flow to simulate');
      return;
    }

    setSimulationRunning(true);
    setSimulationSteps([]);
    setSimulatorVisible(true);

    try {
      // Simulate step-by-step execution
      const startNode = nodes.find(node => node.type === 'start');
      if (!startNode) {
        throw new Error('No start node found');
      }

      const steps = [];
      let currentNodeId = startNode.id;
      let stepCount = 1;

      while (currentNodeId && stepCount <= 10) { // Limit to prevent infinite loops
        const currentNode = nodes.find(node => node.id === currentNodeId);
        if (!currentNode) break;

        await new Promise(resolve => setTimeout(resolve, 1000));

        const step = {
          step: stepCount,
          node_id: currentNodeId,
          node_type: currentNode.type,
          node_label: currentNode.data.label,
          result: {
            output: getSimulationOutput(currentNode),
            success: true
          },
          status: 'success'
        };

        steps.push(step);
        setSimulationSteps([...steps]);

        // Find next node
        const outgoingEdge = edges.find(edge => edge.source === currentNodeId);
        currentNodeId = outgoingEdge?.target;
        stepCount++;

        if (currentNode.type === 'end') break;
      }

      message.success('Flow simulation completed successfully');
    } catch (error) {
      message.error('Flow simulation failed: ' + error.message);
    } finally {
      setSimulationRunning(false);
    }
  };

  const getSimulationOutput = (node) => {
    switch (node.type) {
      case 'start':
        return 'Flow started successfully';
      case 'message':
        return node.data.message || 'Message sent';
      case 'condition':
        return `Condition evaluated: ${node.data.condition || 'true'}`;
      case 'end':
        return 'Flow completed';
      default:
        return `Executed ${node.data.label}`;
    }
  };

  // Render node palette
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

      {nodePaletteItems.map((category) => (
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

  // Render properties panel
  const renderPropertiesPanel = () => (
    <PropertiesPanel>
      <PropertiesHeader>
        <div className="properties-title">
          <SettingOutlined style={{ marginRight: '8px' }} />
          Properties Panel
        </div>
        <div className="properties-subtitle">
          {selectedNode ? `Editing: ${selectedNode.data.label}` : 'Select a node to edit properties'}
        </div>
      </PropertiesHeader>

      <PropertiesContent>
        {selectedNode ? (
          <Form
            form={nodeForm}
            layout="vertical"
            onValuesChange={(_, values) => updateNodeProperties(values)}
          >
            <Form.Item name="label" label="Node Label">
              <Input placeholder="Enter node label" />
            </Form.Item>

            {selectedNode.type === 'message' && (
              <>
                <Form.Item name="message" label="Message Text">
                  <TextArea rows={4} placeholder="Enter message content" />
                </Form.Item>
                <Form.Item name="messageType" label="Message Type">
                  <Select defaultValue="text">
                    <Option value="text">Text</Option>
                    <Option value="image">Image</Option>
                    <Option value="video">Video</Option>
                    <Option value="document">Document</Option>
                  </Select>
                </Form.Item>
              </>
            )}

            {selectedNode.type === 'condition' && (
              <>
                <Form.Item name="condition" label="Condition">
                  <Input placeholder="e.g., user_intent == 'support'" />
                </Form.Item>
                <Form.Item name="conditionType" label="Condition Type">
                  <Select defaultValue="intent">
                    <Option value="intent">Intent</Option>
                    <Option value="variable">Variable</Option>
                    <Option value="keyword">Keyword</Option>
                    <Option value="time">Time-based</Option>
                  </Select>
                </Form.Item>
              </>
            )}

            {selectedNode.type === 'webhook' && (
              <>
                <Form.Item name="url" label="Webhook URL">
                  <Input placeholder="https://api.example.com/webhook" />
                </Form.Item>
                <Form.Item name="method" label="HTTP Method">
                  <Select defaultValue="POST">
                    <Option value="GET">GET</Option>
                    <Option value="POST">POST</Option>
                    <Option value="PUT">PUT</Option>
                    <Option value="DELETE">DELETE</Option>
                  </Select>
                </Form.Item>
                <Form.Item name="headers" label="Headers">
                  <TextArea rows={3} placeholder='{"Content-Type": "application/json"}' />
                </Form.Item>
              </>
            )}

            <Form.Item>
              <Button
                type="primary"
                icon={<SaveOutlined />}
                onClick={() => message.success('Node properties updated')}
                block
              >
                Update Node
              </Button>
            </Form.Item>

            <Form.Item>
              <Button
                danger
                icon={<DeleteOutlined />}
                onClick={() => {
                  setNodes((nds) => nds.filter((n) => n.id !== selectedNode.id));
                  setEdges((eds) => eds.filter((e) => e.source !== selectedNode.id && e.target !== selectedNode.id));
                  setSelectedNode(null);
                  message.success('Node deleted');
                }}
                block
              >
                Delete Node
              </Button>
            </Form.Item>
          </Form>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: '#999' }}>
            <SettingOutlined style={{ fontSize: '48px', marginBottom: '16px', color: '#d9d9d9' }} />
            <div>Select a node to edit its properties</div>
          </div>
        )}

        {/* Simulation Results */}
        {simulatorVisible && (
          <Card
            title={
              <Space>
                <BugOutlined />
                Simulation Results
                {simulationSteps.length > 0 && <Badge count={simulationSteps.length} />}
              </Space>
            }
            size="small"
            style={{ marginTop: '16px' }}
          >
            {simulationRunning && (
              <div style={{ textAlign: 'center', padding: '20px' }}>
                <Progress type="circle" percent={Math.round((simulationSteps.length / nodes.length) * 100)} />
                <div style={{ marginTop: '8px' }}>Running simulation...</div>
              </div>
            )}

            {simulationSteps.length > 0 && (
              <Timeline size="small">
                {simulationSteps.map((step, index) => (
                  <Timeline.Item
                    key={index}
                    color={step.status === 'success' ? 'green' : 'red'}
                    dot={step.status === 'success' ? <CheckCircleOutlined /> : <CloseCircleOutlined />}
                  >
                    <div>
                      <Text strong>{step.node_label}</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: '12px' }}>
                        {step.result.output}
                      </Text>
                    </div>
                  </Timeline.Item>
                ))}
              </Timeline>
            )}
          </Card>
        )}
      </PropertiesContent>
    </PropertiesPanel>
  );

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <Row justify="space-between" align="middle" style={{ marginBottom: '24px' }}>
        <Col>
          <Title level={3} style={{ margin: 0, color: '#2d3748' }}>
            <ApartmentOutlined style={{ color: '#667eea', marginRight: '8px' }} />
            Enhanced Visual Flow Builder
          </Title>
          <Text type="secondary">
            Create advanced conversation flows for {botName || 'your bot'}
          </Text>
        </Col>
        <Col>
          <Space>
            <Button
              icon={<ImportOutlined />}
              onClick={() => document.getElementById('flow-import').click()}
            >
              Import
            </Button>
            <input
              id="flow-import"
              type="file"
              accept=".json"
              style={{ display: 'none' }}
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    try {
                      const flowData = JSON.parse(event.target.result);
                      setNodes(flowData.nodes || []);
                      setEdges(flowData.edges || []);
                      message.success('Flow imported successfully');
                    } catch (error) {
                      message.error('Invalid flow file');
                    }
                  };
                  reader.readAsText(file);
                }
              }}
            />
            <Button
              icon={<ExportOutlined />}
              onClick={handleExportFlow}
            >
              Export
            </Button>
            <Button
              icon={<BugOutlined />}
              onClick={handleSimulateFlow}
              loading={simulationRunning}
              type="default"
            >
              Test Flow
            </Button>
            <Button
              type="primary"
              icon={<SaveOutlined />}
              onClick={handleSaveFlow}
              loading={loading}
            >
              Save Flow
            </Button>
          </Space>
        </Col>
      </Row>

      {/* Flow Builder Interface */}
      <FlowBuilderContainer>
        {/* Node Palette */}
        {renderNodePalette()}

        {/* Canvas Area */}
        <FlowCanvas>
          <ReactFlowProvider>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onNodeClick={onNodeClick}
              onDrop={onDrop}
              onDragOver={onDragOver}
              nodeTypes={nodeTypes}
              fitView
              snapToGrid={true}
              snapGrid={[15, 15]}
              onInit={(instance) => {
                reactFlowInstance.current = instance;
              }}
            >
              <Controls />
              <MiniMap
                style={{
                  height: 120,
                  background: '#f8f9fa',
                  border: '1px solid #e8e9f3',
                  borderRadius: '8px'
                }}
                zoomable
                pannable
              />
              <Background
                variant={BackgroundVariant.Dots}
                gap={12}
                size={1}
                color="#e8e9f3"
              />
              <Panel position="top-center">
                <div style={{
                  background: 'white',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  border: '1px solid #e8e9f3',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                }}>
                  <Space>
                    <Text strong>Nodes: {nodes.length}</Text>
                    <Text>•</Text>
                    <Text strong>Connections: {edges.length}</Text>
                    <Text>•</Text>
                    <Switch
                      checkedChildren="Properties"
                      unCheckedChildren="Properties"
                      checked={propertiesVisible}
                      onChange={setPropertiesVisible}
                    />
                  </Space>
                </div>
              </Panel>
            </ReactFlow>
          </ReactFlowProvider>
        </FlowCanvas>

        {/* Properties Panel */}
        {propertiesVisible && renderPropertiesPanel()}
      </FlowBuilderContainer>
    </div>
  );
};

export default EnhancedVisualFlowBuilder;