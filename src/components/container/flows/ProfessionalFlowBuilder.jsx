import React, { useState, useCallback, useRef, useMemo } from 'react';
import ReactFlow, {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Panel,
  MiniMap,
  ReactFlowProvider,
  useReactFlow,
} from 'reactflow';
import 'reactflow/dist/style.css';
import {
  Card,
  Button,
  Drawer,
  Form,
  Input,
  Select,
  Typography,
  Space,
  Tabs,
  Radio,
  Switch,
  Tooltip,
  Modal,
  message,
  Dropdown,
  Tag,
  Divider,
  Row,
  Col,
  Avatar,
  Badge,
} from 'antd';
import {
  PlusOutlined,
  SaveOutlined,
  PlayCircleOutlined,
  SettingOutlined,
  MessageOutlined,
  QuestionCircleOutlined,
  BranchesOutlined,
  StopOutlined,
  SendOutlined,
  UserOutlined,
  RobotOutlined,
  TemplateOutlined,
  ThunderboltOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  FileTextOutlined,
  EditOutlined,
  DeleteOutlined,
  CopyOutlined,
  DownloadOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

// Styled Components
const FlowBuilderContainer = styled.div`
  height: 100vh;
  width: 100%;
  position: relative;
  background: #f8fafc;

  .reactflow-wrapper {
    height: 100%;
  }

  .react-flow__node {
    border-radius: 12px;
    border: 2px solid #e2e8f0;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    transition: all 0.2s ease;

    &:hover {
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    }

    &.selected {
      border-color: #3b82f6;
      box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
    }
  }

  .react-flow__edge {
    stroke: #64748b;
    stroke-width: 2;

    &.selected {
      stroke: #3b82f6;
      stroke-width: 3;
    }
  }

  .react-flow__controls {
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    border: 1px solid #e2e8f0;
  }

  .react-flow__minimap {
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    border: 1px solid #e2e8f0;
  }
`;

const NodeTypesPanel = styled.div`
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 1000;
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
  width: 280px;
`;

const ToolbarPanel = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 1000;
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
`;

const NodeCard = styled.div`
  padding: 12px;
  border: 2px dashed #cbd5e1;
  border-radius: 8px;
  margin-bottom: 8px;
  cursor: grab;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 12px;

  &:hover {
    border-color: #3b82f6;
    background: #f1f5f9;
    transform: translateY(-1px);
  }

  &:active {
    cursor: grabbing;
  }

  .node-icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 16px;
  }

  .node-info {
    flex: 1;
  }

  .node-title {
    font-weight: 600;
    font-size: 14px;
    color: #1e293b;
    margin-bottom: 2px;
  }

  .node-desc {
    font-size: 12px;
    color: #64748b;
  }
