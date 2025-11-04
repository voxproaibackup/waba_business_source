import React, { useState, useCallback, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  MiniMap,
  Background,
  BackgroundVariant,
  MarkerType,
  Panel,
  Handle,
  Position,
} from 'reactflow';
import {
  Card,
  Typography,
  Button,
  Space,
  message,
  Row,
  Col,
  Alert,
  Tag,
  Divider,
  Input,
  Form,
  Select,
  Switch,
  InputNumber,
  Modal,
  Timeline,
  Badge,
  Spin,
  Tooltip,
  Dropdown,
  Menu,
} from 'antd';

const { TextArea } = Input;
import {
  SaveOutlined,
  PlayCircleOutlined,
  MessageOutlined,
  EditOutlined,
  BranchesOutlined,
  CheckCircleOutlined,
  DownloadOutlined,
  PlusCircleOutlined,
  DownOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import 'reactflow/dist/style.css';
import { getBotById } from '../../../actions/whatsApp/BotActions';

const { Title, Text } = Typography;

// Professional styled components
const FlowContainer = styled.div`
  height: 600px;
  border: 1px solid #e8e9f3;
  border-radius: 12px;
  overflow: hidden;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  position: relative;

  /* Enhanced handle visibility - professional styling */
  .react-flow__handle {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 3px solid white;
    background: #1890ff;
    transition: all 0.2s ease;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  }

  .react-flow__handle:hover {
    width: 18px;
    height: 18px;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.3);
    transform: scale(1.15);
  }

  .react-flow__handle-connecting,
  .react-flow__handle-valid {
    background: #52c41a !important;
    box-shadow: 0 0 0 4px rgba(82, 196, 26, 0.2);
  }

  /* Connection line styling */
  .react-flow__connection-path {
    stroke: #1890ff;
    stroke-width: 2.5;
  }

  /* Selected node highlight */
  .react-flow__node.selected {
    box-shadow: 0 0 0 3px #1890ff;
  }

  /* Edge styling */
  .react-flow__edge-path {
    stroke-width: 2.5;
  }

  .react-flow__edge.selected .react-flow__edge-path {
    stroke: #1890ff;
    stroke-width: 3;
  }
`;

const NodePalette = styled.div`
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 1000;
  background: white;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  width: 240px;
  max-height: 550px;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 2px;
  }

  &::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 2px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
  }
`;

const NodeItem = styled.div`
  display: flex;
  align-items: center;
  padding: 8px 12px;
  margin: 4px 0;
  border: 1px solid #e8e9f3;
  border-radius: 6px;
  cursor: grab;
  background: #f8f9fa;
  transition: all 0.3s ease;

  &:hover {
    background: #e6f7ff;
    border-color: #1890ff;
    transform: translateY(-1px);
  }

  &:active {
    cursor: grabbing;
  }

  .icon {
    margin-right: 8px;
    font-size: 14px;
  }

  .content {
    .name {
      font-weight: 600;
      font-size: 12px;
      color: #2d3748;
    }
  }
`;

const PropertiesPanel = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 1000;
  background: white;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  width: 280px;
  max-height: 550px;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 2px;
  }

  &::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 2px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
  }
