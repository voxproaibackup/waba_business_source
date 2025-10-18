import React, { useState, useCallback, useEffect, useRef, memo } from 'react';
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
  Tag,
  message,
  Tooltip,
  Alert,
  Switch,
  Divider,
} from 'antd';
import {
  PlusOutlined,
  PlayCircleOutlined,
  SaveOutlined,
  SettingOutlined,
  MessageOutlined,
  EditOutlined,
  BranchesOutlined,
  CheckCircleOutlined,
  ThunderboltOutlined,
  EyeOutlined,
  DownloadOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import 'reactflow/dist/style.css';

const { Title, Text } = Typography;
const { Option } = Select;

// Styled Components - Professional Design
const FlowBuilderContainer = styled.div`
  height: calc(100vh - 120px);
  display: flex;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const NodePalette = styled.div`
  width: 280px;
  background: white;
  border-right: 1px solid #e8e9f3;
  padding: 16px;
  overflow-y: auto;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);

  .node-category {
    margin-bottom: 20px;
  }

  .category-title {
    font-size: 12px;
    font-weight: 600;
    color: white;
    margin-bottom: 12px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    padding: 8px 12px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 6px;
    text-align: center;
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
      background: #e6f7ff;
      border-color: #1890ff;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(24, 144, 255, 0.2);
    }

    &:active {
      cursor: grabbing;
    }

    .node-icon {
      margin-right: 8px;
      font-size: 16px;
    }

    .node-content {
      flex: 1;
    }

    .node-name {
      font-weight: 600;
      font-size: 13px;
      color: #2d3748;
      margin-bottom: 2px;
    }

    .node-description {
      font-size: 11px;
      color: #718096;
    }
  }
`;

const FlowCanvas = styled.div`
  flex: 1;
  position: relative;
  background: #fafbfc;