`;

// Custom Node Components
const MessageNode = ({ data, selected }) => (
  <div style={{
    padding: '16px',
    background: selected ? '#dbeafe' : 'white',
    border: `2px solid ${selected ? '#3b82f6' : '#e2e8f0'}`,
    borderRadius: '12px',
    minWidth: '200px',
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
      <div style={{
        width: '24px',
        height: '24px',
        background: '#10b981',
        borderRadius: '6px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '12px'
      }}>
        💬
      </div>
      <Text strong style={{ fontSize: '14px' }}>Send Message</Text>
    </div>
    <Text style={{ fontSize: '12px', color: '#64748b' }}>
      {data.message || 'Click to configure message'}
    </Text>
  </div>
);

const ConditionNode = ({ data, selected }) => (
  <div style={{
    padding: '16px',
    background: selected ? '#fef3c7' : 'white',
    border: `2px solid ${selected ? '#f59e0b' : '#e2e8f0'}`,
    borderRadius: '12px',
    minWidth: '200px',
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
      <div style={{
        width: '24px',
        height: '24px',
        background: '#f59e0b',
        borderRadius: '6px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '12px'
      }}>
        ❓
      </div>
      <Text strong style={{ fontSize: '14px' }}>Condition</Text>
    </div>
    <Text style={{ fontSize: '12px', color: '#64748b' }}>
      {data.condition || 'Click to configure condition'}
    </Text>
  </div>
);

const ActionNode = ({ data, selected }) => (
  <div style={{
    padding: '16px',
    background: selected ? '#fce7f3' : 'white',
    border: `2px solid ${selected ? '#ec4899' : '#e2e8f0'}`,
    borderRadius: '12px',
    minWidth: '200px',
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
      <div style={{
        width: '24px',
        height: '24px',
        background: '#ec4899',
        borderRadius: '6px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '12px'
      }}>
        ⚡
      </div>
      <Text strong style={{ fontSize: '14px' }}>Action</Text>
    </div>
    <Text style={{ fontSize: '12px', color: '#64748b' }}>
      {data.action || 'Click to configure action'}
    </Text>
  </div>
);

const StartNode = ({ data, selected }) => (
  <div style={{
    padding: '16px',
    background: selected ? '#dcfce7' : 'white',
    border: `2px solid ${selected ? '#22c55e' : '#e2e8f0'}`,
    borderRadius: '12px',
    minWidth: '200px',
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
      <div style={{
        width: '24px',
        height: '24px',
        background: '#22c55e',
        borderRadius: '6px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '12px'
      }}>
        ▶️
      </div>
      <Text strong style={{ fontSize: '14px' }}>Start</Text>
    </div>
    <Text style={{ fontSize: '12px', color: '#64748b' }}>
      Flow entry point
    </Text>
  </div>
);

const EndNode = ({ data, selected }) => (
  <div style={{
    padding: '16px',
    background: selected ? '#fee2e2' : 'white',
    border: `2px solid ${selected ? '#ef4444' : '#e2e8f0'}`,
    borderRadius: '12px',
    minWidth: '200px',
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
      <div style={{
        width: '24px',
        height: '24px',
        background: '#ef4444',
        borderRadius: '6px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '12px'
      }}>
        ⏹️
      </div>
      <Text strong style={{ fontSize: '14px' }}>End</Text>
    </div>
    <Text style={{ fontSize: '12px', color: '#64748b' }}>
      Flow end point
    </Text>
  </div>
);

const TemplateNode = ({ data, selected }) => (
  <div style={{
    padding: '16px',
    background: selected ? '#e0e7ff' : 'white',
    border: `2px solid ${selected ? '#6366f1' : '#e2e8f0'}`,
    borderRadius: '12px',
    minWidth: '200px',
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
      <div style={{
        width: '24px',
        height: '24px',
        background: '#6366f1',
        borderRadius: '6px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '12px'
      }}>
        📄
      </div>
      <Text strong style={{ fontSize: '14px' }}>Template</Text>
    </div>
    <Text style={{ fontSize: '12px', color: '#64748b' }}>
      {data.template || 'Click to select template'}
    </Text>
  </div>
);

// Node Types
const nodeTypes = {
  messageNode: MessageNode,
  conditionNode: ConditionNode,
  actionNode: ActionNode,
  startNode: StartNode,
  endNode: EndNode,
  templateNode: TemplateNode,
};

// Node Type Definitions
const nodeTypeDefinitions = [
  {
    type: 'startNode',
    label: 'Start',
    description: 'Flow starting point',
    icon: '▶️',
    bgColor: '#22c55e',
    category: 'trigger'
  },
  {
    type: 'messageNode',
    label: 'Send Message',
    description: 'Send a text message',
    icon: '💬',
    bgColor: '#10b981',
    category: 'message'
  },
  {
    type: 'templateNode',
    label: 'Send Template',
    description: 'Send WhatsApp template',
    icon: '📄',
    bgColor: '#6366f1',
    category: 'message'
  },
  {
    type: 'conditionNode',
    label: 'Condition',
    description: 'Branch based on condition',
    icon: '❓',
    bgColor: '#f59e0b',
    category: 'logic'
  },
  {
    type: 'actionNode',
    label: 'Action',
    description: 'Perform an action',
    icon: '⚡',
    bgColor: '#ec4899',
    category: 'action'
  },
  {
    type: 'endNode',
    label: 'End',
    description: 'Flow ending point',
    icon: '⏹️',
    bgColor: '#ef4444',
    category: 'trigger'
  }
];

const ProfessionalFlowBuilder = () => {
  const dispatch = useDispatch();
  const { setViewport } = useReactFlow();

  // State
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [form] = Form.useForm();
  const [flowName, setFlowName] = useState('Untitled Flow');
  const [flowDescription, setFlowDescription] = useState('');
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [currentFlowId, setCurrentFlowId] = useState(null);

  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  // Template library data from Redux (with error handling)
  const templateLibrary = useSelector(state => state.TemplateLibrary?.templates) || [];

  // Agents and teams data (with error handling)
  const [agents, setAgents] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loadingAgents, setLoadingAgents] = useState(false);
  const [loadingTeams, setLoadingTeams] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem('token');

  // Load agents and teams on mount
  useEffect(() => {
    const loadAgents = async () => {
      setLoadingAgents(true);
      try {
        const response = await fetch(`${API_URL}/users?role=agent`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        const data = await response.json();
        if (data.success) {
          setAgents(Array.isArray(data.data) ? data.data : data.data?.users || []);
        }
      } catch (error) {
        console.error('Error loading agents:', error);
        message.warning('Could not load agents list');
      } finally {
        setLoadingAgents(false);
      }
    };

    const loadTeams = async () => {
      setLoadingTeams(true);
      try {
        const response = await fetch(`${API_URL}/teams`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        const data = await response.json();
        if (data.success) {
          setTeams(Array.isArray(data.data) ? data.data : data.data?.teams || []);
        }
      } catch (error) {
        console.error('Error loading teams:', error);
        message.warning('Could not load teams list');
      } finally {
        setLoadingTeams(false);
      }
    };

    loadAgents();
    loadTeams();
  }, [API_URL, token]);

  // Event Handlers
  const onConnect = useCallback(
    (params) => {
      const edge = {
        ...params,
        id: `edge-${Date.now()}`,
        type: 'smoothstep',
        animated: true,
      };
      setEdges((eds) => addEdge(edge, eds));
    },
    [setEdges]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const type = event.dataTransfer.getData('application/reactflow');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const newNode = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: {
          label: nodeTypeDefinitions.find(n => n.type === type)?.label || 'Node',
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node);
    setDrawerOpen(true);
    form.setFieldsValue(node.data);
  }, [form]);

  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const handleNodeUpdate = (values) => {
    if (!selectedNode) return;

    setNodes((nds) =>
      nds.map((node) =>
        node.id === selectedNode.id
          ? {
              ...node,
              data: {
                ...node.data,
                ...values,
              },
            }
          : node
      )
    );
    setDrawerOpen(false);
    message.success('Node updated successfully');
  };

  const handleSaveFlow = async () => {
    try {
      const flowData = {
        name: flowName,
        description: flowDescription,
        nodes: JSON.stringify(nodes),
        edges: JSON.stringify(edges),
        viewport: JSON.stringify(reactFlowInstance?.getViewport()),
      };

      let response;
      if (currentFlowId) {
        // Update existing flow
        response = await fetch(`${API_URL}/flows/${currentFlowId}`, {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(flowData)
        });
      } else {
        // Create new flow
        response = await fetch(`${API_URL}/flows`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(flowData)
        });
      }

      const result = await response.json();
      if (result.success) {
        message.success(`Flow ${currentFlowId ? 'updated' : 'created'} successfully`);
        if (!currentFlowId && result.data?.id) {
          setCurrentFlowId(result.data.id);
        }
        setSaveModalOpen(false);
      } else {
        message.error(result.message || 'Failed to save flow');
      }
    } catch (error) {
      message.error('Failed to save flow');
      console.error('Save error:', error);
    }
  };

  const handleLoadTemplate = () => {
    const templateNodes = [
      {
        id: 'start-1',
        type: 'startNode',
        position: { x: 100, y: 100 },
        data: { label: 'Start' },
      },
      {
        id: 'message-1',
        type: 'messageNode',
        position: { x: 300, y: 100 },
        data: {
          label: 'Welcome Message',
          message: 'Hello! Welcome to our service. How can I help you today?'
        },
      },
      {
        id: 'condition-1',
        type: 'conditionNode',
        position: { x: 500, y: 100 },
        data: {
          label: 'Check Response',
          condition: 'User response contains keywords'
        },
      },
      {
        id: 'end-1',
        type: 'endNode',
        position: { x: 700, y: 100 },
        data: { label: 'End' },
      },
    ];

    const templateEdges = [
      {
        id: 'edge-1',
        source: 'start-1',
        target: 'message-1',
        type: 'smoothstep',
        animated: true,
      },
      {
        id: 'edge-2',
        source: 'message-1',
        target: 'condition-1',
        type: 'smoothstep',
        animated: true,
      },
      {
        id: 'edge-3',
        source: 'condition-1',
        target: 'end-1',
        type: 'smoothstep',
        animated: true,
      },
    ];

    setNodes(templateNodes);
    setEdges(templateEdges);
    message.success('Template loaded successfully');
  };

  const clearFlow = () => {
    Modal.confirm({
      title: 'Clear Flow',
      content: 'Are you sure you want to clear the entire flow? This action cannot be undone.',
      okText: 'Yes, Clear',
      cancelText: 'Cancel',
      okType: 'danger',
      onOk: () => {
        setNodes([]);
        setEdges([]);
        setFlowName('Untitled Flow');
        setFlowDescription('');
        message.success('Flow cleared');
      },
    });
  };

  const nodeCategories = useMemo(() => {
    const categories = {};
    nodeTypeDefinitions.forEach(node => {
      if (!categories[node.category]) {
        categories[node.category] = [];
      }
      categories[node.category].push(node);
    });
    return categories;
  }, []);

  return (
    <FlowBuilderContainer>
      {/* Node Types Panel */}
      <NodeTypesPanel>
        <Title level={5} style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BranchesOutlined />
          Flow Components
        </Title>

        <Tabs size="small" defaultActiveKey="all" items={[
          {
            key: "all",
            label: "All",
            children: nodeTypeDefinitions.map((nodeType) => (
              <NodeCard
                key={nodeType.type}
                draggable
                onDragStart={(event) => onDragStart(event, nodeType.type)}
              >
                <div className="node-icon" style={{ background: nodeType.bgColor }}>
                  {nodeType.icon}
                </div>
                <div className="node-info">
                  <div className="node-title">{nodeType.label}</div>
                  <div className="node-desc">{nodeType.description}</div>
                </div>
              </NodeCard>
            ))
          },
          ...Object.entries(nodeCategories).map(([category, nodes]) => ({
            key: category,
            label: category,
            children: nodes.map((nodeType) => (
              <NodeCard
                key={nodeType.type}
                draggable
                onDragStart={(event) => onDragStart(event, nodeType.type)}
              >
                <div className="node-icon" style={{ background: nodeType.bgColor }}>
                  {nodeType.icon}
                </div>
                <div className="node-info">
                  <div className="node-title">{nodeType.label}</div>
                  <div className="node-desc">{nodeType.description}</div>
                </div>
              </NodeCard>
            ))
          }))
        ]} />
      </NodeTypesPanel>

      {/* Toolbar Panel */}
      <ToolbarPanel>
        <Space direction="vertical" size="small">
          <Button
            type="primary"
            icon={<SaveOutlined />}
            onClick={() => setSaveModalOpen(true)}
            size="small"
          >
            Save
          </Button>

          <Button
            icon={<UploadOutlined />}
            onClick={handleLoadTemplate}
            size="small"
          >
            Load Template
          </Button>

          <Button
            icon={<PlayCircleOutlined />}
            size="small"
          >
            Test Flow
          </Button>

          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={clearFlow}
            size="small"
          >
            Clear
          </Button>
        </Space>
      </ToolbarPanel>

      {/* React Flow */}
      <div className="reactflow-wrapper" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
          attributionPosition="bottom-left"
        >
          <Controls />
          <MiniMap
            nodeStrokeColor="#374151"
            nodeColor="#f9fafb"
            nodeBorderRadius={8}
          />
          <Background color="#f1f5f9" gap={20} />
        </ReactFlow>
      </div>

      {/* Node Configuration Drawer */}
      <Drawer
        title={`Configure ${selectedNode?.data?.label || 'Node'}`}
        placement="right"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        width={400}
      >
        {selectedNode && (
          <Form
            form={form}
            layout="vertical"
            onFinish={handleNodeUpdate}
            initialValues={selectedNode.data}
          >
            {selectedNode.type === 'messageNode' && (
              <>
                <Form.Item
                  label="Message Text"
                  name="message"
                  rules={[{ required: true, message: 'Please enter message text' }]}
                >
                  <TextArea rows={4} placeholder="Enter your message..." />
                </Form.Item>

                <Form.Item label="Message Type" name="messageType">
                  <Select placeholder="Select message type">
                    <Option value="text">Text</Option>
                    <Option value="media">Media</Option>
                    <Option value="interactive">Interactive</Option>
                  </Select>
                </Form.Item>

                <Form.Item label="Delay (seconds)" name="delay">
                  <Input type="number" placeholder="0" />
                </Form.Item>
              </>
            )}

            {selectedNode.type === 'templateNode' && (
              <>
                <Form.Item
                  label="Template"
                  name="template"
                  rules={[{ required: true, message: 'Please select a template' }]}
                >
                  <Select
                    placeholder="Select template from library"
                    showSearch
                    filterOption={(input, option) =>
                      option?.children?.toLowerCase()?.indexOf(input.toLowerCase()) >= 0
                    }
                    notFoundContent={
                      <div style={{ padding: '20px', textAlign: 'center' }}>
                        <Text type="secondary">No templates available. Please create templates first.</Text>
                      </div>
                    }
                  >
                    {Array.isArray(templateLibrary) && templateLibrary.length > 0 ? (
                      templateLibrary.map(template => (
                        <Option key={template.id} value={template.id}>
                          {template.name || template.template_name || 'Unnamed Template'}
                        </Option>
                      ))
                    ) : null}
                  </Select>
                </Form.Item>

                <Form.Item label="Template Variables" name="variables">
                  <TextArea
                    rows={3}
                    placeholder="Enter template variables (JSON format)"
                  />
                </Form.Item>
              </>
            )}

            {selectedNode.type === 'conditionNode' && (
              <>
                <Form.Item
                  label="Condition Type"
                  name="conditionType"
                  rules={[{ required: true, message: 'Please select condition type' }]}
                >
                  <Select placeholder="Select condition type">
                    <Option value="keyword">Keyword Match</Option>
                    <Option value="variable">Variable Check</Option>
                    <Option value="time">Time-based</Option>
                    <Option value="custom">Custom Logic</Option>
                  </Select>
                </Form.Item>

                <Form.Item label="Condition Value" name="conditionValue">
                  <Input placeholder="Enter condition value..." />
                </Form.Item>

                <Form.Item label="Operator" name="operator">
                  <Select placeholder="Select operator">
                    <Option value="equals">Equals</Option>
                    <Option value="contains">Contains</Option>
                    <Option value="starts_with">Starts With</Option>
                    <Option value="ends_with">Ends With</Option>
                    <Option value="greater_than">Greater Than</Option>
                    <Option value="less_than">Less Than</Option>
                  </Select>
                </Form.Item>
              </>
            )}

            {selectedNode.type === 'actionNode' && (
              <>
                <Form.Item
                  label="Action Type"
                  name="actionType"
                  rules={[{ required: true, message: 'Please select action type' }]}
                >
                  <Select
                    placeholder="Select action type"
                    onChange={(value) => form.setFieldsValue({ actionType: value })}
                  >
                    <Option value="assign_agent">Assign to Agent</Option>
                    <Option value="assign_team">Assign to Team</Option>
                    <Option value="add_tag">Add Tag</Option>
                    <Option value="remove_tag">Remove Tag</Option>
                    <Option value="set_variable">Set Variable</Option>
                    <Option value="webhook">Webhook</Option>
                  </Select>
                </Form.Item>

                {/* Dynamic field based on action type */}
                {form.getFieldValue('actionType') === 'assign_agent' && (
                  <Form.Item
                    label="Select Agent"
                    name="agentId"
                    rules={[{ required: true, message: 'Please select an agent' }]}
                  >
                    <Select
                      placeholder="Choose an agent"
                      loading={loadingAgents}
                      showSearch
                      filterOption={(input, option) =>
                        option?.children?.toLowerCase()?.indexOf(input.toLowerCase()) >= 0
                      }
                      notFoundContent={
                        loadingAgents ? 'Loading...' : 'No agents available'
                      }
                    >
                      {Array.isArray(agents) && agents.length > 0 ? (
                        agents.map(agent => (
                          <Option key={agent.id} value={agent.id}>
                            {agent.name || agent.username || agent.email || `Agent ${agent.id}`}
                          </Option>
                        ))
                      ) : null}
                    </Select>
                  </Form.Item>
                )}

                {form.getFieldValue('actionType') === 'assign_team' && (
                  <Form.Item
                    label="Select Team"
                    name="teamId"
                    rules={[{ required: true, message: 'Please select a team' }]}
                  >
                    <Select
                      placeholder="Choose a team"
                      loading={loadingTeams}
                      showSearch
                      filterOption={(input, option) =>
                        option?.children?.toLowerCase()?.indexOf(input.toLowerCase()) >= 0
                      }
                      notFoundContent={
                        loadingTeams ? 'Loading...' : 'No teams available'
                      }
                    >
                      {Array.isArray(teams) && teams.length > 0 ? (
                        teams.map(team => (
                          <Option key={team.id} value={team.id}>
                            {team.name || team.team_name || `Team ${team.id}`}
                          </Option>
                        ))
                      ) : null}
                    </Select>
                  </Form.Item>
                )}

                {['add_tag', 'remove_tag', 'set_variable'].includes(form.getFieldValue('actionType')) && (
                  <Form.Item label="Action Value" name="actionValue">
                    <Input placeholder="Enter action value..." />
                  </Form.Item>
                )}

                {form.getFieldValue('actionType') === 'webhook' && (
                  <Form.Item
                    label="Webhook URL"
                    name="webhookUrl"
                    rules={[
                      { required: true, message: 'Please enter webhook URL' },
                      { type: 'url', message: 'Please enter a valid URL' }
                    ]}
                  >
                    <Input placeholder="https://..." />
                  </Form.Item>
                )}
              </>
            )}

            <Form.Item>
              <Space>
                <Button type="primary" htmlType="submit">
                  Update Node
                </Button>
                <Button onClick={() => setDrawerOpen(false)}>
                  Cancel
                </Button>
              </Space>
            </Form.Item>
          </Form>
        )}
      </Drawer>

      {/* Save Flow Modal */}
      <Modal
        title="Save Flow"
        open={saveModalOpen}
        onOk={handleSaveFlow}
        onCancel={() => setSaveModalOpen(false)}
        okText="Save Flow"
      >
        <Form layout="vertical">
          <Form.Item label="Flow Name" required>
            <Input
              value={flowName}
              onChange={(e) => setFlowName(e.target.value)}
              placeholder="Enter flow name..."
            />
          </Form.Item>

          <Form.Item label="Description">
            <TextArea
              value={flowDescription}
              onChange={(e) => setFlowDescription(e.target.value)}
              rows={3}
              placeholder="Enter flow description..."
            />
          </Form.Item>

          <Form.Item label="Category">
            <Select placeholder="Select category">
              <Option value="customer_support">Customer Support</Option>
              <Option value="sales">Sales</Option>
              <Option value="marketing">Marketing</Option>
              <Option value="onboarding">Onboarding</Option>
              <Option value="feedback">Feedback</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </FlowBuilderContainer>
  );
};

// Wrapper component with ReactFlowProvider
const ProfessionalFlowBuilderWrapper = () => {
  return (
    <ReactFlowProvider>
      <ProfessionalFlowBuilder />
    </ReactFlowProvider>
  );
};

export default ProfessionalFlowBuilderWrapper;