import React, { useState, useCallback, useEffect } from 'react';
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
} from '@ant-design/icons';
import styled from 'styled-components';
import 'reactflow/dist/style.css';

const { Title, Text } = Typography;

// Professional styled components
const FlowContainer = styled.div`
  height: 600px;
  border: 1px solid #e8e9f3;
  border-radius: 12px;
  overflow: hidden;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  position: relative;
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

const WorkingFlowBuilder = ({ botId, botName }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [showProperties, setShowProperties] = useState(false);
  const [showSimulator, setShowSimulator] = useState(false);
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
            'X-Tenant-ID': localStorage.getItem('tenant_id')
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
                setNodes(flowData.nodes);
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
  }, [botId, setNodes, setEdges]);

  const onConnect = useCallback(
    (params) => {
      const newEdge = {
        ...params,
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: MarkerType.ArrowClosed },
        style: { stroke: '#1890ff', strokeWidth: 2 }
      };
      setEdges((eds) => addEdge(newEdge, eds));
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
      type: ['start', 'keyword_trigger', 'webhook_trigger'].includes(type) ? 'input' :
            ['end_success', 'end_error'].includes(type) ? 'output' : 'default',
      position,
      data: {
        label: nodeType?.name || 'Node',
        type: type,
        description: nodeType?.description || ''
      },
      style: {
        background: nodeType?.color || '#1890ff',
        color: 'white',
        padding: '12px 16px',
        borderRadius: '8px',
        border: 'none',
        minWidth: '120px',
        textAlign: 'center'
      }
    };

    setNodes((nds) => nds.concat(newNode));
  }, [setNodes]);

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

      // Save flow via API
      const response = await fetch(`${import.meta.env.VITE_API_URL}/communication/whatsapp/bots/${botId}/flow`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'X-Tenant-ID': localStorage.getItem('tenant_id')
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
      const welcomeConnections = edges.filter(e => e.source === startNode.id);
      if (welcomeConnections.length > 0) {
        const nextNode = nodes.find(n => n.id === welcomeConnections[0].target);
        if (nextNode && nextNode.data.content) {
          setSimulatorHistory(prev => [...prev, {
            type: 'bot',
            message: nextNode.data.content,
            timestamp: new Date().toLocaleTimeString(),
            nodeId: nextNode.id,
            nodeLabel: nextNode.data.label
          }]);
          setCurrentSimulatorNode(nextNode);
        }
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
      let responseMessage = "I'm not sure how to respond to that. Try typing 'menu', 'reservation', or 'help'.";
      let nextNode = null;

      // Check for keyword triggers
      const keywordNodes = nodes.filter(n => n.data.type === 'keyword_trigger');
      for (const node of keywordNodes) {
        if (node.data.keywords) {
          const keywords = node.data.keywords.split(',').map(k => k.trim().toLowerCase());
          if (keywords.some(keyword => simulatorInput.toLowerCase().includes(keyword))) {
            // Find connected nodes
            const connections = edges.filter(e => e.source === node.id);
            if (connections.length > 0) {
              nextNode = nodes.find(n => n.id === connections[0].target);
              if (nextNode && nextNode.data.content) {
                responseMessage = nextNode.data.content;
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
    }, 1000);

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
            <Button type="dashed" icon={<RobotOutlined />} onClick={handleCreateRestaurantBot}>
              Restaurant Template
            </Button>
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
              💡 Try typing: "menu", "reservation", "help", "order"
            </div>
          </div>
        </Modal>
      </FlowContainer>
    </div>
  );
};

export default WorkingFlowBuilder;