`;

import {
  ThunderboltOutlined,
  FileImageOutlined,
  CalculatorOutlined,
  SelectOutlined,
  ClockCircleOutlined,
  ApiOutlined,
  SettingOutlined,
  RobotOutlined,
  CloseCircleOutlined,
  ApartmentOutlined,
} from '@ant-design/icons';

// Enhanced Node Types for Professional Flow Builder
// Professional Custom Node Component
const ProfessionalNode = ({ data, isConnectable }) => {
  const nodeColors = {
    start: '#52c41a',
    keyword_trigger: '#1890ff',
    webhook_trigger: '#fa8c16',
    text_message: '#722ed1',
    template_message: '#13c2c2',
    media_message: '#eb2f96',
    text_input: '#096dd9',
    number_input: '#d4b106',
    choice_input: '#7cb305',
    condition: '#f759ab',
    delay: '#40a9ff',
    webhook: '#9254de',
    save_data: '#722ed1',
    human_handoff: '#fa8c16',
    end_success: '#52c41a',
    end_error: '#ff4d4f',
  };

  const color = nodeColors[data.type] || '#1890ff';

  return (
    <div style={{
      background: 'white',
      border: `2px solid ${color}`,
      borderRadius: '8px',
      padding: '12px 16px',
      minWidth: '180px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      transition: 'all 0.3s ease',
      position: 'relative',
    }}>
      {/* Input Handle - Left side, larger and more visible */}
      {!['start', 'keyword_trigger', 'webhook_trigger'].includes(data.type) && (
        <Handle
          type="target"
          position={Position.Left}
          isConnectable={isConnectable}
          style={{
            width: '14px',
            height: '14px',
            background: color,
            border: '3px solid white',
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
            left: '-7px',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.target.style.width = '18px';
            e.target.style.height = '18px';
            e.target.style.left = '-9px';
            e.target.style.boxShadow = '0 3px 8px rgba(0,0,0,0.25)';
          }}
          onMouseLeave={(e) => {
            e.target.style.width = '14px';
            e.target.style.height = '14px';
            e.target.style.left = '-7px';
            e.target.style.boxShadow = '0 2px 6px rgba(0,0,0,0.15)';
          }}
        />
      )}

      {/* Node Content */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{ fontSize: '18px', color }}>{data.icon}</div>
        <div>
          <div style={{ fontWeight: 600, fontSize: '13px', color: '#2d3748' }}>
            {data.label}
          </div>
          {data.description && (
            <div style={{ fontSize: '11px', color: '#718096', marginTop: '2px' }}>
              {data.description}
            </div>
          )}
        </div>
      </div>

      {/* Output Handle - Right side, larger and more visible */}
      {!['end_success', 'end_error'].includes(data.type) && (
        <Handle
          type="source"
          position={Position.Right}
          isConnectable={isConnectable}
          style={{
            width: '14px',
            height: '14px',
            background: color,
            border: '3px solid white',
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
            right: '-7px',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.target.style.width = '18px';
            e.target.style.height = '18px';
            e.target.style.right = '-9px';
            e.target.style.boxShadow = '0 3px 8px rgba(0,0,0,0.25)';
          }}
          onMouseLeave={(e) => {
            e.target.style.width = '14px';
            e.target.style.height = '14px';
            e.target.style.right = '-7px';
            e.target.style.boxShadow = '0 2px 6px rgba(0,0,0,0.15)';
          }}
        />
      )}

      {/* Add connector icon hint */}
      {!['end_success', 'end_error'].includes(data.type) && (
        <Tooltip title="Drag to connect" placement="right">
          <PlusCircleOutlined
            style={{
              position: 'absolute',
              right: '-4px',
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: '10px',
              color: 'white',
              background: color,
              borderRadius: '50%',
              pointerEvents: 'none',
            }}
          />
        </Tooltip>
      )}
    </div>
  );
};

// Register custom node types
const nodeTypes = {
  professional: ProfessionalNode,
};

const nodePaletteItems = [
  {
    category: 'Triggers',
    nodes: [
      { type: 'start', name: 'Start', description: 'Flow entry point', icon: <PlayCircleOutlined style={{ color: '#52c41a' }} />, color: '#52c41a' },
      { type: 'keyword_trigger', name: 'Keyword Trigger', description: 'Trigger on specific words', icon: <MessageOutlined style={{ color: '#1890ff' }} />, color: '#1890ff' },
      { type: 'webhook_trigger', name: 'Webhook Trigger', description: 'External API trigger', icon: <ThunderboltOutlined style={{ color: '#fa8c16' }} />, color: '#fa8c16' },
    ]
  },
  {
    category: 'Messages',
    nodes: [
      { type: 'text_message', name: 'Text Message', description: 'Send text response', icon: <MessageOutlined style={{ color: '#722ed1' }} />, color: '#722ed1' },
      { type: 'template_message', name: 'Template Message', description: 'Send template message', icon: <ApartmentOutlined style={{ color: '#13c2c2' }} />, color: '#13c2c2' },
      { type: 'media_message', name: 'Media Message', description: 'Send image/video', icon: <FileImageOutlined style={{ color: '#eb2f96' }} />, color: '#eb2f96' },
    ]
  },
  {
    category: 'User Input',
    nodes: [
      { type: 'text_input', name: 'Text Input', description: 'Collect user text', icon: <EditOutlined style={{ color: '#096dd9' }} />, color: '#096dd9' },
      { type: 'number_input', name: 'Number Input', description: 'Collect numeric input', icon: <CalculatorOutlined style={{ color: '#d4b106' }} />, color: '#d4b106' },
      { type: 'choice_input', name: 'Choice Input', description: 'Multiple choice question', icon: <SelectOutlined style={{ color: '#7cb305' }} />, color: '#7cb305' },
    ]
  },
  {
    category: 'Logic',
    nodes: [
      { type: 'condition', name: 'Condition', description: 'Conditional branching', icon: <BranchesOutlined style={{ color: '#f759ab' }} />, color: '#f759ab' },
      { type: 'delay', name: 'Delay', description: 'Wait before next step', icon: <ClockCircleOutlined style={{ color: '#40a9ff' }} />, color: '#40a9ff' },
      { type: 'webhook', name: 'Webhook', description: 'Call external API', icon: <ApiOutlined style={{ color: '#9254de' }} />, color: '#9254de' },
    ]
  },
  {
    category: 'Actions',
    nodes: [
      { type: 'save_data', name: 'Save Data', description: 'Store user information', icon: <SettingOutlined style={{ color: '#722ed1' }} />, color: '#722ed1' },
      { type: 'human_handoff', name: 'Human Handoff', description: 'Transfer to agent', icon: <RobotOutlined style={{ color: '#fa8c16' }} />, color: '#fa8c16' },
    ]
  },
  {
    category: 'End Points',
    nodes: [
      { type: 'end_success', name: 'End (Success)', description: 'Successful completion', icon: <CheckCircleOutlined style={{ color: '#52c41a' }} />, color: '#52c41a' },
      { type: 'end_error', name: 'End (Error)', description: 'Error termination', icon: <CloseCircleOutlined style={{ color: '#ff4d4f' }} />, color: '#ff4d4f' },
    ]
  }
];

const WorkingFlowBuilder = ({ botId: propBotId, botName: propBotName }) => {
  // Support both: props (from BotBuilderHub) and URL params (standalone page)
  const { botId: urlBotId } = useParams();
  const dispatch = useDispatch();

  // Use URL param if available, otherwise use prop
  const botId = urlBotId || propBotId;

  // Get bot data from Redux if we're using URL params
  const currentBot = useSelector((state) => state.BotActions?.currentBot);
  const isLoadingBot = useSelector((state) => state.BotActions?.loading?.details) || false;

  // Use prop botName if available, otherwise get from Redux
  const botName = propBotName || String(currentBot?.name || currentBot?.bot_name || 'Bot Flow');

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [showProperties, setShowProperties] = useState(false);
  const [showSimulator, setShowSimulator] = useState(false);

  // Helper function to get icon for node type (reconstruct from type)
  const getNodeIcon = useCallback((nodeType) => {
    const iconMap = {
      start: <PlayCircleOutlined style={{ color: '#52c41a' }} />,
      keyword_trigger: <MessageOutlined style={{ color: '#1890ff' }} />,
      webhook_trigger: <ThunderboltOutlined style={{ color: '#fa8c16' }} />,
      text_message: <MessageOutlined style={{ color: '#722ed1' }} />,
      template_message: <ApartmentOutlined style={{ color: '#13c2c2' }} />,
      media_message: <FileImageOutlined style={{ color: '#eb2f96' }} />,
      text_input: <EditOutlined style={{ color: '#096dd9' }} />,
      number_input: <CalculatorOutlined style={{ color: '#d4b106' }} />,
      choice_input: <SelectOutlined style={{ color: '#7cb305' }} />,
      condition: <BranchesOutlined style={{ color: '#f759ab' }} />,
      delay: <ClockCircleOutlined style={{ color: '#40a9ff' }} />,
      webhook: <ApiOutlined style={{ color: '#9254de' }} />,
      save_data: <SettingOutlined style={{ color: '#722ed1' }} />,
      human_handoff: <RobotOutlined style={{ color: '#fa8c16' }} />,
      end_success: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
      end_error: <CloseCircleOutlined style={{ color: '#ff4d4f' }} />,
    };
    return iconMap[nodeType] || <MessageOutlined style={{ color: '#1890ff' }} />;
  }, []);

  // Fetch bot data if we're using URL params and don't have bot data
  useEffect(() => {
    if (urlBotId && !propBotId && !currentBot) {
      dispatch(getBotById(urlBotId));
    }
  }, [urlBotId, propBotId, currentBot, dispatch]);
  const [simulatorInput, setSimulatorInput] = useState('');
  const [simulatorHistory, setSimulatorHistory] = useState([]);
  const [currentSimulatorNode, setCurrentSimulatorNode] = useState(null);

  // Load existing flow when botId changes
  useEffect(() => {
    const loadExistingFlow = async () => {
      if (!botId) return;

      try {
        console.log('Loading flows for bot:', botId);

        const response = await fetch(`${import.meta.env.VITE_API_URL}/communication/whatsapp/bots/${botId}/flows`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'X-Tenant-ID': localStorage.getItem('tenant_id'),
            'X-User-ID': localStorage.getItem('userId'),
            'X-User-Role': localStorage.getItem('role') || 'admin'
          }
        });

        if (response.ok) {
          const result = await response.json();
          console.log('Flows loaded:', result);

          if (result.success && result.data && result.data.length > 0) {
            // Load the most recent flow (first in array)
            const latestFlow = result.data[0];

            if (latestFlow.flow_data) {
              const flowData = typeof latestFlow.flow_data === 'string'
                ? JSON.parse(latestFlow.flow_data)
                : latestFlow.flow_data;

              if (flowData.nodes && flowData.nodes.length > 0) {
                console.log('Loading saved flow:', latestFlow.name);

                // Reconstruct icons for all nodes (icons are not serializable)
                const nodesWithIcons = flowData.nodes.map(node => ({
                  ...node,
                  data: {
                    ...node.data,
                    icon: getNodeIcon(node.data.type)
                  }
                }));

                setNodes(nodesWithIcons);
                setEdges(flowData.edges || []);
                message.success(`Loaded saved flow: ${latestFlow.name}`);
                return;
              }
            }
          }
        }

        // If no flows found or error, initialize with default flow
        console.log('No saved flows found, initializing default flow');
        initializeDefaultFlow();

      } catch (error) {
        console.error('Error loading flows:', error);
        // Initialize default flow on error
        initializeDefaultFlow();
      }
    };

    const initializeDefaultFlow = () => {
      setNodes([
        {
          id: '1',
          type: 'input',
          position: { x: 300, y: 50 },
          data: { label: 'Start Bot Flow', type: 'start' },
          style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none' }
        },
        {
          id: '2',
          position: { x: 300, y: 150 },
          data: { label: 'Welcome Message', type: 'message' },
          style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none' }
        },
        {
          id: '3',
          type: 'output',
          position: { x: 300, y: 250 },
          data: { label: 'End Flow', type: 'end' },
          style: { background: '#f5222d', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none' }
        },
      ]);

      setEdges([
        {
          id: 'e1-2',
          source: '1',
          target: '2',
          type: 'smoothstep',
          animated: true,
          markerEnd: { type: MarkerType.ArrowClosed },
          style: { stroke: '#1890ff', strokeWidth: 2 }
        },
        {
          id: 'e2-3',
          source: '2',
          target: '3',
          type: 'smoothstep',
          animated: true,
          markerEnd: { type: MarkerType.ArrowClosed },
          style: { stroke: '#1890ff', strokeWidth: 2 }
        },
      ]);
    };

    loadExistingFlow();
  }, [botId, setNodes, setEdges, getNodeIcon]);

  const onConnect = useCallback(
    (params) => {
      // Professional edge styling
      const newEdge = {
        ...params,
        type: 'smoothstep',
        animated: true,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: '#64748b',
          width: 20,
          height: 20,
        },
        style: {
          stroke: '#64748b',
          strokeWidth: 2.5,
        },
        labelStyle: { fill: '#64748b', fontWeight: 500, fontSize: 12 },
        labelBgStyle: { fill: 'white', fillOpacity: 0.9 },
        labelBgPadding: [8, 4],
        labelBgBorderRadius: 4,
      };
      setEdges((eds) => addEdge(newEdge, eds));
      message.success('Connection created!', 1);
    },
    [setEdges],
  );

  // Handle drag and drop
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

    // Find node type from all categories
    let nodeType = null;
    for (const category of nodePaletteItems) {
      nodeType = category.nodes.find(n => n.type === type);
      if (nodeType) break;
    }

    const newNode = {
      id: `${Date.now()}`,
      type: 'professional', // Use professional custom node
      position,
      data: {
        label: nodeType?.name || 'Node',
        type: type,
        description: nodeType?.description || '',
        icon: getNodeIcon(type), // Add icon (will not be saved, reconstructed on load)
        color: nodeType?.color
      }
    };

    setNodes((nds) => nds.concat(newNode));
  }, [setNodes, getNodeIcon]);

  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node);
    setShowProperties(true);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
    setShowProperties(false);
  }, []);

  const handleSave = async () => {
    try {
      // Validate we have nodes
      if (!nodes || nodes.length === 0) {
        message.warning('Please add at least one node to the flow before saving');
        return;
      }

      // Prepare data matching backend API expectations
      const flowPayload = {
        name: `${botName} Flow`,
        description: `Visual flow for ${botName} bot`,
        flow_type: 'conversation',
        flow_data: {
          nodes,
          edges,
          configuration: {
            triggers: nodes.filter(n => ['start', 'keyword_trigger', 'webhook_trigger'].includes(n.data.type)),
            messages: nodes.filter(n => ['text_message', 'template_message', 'media_message'].includes(n.data.type)),
            logic: nodes.filter(n => ['condition', 'delay', 'webhook'].includes(n.data.type)),
            actions: nodes.filter(n => ['save_data', 'human_handoff'].includes(n.data.type))
          }
        },
        trigger_conditions: JSON.stringify({
          auto_trigger: false,
          keywords: [],
          webhook_events: []
        }),
        is_active: 1,
        is_published: 0,
        version: '1.0'
      };

      console.log('Saving flow with payload:', flowPayload);

      // Save flow via API with full tenant context
      const response = await fetch(`${import.meta.env.VITE_API_URL}/communication/whatsapp/bots/${botId}/flow`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'X-Tenant-ID': localStorage.getItem('tenant_id'),
          'X-User-ID': localStorage.getItem('userId'),
          'X-User-Role': localStorage.getItem('role') || 'admin'
        },
        body: JSON.stringify(flowPayload)
      });

      console.log('API URL:', `${import.meta.env.VITE_API_URL}/communication/whatsapp/bots/${botId}/flow`);
      console.log('Response status:', response.status);

      if (response.ok) {
        const result = await response.json();
        message.success('Bot flow saved successfully!');
        console.log('Flow saved:', result);
      } else {
        const errorData = await response.json().catch(() => ({ message: 'Unknown error' }));
        console.error('Save failed - Status:', response.status);
        console.error('Save failed - Error data:', errorData);

        // Show detailed error message
        if (errorData.errors) {
          const errorMessages = Object.values(errorData.errors).flat().join(', ');
          throw new Error(errorMessages);
        } else {
          throw new Error(errorData.message || `HTTP ${response.status}: Failed to save flow`);
        }
      }
    } catch (error) {
      console.error('Error saving flow:', error);
      message.error(`Failed to save bot flow: ${error.message}`, 5);
    }
  };

  const handleTest = () => {
    const startNode = nodes.find(n => n.data.type === 'start');
    if (!startNode) {
      message.error('No start node found! Please add a start node to test the bot.');
      return;
    }

    // Initialize simulator
    setCurrentSimulatorNode(startNode);
    setSimulatorHistory([{
      type: 'bot',
      message: '🤖 Bot simulation started! Click "Start Conversation" to begin.',
      timestamp: new Date().toLocaleTimeString(),
      nodeId: startNode.id,
      nodeLabel: startNode.data.label
    }]);
    setShowSimulator(true);
    message.success('🤖 Bot simulator opened!');
  };

  const handleSimulatorStart = () => {
    const startNode = nodes.find(n => n.data.type === 'start');
    if (startNode) {
      // Find next node connected to start
      const connections = edges.filter(e => e.source === startNode.id);
      if (connections.length > 0) {
        const nextNode = nodes.find(n => n.id === connections[0].target);
        if (nextNode) {
          // Get message based on node type
          let botMessage = '';

          if (nextNode.data.type === 'text_message') {
            botMessage = nextNode.data.content || nextNode.data.label || 'Welcome to our bot!';
          } else if (nextNode.data.type === 'template_message') {
            botMessage = nextNode.data.template_text || nextNode.data.label;
          } else {
            botMessage = `Starting from: ${nextNode.data.label}`;
          }

          setSimulatorHistory(prev => [...prev, {
            type: 'bot',
            message: botMessage,
            timestamp: new Date().toLocaleTimeString(),
            nodeId: nextNode.id,
            nodeLabel: nextNode.data.label
          }]);
          setCurrentSimulatorNode(nextNode);
        }
      } else {
        message.warning('No nodes connected to Start node!');
      }
    }
  };

  const handleSimulatorSend = () => {
    if (!simulatorInput.trim()) return;

    // Add user message
    const userMessage = {
      type: 'user',
      message: simulatorInput,
      timestamp: new Date().toLocaleTimeString()
    };

    setSimulatorHistory(prev => [...prev, userMessage]);

    // Process bot response based on current flow
    setTimeout(() => {
      let responseMessage = "No response configured. Please connect nodes in your flow.";
      let nextNode = null;

      // Follow the flow from current node
      if (currentSimulatorNode) {
        const connections = edges.filter(e => e.source === currentSimulatorNode.id);

        if (connections.length > 0) {
          // Get the next node
          nextNode = nodes.find(n => n.id === connections[0].target);

          if (nextNode) {
            // Generate response based on node type
            if (nextNode.data.type === 'text_message') {
              responseMessage = nextNode.data.content || nextNode.data.label || 'Message node';
            } else if (nextNode.data.type === 'template_message') {
              responseMessage = nextNode.data.template_text || nextNode.data.label;
            } else if (nextNode.data.type === 'text_input') {
              responseMessage = nextNode.data.question || `Please provide: ${nextNode.data.label}`;
            } else if (nextNode.data.type === 'choice_input') {
              const choices = nextNode.data.choices || 'Yes, No';
              responseMessage = `${nextNode.data.question || nextNode.data.label}\n\nOptions: ${choices}`;
            } else if (nextNode.data.type === 'condition') {
              responseMessage = `Checking condition: ${nextNode.data.label}`;
              // Follow first connection from condition
              const condConnections = edges.filter(e => e.source === nextNode.id);
              if (condConnections.length > 0) {
                const nextAfterCondition = nodes.find(n => n.id === condConnections[0].target);
                if (nextAfterCondition) {
                  nextNode = nextAfterCondition;
                  if (nextAfterCondition.data.type === 'text_message') {
                    responseMessage = nextAfterCondition.data.content || nextAfterCondition.data.label;
                  }
                }
              }
            } else if (nextNode.data.type === 'human_handoff') {
              responseMessage = '👨‍💼 Transferring you to a human agent...';
            } else if (nextNode.data.type === 'end_success') {
              responseMessage = '✅ Conversation completed successfully. Thank you!';
            } else if (nextNode.data.type === 'end_error') {
              responseMessage = '❌ Conversation ended with an error.';
            } else {
              responseMessage = `Processing: ${nextNode.data.label}`;
            }
          }
        }
      }

      // Also check for keyword triggers from any state
      const keywordNodes = nodes.filter(n => n.data.type === 'keyword_trigger');
      for (const node of keywordNodes) {
        if (node.data.keywords) {
          const keywords = node.data.keywords.split(',').map(k => k.trim().toLowerCase());
          if (keywords.some(keyword => simulatorInput.toLowerCase().includes(keyword))) {
            const connections = edges.filter(e => e.source === node.id);
            if (connections.length > 0) {
              nextNode = nodes.find(n => n.id === connections[0].target);
              if (nextNode) {
                if (nextNode.data.type === 'text_message') {
                  responseMessage = nextNode.data.content || nextNode.data.label;
                } else {
                  responseMessage = `Triggered by keyword: ${nextNode.data.label}`;
                }
              }
            }
            break;
          }
        }
      }

      const botResponse = {
        type: 'bot',
        message: responseMessage,
        timestamp: new Date().toLocaleTimeString(),
        nodeId: nextNode?.id,
        nodeLabel: nextNode?.data.label
      };

      setSimulatorHistory(prev => [...prev, botResponse]);
      if (nextNode) {
        setCurrentSimulatorNode(nextNode);
      }
    }, 800);

    setSimulatorInput('');
  };

  const handleCreateRestaurantBot = () => {
    // Define comprehensive restaurant bot flow
    const restaurantNodes = [
      // Start node
      {
        id: 'start-1',
        type: 'input',
        position: { x: 100, y: 50 },
        data: { label: '🍽️ Welcome to Restaurant', type: 'start' },
        style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' }
      },

      // Ice breaker message
      {
        id: 'welcome-2',
        type: 'default',
        position: { x: 100, y: 150 },
        data: {
          label: '👋 Welcome Message',
          type: 'text_message',
          content: 'Hello! 👋 Welcome to [Restaurant Name]! 🍽️\n\nI\'m your virtual assistant and I\'m here to help you with:\n🍕 Browse our menu\n📞 Make reservations\n🚚 Place orders\n📍 Get directions\n⏰ Check hours\n\nHow can I assist you today?'
        },
        style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' }
      },

      // Menu trigger
      {
        id: 'menu-trigger-3',
        type: 'default',
        position: { x: 50, y: 300 },
        data: {
          label: '🍽️ Menu Keywords',
          type: 'keyword_trigger',
          keywords: 'menu,food,eat,dishes,specials,today menu,what do you have'
        },
        style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' }
      },

      // Reservation trigger
      {
        id: 'reservation-trigger-4',
        type: 'default',
        position: { x: 250, y: 300 },
        data: {
          label: '📞 Reservation Keywords',
          type: 'keyword_trigger',
          keywords: 'reservation,book,table,reserve,booking,available'
        },
        style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' }
      },

      // Menu display
      {
        id: 'menu-display-5',
        type: 'default',
        position: { x: 50, y: 450 },
        data: {
          label: '📋 Show Menu',
          type: 'template_message',
          content: '🍽️ **TODAY\'S MENU** 🍽️\n\n🍕 **PIZZA**\n• Margherita - $12\n• Pepperoni - $14\n• Veggie Supreme - $15\n\n🍝 **PASTA**\n• Spaghetti Carbonara - $16\n• Fettuccine Alfredo - $14\n• Penne Arrabbiata - $13\n\n🥗 **SALADS**\n• Caesar Salad - $10\n• Greek Salad - $11\n• Garden Fresh - $9\n\n🍰 **DESSERTS**\n• Tiramisu - $7\n• Cheesecake - $6\n• Gelato - $5\n\nWould you like to:\n1️⃣ Place an order\n2️⃣ See daily specials\n3️⃣ Ask about ingredients'
        },
        style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' }
      },

      // Reservation form
      {
        id: 'reservation-form-6',
        type: 'default',
        position: { x: 250, y: 450 },
        data: {
          label: '📅 Reservation Form',
          type: 'text_input',
          content: '📞 **MAKE A RESERVATION** 📞\n\nI\'d be happy to help you book a table!\n\nPlease provide the following information:\n\n👥 Number of guests:\n📅 Preferred date (DD/MM/YYYY):\n⏰ Preferred time:\n📝 Special requests (optional):\n\nExample: "4 guests, 25/12/2024, 7:30 PM, Birthday celebration"\n\nWhat would you like to book?'
        },
        style: { background: '#096dd9', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' }
      },

      // Order condition
      {
        id: 'order-condition-7',
        type: 'default',
        position: { x: 50, y: 600 },
        data: {
          label: '🛒 Order Decision',
          type: 'condition',
          condition: 'contains',
          value: 'order,buy,purchase,I want'
        },
        style: { background: '#f759ab', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' }
      },

      // Save reservation data
      {
        id: 'save-reservation-8',
        type: 'default',
        position: { x: 250, y: 600 },
        data: {
          label: '💾 Save Reservation',
          type: 'save_data',
          fields: 'guests,date,time,requests'
        },
        style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' }
      },

      // Order form
      {
        id: 'order-form-9',
        type: 'default',
        position: { x: 50, y: 750 },
        data: {
          label: '🛒 Order Form',
          type: 'choice_input',
          content: '🛒 **PLACE YOUR ORDER** 🛒\n\nGreat choice! How would you like to order?\n\n1️⃣ **Dine In** - Eat at restaurant\n2️⃣ **Takeaway** - Pick up your order\n3️⃣ **Delivery** - We\'ll bring it to you\n\nPlease select your preferred option:'
        },
        style: { background: '#7cb305', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' }
      },

      // Contact info
      {
        id: 'contact-info-10',
        type: 'default',
        position: { x: 450, y: 300 },
        data: {
          label: '📍 Contact & Hours',
          type: 'text_message',
          content: '📍 **CONTACT INFORMATION** 📍\n\n🏠 **Address:**\n123 Food Street, Downtown\nCity, State 12345\n\n📞 **Phone:** (555) 123-FOOD\n📧 **Email:** info@restaurant.com\n🌐 **Website:** www.restaurant.com\n\n⏰ **HOURS:**\n📅 Mon-Thu: 11:30 AM - 10:00 PM\n📅 Fri-Sat: 11:30 AM - 11:00 PM\n📅 Sunday: 12:00 PM - 9:00 PM\n\n🚗 **Parking:** Free parking available\n♿ **Accessibility:** Wheelchair accessible'
        },
        style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' }
      },

      // Human handoff
      {
        id: 'human-handoff-11',
        type: 'default',
        position: { x: 450, y: 600 },
        data: {
          label: '👨‍💼 Human Support',
          type: 'human_handoff',
          content: 'Let me connect you with our human staff for personalized assistance...'
        },
        style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' }
      },

      // Confirmation message
      {
        id: 'confirmation-12',
        type: 'default',
        position: { x: 150, y: 900 },
        data: {
          label: '✅ Order Confirmed',
          type: 'text_message',
          content: '✅ **ORDER CONFIRMED!** ✅\n\nThank you for your order! 🙏\n\n📧 Confirmation details sent to your WhatsApp\n⏱️ Estimated time: 25-30 minutes\n📞 You\'ll receive updates via WhatsApp\n\n🍽️ We can\'t wait to serve you!\n\nNeed anything else? Just type "menu" or "help"'
        },
        style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' }
      },

      // End success
      {
        id: 'end-success-13',
        type: 'output',
        position: { x: 150, y: 1050 },
        data: { label: '🎉 Thank You!', type: 'end_success' },
        style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' }
      }
    ];

    // Define connections between nodes
    const restaurantEdges = [
      { id: 'e1-2', source: 'start-1', target: 'welcome-2', type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#1890ff', strokeWidth: 2 } },
      { id: 'e2-3', source: 'welcome-2', target: 'menu-trigger-3', type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#1890ff', strokeWidth: 2 } },
      { id: 'e2-4', source: 'welcome-2', target: 'reservation-trigger-4', type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#1890ff', strokeWidth: 2 } },
      { id: 'e2-10', source: 'welcome-2', target: 'contact-info-10', type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#1890ff', strokeWidth: 2 } },
      { id: 'e3-5', source: 'menu-trigger-3', target: 'menu-display-5', type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#1890ff', strokeWidth: 2 } },
      { id: 'e4-6', source: 'reservation-trigger-4', target: 'reservation-form-6', type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#1890ff', strokeWidth: 2 } },
      { id: 'e5-7', source: 'menu-display-5', target: 'order-condition-7', type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#1890ff', strokeWidth: 2 } },
      { id: 'e6-8', source: 'reservation-form-6', target: 'save-reservation-8', type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#1890ff', strokeWidth: 2 } },
      { id: 'e7-9', source: 'order-condition-7', target: 'order-form-9', type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#1890ff', strokeWidth: 2 } },
      { id: 'e8-11', source: 'save-reservation-8', target: 'human-handoff-11', type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#1890ff', strokeWidth: 2 } },
      { id: 'e9-12', source: 'order-form-9', target: 'confirmation-12', type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#1890ff', strokeWidth: 2 } },
      { id: 'e10-11', source: 'contact-info-10', target: 'human-handoff-11', type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#1890ff', strokeWidth: 2 } },
      { id: 'e12-13', source: 'confirmation-12', target: 'end-success-13', type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#1890ff', strokeWidth: 2 } }
    ];

    // Set the new restaurant bot flow
    setNodes(restaurantNodes);
    setEdges(restaurantEdges);

    message.success('🍽️ Restaurant bot template loaded! Complete with menu, reservations, and ordering system.');
  };

  // 2. Transportation Bot Template
  const handleCreateTransportationBot = () => {
    const nodes = [
      { id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '🚗 Transportation Service', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } },
      { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Welcome', type: 'text_message', content: 'Welcome to our Transportation Service! 🚗\n\nBook rides, track vehicles, check fares, or contact support.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } },
      { id: 'booking-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '🚕 Book Ride', type: 'keyword_trigger', keywords: 'book,ride,taxi,cab,pickup,drop' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'fare-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '💵 Check Fare', type: 'keyword_trigger', keywords: 'fare,price,cost,rate,charges' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'booking-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '📋 Booking Details', type: 'form', fields: 'pickup_location,drop_location,passenger_count' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'fare-info-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '💰 Fare Calculator', type: 'text_message', content: 'Our fares start from $5 base + $2/km. Share your location for accurate estimate!' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }
    ];
    const edges = [
      { id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' },
      { id: 'e2-3', source: 'welcome-2', target: 'booking-trigger-3', type: 'smoothstep' },
      { id: 'e2-4', source: 'welcome-2', target: 'fare-trigger-4', type: 'smoothstep' },
      { id: 'e3-5', source: 'booking-trigger-3', target: 'booking-form-5', animated: true, type: 'smoothstep' },
      { id: 'e4-6', source: 'fare-trigger-4', target: 'fare-info-6', animated: true, type: 'smoothstep' }
    ];
    setNodes(nodes);
    setEdges(edges);
    message.success('🚗 Transportation bot template loaded!');
  };

  // 3. ISP Support Bot Template
  const handleCreateISPSupportBot = () => {
    const nodes = [
      { id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '🌐 ISP Support', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } },
      { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Support Welcome', type: 'text_message', content: 'Welcome to ISP Support! 🌐\n\nI can help with: Internet issues, billing, plan upgrades, or technical support.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } },
      { id: 'issue-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '❌ Connection Issue', type: 'keyword_trigger', keywords: 'not working,slow,down,connection,internet problem' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'billing-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '💳 Billing Query', type: 'keyword_trigger', keywords: 'bill,payment,invoice,charges,account' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'troubleshoot-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '🔧 Troubleshooting', type: 'text_message', content: 'Let me help troubleshoot:\n1. Restart your router\n2. Check cable connections\n3. Test on multiple devices\n\nStill having issues? Connect with a technician.' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'billing-info-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '📄 Billing Help', type: 'text_message', content: 'View your bill at: account.isp.com\nPayment due: Check your email\nNeed help? Contact billing support.' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }
    ];
    const edges = [
      { id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' },
      { id: 'e2-3', source: 'welcome-2', target: 'issue-trigger-3', type: 'smoothstep' },
      { id: 'e2-4', source: 'welcome-2', target: 'billing-trigger-4', type: 'smoothstep' },
      { id: 'e3-5', source: 'issue-trigger-3', target: 'troubleshoot-5', animated: true, type: 'smoothstep' },
      { id: 'e4-6', source: 'billing-trigger-4', target: 'billing-info-6', animated: true, type: 'smoothstep' }
    ];
    setNodes(nodes);
    setEdges(edges);
    message.success('🌐 ISP Support bot template loaded!');
  };

  // 4. College Admission Bot Template
  const handleCreateCollegeAdmissionBot = () => {
    const nodes = [
      { id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '🎓 College Admission', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } },
      { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Admission Welcome', type: 'text_message', content: 'Welcome to College Admissions! 🎓\n\nGet info on: Programs, requirements, application process, deadlines, or campus tours.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } },
      { id: 'programs-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '📚 Programs', type: 'keyword_trigger', keywords: 'programs,courses,degree,major,study' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'apply-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '📝 Application', type: 'keyword_trigger', keywords: 'apply,application,admission,enroll,register' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'programs-info-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '🎯 Program Details', type: 'text_message', content: 'We offer:\n• Undergraduate Programs\n• Graduate Programs\n• Certificate Courses\n\nVisit: college.edu/programs' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'application-form-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '📋 Application Form', type: 'form', fields: 'name,email,phone,program_interest' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }
    ];
    const edges = [
      { id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' },
      { id: 'e2-3', source: 'welcome-2', target: 'programs-trigger-3', type: 'smoothstep' },
      { id: 'e2-4', source: 'welcome-2', target: 'apply-trigger-4', type: 'smoothstep' },
      { id: 'e3-5', source: 'programs-trigger-3', target: 'programs-info-5', animated: true, type: 'smoothstep' },
      { id: 'e4-6', source: 'apply-trigger-4', target: 'application-form-6', animated: true, type: 'smoothstep' }
    ];
    setNodes(nodes);
    setEdges(edges);
    message.success('🎓 College Admission bot template loaded!');
  };

  // 5. E-commerce Bot Template
  const handleCreateEcommerceBot = () => {
    const nodes = [
      { id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '🛍️ E-commerce Store', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } },
      { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Store Welcome', type: 'text_message', content: 'Welcome to our Store! 🛍️\n\nBrowse products, track orders, check offers, or get support!' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } },
      { id: 'products-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '🏷️ Products', type: 'keyword_trigger', keywords: 'products,shop,buy,catalog,items' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'order-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '📦 Track Order', type: 'keyword_trigger', keywords: 'order,track,shipping,delivery,status' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'catalog-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '🛒 Product Catalog', type: 'text_message', content: 'Shop our categories:\n• Electronics\n• Fashion\n• Home & Kitchen\n\nVisit: store.com/shop' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'tracking-form-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '📍 Order Tracking', type: 'form', fields: 'order_number,email' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }
    ];
    const edges = [
      { id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' },
      { id: 'e2-3', source: 'welcome-2', target: 'products-trigger-3', type: 'smoothstep' },
      { id: 'e2-4', source: 'welcome-2', target: 'order-trigger-4', type: 'smoothstep' },
      { id: 'e3-5', source: 'products-trigger-3', target: 'catalog-5', animated: true, type: 'smoothstep' },
      { id: 'e4-6', source: 'order-trigger-4', target: 'tracking-form-6', animated: true, type: 'smoothstep' }
    ];
    setNodes(nodes);
    setEdges(edges);
    message.success('🛍️ E-commerce bot template loaded!');
  };

  // 6. Healthcare Bot Template
  const handleCreateHealthcareBot = () => {
    const nodes = [
      { id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '🏥 Healthcare Service', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } },
      { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Health Welcome', type: 'text_message', content: 'Welcome to Healthcare Services! 🏥\n\nBook appointments, get test results, find doctors, or emergency assistance.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } },
      { id: 'appointment-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '📅 Appointment', type: 'keyword_trigger', keywords: 'appointment,book,doctor,consultation,visit' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'emergency-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '🚨 Emergency', type: 'keyword_trigger', keywords: 'emergency,urgent,ambulance,help,critical' }, style: { background: '#ff4d4f', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'booking-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '📋 Book Appointment', type: 'form', fields: 'patient_name,phone,preferred_date,department' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'emergency-info-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '🚑 Emergency Contact', type: 'text_message', content: '🚨 EMERGENCY HOTLINE: 911\n\nOur 24/7 emergency services:\n📞 Call: +1-XXX-XXX-XXXX\n📍 Location: Hospital Address' }, style: { background: '#ff4d4f', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }
    ];
    const edges = [
      { id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' },
      { id: 'e2-3', source: 'welcome-2', target: 'appointment-trigger-3', type: 'smoothstep' },
      { id: 'e2-4', source: 'welcome-2', target: 'emergency-trigger-4', type: 'smoothstep' },
      { id: 'e3-5', source: 'appointment-trigger-3', target: 'booking-form-5', animated: true, type: 'smoothstep' },
      { id: 'e4-6', source: 'emergency-trigger-4', target: 'emergency-info-6', animated: true, type: 'smoothstep' }
    ];
    setNodes(nodes);
    setEdges(edges);
    message.success('🏥 Healthcare bot template loaded!');
  };

  // 7. Real Estate Bot Template
  const handleCreateRealEstateBot = () => {
    const nodes = [
      { id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '🏡 Real Estate', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } },
      { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Property Welcome', type: 'text_message', content: 'Welcome to Real Estate Services! 🏡\n\nFind properties, schedule viewings, get price estimates, or connect with agents.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } },
      { id: 'search-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '🔍 Property Search', type: 'keyword_trigger', keywords: 'property,house,apartment,rent,buy,sale' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'viewing-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '👁️ Schedule Viewing', type: 'keyword_trigger', keywords: 'viewing,visit,tour,see property,schedule' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'search-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '🏘️ Search Properties', type: 'form', fields: 'location,property_type,budget,bedrooms' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'viewing-form-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '📅 Book Viewing', type: 'form', fields: 'name,phone,property_id,preferred_date' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }
    ];
    const edges = [
      { id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' },
      { id: 'e2-3', source: 'welcome-2', target: 'search-trigger-3', type: 'smoothstep' },
      { id: 'e2-4', source: 'welcome-2', target: 'viewing-trigger-4', type: 'smoothstep' },
      { id: 'e3-5', source: 'search-trigger-3', target: 'search-form-5', animated: true, type: 'smoothstep' },
      { id: 'e4-6', source: 'viewing-trigger-4', target: 'viewing-form-6', animated: true, type: 'smoothstep' }
    ];
    setNodes(nodes);
    setEdges(edges);
    message.success('🏡 Real Estate bot template loaded!');
  };

  // 8. Banking Bot Template
  const handleCreateBankingBot = () => {
    const nodes = [
      { id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '🏦 Banking Service', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } },
      { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Banking Welcome', type: 'text_message', content: 'Welcome to Digital Banking! 🏦\n\nCheck balance, transfer funds, apply for loans, or get account support.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } },
      { id: 'balance-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '💰 Check Balance', type: 'keyword_trigger', keywords: 'balance,account,statement,transactions' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'loan-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '🏠 Loan Application', type: 'keyword_trigger', keywords: 'loan,credit,mortgage,apply,borrow' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'balance-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '🔐 Verify Account', type: 'form', fields: 'account_number,last_4_digits_ssn' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'loan-form-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '📋 Loan Application', type: 'form', fields: 'name,loan_type,amount,income' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }
    ];
    const edges = [
      { id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' },
      { id: 'e2-3', source: 'welcome-2', target: 'balance-trigger-3', type: 'smoothstep' },
      { id: 'e2-4', source: 'welcome-2', target: 'loan-trigger-4', type: 'smoothstep' },
      { id: 'e3-5', source: 'balance-trigger-3', target: 'balance-form-5', animated: true, type: 'smoothstep' },
      { id: 'e4-6', source: 'loan-trigger-4', target: 'loan-form-6', animated: true, type: 'smoothstep' }
    ];
    setNodes(nodes);
    setEdges(edges);
    message.success('🏦 Banking bot template loaded!');
  };

  // 9. Hotel Bot Template
  const handleCreateHotelBot = () => {
    const nodes = [
      { id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '🏨 Hotel Service', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } },
      { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Hotel Welcome', type: 'text_message', content: 'Welcome to Our Hotel! 🏨\n\nBook rooms, check amenities, room service, or guest support.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } },
      { id: 'booking-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '🛏️ Book Room', type: 'keyword_trigger', keywords: 'book,reservation,room,stay,check-in' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'service-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '🍽️ Room Service', type: 'keyword_trigger', keywords: 'service,food,amenities,facilities' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'booking-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '📅 Reservation Form', type: 'form', fields: 'name,check_in_date,check_out_date,room_type' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'service-menu-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '🍴 Services Menu', type: 'text_message', content: 'Our Services:\n• Room Service 24/7\n• Spa & Wellness\n• Restaurant & Bar\n• Gym & Pool\n\nCall extension 0 for assistance.' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }
    ];
    const edges = [
      { id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' },
      { id: 'e2-3', source: 'welcome-2', target: 'booking-trigger-3', type: 'smoothstep' },
      { id: 'e2-4', source: 'welcome-2', target: 'service-trigger-4', type: 'smoothstep' },
      { id: 'e3-5', source: 'booking-trigger-3', target: 'booking-form-5', animated: true, type: 'smoothstep' },
      { id: 'e4-6', source: 'service-trigger-4', target: 'service-menu-6', animated: true, type: 'smoothstep' }
    ];
    setNodes(nodes);
    setEdges(edges);
    message.success('🏨 Hotel bot template loaded!');
  };

  // 10. Fitness Bot Template
  const handleCreateFitnessBot = () => {
    const nodes = [
      { id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '💪 Fitness Center', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } },
      { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Fitness Welcome', type: 'text_message', content: 'Welcome to Fitness Center! 💪\n\nJoin classes, get membership info, book trainers, or track progress.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } },
      { id: 'membership-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '🎫 Membership', type: 'keyword_trigger', keywords: 'membership,join,plan,price,enroll' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'classes-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '🏋️ Classes', type: 'keyword_trigger', keywords: 'class,yoga,zumba,training,schedule' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'membership-info-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '💳 Membership Plans', type: 'text_message', content: 'Our Plans:\n• Basic: $29/month\n• Premium: $49/month\n• Elite: $79/month\n\nAll include gym access!' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } },
      { id: 'classes-schedule-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '📅 Class Schedule', type: 'text_message', content: 'Weekly Classes:\n• Mon-Fri: Yoga 6AM, Zumba 7PM\n• Sat-Sun: HIIT 8AM, Pilates 10AM\n\nBook your spot now!' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }
    ];
    const edges = [
      { id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' },
      { id: 'e2-3', source: 'welcome-2', target: 'membership-trigger-3', type: 'smoothstep' },
      { id: 'e2-4', source: 'welcome-2', target: 'classes-trigger-4', type: 'smoothstep' },
      { id: 'e3-5', source: 'membership-trigger-3', target: 'membership-info-5', animated: true, type: 'smoothstep' },
      { id: 'e4-6', source: 'classes-trigger-4', target: 'classes-schedule-6', animated: true, type: 'smoothstep' }
    ];
    setNodes(nodes);
    setEdges(edges);
    message.success('💪 Fitness bot template loaded!');
  };

  // 11-30: Continue with remaining templates...
  const handleCreateInsuranceBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '🛡️ Insurance', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Insurance Welcome', type: 'text_message', content: 'Welcome to Insurance Services! 🛡️\n\nGet quotes, file claims, policy info, or agent support.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'quote-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '📋 Get Quote', type: 'keyword_trigger', keywords: 'quote,price,premium,coverage,plan' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'claim-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '📄 File Claim', type: 'keyword_trigger', keywords: 'claim,accident,damage,loss,report' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'quote-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '💼 Quote Form', type: 'form', fields: 'insurance_type,coverage_amount,personal_info' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'claim-form-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '📑 Claim Form', type: 'form', fields: 'policy_number,incident_date,description' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'quote-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'claim-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'quote-trigger-3', target: 'quote-form-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'claim-trigger-4', target: 'claim-form-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('🛡️ Insurance bot template loaded!'); };
  const handleCreateHRBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '👔 HR Services', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 HR Welcome', type: 'text_message', content: 'Welcome to HR Portal! 👔\n\nLeave requests, payroll queries, policies, or employee support.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'leave-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '📅 Leave Request', type: 'keyword_trigger', keywords: 'leave,vacation,time off,absence,holiday' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'payroll-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '💰 Payroll', type: 'keyword_trigger', keywords: 'payroll,salary,payslip,compensation' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'leave-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '📝 Leave Application', type: 'form', fields: 'employee_id,leave_type,start_date,end_date,reason' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'payroll-info-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '💵 Payroll Info', type: 'text_message', content: 'Access payslips: hr.portal.com\nPayroll date: Last working day\nQuestions? Contact payroll@company.com' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'leave-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'payroll-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'leave-trigger-3', target: 'leave-form-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'payroll-trigger-4', target: 'payroll-info-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('👔 HR bot template loaded!'); };
  const handleCreateTravelBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '✈️ Travel Agency', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Travel Welcome', type: 'text_message', content: 'Welcome to Travel Services! ✈️\n\nBook flights, hotels, packages, or get travel advice.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'flight-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '🛫 Flights', type: 'keyword_trigger', keywords: 'flight,book flight,airline,ticket,fly' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'package-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '🎒 Packages', type: 'keyword_trigger', keywords: 'package,tour,vacation,holiday,trip' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'flight-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '🎫 Flight Booking', type: 'form', fields: 'origin,destination,travel_date,passengers' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'package-info-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '🌴 Tour Packages', type: 'text_message', content: 'Popular Packages:\n• Beach Paradise - $999\n• Mountain Trek - $1299\n• City Explorer - $799\n\nCustom packages available!' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'flight-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'package-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'flight-trigger-3', target: 'flight-form-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'package-trigger-4', target: 'package-info-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('✈️ Travel bot template loaded!'); };
  const handleCreateEventBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '🎉 Event Management', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Event Welcome', type: 'text_message', content: 'Welcome to Event Management! 🎉\n\nPlan events, book venues, catering, or get quotes.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'venue-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '🏛️ Venues', type: 'keyword_trigger', keywords: 'venue,location,space,hall,book venue' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'catering-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '🍽️ Catering', type: 'keyword_trigger', keywords: 'catering,food,menu,dining,service' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'venue-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '📍 Venue Inquiry', type: 'form', fields: 'event_type,guest_count,event_date,location_preference' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'catering-info-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '🍴 Catering Options', type: 'text_message', content: 'Catering Packages:\n• Basic: $25/person\n• Premium: $45/person\n• Deluxe: $75/person\n\nCustom menus available!' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'venue-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'catering-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'venue-trigger-3', target: 'venue-form-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'catering-trigger-4', target: 'catering-info-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('🎉 Event Management bot template loaded!'); };
  const handleCreateFeedbackBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '📊 Customer Feedback', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Feedback Welcome', type: 'text_message', content: 'We Value Your Feedback! 📊\n\nShare your experience, rate services, suggestions, or concerns.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'rating-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '⭐ Rate Service', type: 'keyword_trigger', keywords: 'rate,rating,review,feedback,experience' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'issue-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '⚠️ Report Issue', type: 'keyword_trigger', keywords: 'issue,problem,complaint,concern,trouble' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'rating-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '⭐ Rate Us', type: 'form', fields: 'rating_1_5,comments,name,email' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'issue-form-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '📝 Report Issue', type: 'form', fields: 'issue_type,description,contact_info' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'rating-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'issue-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'rating-trigger-3', target: 'rating-form-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'issue-trigger-4', target: 'issue-form-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('📊 Feedback bot template loaded!'); };
  const handleCreateSalonBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '💅 Salon/Spa', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Salon Welcome', type: 'text_message', content: 'Welcome to Beauty & Wellness! 💅\n\nBook appointments, view services, prices, or special offers.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'booking-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '📅 Book Appointment', type: 'keyword_trigger', keywords: 'book,appointment,reserve,schedule' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'services-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '💇 Services', type: 'keyword_trigger', keywords: 'services,price,menu,treatment,spa' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'booking-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '📝 Booking Form', type: 'form', fields: 'name,phone,service,preferred_date_time' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'services-menu-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '✨ Services Menu', type: 'text_message', content: 'Our Services:\n• Haircut & Styling - $50\n• Spa Treatment - $120\n• Manicure/Pedicure - $40\n• Facial - $80' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'booking-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'services-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'booking-trigger-3', target: 'booking-form-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'services-trigger-4', target: 'services-menu-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('💅 Salon/Spa bot template loaded!'); };
  const handleCreateAutomotiveBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '🚗 Automotive Service', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Auto Welcome', type: 'text_message', content: 'Welcome to Auto Service! 🚗\n\nBook service, buy parts, check service history, or roadside assistance.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'service-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '🔧 Service Booking', type: 'keyword_trigger', keywords: 'service,repair,maintenance,checkup' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'parts-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '⚙️ Buy Parts', type: 'keyword_trigger', keywords: 'parts,spare parts,buy,accessories' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'service-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '📅 Book Service', type: 'form', fields: 'vehicle_model,service_type,preferred_date' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'parts-catalog-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '🛠️ Parts Catalog', type: 'text_message', content: 'Browse our parts catalog:\n• Engine Parts\n• Brakes & Suspension\n• Electrical\n\nVisit: autoparts.com' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'service-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'parts-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'service-trigger-3', target: 'service-form-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'parts-trigger-4', target: 'parts-catalog-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('🚗 Automotive bot template loaded!'); };
  const handleCreateLegalBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '⚖️ Legal Services', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Legal Welcome', type: 'text_message', content: 'Welcome to Legal Services! ⚖️\n\nConsultations, case info, document services, or attorney contact.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'consult-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '💼 Consultation', type: 'keyword_trigger', keywords: 'consult,consultation,lawyer,attorney,legal advice' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'docs-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '📄 Documents', type: 'keyword_trigger', keywords: 'document,contract,agreement,draft,notary' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'consult-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '📝 Book Consultation', type: 'form', fields: 'name,case_type,phone,preferred_date' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'docs-info-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '📋 Document Services', type: 'text_message', content: 'We provide:\n• Contract Drafting\n• Legal Notices\n• Notary Services\n\nContact: legal@firm.com' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'consult-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'docs-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'consult-trigger-3', target: 'consult-form-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'docs-trigger-4', target: 'docs-info-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('⚖️ Legal Services bot template loaded!'); };
  const handleCreateGovernmentBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '🏛️ Government Services', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Govt Welcome', type: 'text_message', content: 'Welcome to Government Portal! 🏛️\n\nApply services, check status, download forms, or contact departments.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'apply-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '📝 Apply Service', type: 'keyword_trigger', keywords: 'apply,application,service,form,register' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'status-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '🔍 Check Status', type: 'keyword_trigger', keywords: 'status,track,application status,check' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'apply-menu-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '📋 Available Services', type: 'text_message', content: 'Government Services:\n• Birth Certificate\n• Driving License\n• Passport\n• Tax Services\n\nSelect to apply.' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'status-form-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '🔎 Track Application', type: 'form', fields: 'application_number,reference_id' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'apply-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'status-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'apply-trigger-3', target: 'apply-menu-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'status-trigger-4', target: 'status-form-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('🏛️ Government Services bot template loaded!'); };
  const handleCreateDeliveryBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '📦 Delivery/Logistics', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Delivery Welcome', type: 'text_message', content: 'Welcome to Delivery Services! 📦\n\nTrack shipments, schedule pickups, rates, or support.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'track-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '🚚 Track Package', type: 'keyword_trigger', keywords: 'track,tracking,package,shipment,where' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'pickup-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '📍 Schedule Pickup', type: 'keyword_trigger', keywords: 'pickup,schedule,collect,send' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'track-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '🔍 Enter Tracking', type: 'form', fields: 'tracking_number' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'pickup-form-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '📅 Pickup Details', type: 'form', fields: 'pickup_address,package_details,preferred_date' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'track-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'pickup-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'track-trigger-3', target: 'track-form-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'pickup-trigger-4', target: 'pickup-form-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('📦 Delivery/Logistics bot template loaded!'); };
  const handleCreateCinemaBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '🎬 Cinema/Entertainment', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Cinema Welcome', type: 'text_message', content: 'Welcome to Cinema! 🎬\n\nBook tickets, check showtimes, view movies, or special offers.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'movies-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '🎥 Now Showing', type: 'keyword_trigger', keywords: 'movies,now showing,films,what playing' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'book-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '🎟️ Book Tickets', type: 'keyword_trigger', keywords: 'book,tickets,reserve,buy tickets' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'movies-list-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '📽️ Movie List', type: 'text_message', content: 'Now Showing:\n• Action Movie - 2:00, 5:00, 8:00\n• Drama Film - 3:00, 6:00, 9:00\n• Comedy - 1:00, 4:00, 7:00' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'booking-form-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '🎫 Ticket Booking', type: 'form', fields: 'movie_name,showtime,seats,name,phone' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'movies-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'book-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'movies-trigger-3', target: 'movies-list-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'book-trigger-4', target: 'booking-form-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('🎬 Cinema bot template loaded!'); };
  const handleCreateUtilityBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '💡 Utility Services', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Utility Welcome', type: 'text_message', content: 'Welcome to Utility Services! 💡\n\nBill payments, outage reports, new connections, or support.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'bill-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '💵 Pay Bill', type: 'keyword_trigger', keywords: 'bill,payment,pay,amount due' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'outage-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '⚡ Report Outage', type: 'keyword_trigger', keywords: 'outage,no power,problem,not working' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'bill-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '💳 Pay Bill', type: 'form', fields: 'account_number,payment_method' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'outage-form-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '📝 Report Outage', type: 'form', fields: 'account_number,address,issue_type' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'bill-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'outage-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'bill-trigger-3', target: 'bill-form-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'outage-trigger-4', target: 'outage-form-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('💡 Utility Services bot template loaded!'); };
  const handleCreateEducationalBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '🎓 Educational Institute', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Education Welcome', type: 'text_message', content: 'Welcome to Education Portal! 🎓\n\nEnrollments, courses, schedules, results, or fees.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'enroll-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '📝 Enrollment', type: 'keyword_trigger', keywords: 'enroll,admission,register,join,apply' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'results-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '📊 Results', type: 'keyword_trigger', keywords: 'results,marks,grades,score' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'enroll-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '📋 Enrollment Form', type: 'form', fields: 'student_name,course,contact,qualification' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'results-form-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '🔍 Check Results', type: 'form', fields: 'student_id,roll_number' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'enroll-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'results-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'enroll-trigger-3', target: 'enroll-form-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'results-trigger-4', target: 'results-form-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('🎓 Educational Institute bot template loaded!'); };
  const handleCreateLibraryBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '📚 Library', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Library Welcome', type: 'text_message', content: 'Welcome to Library! 📚\n\nSearch books, membership, borrow/return info, or hours.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'search-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '🔍 Search Books', type: 'keyword_trigger', keywords: 'search,book,find,catalog,available' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'member-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '🎫 Membership', type: 'keyword_trigger', keywords: 'member,membership,join,register,card' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'search-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '📖 Search Catalog', type: 'form', fields: 'book_title,author,category' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'member-form-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '📝 Membership Form', type: 'form', fields: 'name,email,phone,address' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'search-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'member-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'search-trigger-3', target: 'search-form-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'member-trigger-4', target: 'member-form-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('📚 Library bot template loaded!'); };
  const handleCreateRecruitmentBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '💼 Recruitment', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Recruitment Welcome', type: 'text_message', content: 'Welcome to Recruitment! 💼\n\nJob openings, apply online, check status, or career advice.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'jobs-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '📋 Job Openings', type: 'keyword_trigger', keywords: 'jobs,openings,vacancies,careers,hiring' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'apply-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '📝 Apply Job', type: 'keyword_trigger', keywords: 'apply,application,submit,resume,cv' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'jobs-list-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '💼 Current Openings', type: 'text_message', content: 'Open Positions:\n• Software Engineer\n• Sales Manager\n• HR Executive\n\nVisit: careers.company.com' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'apply-form-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '📄 Application Form', type: 'form', fields: 'name,position,experience,resume_link' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'jobs-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'apply-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'jobs-trigger-3', target: 'jobs-list-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'apply-trigger-4', target: 'apply-form-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('💼 Recruitment bot template loaded!'); };
  const handleCreateNewsBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '📰 News/Media', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 News Welcome', type: 'text_message', content: 'Welcome to News Portal! 📰\n\nLatest news, category news, breaking news, or subscribe.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'latest-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '🔥 Latest News', type: 'keyword_trigger', keywords: 'latest,news,today,current,update' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'category-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '📂 Categories', type: 'keyword_trigger', keywords: 'sports,business,tech,politics,entertainment' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'latest-news-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '📡 Top Stories', type: 'text_message', content: 'Breaking News:\n• Story 1: Headline...\n• Story 2: Update...\n• Story 3: Report...\n\nRead more at news.com' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'category-menu-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '📑 News Categories', type: 'text_message', content: 'Browse by category:\n• Sports\n• Business\n• Technology\n• Entertainment\n\nSelect your interest.' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'latest-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'category-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'latest-trigger-3', target: 'latest-news-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'category-trigger-4', target: 'category-menu-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('📰 News/Media bot template loaded!'); };
  const handleCreateFoodDeliveryBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '🍕 Food Delivery', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Food Welcome', type: 'text_message', content: 'Welcome to Food Delivery! 🍕\n\nOrder food, track delivery, view menu, or special offers.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'order-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '🛒 Order Food', type: 'keyword_trigger', keywords: 'order,food,menu,eat,hungry,delivery' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'track-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '📍 Track Order', type: 'keyword_trigger', keywords: 'track,where is my order,status,delivery' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'menu-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '📋 Food Menu', type: 'text_message', content: 'Popular Items:\n• Pizza - $12.99\n• Burger - $8.99\n• Pasta - $10.99\n• Drinks - $2.99\n\nSelect to order!' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'track-form-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '🔍 Track Delivery', type: 'form', fields: 'order_id,phone_number' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'order-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'track-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'order-trigger-3', target: 'menu-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'track-trigger-4', target: 'track-form-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('🍕 Food Delivery bot template loaded!'); };
  const handleCreateTaxiBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '🚕 Taxi/Cab Service', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Taxi Welcome', type: 'text_message', content: 'Welcome to Taxi Service! 🚕\n\nBook cab, track driver, estimate fare, or support.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'book-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '🚗 Book Cab', type: 'keyword_trigger', keywords: 'book,cab,taxi,ride,pickup' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'fare-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '💰 Estimate Fare', type: 'keyword_trigger', keywords: 'fare,price,cost,estimate,rate' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'book-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '📍 Booking Details', type: 'form', fields: 'pickup_location,drop_location,passenger_count' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'fare-info-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '💵 Fare Rates', type: 'text_message', content: 'Our Fare Structure:\n• Base Fare: $3\n• Per Mile: $1.50\n• Waiting: $0.50/min\n\nShare locations for estimate!' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'book-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'fare-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'book-trigger-3', target: 'book-form-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'fare-trigger-4', target: 'fare-info-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('🚕 Taxi/Cab bot template loaded!'); };
  const handleCreateTelecomBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '📱 Telecom Service', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Telecom Welcome', type: 'text_message', content: 'Welcome to Telecom! 📱\n\nRecharge plans, check balance, data packs, or support.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'recharge-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '💳 Recharge', type: 'keyword_trigger', keywords: 'recharge,topup,plan,refill' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'balance-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '📊 Check Balance', type: 'keyword_trigger', keywords: 'balance,data,validity,check' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'recharge-plans-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '📋 Recharge Plans', type: 'text_message', content: 'Popular Plans:\n• $10 - 1GB Daily for 28 days\n• $20 - 2GB Daily for 56 days\n• $50 - Unlimited for 90 days' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'balance-form-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '🔍 Check Status', type: 'form', fields: 'mobile_number' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'recharge-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'balance-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'recharge-trigger-3', target: 'recharge-plans-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'balance-trigger-4', target: 'balance-form-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('📱 Telecom bot template loaded!'); };
  const handleCreateSportsBot = () => { const nodes = [{ id: 'start-1', type: 'input', position: { x: 100, y: 50 }, data: { label: '⚽ Sports/Recreation', type: 'start' }, style: { background: '#52c41a', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '180px', textAlign: 'center' } }, { id: 'welcome-2', type: 'default', position: { x: 100, y: 150 }, data: { label: '👋 Sports Welcome', type: 'text_message', content: 'Welcome to Sports Center! ⚽\n\nBook courts, memberships, coaching, events, or facilities info.' }, style: { background: '#722ed1', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '160px', textAlign: 'center' } }, { id: 'booking-trigger-3', type: 'default', position: { x: 50, y: 300 }, data: { label: '🏟️ Book Court', type: 'keyword_trigger', keywords: 'book,court,field,facility,reserve' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'coaching-trigger-4', type: 'default', position: { x: 250, y: 300 }, data: { label: '👨‍🏫 Coaching', type: 'keyword_trigger', keywords: 'coaching,training,lessons,coach' }, style: { background: '#1890ff', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'booking-form-5', type: 'default', position: { x: 50, y: 450 }, data: { label: '📅 Court Booking', type: 'form', fields: 'sport_type,date,time,duration' }, style: { background: '#fa8c16', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }, { id: 'coaching-info-6', type: 'default', position: { x: 250, y: 450 }, data: { label: '🎾 Coaching Programs', type: 'text_message', content: 'Coaching Available:\n• Tennis - Beginner to Advanced\n• Badminton - Group & Private\n• Swimming - All Levels\n\nContact for details!' }, style: { background: '#13c2c2', color: 'white', padding: '12px 16px', borderRadius: '8px', border: 'none', minWidth: '140px', textAlign: 'center' } }]; const edges = [{ id: 'e1-2', source: 'start-1', target: 'welcome-2', animated: true, type: 'smoothstep' }, { id: 'e2-3', source: 'welcome-2', target: 'booking-trigger-3', type: 'smoothstep' }, { id: 'e2-4', source: 'welcome-2', target: 'coaching-trigger-4', type: 'smoothstep' }, { id: 'e3-5', source: 'booking-trigger-3', target: 'booking-form-5', animated: true, type: 'smoothstep' }, { id: 'e4-6', source: 'coaching-trigger-4', target: 'coaching-info-6', animated: true, type: 'smoothstep' }]; setNodes(nodes); setEdges(edges); message.success('⚽ Sports/Recreation bot template loaded!'); };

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

  // Show loading state when fetching bot data (for standalone page)
  if (urlBotId && isLoadingBot && !currentBot) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <Spin size="large" tip="Loading Flow Builder..." />
      </div>
    );
  }

  // Show error if no botId available
  if (!botId) {
    return (
      <div style={{ padding: '40px' }}>
        <Alert
          message="No Bot Selected"
          description="Please select a bot to build flows."
          type="warning"
          showIcon
        />
      </div>
    );
  }

  return (
    <div style={{ width: '100%' }}>
      <Row style={{ marginBottom: 16 }}>
        <Col span={12}>
          <Title level={4} style={{ margin: 0, color: '#2d3748' }}>
            Professional Flow Builder - {botName}
          </Title>
          <Text type="secondary">Drag components to build your bot conversation flow</Text>
        </Col>
        <Col span={12} style={{ textAlign: 'right' }}>
          <Space>
            <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>
              Save Flow
            </Button>
            <Button icon={<PlayCircleOutlined />} onClick={handleTest}>
              Test Bot
            </Button>
            <Button icon={<DownloadOutlined />} onClick={handleExport}>
              Export
            </Button>
            <Dropdown
              menu={{
                items: [
                  { key: '1', label: '🍽️ Restaurant', onClick: handleCreateRestaurantBot },
                  { key: '2', label: '🚗 Transportation', onClick: handleCreateTransportationBot },
                  { key: '3', label: '🌐 ISP Support', onClick: handleCreateISPSupportBot },
                  { key: '4', label: '🎓 College Admission', onClick: handleCreateCollegeAdmissionBot },
                  { key: '5', label: '🛍️ E-commerce', onClick: handleCreateEcommerceBot },
                  { key: '6', label: '🏥 Healthcare', onClick: handleCreateHealthcareBot },
                  { key: '7', label: '🏡 Real Estate', onClick: handleCreateRealEstateBot },
                  { key: '8', label: '🏦 Banking', onClick: handleCreateBankingBot },
                  { key: '9', label: '🏨 Hotel', onClick: handleCreateHotelBot },
                  { key: '10', label: '💪 Fitness', onClick: handleCreateFitnessBot },
                  { key: '11', label: '🛡️ Insurance', onClick: handleCreateInsuranceBot },
                  { key: '12', label: '👔 HR Services', onClick: handleCreateHRBot },
                  { key: '13', label: '✈️ Travel Agency', onClick: handleCreateTravelBot },
                  { key: '14', label: '🎉 Event Management', onClick: handleCreateEventBot },
                  { key: '15', label: '📊 Customer Feedback', onClick: handleCreateFeedbackBot },
                  { key: '16', label: '💅 Salon/Spa', onClick: handleCreateSalonBot },
                  { key: '17', label: '🚗 Automotive', onClick: handleCreateAutomotiveBot },
                  { key: '18', label: '⚖️ Legal Services', onClick: handleCreateLegalBot },
                  { key: '19', label: '🏛️ Government', onClick: handleCreateGovernmentBot },
                  { key: '20', label: '📦 Delivery/Logistics', onClick: handleCreateDeliveryBot },
                  { key: '21', label: '🎬 Cinema', onClick: handleCreateCinemaBot },
                  { key: '22', label: '💡 Utility Services', onClick: handleCreateUtilityBot },
                  { key: '23', label: '🎓 Educational Institute', onClick: handleCreateEducationalBot },
                  { key: '24', label: '📚 Library', onClick: handleCreateLibraryBot },
                  { key: '25', label: '💼 Recruitment', onClick: handleCreateRecruitmentBot },
                  { key: '26', label: '📰 News/Media', onClick: handleCreateNewsBot },
                  { key: '27', label: '🍕 Food Delivery', onClick: handleCreateFoodDeliveryBot },
                  { key: '28', label: '🚕 Taxi/Cab', onClick: handleCreateTaxiBot },
                  { key: '29', label: '📱 Telecom', onClick: handleCreateTelecomBot },
                  { key: '30', label: '⚽ Sports/Recreation', onClick: handleCreateSportsBot },
                ],
              }}
              trigger={['click']}
            >
              <Button type="dashed" icon={<RobotOutlined />}>
                Bot Templates <DownOutlined />
              </Button>
            </Dropdown>
          </Space>
        </Col>
      </Row>

      <FlowContainer>
        <NodePalette>
          <Title level={5} style={{ margin: '0 0 12px 0', fontSize: '14px' }}>
            Bot Components
          </Title>
          {nodePaletteItems.map((category) => (
            <div key={category.category} style={{ marginBottom: '16px' }}>
              <Text strong style={{ fontSize: '11px', color: '#8c8c8c', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {category.category}
              </Text>
              <Divider style={{ margin: '4px 0 8px 0' }} />
              {category.nodes.map((nodeType) => (
                <NodeItem
                  key={nodeType.type}
                  draggable
                  onDragStart={(event) => onDragStart(event, nodeType.type)}
                  title={nodeType.description}
                >
                  <div className="icon">{nodeType.icon}</div>
                  <div className="content">
                    <div className="name">{nodeType.name}</div>
                  </div>
                </NodeItem>
              ))}
            </div>
          ))}
        </NodePalette>

        <ReactFlowProvider>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            nodeTypes={nodeTypes}
            defaultEdgeOptions={{
              type: 'smoothstep',
              animated: true,
              style: { strokeWidth: 2, stroke: '#64748b' },
              markerEnd: { type: MarkerType.ArrowClosed, color: '#64748b' },
            }}
            fitView
            attributionPosition="bottom-left"
            connectOnClick={true}
            snapToGrid={true}
            snapGrid={[15, 15]}
          >
            <Controls style={{ borderRadius: '6px' }} />
            <MiniMap
              style={{
                background: '#f8f9fa',
                border: '1px solid #e8e9f3',
                borderRadius: '6px'
              }}
              nodeColor={(node) => {
                let nodeType = null;
                for (const category of nodePaletteItems) {
                  nodeType = category.nodes.find(t => t.type === node.data.type);
                  if (nodeType) break;
                }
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

        {showProperties && selectedNode && (
          <PropertiesPanel>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <Title level={5} style={{ margin: 0, fontSize: '14px' }}>
                Node Properties
              </Title>
              <Button
                type="text"
                size="small"
                onClick={() => setShowProperties(false)}
                icon={<CloseCircleOutlined />}
              />
            </div>

            <div style={{ marginBottom: '12px' }}>
              <Tag color={(() => {
                let nodeType = null;
                for (const category of nodePaletteItems) {
                  nodeType = category.nodes.find(t => t.type === selectedNode.data.type);
                  if (nodeType) break;
                }
                return nodeType?.color || '#1890ff';
              })()}>
                {selectedNode.data.label}
              </Tag>
            </div>

            <Form layout="vertical" size="small">
              <Form.Item label="Node Label">
                <Input
                  value={selectedNode.data.label}
                  onChange={(e) => {
                    setSelectedNode({
                      ...selectedNode,
                      data: { ...selectedNode.data, label: e.target.value }
                    });
                  }}
                />
              </Form.Item>

              {['text_message', 'template_message'].includes(selectedNode.data.type) && (
                <Form.Item label="Message Content">
                  <TextArea
                    rows={3}
                    placeholder="Enter your message content here..."
                    value={selectedNode.data.content || ''}
                    onChange={(e) => {
                      setSelectedNode({
                        ...selectedNode,
                        data: { ...selectedNode.data, content: e.target.value }
                      });
                    }}
                  />
                </Form.Item>
              )}

              {['condition'].includes(selectedNode.data.type) && (
                <Form.Item label="Condition">
                  <Select
                    placeholder="Select condition type"
                    value={selectedNode.data.condition || 'equals'}
                    onChange={(value) => {
                      setSelectedNode({
                        ...selectedNode,
                        data: { ...selectedNode.data, condition: value }
                      });
                    }}
                  >
                    <Select.Option value="equals">Equals</Select.Option>
                    <Select.Option value="contains">Contains</Select.Option>
                    <Select.Option value="greater_than">Greater Than</Select.Option>
                    <Select.Option value="less_than">Less Than</Select.Option>
                  </Select>
                </Form.Item>
              )}

              {['delay'].includes(selectedNode.data.type) && (
                <Form.Item label="Delay (seconds)">
                  <InputNumber
                    min={1}
                    max={3600}
                    value={selectedNode.data.delay || 5}
                    style={{ width: '100%' }}
                    onChange={(value) => {
                      setSelectedNode({
                        ...selectedNode,
                        data: { ...selectedNode.data, delay: value }
                      });
                    }}
                  />
                </Form.Item>
              )}

              {['webhook', 'webhook_trigger'].includes(selectedNode.data.type) && (
                <Form.Item label="Webhook URL">
                  <Input
                    placeholder="https://your-webhook-url.com"
                    value={selectedNode.data.webhookUrl || ''}
                    onChange={(e) => {
                      setSelectedNode({
                        ...selectedNode,
                        data: { ...selectedNode.data, webhookUrl: e.target.value }
                      });
                    }}
                  />
                </Form.Item>
              )}

              {['keyword_trigger'].includes(selectedNode.data.type) && (
                <Form.Item label="Keywords (comma separated)">
                  <Input
                    placeholder="menu, help, start"
                    value={selectedNode.data.keywords || ''}
                    onChange={(e) => {
                      setSelectedNode({
                        ...selectedNode,
                        data: { ...selectedNode.data, keywords: e.target.value }
                      });
                    }}
                  />
                </Form.Item>
              )}

              <Form.Item label="Active">
                <Switch
                  checked={selectedNode.data.isActive !== false}
                  onChange={(checked) => {
                    setSelectedNode({
                      ...selectedNode,
                      data: { ...selectedNode.data, isActive: checked }
                    });
                  }}
                />
              </Form.Item>
            </Form>

            <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #e8e9f3' }}>
              <Space size="small" direction="vertical" style={{ width: '100%' }}>
                <Button
                  type="primary"
                  size="small"
                  block
                  onClick={() => {
                    // Save the changes to the node
                    setNodes((nds) =>
                      nds.map((node) =>
                        node.id === selectedNode.id ? selectedNode : node
                      )
                    );
                    message.success('Node updated successfully');
                    setShowProperties(false);
                  }}
                >
                  Save Changes
                </Button>
                <Button
                  danger
                  size="small"
                  block
                  onClick={() => {
                    // Delete the node and its connected edges
                    setNodes((nds) => nds.filter((node) => node.id !== selectedNode.id));
                    setEdges((eds) => eds.filter(
                      (edge) => edge.source !== selectedNode.id && edge.target !== selectedNode.id
                    ));
                    message.success('Node deleted successfully');
                    setShowProperties(false);
                    setSelectedNode(null);
                  }}
                >
                  Delete Node
                </Button>
              </Space>
            </div>
          </PropertiesPanel>
        )}

        {/* Bot Simulator Modal */}
        <Modal
          title="🤖 Bot Simulator - Test Your Flow"
          open={showSimulator}
          onCancel={() => setShowSimulator(false)}
          width={600}
          footer={null}
        >
          <div style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ flex: 1, border: '1px solid #e8e9f3', borderRadius: '8px', padding: '12px', marginBottom: '12px', overflowY: 'auto', backgroundColor: '#fafafa' }}>
              {simulatorHistory.length === 0 ? (
                <div style={{ textAlign: 'center', color: '#8c8c8c', marginTop: '50px' }}>
                  <RobotOutlined style={{ fontSize: '32px', marginBottom: '8px' }} />
                  <div>Ready to start conversation simulation</div>
                </div>
              ) : (
                <Timeline>
                  {simulatorHistory.map((msg, index) => (
                    <Timeline.Item
                      key={index}
                      dot={msg.type === 'bot' ? <RobotOutlined style={{ color: '#1890ff' }} /> : <MessageOutlined style={{ color: '#52c41a' }} />}
                      color={msg.type === 'bot' ? 'blue' : 'green'}
                    >
                      <div style={{ marginBottom: '4px' }}>
                        <Badge
                          status={msg.type === 'bot' ? 'processing' : 'success'}
                          text={msg.type === 'bot' ? 'Bot' : 'User'}
                        />
                        <span style={{ float: 'right', fontSize: '12px', color: '#8c8c8c' }}>{msg.timestamp}</span>
                      </div>
                      <div style={{
                        backgroundColor: msg.type === 'bot' ? '#e6f7ff' : '#f6ffed',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        marginTop: '4px',
                        whiteSpace: 'pre-wrap'
                      }}>
                        {msg.message}
                      </div>
                      {msg.nodeLabel && (
                        <div style={{ fontSize: '11px', color: '#8c8c8c', marginTop: '4px' }}>
                          📍 Node: {msg.nodeLabel}
                        </div>
                      )}
                    </Timeline.Item>
                  ))}
                </Timeline>
              )}
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <Input
                placeholder="Type your message here..."
                value={simulatorInput}
                onChange={(e) => setSimulatorInput(e.target.value)}
                onPressEnter={handleSimulatorSend}
                style={{ flex: 1 }}
              />
              <Button type="primary" onClick={handleSimulatorSend} disabled={!simulatorInput.trim()}>
                Send
              </Button>
            </div>

            <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between' }}>
              <Button onClick={handleSimulatorStart} type="dashed">
                🚀 Start Conversation
              </Button>
              <Button onClick={() => {
                setSimulatorHistory([]);
                setCurrentSimulatorNode(null);
                setSimulatorInput('');
              }} type="default">
                🔄 Reset Chat
              </Button>
            </div>

            <div style={{ marginTop: '8px', fontSize: '12px', color: '#8c8c8c' }}>
              💡 Type any message to test your bot flow. The simulator will follow your connected nodes.
            </div>
          </div>
        </Modal>
      </FlowContainer>
    </div>
  );
};

export default WorkingFlowBuilder;