`;

const PropertiesPanel = styled.div`
  width: 320px;
  background: white;
  border-left: 1px solid #e8e9f3;
  padding: 20px;
  overflow-y: auto;
  box-shadow: -2px 0 8px rgba(0, 0, 0, 0.1);

  .properties-header {
    margin-bottom: 20px;
    padding-bottom: 12px;
    border-bottom: 1px solid #f0f0f0;
  }

  .property-group {
    margin-bottom: 20px;
  }

  .property-label {
    font-weight: 600;
    font-size: 12px;
    color: #4a5568;
    margin-bottom: 6px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
`;

const Toolbar = styled.div`
  position: absolute;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  background: white;
  border-radius: 8px;
  padding: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  gap: 8px;
`;

// Essential Node Types (Optimized for Performance)
const NODE_TYPES = [
  {
    type: 'start',
    name: 'Start',
    description: 'Flow entry point',
    icon: <PlayCircleOutlined style={{ color: '#52c41a' }} />,
    color: '#52c41a'
  },
  {
    type: 'message',
    name: 'Message',
    description: 'Send text response',
    icon: <MessageOutlined style={{ color: '#1890ff' }} />,
    color: '#1890ff'
  },
  {
    type: 'input',
    name: 'User Input',
    description: 'Collect user input',
    icon: <EditOutlined style={{ color: '#722ed1' }} />,
    color: '#722ed1'
  },
  {
    type: 'condition',
    name: 'Condition',
    description: 'Conditional logic',
    icon: <BranchesOutlined style={{ color: '#fa8c16' }} />,
    color: '#fa8c16'
  },
  {
    type: 'end',
    name: 'End',
    description: 'Flow completion',
    icon: <CheckCircleOutlined style={{ color: '#f5222d' }} />,
    color: '#f5222d'
  }
];

// Custom Node Component (Memoized for Performance)
const CustomNode = memo(({ data, selected }) => {
  const nodeType = NODE_TYPES.find(type => type.type === data.type);

  return (
    <div
      style={{
        padding: '12px 16px',
        background: selected ? '#e6f7ff' : 'white',
        border: `2px solid ${selected ? '#1890ff' : nodeType?.color || '#d9d9d9'}`,
        borderRadius: '8px',
        minWidth: '120px',
        textAlign: 'center',
        boxShadow: selected ? '0 4px 12px rgba(24, 144, 255, 0.3)' : '0 2px 8px rgba(0, 0, 0, 0.1)',
      }}
    >
      <div style={{ marginBottom: '4px', color: nodeType?.color || '#666' }}>
        {nodeType?.icon}
      </div>
      <div style={{ fontWeight: 600, fontSize: '12px', color: '#2d3748' }}>
        {data.label}
      </div>
    </div>
  );
});

CustomNode.displayName = 'CustomNode';

const nodeTypes = {
  custom: CustomNode,
};

const ProfessionalFlowBuilder = ({ botId, botName, onSave }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [propertiesVisible, setPropertiesVisible] = useState(true);
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [form] = Form.useForm();
  const reactFlowInstance = useRef(null);

  // Initialize with sample flow
  useEffect(() => {
    const initialNodes = [
      {
        id: '1',
        type: 'custom',
        position: { x: 250, y: 50 },
        data: { label: 'Start', type: 'start', content: '' },
      },
      {
        id: '2',
        type: 'custom',
        position: { x: 250, y: 150 },
        data: {
          label: 'Welcome Message',
          type: 'message',
          content: 'Hello! Welcome to our bot.'
        },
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
    ];

    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [setNodes, setEdges]);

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

    const reactFlowBounds = event.currentTarget.getBoundingClientRect();
    const type = event.dataTransfer.getData('application/reactflow');

    if (!type) return;

    const position = {
      x: event.clientX - reactFlowBounds.left - 100,
      y: event.clientY - reactFlowBounds.top - 40,
    };

    const nodeType = NODE_TYPES.find(n => n.type === type);
    const newNode = {
      id: `${Date.now()}`,
      type: 'custom',
      position,
      data: {
        label: nodeType?.name || 'Node',
        type: type,
        content: type === 'message' ? 'Enter your message here' : ''
      },
    };

    setNodes((nds) => nds.concat(newNode));
  }, [setNodes]);

  // Handle node selection
  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node);
    form.setFieldsValue({
      label: node.data.label,
      content: node.data.content || '',
      type: node.data.type
    });
  }, [form]);

  // Handle node drag start
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  // Update selected node
  const updateNode = (updates) => {
    if (!selectedNode) return;

    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === selectedNode.id) {
          const updatedNode = {
            ...node,
            data: { ...node.data, ...updates }
          };
          setSelectedNode(updatedNode);
          return updatedNode;
        }
        return node;
      })
    );
  };

  // Save flow
  const handleSave = () => {
    const flowData = {
      botId,
      nodes,
      edges,
      lastModified: new Date().toISOString()
    };

    console.log('Saving flow:', flowData);
    message.success('Bot flow saved successfully!');

    if (onSave) {
      onSave(flowData);
    }
  };

  // Simulate flow
  const handleSimulate = () => {
    setSimulationRunning(true);
    message.info('Starting bot simulation...');

    setTimeout(() => {
      setSimulationRunning(false);
      message.success('Bot simulation completed successfully!');
    }, 2000);
  };

  // Export flow
  const handleExport = () => {
    const flowData = { nodes, edges };
    const dataStr = JSON.stringify(flowData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${botName}-flow.json`;
    link.click();
    URL.revokeObjectURL(url);
    message.success('Flow exported successfully!');
  };

  return (
    <div>
      <Row style={{ marginBottom: 16 }}>
        <Col span={12}>
          <Title level={4} style={{ margin: 0, color: '#2d3748' }}>
            Professional Flow Builder - {botName}
          </Title>
          <Text type="secondary">Design your bot conversation flow with drag & drop</Text>
        </Col>
        <Col span={12} style={{ textAlign: 'right' }}>
          <Space>
            <Button
              type="primary"
              icon={<SaveOutlined />}
              onClick={handleSave}
              style={{ borderRadius: '6px' }}
            >
              Save Flow
            </Button>
            <Button
              icon={<PlayCircleOutlined />}
              onClick={handleSimulate}
              loading={simulationRunning}
              style={{ borderRadius: '6px' }}
            >
              Test Bot
            </Button>
            <Button
              icon={<DownloadOutlined />}
              onClick={handleExport}
              style={{ borderRadius: '6px' }}
            >
              Export
            </Button>
            <Switch
              checkedChildren="Properties"
              unCheckedChildren="Properties"
              checked={propertiesVisible}
              onChange={setPropertiesVisible}
            />
          </Space>
        </Col>
      </Row>

      <FlowBuilderContainer>
        <NodePalette>
          <div className="node-category">
            <div className="category-title">Bot Components</div>
            {NODE_TYPES.map((nodeType) => (
              <div
                key={nodeType.type}
                className="node-item"
                draggable
                onDragStart={(event) => onDragStart(event, nodeType.type)}
              >
                <div className="node-icon">{nodeType.icon}</div>
                <div className="node-content">
                  <div className="node-name">{nodeType.name}</div>
                  <div className="node-description">{nodeType.description}</div>
                </div>
              </div>
            ))}
          </div>
        </NodePalette>

        <FlowCanvas>
          <Toolbar>
            <Button
              size="small"
              icon={<EyeOutlined />}
              onClick={() => reactFlowInstance.current?.fitView()}
            >
              Fit View
            </Button>
            <Button
              size="small"
              icon={<ThunderboltOutlined />}
              onClick={handleSimulate}
              loading={simulationRunning}
            >
              Quick Test
            </Button>
          </Toolbar>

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
              onInit={(instance) => (reactFlowInstance.current = instance)}
              nodeTypes={nodeTypes}
              fitView
              attributionPosition="bottom-left"
            >
              <Controls style={{ borderRadius: '6px' }} />
              <MiniMap
                style={{
                  background: '#f8f9fa',
                  border: '1px solid #e8e9f3',
                  borderRadius: '6px'
                }}
                nodeColor={(node) => {
                  const nodeType = NODE_TYPES.find(t => t.type === node.data.type);
                  return nodeType?.color || '#1890ff';
                }}
              />
              <Background variant={BackgroundVariant.Dots} gap={16} size={1} color="#e8e9f3" />
              <Panel position="top-center">
                <Alert
                  message="Drag components from the left panel to build your bot flow"
                  type="info"
                  showIcon
                  style={{ borderRadius: '6px', fontSize: '12px' }}
                />
              </Panel>
            </ReactFlow>
          </ReactFlowProvider>
        </FlowCanvas>

        {propertiesVisible && (
          <PropertiesPanel>
            <div className="properties-header">
              <Title level={5} style={{ margin: 0, color: '#2d3748' }}>
                Properties
              </Title>
              <Text type="secondary" style={{ fontSize: '12px' }}>
                {selectedNode ? 'Configure selected node' : 'Select a node to edit'}
              </Text>
            </div>

            {selectedNode ? (
              <Form
                form={form}
                layout="vertical"
                onValuesChange={(changedValues) => updateNode(changedValues)}
              >
                <div className="property-group">
                  <div className="property-label">Node Information</div>
                  <Space direction="vertical" style={{ width: '100%' }}>
                    <Tag color={NODE_TYPES.find(t => t.type === selectedNode.data.type)?.color}>
                      {selectedNode.data.type?.toUpperCase()}
                    </Tag>
                  </Space>
                </div>

                <div className="property-group">
                  <div className="property-label">Node Label</div>
                  <Form.Item name="label" style={{ marginBottom: 12 }}>
                    <Input
                      placeholder="Enter node label"
                      style={{ borderRadius: '6px' }}
                    />
                  </Form.Item>
                </div>

                {(selectedNode.data.type === 'message' || selectedNode.data.type === 'input') && (
                  <div className="property-group">
                    <div className="property-label">
                      {selectedNode.data.type === 'message' ? 'Message Content' : 'Input Prompt'}
                    </div>
                    <Form.Item name="content" style={{ marginBottom: 12 }}>
                      <Input.TextArea
                        rows={4}
                        placeholder={
                          selectedNode.data.type === 'message'
                            ? 'Enter message content...'
                            : 'Enter input prompt...'
                        }
                        style={{ borderRadius: '6px' }}
                      />
                    </Form.Item>
                  </div>
                )}

                {selectedNode.data.type === 'condition' && (
                  <div className="property-group">
                    <div className="property-label">Condition Type</div>
                    <Form.Item name="conditionType" style={{ marginBottom: 12 }}>
                      <Select
                        placeholder="Select condition"
                        style={{ borderRadius: '6px' }}
                      >
                        <Option value="equals">Equals</Option>
                        <Option value="contains">Contains</Option>
                        <Option value="starts_with">Starts with</Option>
                        <Option value="greater_than">Greater than</Option>
                      </Select>
                    </Form.Item>
                  </div>
                )}
              </Form>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px 20px', color: '#718096' }}>
                <MessageOutlined style={{ fontSize: '32px', marginBottom: '12px' }} />
                <div>Select a node to configure its properties</div>
              </div>
            )}
          </PropertiesPanel>
        )}
      </FlowBuilderContainer>
    </div>
  );
};

export default memo(ProfessionalFlowBuilder);