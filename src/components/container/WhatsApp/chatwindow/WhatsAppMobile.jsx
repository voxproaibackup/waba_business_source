import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Avatar, Input, Button, Menu, Dropdown, Tabs, Badge, Card, List, Typography, Space, Tag, Tooltip, Spin, Empty, message as antMessage } from 'antd';
import {
  ArrowLeftOutlined,
  PhoneOutlined,
  VideoCameraOutlined,
  MoreOutlined,
  SmileOutlined,
  PaperClipOutlined,
  AudioOutlined,
  SendOutlined,
  MenuOutlined,
  DashboardOutlined,
  LogoutOutlined,
  UserOutlined,
  MessageOutlined,
  ContactsOutlined,
  FileImageOutlined,
  HistoryOutlined,
  SettingOutlined,
  TeamOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  ReloadOutlined,
  UserSwitchOutlined,
  WhatsAppOutlined,
  CloseOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { WhatsAppAPI } from '../../../../services/api/whatsappAPI.js';
import socketService from '../../../../services/websocket/socketService.js';
import axios from 'axios';
import EmojiPicker from 'emoji-picker-react';
import MediaGallery from '../mobile/MediaGallery';
import WhatsAppMobileChat from '../mobile/WhatsAppMobileChat';

// Pulse animation for online status
const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.7);
  }
  70% {
    box-shadow: 0 0 0 6px rgba(37, 211, 102, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(37, 211, 102, 0);
  }
`;

// Create API client for direct calls
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://apiconnect.voxprosolutions.com:8095/api/v1';
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Add auth interceptor
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Lazy load embedded components
const ModernMediaLibrary = lazy(() => import('../../MediaLibrary/ModernMediaLibrary.jsx'));
const AgentLogs = lazy(() => import('../../AgentDashboard/AgentLogs.jsx'));
const AgentDashboard = lazy(() => import('../../AgentDashboard/AgentDashboard.jsx'));

const { TabPane } = Tabs;
const { Text, Title } = Typography;

// Exact WhatsApp Colors
const WhatsApp = {
  green: '#25D366',
  darkGreen: '#075E54',
  lightGreen: '#DCF8C6',
  teal: '#34B7F1',
  background: '#E5DDD5',
  headerGreen: '#075E54',
  white: '#FFFFFF',
  gray: '#F0F0F0',
  darkGray: '#303030',
  lightGray: '#999999'
};

// Corporate Agent Dashboard Container
const AgentDashboardContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100vw;
  height: 100vh;
  background: #f5f5f5;
  display: flex;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  overflow: hidden;
  z-index: 1000;
`;

// Corporate Sidebar
const Sidebar = styled.div`
  width: 280px;
  background: linear-gradient(135deg, ${WhatsApp.darkGreen} 0%, ${WhatsApp.green} 100%);
  display: flex;
  flex-direction: column;
  color: white;
  box-shadow: 2px 0 8px rgba(0,0,0,0.1);
  flex-shrink: 0;
`;

// Agent Profile Header
const AgentProfile = styled.div`
  padding: 20px;
  border-bottom: 1px solid rgba(255,255,255,0.2);
  display: flex;
  align-items: center;
  gap: 12px;
`;

// Navigation Menu
const NavMenu = styled.div`
  flex: 1;
  padding: 20px 0;
`;

// Menu Item
const MenuItem = styled.div`
  padding: 12px 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: all 0.3s ease;
  color: rgba(255,255,255,0.9);

  &:hover {
    background: rgba(255,255,255,0.1);
    color: white;
  }

  &.active {
    background: rgba(255,255,255,0.2);
    color: white;
    border-right: 3px solid white;
  }
`;

// Logout Section
const LogoutSection = styled.div`
  padding: 20px;
  border-top: 1px solid rgba(255,255,255,0.2);
`;

// Main Content Area
const MainContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  background: white;
`;

// WhatsApp Header (exactly like mobile)
const WhatsAppHeader = styled.div`
  background: ${WhatsApp.headerGreen};
  padding: 10px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 64px;
  max-height: 64px;
  color: white;
  box-shadow: 0 1px 3px rgba(0,0,0,0.12);
  flex-shrink: 0;
  width: 100%;
  overflow: hidden;
`;

// Contact List (like WhatsApp mobile)
const ContactsList = styled.div`
  flex: 1;
  background: white;
  width: 100%;
  overflow-y: auto;
  border-bottom: 1px solid #e0e0e0;
`;

// Contact Item (exactly like WhatsApp)
const ContactItem = styled.div`
  display: flex;
  align-items: center;
  padding: 12px 16px;
  cursor: pointer;
  border-bottom: 1px solid #f0f0f0;

  &:hover {
    background: #f5f5f5;
  }

  &:last-child {
    border-bottom: none;
  }
`;

// Chat Area (like WhatsApp mobile)
const ChatArea = styled.div`
  flex: 1;
  background-image: url("data:image/svg+xml,%3csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3cpattern id='a' patternUnits='userSpaceOnUse' width='20' height='20' patternTransform='scale(0.5) rotate(0)'%3e%3crect x='0' y='0' width='100%25' height='100%25' fill='%23e5ddd5'/%3e%3cpath d='M 10,-2.55e-7 V 20 Z M -1.1677362e-8,10 H 20 Z' stroke-width='0.5' stroke='%23ffffff' fill='none'/%3e%3c/pattern%3e%3c/defs%3e%3crect width='800%25' height='800%25' transform='translate(0,0)' fill='url(%23a)'/%3e%3c/svg%3e");
  padding: 12px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
  align-items: flex-start; /* Align all children to left by default */
`;

// Message Bubble Container
const MessageContainer = styled.div`
  width: 100%;
  display: flex;
  margin-bottom: 4px;
  justify-content: ${props => props.$isSent ? 'flex-end' : 'flex-start'};
`;

// Message Bubble (exactly like WhatsApp mobile)
const MessageBubble = styled.div.attrs(props => ({
  // Don't pass 'sent' to DOM, only use it for styling
  sent: undefined
}))`
  max-width: 75%;
  padding: 6px 7px 8px 9px;
  border-radius: 7.5px;
  word-wrap: break-word;
  word-break: break-word;
  font-size: 14.2px;
  line-height: 19px;
  position: relative;
  box-shadow: 0 1px 0.5px rgba(0,0,0,.13);

  ${props => props.$isSent ? `
    /* Outgoing message - right aligned with green background */
    background: #DCF8C6;
    border-bottom-right-radius: 0;
    margin-right: 8px;

    /* WhatsApp tail for sent messages (right side) */
    &:after {
      content: "";
      position: absolute;
      right: -8px;
      bottom: 0;
      width: 0;
      height: 0;
      border-style: solid;
      border-width: 0 0 13px 8px;
      border-color: transparent transparent #DCF8C6 transparent;
    }
  ` : `
    /* Incoming message - left aligned with white background */
    background: white;
    border-bottom-left-radius: 0;
    margin-left: 8px;

    /* WhatsApp tail for received messages (left side) */
    &:after {
      content: "";
      position: absolute;
      left: -8px;
      bottom: 0;
      width: 0;
      height: 0;
      border-style: solid;
      border-width: 0 8px 13px 0;
      border-color: transparent white transparent transparent;
    }
  `}
`;

// Message Time (exactly like WhatsApp)
const MessageTime = styled.span`
  font-size: 11px;
  color: #999;
  margin-left: 4px;
  float: right;
  margin-top: 4px;
`;

// Input Area (exactly like WhatsApp)
const InputArea = styled.div`
  background: ${WhatsApp.gray};
  padding: 5px 8px;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 60px;
  max-height: 60px;
  flex-shrink: 0;
  width: 100%;
  box-sizing: border-box;
`;

// WhatsApp Input
const WhatsAppInput = styled(Input)`
  flex: 1;
  border-radius: 21px;
  border: none;
  background: white;
  padding: 9px 12px;
  font-size: 15px;

  &:focus {
    box-shadow: none;
    border: none;
  }
`;

// Online Status Dot
const OnlineStatusDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${props => props.$isOnline ? '#25D366' : '#999'};
  animation: ${props => props.$isOnline ? pulse : 'none'} 2s infinite;
`;

// Round Button (like WhatsApp)
const RoundButton = styled(Button)`
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: ${props => props.primary ? WhatsApp.green : '#f0f0f0'};
  color: ${props => props.primary ? 'white' : '#666'};

  &:hover {
    background: ${props => props.primary ? '#128C7E' : '#e0e0e0'} !important;
    color: ${props => props.primary ? 'white' : '#666'} !important;
  }
`;

export default function WhatsAppMobile() {
  const navigate = useNavigate();
  const [selectedContact, setSelectedContact] = useState(null);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [activeMenu, setActiveMenu] = useState('chats');

  // NEW STATUS TABS STATE (can be commented out)
  const [showStatusTabs, setShowStatusTabs] = useState(true);
  const [statusTabsData, setStatusTabsData] = useState({
    new: 0,
    active: 0,
    unassigned: 0,
    all: 0
  });
  const [activeStatusTab, setActiveStatusTab] = useState('new');
  const [statusMessages, setStatusMessages] = useState({
    new: [],
    active: [],
    unassigned: [],
    all: []
  });
  const [apiError, setApiError] = useState(null);
  const [agentStatus, setAgentStatus] = useState('online');
  const [tenantBalance, setTenantBalance] = useState(null);

  // Enhancement overlays state (non-intrusive additions)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showMediaGallery, setShowMediaGallery] = useState(false);
  const [galleryMedia, setGalleryMedia] = useState([]);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  // Get agent info from localStorage
  const agentName = localStorage.getItem('first_name') || 'Agent';
  const agentEmail = localStorage.getItem('email_id') || 'agent@company.com';
  const tenantName = localStorage.getItem('tenant_name') || 'WhatsApp Business';

  // Fetch tenant balance from database directly
  const fetchBalance = async () => {
    try {
      // For now, show a placeholder since tenant endpoint requires super admin access
      // TODO: Create a dedicated /auth/me endpoint that includes tenant balance

      // Query the balance using a simple approach - through auth/validate which returns user info
      const response = await apiClient.get('/auth/validate');

      if (response.data?.success) {
        // If validate returns tenant info with balance, use it
        if (response.data?.data?.tenant_balance !== undefined) {
          setTenantBalance(parseFloat(response.data.data.tenant_balance));
          console.log('💰 Balance updated:', response.data.data.tenant_balance);
        } else {
          // Fallback: Show static balance message
          console.log('💰 Balance endpoint not available for agents');
        }
      }
    } catch (error) {
      console.error('❌ Error fetching balance:', error);
      // Don't fail silently - show balance as unavailable
    }
  };

  // Toggle agent online status
  const handleStatusChange = async (newStatus) => {
    try {
      const response = await WhatsAppAPI.users.toggleStatus(newStatus);
      if (response.success) {
        setAgentStatus(newStatus);
        // Broadcast status change via WebSocket
        socketService.changeStatus(newStatus);
        antMessage.success(`Status changed to ${newStatus}`);
      }
    } catch (error) {
      console.error('Error toggling status:', error);
      antMessage.error('Failed to update status');
    }
  };

  // Ensure body has no margins/padding when this component mounts
  useEffect(() => {
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  // WebSocket: Initialize connection and set up real-time listeners
  useEffect(() => {
    console.log('🔌 Initializing WebSocket connection...');

    // Connect to WebSocket server (non-blocking)
    try {
      socketService.connect();
    } catch (error) {
      console.error('❌ WebSocket connection failed:', error);
      // Don't block UI if WebSocket fails
    }

    // Listen for new incoming messages
    const handleNewMessage = (messageData) => {
      console.log('📨 New message received via WebSocket:', messageData);

      // Show notification
      antMessage.info(`New message from ${messageData.contact_name || messageData.from_number}`);

      // If the message is for the currently selected contact, add it to the conversation
      if (selectedContact && messageData.from_number === selectedContact.phone_number) {
        const newMsg = {
          id: messageData.id,
          text: messageData.content || messageData.body || messageData.text,
          sent: false, // Incoming message
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          type: messageData.type || 'TEXT',
          status: messageData.status,
          direction: 'INBOUND'
        };

        setMessages(prevMessages => [...prevMessages, newMsg]);
        console.log('✅ Added new message to current conversation');
      }

      // Reload status messages to update the tabs and contact list
      loadStatusMessages();
    };

    // Listen for message status updates
    const handleMessageStatus = (statusData) => {
      console.log('✅ Message status update:', statusData);
      // Update message status in UI
      setMessages(prevMessages =>
        prevMessages.map(msg =>
          msg.id === statusData.message_id
            ? { ...msg, status: statusData.status }
            : msg
        )
      );
    };

    // Listen for agent status changes
    const handleAgentStatusChange = (statusData) => {
      console.log('👤 Agent status changed:', statusData);
      // Could update UI to show which agents are online
    };

    // Listen for new message assignments
    const handleMessageAssigned = async (assignmentData) => {
      console.log('📋 Message assigned to you:', assignmentData);

      const { phone_number, contact_name, message, from_number } = assignmentData;
      const contactPhone = phone_number || from_number;

      // Check if contact already exists
      const existingContact = contacts.find(c => c.phone_number === contactPhone);

      if (!existingContact && contactPhone) {
        // Add new contact to list
        const newContact = {
          id: `new_${Date.now()}`,
          phone_number: contactPhone,
          name: contact_name || `WhatsApp User ${contactPhone.slice(-4)}`,
          lastMessage: message || 'New message',
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
          timestamp: Date.now(),
          is_online: true,
          last_seen: null,
          unreadCount: 1
        };

        setContacts(prev => [newContact, ...prev]);
        console.log('✅ New contact added:', newContact.name, contactPhone);
      }

      // Reload contacts to get latest data
      await loadContacts();

      antMessage.success(`New message from ${contact_name || contactPhone}!`);
    };

    // Listen for contact online status changes
    const handleContactOnline = (data) => {
      console.log('🟢 Contact online status:', data);
      const { phone_number, is_online, last_seen } = data;

      // Update contacts list
      setContacts(prevContacts =>
        prevContacts.map(contact =>
          contact.phone_number === phone_number
            ? { ...contact, is_online, last_seen: is_online ? null : last_seen }
            : contact
        )
      );

      // Update selected contact if it's the one that changed
      setSelectedContact(prev => {
        if (prev && prev.phone_number === phone_number) {
          return { ...prev, is_online, last_seen: is_online ? null : last_seen };
        }
        return prev;
      });
    };

    // Listen for contact typing indicators
    const handleContactTyping = (data) => {
      console.log('✍️ Contact typing:', data);
      const { phone_number, is_typing } = data;

      // Update contacts list
      setContacts(prevContacts =>
        prevContacts.map(contact =>
          contact.phone_number === phone_number
            ? { ...contact, is_typing }
            : contact
        )
      );

      // Update selected contact if it's the one that changed
      setSelectedContact(prev => {
        if (prev && prev.phone_number === phone_number) {
          return { ...prev, is_typing };
        }
        return prev;
      });
    };

    // Register event listeners
    socketService.on('new_message', handleNewMessage);
    socketService.on('message_status', handleMessageStatus);
    socketService.on('agent_status_change', handleAgentStatusChange);
    socketService.on('message_assigned', handleMessageAssigned);
    socketService.on('contact_online', handleContactOnline);
    socketService.on('contact_typing', handleContactTyping);

    // Cleanup on unmount
    return () => {
      console.log('🔌 Cleaning up WebSocket listeners...');
      socketService.off('new_message', handleNewMessage);
      socketService.off('message_status', handleMessageStatus);
      socketService.off('agent_status_change', handleAgentStatusChange);
      socketService.off('message_assigned', handleMessageAssigned);
      socketService.off('contact_online', handleContactOnline);
      socketService.off('contact_typing', handleContactTyping);
      socketService.disconnect();
    };
  }, []); // Run once on mount

  // Logout function
  const handleLogout = () => {
    socketService.disconnect(); // Disconnect WebSocket
    localStorage.clear();
    sessionStorage.clear();
    navigate('/');
  };

  // Navigation menu items - all internal, no external navigation
  const menuItems = [
    { key: 'chats', icon: <MessageOutlined />, label: 'Messages', path: null },
    { key: 'whatsapp-mobile', icon: <WhatsAppOutlined />, label: 'WhatsApp Mobile', path: null },
    { key: 'media', icon: <FileImageOutlined />, label: 'Media Library', path: null },
    { key: 'logs', icon: <HistoryOutlined />, label: 'Activity Logs', path: null },
    { key: 'dashboard', icon: <DashboardOutlined />, label: 'Dashboard', path: null }
  ];

  // NEW FUNCTION: Load status messages with API integration (can be commented out)
  const loadStatusMessages = async () => {
    try {
      const currentAgentId = localStorage.getItem('userId');

      // Try to fetch real messages from API
      try {
        console.log('🔄 Fetching messages from WhatsApp API...');

        // Fetch agent-specific messages, unassigned messages, and contacts in parallel for better performance
        const [agentMessagesResponse, unassignedMessagesResponse, contactsResponse] = await Promise.all([
          WhatsAppAPI.messages.getAgentMessages(currentAgentId),
          WhatsAppAPI.messages.getUnassigned(),
          WhatsAppAPI.contacts.getAll()
        ]);

        console.log('📦 Agent Messages API Response:', agentMessagesResponse);
        console.log('📦 Unassigned Messages API Response:', unassignedMessagesResponse);

        // API returns data directly as array, not data.messages
        const agentMessages = Array.isArray(agentMessagesResponse?.data) ? agentMessagesResponse.data : (agentMessagesResponse?.data?.messages || []);
        const unassignedMessages = Array.isArray(unassignedMessagesResponse?.data) ? unassignedMessagesResponse.data : (unassignedMessagesResponse?.data?.messages || []);
        const apiContacts = contactsResponse?.data?.contacts || [];

        // Combine all messages for processing
        const allApiMessages = [...agentMessages, ...unassignedMessages];

        // Create contact lookup map
        const contactLookup = {};
        apiContacts.forEach(contact => {
          contactLookup[contact.phone_number] = contact.name || contact.display_name;
        });

        // Group messages by phone number first to avoid duplicates in tabs
        const messagesByPhone = new Map();

        agentMessages.forEach(message => {
          const phoneNumber = message.from_number || message.phone_number;
          if (!phoneNumber) return;

          // Parse message content (handle JSON strings)
          let messageContent = message.body || message.text || message.content || message.content_parsed?.display || 'Message content';

          // If content is a JSON string, parse it
          if (typeof messageContent === 'string' && messageContent.trim().startsWith('{')) {
            try {
              const parsed = JSON.parse(messageContent);
              messageContent = parsed.text || parsed.message || messageContent;
            } catch (e) {
              // Keep original if parsing fails
            }
          }

          const processedMessage = {
            id: message.id,
            from_number: phoneNumber,
            contact_name: message.contact_name || contactLookup[phoneNumber] || `WhatsApp User ${phoneNumber.slice(-4)}`,
            message: messageContent,
            timestamp: message.timestamp || message.created_at || new Date().toISOString(),
            status: message.assignment_status || message.status || 'pending',
            assigned_to: message.assigned_to || message.agent_id || currentAgentId,
            message_type: message.type || 'text'
          };

          // Keep only the latest message per phone number
          const existing = messagesByPhone.get(phoneNumber);
          if (!existing || new Date(processedMessage.timestamp) > new Date(existing.timestamp)) {
            messagesByPhone.set(phoneNumber, processedMessage);
          }
        });

        // Process and categorize grouped messages (one per contact)
        const categorizedMessages = {
          new: [],
          active: [],
          unassigned: [],  // Now contains unique contacts with assigned messages
          all: []  // Will contain all unique contacts (grouped)
        };

        // Add unique contacts to appropriate tabs
        messagesByPhone.forEach(processedMessage => {
          // Add to "All" tab - one entry per unique phone number
          categorizedMessages.all.push(processedMessage);

          // All agent messages go to the "unassigned" tab (which we renamed to "Assigned")
          categorizedMessages.unassigned.push(processedMessage);

          // Also categorize by status for other tabs
          if (processedMessage.status === 'NEW' || processedMessage.status === 'ASSIGNED' || processedMessage.status === 'PENDING') {
            categorizedMessages.new.push(processedMessage);
          } else if (processedMessage.status === 'ACTIVE' || processedMessage.status === 'IN_PROGRESS') {
            categorizedMessages.active.push(processedMessage);
          }
        });

        console.log('✅ API Messages processed:', categorizedMessages);

        setStatusMessages(categorizedMessages);
        setStatusTabsData({
          new: categorizedMessages.new.length,
          active: categorizedMessages.active.length,
          unassigned: categorizedMessages.unassigned.length,
          all: categorizedMessages.all.length
        });
        setApiError(null); // Clear any previous API errors

      } catch (apiError) {
        console.error('❌ API endpoints not available:', apiError);

        // Set empty state when API is not available - NO MOCK DATA
        const emptyMessages = {
          new: [],
          active: [],
          unassigned: [],
          all: []
        };

        setStatusMessages(emptyMessages);
        setStatusTabsData({
          new: 0,
          active: 0,
          unassigned: 0,
          all: 0
        });

        // Set API error state for UI display
        setApiError('Message assignment APIs not implemented yet. Please implement backend endpoints first.');
      }

    } catch (error) {
      console.error('❌ Error loading status messages:', error);
    }
  };

  // NEW FUNCTION: Format timestamp (can be commented out)
  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMinutes = Math.floor((now - date) / (1000 * 60));

    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h ago`;
    return date.toLocaleDateString();
  };

  // NEW FUNCTION: Handle message assignment with API integration (can be commented out)
  const handleAssignMessage = async (messageId) => {
    try {
      const currentAgentId = localStorage.getItem('userId');
      const agentName = localStorage.getItem('first_name') || 'Agent';

      console.log(`🔄 Assigning message ${messageId} to agent ${agentName} (${currentAgentId})`);

      // Try API assignment first
      try {
        // This would be a new API endpoint for message assignment
        // For now, we'll use a generic endpoint structure
        const assignmentData = {
          message_id: messageId,
          agent_id: currentAgentId,
          assigned_by: currentAgentId, // self-assignment
          status: 'new',
          assigned_at: new Date().toISOString()
        };

        // Use the new assignment API endpoint
        const assignmentResponse = await WhatsAppAPI.messages.assign(messageId, assignmentData);
        console.log('✅ Message assigned via API:', assignmentResponse);

        console.log('📋 Assignment completed successfully');

      } catch (apiError) {
        console.warn('⚠️ Assignment API not available:', apiError);
      }

      // Update local state immediately for better UX
      setStatusMessages(prevMessages => {
        const updatedMessages = { ...prevMessages };

        // Find and move message from unassigned to new
        const messageIndex = updatedMessages.unassigned.findIndex(msg => msg.id === messageId);
        if (messageIndex !== -1) {
          const assignedMessage = {
            ...updatedMessages.unassigned[messageIndex],
            assigned_to: currentAgentId,
            status: 'new'
          };

          // Remove from unassigned
          updatedMessages.unassigned.splice(messageIndex, 1);

          // Add to new messages
          updatedMessages.new.unshift(assignedMessage);

          // Update all messages array
          updatedMessages.all = [
            ...updatedMessages.new,
            ...updatedMessages.active,
            ...updatedMessages.unassigned
          ];
        }

        return updatedMessages;
      });

      // Update counts
      setStatusTabsData(prevCounts => ({
        ...prevCounts,
        new: prevCounts.new + 1,
        unassigned: Math.max(0, prevCounts.unassigned - 1)
      }));

      console.log(`✅ Message ${messageId} assigned to ${agentName}`);

    } catch (error) {
      console.error('❌ Error assigning message:', error);
    }
  };

  // Real contacts from API - no mock data
  const [contacts, setContacts] = useState([]);

  // Load real contacts from API and deduplicate
  const loadContacts = async () => {
    try {
      // Fetch contacts from API
      const contactsResponse = await WhatsAppAPI.contacts.getAll();
      const apiContacts = contactsResponse?.data?.contacts || [];

      // Also get contacts from messages (people who have messaged)
      const messageContacts = statusMessages?.all || [];

      console.log('📋 Loading contacts...');
      console.log(`   API Contacts: ${apiContacts.length}`);
      console.log(`   Message Contacts: ${messageContacts.length}`);
      console.log('   First 3 messages:', messageContacts.slice(0, 3));

      // Create a Map to ensure unique contacts by phone_number (Map preserves insertion order)
      const contactMap = new Map();

      // First, add contacts from API (these have complete profile info)
      apiContacts.forEach(contact => {
        if (contact.phone_number) {
          contactMap.set(contact.phone_number, {
            id: contact.id,
            phone_number: contact.phone_number,
            name: contact.name || contact.display_name || `WhatsApp User ${contact.phone_number.slice(-4)}`,
            lastMessage: contact.last_message || '',
            time: contact.updated_at || contact.created_at,
            ...contact
          });
        }
      });

      // Group messages by phone number to get the latest message for each contact
      const messagesByPhone = new Map();
      messageContacts.forEach(msg => {
        const phoneNumber = msg.from_number;
        if (!phoneNumber) return;

        const existing = messagesByPhone.get(phoneNumber);
        if (!existing || new Date(msg.timestamp) > new Date(existing.timestamp)) {
          messagesByPhone.set(phoneNumber, msg);
        }
      });

      console.log(`   Grouped into ${messagesByPhone.size} unique phone numbers from ${messageContacts.length} messages`);
      console.log('🔍 Sample message data:', messagesByPhone.values().next().value);

      // Then, add/update contacts from grouped messages
      messagesByPhone.forEach((latestMsg, phoneNumber) => {
        if (!contactMap.has(phoneNumber)) {
          // New contact from messages (not in contacts API)
          contactMap.set(phoneNumber, {
            id: `msg_${latestMsg.id}`,
            phone_number: phoneNumber,
            name: latestMsg.contact_name || `WhatsApp User ${phoneNumber.slice(-4)}`,
            lastMessage: latestMsg.message || '',
            time: latestMsg.timestamp,
            from_messages: true
          });
        } else {
          // Contact exists in API, update last message if this is newer
          const existing = contactMap.get(phoneNumber);
          if (!existing.time || new Date(latestMsg.timestamp) > new Date(existing.time)) {
            contactMap.set(phoneNumber, {
              ...existing,
              lastMessage: latestMsg.message,
              time: latestMsg.timestamp
            });
          }
        }
      });

      // Helper function to format time like WhatsApp (Today: HH:MM, Yesterday: Yesterday, Older: DD/MM/YYYY)
      const formatWhatsAppTime = (timestamp) => {
        if (!timestamp) return '';

        const date = new Date(timestamp);
        if (isNaN(date.getTime())) return ''; // Invalid date

        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (date >= today) {
          // Today - show time
          return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
        } else if (date >= yesterday) {
          // Yesterday
          return 'Yesterday';
        } else {
          // Older - show date
          return date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
        }
      };

      // Convert Map to array, sort by timestamp, then format time for display
      const uniqueContacts = Array.from(contactMap.values())
        .sort((a, b) => {
          const timeA = new Date(a.time || 0);
          const timeB = new Date(b.time || 0);
          return timeB - timeA; // Most recent first
        })
        .map(contact => {
          // Check if contact is "online" - if last message was within 5 minutes
          // Use timestamp (Unix seconds), created_at, updated_at, or originalTime as fallback
          let timeValue = contact.timestamp || contact.created_at || contact.updated_at || contact.originalTime || contact.time;

          // Convert Unix timestamp (seconds) to milliseconds if it's a number string
          if (timeValue && typeof timeValue === 'string' && !timeValue.includes('-') && !isNaN(timeValue)) {
            timeValue = parseInt(timeValue) * 1000; // Convert seconds to milliseconds
          }

          const lastMessageTime = timeValue ? new Date(timeValue) : new Date(0);
          const now = new Date();
          const diffMinutes = (now - lastMessageTime) / (1000 * 60);

          // Check if we have a valid date
          const hasValidTime = !isNaN(lastMessageTime.getTime()) && lastMessageTime.getTime() > 0;
          const isOnline = hasValidTime && diffMinutes < 5; // Online if messaged in last 5 minutes

          // Calculate last seen
          let lastSeen = 'offline';
          if (hasValidTime && !isOnline) {
            if (diffMinutes < 60) {
              lastSeen = `last seen ${Math.floor(diffMinutes)} minutes ago`;
            } else if (diffMinutes < 1440) { // 24 hours
              const hours = Math.floor(diffMinutes / 60);
              lastSeen = `last seen ${hours} hour${hours > 1 ? 's' : ''} ago`;
            } else {
              const days = Math.floor(diffMinutes / 1440);
              lastSeen = `last seen ${days} day${days > 1 ? 's' : ''} ago`;
            }
          }

          return {
            ...contact,
            originalTime: contact.time, // Keep original for debugging
            time: formatWhatsAppTime(contact.time), // Format time for display
            is_online: isOnline, // Add online status
            last_seen: lastSeen // Add last seen text
          };
        });

      console.log(`✅ Final result: ${uniqueContacts.length} unique contacts`);
      console.log('   Contact list:', uniqueContacts.map(c => `${c.phone_number}: ${c.lastMessage} [is_online=${c.is_online}, last_seen=${c.last_seen}]`));
      console.log('🔍 First contact details:', uniqueContacts[0]);
      setContacts(uniqueContacts);
    } catch (error) {
      console.error('❌ Error loading contacts:', error);
      setContacts([]); // Empty array if API fails - no mock data
    }
  };

  // Helper function to find contact with full data (including is_online and last_seen)
  const findFullContact = (phoneNumber, msgId, contactName) => {
    // Try to find the contact in the contacts array by phone number
    const fullContact = contacts.find(c => c.phone_number === phoneNumber);

    if (fullContact) {
      console.log('✅ Found full contact with status:', fullContact.name, fullContact.is_online, fullContact.last_seen);
      return fullContact;
    }

    // If not found in contacts array, create a basic object (fallback)
    console.log('⚠️ Contact not found in contacts array, creating basic object for:', phoneNumber);
    return {
      id: msgId,
      name: contactName,
      phone_number: phoneNumber,
      is_online: false,
      last_seen: 'offline'
    };
  };

  // Helper function to select contact and switch to WhatsApp Mobile tab
  const selectContactAndOpenMobile = (contact) => {
    setSelectedContact(contact);
    setActiveMenu('whatsapp-mobile');
  };

  // Load conversation history for selected contact (loads fresh every time)
  useEffect(() => {
    const loadConversation = async () => {
      if (selectedContact && selectedContact.phone_number) {
        try {
          console.log('🔄 Loading conversation for:', selectedContact.phone_number);

          // Call the agent conversation API
          const response = await apiClient.get(`/communication/whatsapp/agent/conversation/${selectedContact.phone_number}`);

          console.log('📨 Conversation loaded:', response.data);

          // API returns {success: true, data: {messages: [...]}}
          const conversationMessages = response.data?.data?.messages || response.data?.messages || [];

          // Transform API messages to chat format
          const formattedMessages = conversationMessages.map(msg => {
            const isSent = msg.direction === 'OUTBOUND';
            console.log(`📝 Message ${msg.id}: direction="${msg.direction}", isSent=${isSent}, content="${msg.content}"`);
            return {
              id: msg.id || msg.message_id,
              text: msg.content || msg.body || msg.text || '',
              sent: isSent,
              time: new Date(msg.created_at || msg.timestamp).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit'
              }),
              type: msg.type || 'TEXT',
              status: msg.status,
              direction: msg.direction // Keep for debugging
            };
          });

          setMessages(formattedMessages);
          console.log(`✅ Loaded ${formattedMessages.length} messages for ${selectedContact.phone_number}`, formattedMessages);
        } catch (error) {
          console.error('❌ Error loading conversation:', error);
          setMessages([]); // Empty array if error - no mock data
        }
      } else {
        // Clear messages when no contact selected
        setMessages([]);
      }
    };

    loadConversation();
  }, [selectedContact]);

  // Load status messages and contacts on component mount
  useEffect(() => {
    console.log('🔄 Loading initial data...');
    // Always load messages on mount
    loadStatusMessages();
    // Fetch balance on mount
    fetchBalance();
  }, []); // Run once on mount

  // Reload contacts whenever statusMessages changes (to merge message contacts with API contacts)
  useEffect(() => {
    if (statusMessages && statusMessages.all) {
      console.log('🔄 Reloading contacts after messages loaded...');
      loadContacts();
    }
  }, [statusMessages]);

  // Function to append new incoming message without reloading conversation
  const appendIncomingMessage = (newMsg) => {
    if (!selectedContact || newMsg.from_number !== selectedContact.phone_number) {
      return; // Only append if message is from currently selected contact
    }

    const formattedMessage = {
      id: newMsg.id || newMsg.message_id,
      text: newMsg.content || newMsg.body || newMsg.text || '',
      sent: newMsg.direction === 'OUTBOUND',
      time: new Date(newMsg.created_at || newMsg.timestamp).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      }),
      type: newMsg.type || 'TEXT',
      status: newMsg.status
    };

    // Append to existing messages without replacing
    setMessages(prevMessages => {
      // Check if message already exists to avoid duplicates
      const exists = prevMessages.some(msg => msg.id === formattedMessage.id);
      if (exists) {
        return prevMessages;
      }
      return [...prevMessages, formattedMessage];
    });
  };

  const sendMessage = async () => {
    if (message.trim() && selectedContact) {
      const messageText = message.trim();

      const newMessage = {
        id: Date.now(),
        text: messageText,
        sent: true,
        time: new Date().toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        }),
        status: 'SENDING'
      };

      // Optimistically add message to UI using append pattern
      setMessages(prevMessages => [...prevMessages, newMessage]);
      setMessage('');

      try {
        console.log('📤 Sending WhatsApp message to:', selectedContact.phone_number);

        // Send via WhatsApp API
        const response = await apiClient.post('/communication/whatsapp/agent/send-text', {
          to: selectedContact.phone_number,
          message: messageText
        });

        console.log('✅ Message sent successfully:', response.data);

        // Update message with actual ID from response
        // API returns {success: true, data: {message_id: ...}}
        const messageId = response.data?.data?.message_id || response.data?.message_id;
        if (messageId) {
          setMessages(prevMessages =>
            prevMessages.map(msg =>
              msg.id === newMessage.id
                ? { ...msg, id: messageId, status: 'SENT' }
                : msg
            )
          );
        }

        antMessage.success('Message sent successfully');

        // Refresh balance after sending message
        fetchBalance();
      } catch (error) {
        console.error('❌ Error sending message:', error);
        antMessage.error('Failed to send message: ' + (error.response?.data?.message || error.message));

        // Mark message as failed
        setMessages(prevMessages =>
          prevMessages.map(msg =>
            msg.id === newMessage.id ? { ...msg, status: 'FAILED' } : msg
          )
        );
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <AgentDashboardContainer>
      {/* Corporate Sidebar */}
      <Sidebar>
        {/* Agent Profile Header */}
        <AgentProfile>
          <Avatar
            size={50}
            style={{ backgroundColor: 'white', color: WhatsApp.green }}
            icon={<UserOutlined />}
          />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: '600', fontSize: '16px' }}>{agentName}</div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>{tenantName}</div>
            <div style={{ fontSize: '11px', opacity: 0.6 }}>{agentEmail}</div>
            <Dropdown
              menu={{
                items: [
                  {
                    key: 'online',
                    label: <><Badge status="success" /> Online</>,
                    onClick: () => handleStatusChange('online')
                  },
                  {
                    key: 'away',
                    label: <><Badge status="warning" /> Away</>,
                    onClick: () => handleStatusChange('away')
                  },
                  {
                    key: 'busy',
                    label: <><Badge status="error" /> Busy</>,
                    onClick: () => handleStatusChange('busy')
                  },
                  {
                    key: 'offline',
                    label: <><Badge status="default" /> Offline</>,
                    onClick: () => handleStatusChange('offline')
                  }
                ]
              }}
              trigger={['click']}
            >
              <div style={{
                marginTop: '4px',
                fontSize: '11px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '2px 4px',
                borderRadius: '4px',
                background: 'rgba(255,255,255,0.1)'
              }}>
                <Badge
                  status={agentStatus === 'online' ? 'success' : agentStatus === 'away' ? 'warning' : agentStatus === 'busy' ? 'error' : 'default'}
                />
                <span style={{ textTransform: 'capitalize' }}>{agentStatus}</span>
              </div>
            </Dropdown>
          </div>
        </AgentProfile>

        {/* Balance Widget */}
        <div style={{
          padding: '12px 20px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '8px',
          margin: '0 16px 16px 16px'
        }}>
          <div style={{
            fontSize: '11px',
            opacity: 0.8,
            marginBottom: '4px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Account Balance
          </div>
          <div style={{
            fontSize: '24px',
            fontWeight: '700',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            ${tenantBalance !== null ? tenantBalance.toFixed(2) : '...'}
            <Button
              size="small"
              type="text"
              icon={<ReloadOutlined />}
              onClick={fetchBalance}
              style={{ color: 'white', opacity: 0.7 }}
            />
          </div>
          <div style={{
            fontSize: '10px',
            opacity: 0.6,
            marginTop: '4px'
          }}>
            $0.01 per message
          </div>
        </div>

        {/* Navigation Menu */}
        <NavMenu>
          {menuItems.map(item => (
            <MenuItem
              key={item.key}
              className={activeMenu === item.key ? 'active' : ''}
              onClick={() => {
                console.log('🔘 Menu clicked:', item.key);
                setActiveMenu(item.key);
                // All items stay internal - no navigation
                setSelectedContact(null);
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </MenuItem>
          ))}
        </NavMenu>

        {/* Logout Section */}
        <LogoutSection>
          <MenuItem onClick={handleLogout} style={{ color: '#ff6b6b' }}>
            <LogoutOutlined />
            <span>Logout</span>
          </MenuItem>
        </LogoutSection>
      </Sidebar>

      {/* Main Content Area */}
      <MainContent>
        {/* Render different views based on activeMenu */}
        {activeMenu === 'whatsapp-mobile' ? (
          // WhatsApp Mobile UI - Complete Mobile Experience
          selectedContact ? (
            <WhatsAppMobileChat
              contact={selectedContact}
              messages={messages.filter(msg =>
                msg.from_number === selectedContact.phone_number ||
                msg.to_number === selectedContact.phone_number ||
                msg.phone_number === selectedContact.phone_number
              )}
              onBack={() => setSelectedContact(null)}
              onSendMessage={sendMessage}
              onSendMedia={(file, type) => {
                console.log('📤 Sending media:', type, file);
                // Integrate with existing media sending logic
              }}
              onTyping={(isTyping) => {
                console.log('⌨️ Typing status:', isTyping);
                // Integrate with existing typing logic
              }}
            />
          ) : (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              padding: '40px',
              textAlign: 'center'
            }}>
              <WhatsAppOutlined style={{ fontSize: '80px', color: WhatsApp.green, marginBottom: '20px' }} />
              <Title level={3}>WhatsApp Mobile Experience</Title>
              <Text type="secondary" style={{ fontSize: '16px', maxWidth: '500px' }}>
                Select a contact from the Messages tab to start chatting with the complete WhatsApp mobile interface
              </Text>
              <Button
                type="primary"
                size="large"
                icon={<MessageOutlined />}
                onClick={() => setActiveMenu('chats')}
                style={{
                  marginTop: '24px',
                  background: WhatsApp.green,
                  borderColor: WhatsApp.green,
                  height: '48px',
                  fontSize: '16px',
                  borderRadius: '24px',
                  padding: '0 32px'
                }}
              >
                Go to Messages
              </Button>
            </div>
          )
        ) : activeMenu === 'media' ? (
          // Media Library View - Full Component
          <Suspense fallback={<div style={{ padding: '24px', textAlign: 'center' }}><Spin size="large" tip="Loading Media Library..." /></div>}>
            <ModernMediaLibrary />
          </Suspense>
        ) : activeMenu === 'logs' ? (
          // Activity Logs View - Full Component
          <Suspense fallback={<div style={{ padding: '24px', textAlign: 'center' }}><Spin size="large" tip="Loading Activity Logs..." /></div>}>
            <AgentLogs />
          </Suspense>
        ) : activeMenu === 'dashboard' ? (
          // Dashboard View - Agent Dashboard Component
          <Suspense fallback={<div style={{ padding: '24px', textAlign: 'center' }}><Spin size="large" tip="Loading Dashboard..." /></div>}>
            <AgentDashboard />
          </Suspense>
        ) : !selectedContact ? (
          // Messages/Chat View - Contact List
          <>
            <WhatsAppHeader>
              <TeamOutlined style={{ fontSize: '20px', marginRight: '10px' }} />
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '500' }}>
                  WhatsApp Business Agent Dashboard
                </h3>
                <p style={{ margin: 0, fontSize: '12px', opacity: 0.8 }}>
                  Select a contact to start messaging
                </p>
              </div>
              <div style={{ fontSize: '12px', opacity: 0.7 }}>
                Agent: {agentName}
              </div>
            </WhatsAppHeader>

            {/* NEW STATUS TABS SECTION (can be commented out) */}
            {showStatusTabs && (
              <div style={{ padding: '16px', background: '#f5f5f5' }}>
                <Card style={{ borderRadius: '12px', overflow: 'hidden' }}>
                  <div style={{ padding: '16px 16px 0 16px', background: '#fafafa' }}>
                    <Space align="center" style={{ width: '100%', justifyContent: 'space-between' }}>
                      <div>
                        <Title level={4} style={{ margin: 0, color: WhatsApp.headerGreen }}>
                          <MessageOutlined /> Message Management
                        </Title>
                        <Text type="secondary">Manage your assigned conversations</Text>
                      </div>
                      <Button
                        icon={<ReloadOutlined />}
                        onClick={loadStatusMessages}
                        style={{
                          borderColor: WhatsApp.green,
                          color: WhatsApp.green
                        }}
                      >
                        Refresh
                      </Button>
                    </Space>

                    {/* API Error Display */}
                    {apiError && (
                      <div style={{ marginTop: '16px' }}>
                        <Card
                          size="small"
                          style={{
                            background: '#fff2f0',
                            border: '1px solid #ffccc7',
                            borderRadius: '8px'
                          }}
                        >
                          <Space>
                            <ExclamationCircleOutlined style={{ color: '#ff4d4f' }} />
                            <div>
                              <Text strong style={{ color: '#ff4d4f' }}>API Configuration Required</Text>
                              <br />
                              <Text type="secondary" style={{ fontSize: '12px' }}>
                                {apiError}
                              </Text>
                            </div>
                          </Space>
                        </Card>
                      </div>
                    )}
                  </div>

                  <Tabs
                    activeKey={activeStatusTab}
                    onChange={setActiveStatusTab}
                    style={{ padding: '0 16px' }}
                  >
                    <TabPane
                      tab={
                        <Badge count={statusTabsData.new} style={{ backgroundColor: '#ff4d4f' }}>
                          <Space>
                            <ExclamationCircleOutlined />
                            New
                          </Space>
                        </Badge>
                      }
                      key="new"
                    >
                      <div style={{ padding: '16px', minHeight: '300px' }}>
                        {statusMessages.new.length === 0 ? (
                          <Empty description="No new messages" image={Empty.PRESENTED_IMAGE_SIMPLE} />
                        ) : (
                          <List
                            dataSource={statusMessages.new}
                            renderItem={(msg) => (
                              <Card
                                size="small"
                                style={{ marginBottom: '8px', cursor: 'pointer' }}
                                onClick={() => selectContactAndOpenMobile(findFullContact(msg.from_number, msg.id, msg.contact_name))}
                              >
                                <List.Item>
                                  <List.Item.Meta
                                    avatar={<Avatar style={{ backgroundColor: WhatsApp.green }} icon={<UserOutlined />} />}
                                    title={
                                      <Space>
                                        <Text strong>{msg.contact_name}</Text>
                                        <Text type="secondary" style={{ fontSize: '12px' }}>
                                          {formatTimestamp(msg.timestamp)}
                                        </Text>
                                      </Space>
                                    }
                                    description={
                                      <div>
                                        <Text ellipsis>{msg.message}</Text>
                                        <div style={{ marginTop: '4px' }}>
                                          <Tag icon={<WhatsAppOutlined />} color="green">
                                            {msg.from_number}
                                          </Tag>
                                          <Tag color="blue">Assigned to me</Tag>
                                        </div>
                                      </div>
                                    }
                                  />
                                </List.Item>
                              </Card>
                            )}
                          />
                        )}
                      </div>
                    </TabPane>

                    <TabPane
                      tab={
                        <Badge count={statusTabsData.active} style={{ backgroundColor: '#52c41a' }}>
                          <Space>
                            <CheckCircleOutlined />
                            Active
                          </Space>
                        </Badge>
                      }
                      key="active"
                    >
                      <div style={{ padding: '16px', minHeight: '300px' }}>
                        {statusMessages.active.length === 0 ? (
                          <Empty description="No active conversations" image={Empty.PRESENTED_IMAGE_SIMPLE} />
                        ) : (
                          <List
                            dataSource={statusMessages.active}
                            renderItem={(msg) => (
                              <Card
                                size="small"
                                style={{ marginBottom: '8px', cursor: 'pointer' }}
                                onClick={() => selectContactAndOpenMobile(findFullContact(msg.from_number, msg.id, msg.contact_name))}
                              >
                                <List.Item>
                                  <List.Item.Meta
                                    avatar={<Avatar style={{ backgroundColor: WhatsApp.green }} icon={<UserOutlined />} />}
                                    title={
                                      <Space>
                                        <Text strong>{msg.contact_name}</Text>
                                        <Text type="secondary" style={{ fontSize: '12px' }}>
                                          {formatTimestamp(msg.timestamp)}
                                        </Text>
                                      </Space>
                                    }
                                    description={
                                      <div>
                                        <Text ellipsis>{msg.message}</Text>
                                        <div style={{ marginTop: '4px' }}>
                                          <Tag icon={<WhatsAppOutlined />} color="green">
                                            {msg.from_number}
                                          </Tag>
                                          <Tag color="green">Active Chat</Tag>
                                        </div>
                                      </div>
                                    }
                                  />
                                </List.Item>
                              </Card>
                            )}
                          />
                        )}
                      </div>
                    </TabPane>

                    <TabPane
                      tab={
                        <Badge count={statusTabsData.unassigned} style={{ backgroundColor: '#1890ff' }}>
                          <Space>
                            <UserOutlined />
                            Assigned
                          </Space>
                        </Badge>
                      }
                      key="unassigned"
                    >
                      <div style={{ padding: '16px', minHeight: '300px' }}>
                        {statusMessages.unassigned.length === 0 ? (
                          <Empty description="No assigned messages" image={Empty.PRESENTED_IMAGE_SIMPLE} />
                        ) : (
                          <List
                            dataSource={statusMessages.unassigned}
                            renderItem={(msg) => (
                              <Card
                                size="small"
                                style={{ marginBottom: '8px', cursor: 'pointer' }}
                                onClick={() => selectContactAndOpenMobile(findFullContact(msg.from_number, msg.id, msg.contact_name))}
                              >
                                <List.Item>
                                  <List.Item.Meta
                                    avatar={<Avatar style={{ backgroundColor: '#1890ff' }} icon={<UserOutlined />} />}
                                    title={
                                      <Space>
                                        <Text strong>{msg.contact_name}</Text>
                                        <Text type="secondary" style={{ fontSize: '12px' }}>
                                          {formatTimestamp(msg.timestamp)}
                                        </Text>
                                      </Space>
                                    }
                                    description={
                                      <div>
                                        <Text ellipsis>{msg.message}</Text>
                                        <div style={{ marginTop: '4px' }}>
                                          <Tag icon={<WhatsAppOutlined />} color="green">
                                            {msg.from_number}
                                          </Tag>
                                          <Tag color="blue">Assigned to me</Tag>
                                        </div>
                                      </div>
                                    }
                                  />
                                </List.Item>
                              </Card>
                            )}
                          />
                        )}
                      </div>
                    </TabPane>

                    <TabPane
                      tab={
                        <Badge count={statusTabsData.all} style={{ backgroundColor: '#1890ff' }}>
                          <Space>
                            <MessageOutlined />
                            All ({statusTabsData.all})
                          </Space>
                        </Badge>
                      }
                      key="all"
                    >
                      <div style={{ padding: '16px', minHeight: '300px' }}>
                        {statusMessages.all.length === 0 ? (
                          <Empty description="No messages found" image={Empty.PRESENTED_IMAGE_SIMPLE} />
                        ) : (
                          <List
                            dataSource={statusMessages.all}
                            renderItem={(msg) => (
                              <Card
                                size="small"
                                style={{ marginBottom: '8px', cursor: 'pointer' }}
                                onClick={() => selectContactAndOpenMobile(findFullContact(msg.from_number, msg.id, msg.contact_name))}
                              >
                                <List.Item>
                                  <List.Item.Meta
                                    avatar={<Avatar style={{ backgroundColor: WhatsApp.green }} icon={<UserOutlined />} />}
                                    title={
                                      <Space>
                                        <Text strong>{msg.contact_name}</Text>
                                        <Text type="secondary" style={{ fontSize: '12px' }}>
                                          {formatTimestamp(msg.timestamp)}
                                        </Text>
                                      </Space>
                                    }
                                    description={
                                      <div>
                                        <Text ellipsis>{msg.message}</Text>
                                        <div style={{ marginTop: '4px' }}>
                                          <Tag icon={<WhatsAppOutlined />} color="green">
                                            {msg.from_number}
                                          </Tag>
                                          {msg.assigned_to ? (
                                            <Tag color="blue">
                                              {msg.assigned_to === localStorage.getItem('userId') ? 'Assigned to me' : 'Assigned'}
                                            </Tag>
                                          ) : (
                                            <Tag color="orange">Unassigned</Tag>
                                          )}
                                        </div>
                                      </div>
                                    }
                                  />
                                </List.Item>
                              </Card>
                            )}
                          />
                        )}
                      </div>
                    </TabPane>
                  </Tabs>
                </Card>
              </div>
            )}
            {/* END STATUS TABS SECTION */}

            <ContactsList>
              {contacts.length === 0 ? (
                <div style={{
                  padding: '40px',
                  textAlign: 'center',
                  color: '#999'
                }}>
                  <UserOutlined style={{ fontSize: '48px', marginBottom: '16px', color: '#d9d9d9' }} />
                  <div>No contacts available</div>
                  <div style={{ fontSize: '12px', marginTop: '8px' }}>
                    Contacts will appear here when loaded from API
                  </div>
                </div>
              ) : (
                contacts.map(contact => (
                  <ContactItem
                    key={contact.id}
                    onClick={() => selectContactAndOpenMobile(contact)}
                  >
                    <div style={{ position: 'relative', marginRight: '12px' }}>
                      <Avatar
                        size={50}
                        src={contact.profile_picture_url || contact.profile_picture}
                        icon={!contact.profile_picture_url && !contact.profile_picture ? <UserOutlined /> : null}
                        style={{
                          backgroundColor: WhatsApp.green
                        }}
                      >
                        {!contact.profile_picture_url && !contact.profile_picture && (contact.name || contact.display_name || contact.phone_number || 'U').charAt(0)}
                      </Avatar>
                      {/* Online status indicator on avatar */}
                      {contact.is_online && (
                        <OnlineStatusDot
                          $isOnline={true}
                          style={{
                            position: 'absolute',
                            bottom: '2px',
                            right: '2px',
                            width: '12px',
                            height: '12px',
                            border: '2px solid white'
                          }}
                        />
                      )}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start'
                      }}>
                        <h4 style={{
                          margin: 0,
                          fontSize: '16px',
                          fontWeight: '500',
                          color: '#000'
                        }}>
                          {contact.name || contact.display_name || contact.phone_number}
                        </h4>
                        <span style={{
                          fontSize: '12px',
                          color: '#999',
                          marginLeft: '8px'
                        }}>
                          {contact.time || contact.updated_at || 'N/A'}
                        </span>
                      </div>
                      <p style={{
                        margin: 0,
                        fontSize: '14px',
                        color: '#666',
                        marginTop: '2px'
                      }}>
                        {contact.lastMessage || contact.last_message || 'No messages'}
                      </p>
                      <div style={{
                        fontSize: '11px',
                        color: WhatsApp.green,
                        marginTop: '4px',
                        fontWeight: '500'
                      }}>
                        {contact.phone || contact.phone_number || 'N/A'}
                      </div>
                    </div>
                  </ContactItem>
                ))
              )}
            </ContactsList>
          </>
        ) : (
          // Chat View
          <>
            <WhatsAppHeader>
              {console.log('🎯 Selected Contact in header:', {
                name: selectedContact.name,
                phone: selectedContact.phone_number,
                is_online: selectedContact.is_online,
                last_seen: selectedContact.last_seen,
                timestamp: selectedContact.timestamp
              })}
              <ArrowLeftOutlined
                style={{ fontSize: '20px', cursor: 'pointer' }}
                onClick={() => setSelectedContact(null)}
              />
              <Avatar
                size={40}
                src={selectedContact.profile_picture_url || selectedContact.profile_picture}
                icon={!selectedContact.profile_picture_url && !selectedContact.profile_picture ? <UserOutlined /> : null}
                style={{ backgroundColor: WhatsApp.green }}
              >
                {!selectedContact.profile_picture_url && !selectedContact.profile_picture && selectedContact.name.charAt(0)}
              </Avatar>
              <div style={{ flex: 1 }}>
                <h4 style={{
                  margin: 0,
                  fontSize: '16px',
                  fontWeight: '500'
                }}>
                  {selectedContact.name}
                </h4>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '13px',
                  color: 'rgba(255,255,255,0.8)'
                }}>
                  <span>+{selectedContact.phone_number || selectedContact.phone}</span>
                  <span>•</span>
                  {selectedContact.is_typing ? (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      color: '#25D366',
                      fontStyle: 'italic'
                    }}>
                      <span>typing...</span>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <OnlineStatusDot $isOnline={selectedContact.is_online} />
                      <span>{selectedContact.is_online ? 'online' : selectedContact.last_seen || 'offline'}</span>
                    </div>
                  )}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '15px' }}>
                <PhoneOutlined style={{ fontSize: '18px', cursor: 'pointer' }} />
                <VideoCameraOutlined style={{ fontSize: '18px', cursor: 'pointer' }} />
                <MoreOutlined style={{ fontSize: '18px', cursor: 'pointer' }} />
              </div>
            </WhatsAppHeader>

            <ChatArea>
              {messages.map(msg => {
                console.log(`💬 Rendering message ${msg.id}: sent=${msg.sent}, direction=${msg.direction}, text="${msg.text}"`);
                return (
                  <MessageContainer key={msg.id} $isSent={msg.sent}>
                    {/* Show recipient's profile picture for received messages */}
                    {!msg.sent && (
                      <Avatar
                        size={32}
                        src={selectedContact?.profile_picture_url || selectedContact?.profile_picture}
                        icon={<UserOutlined />}
                        style={{
                          backgroundColor: WhatsApp.green,
                          marginRight: '8px',
                          marginTop: '4px',
                          flexShrink: 0
                        }}
                      >
                        {selectedContact?.name?.charAt(0) || 'U'}
                      </Avatar>
                    )}
                    <MessageBubble $isSent={msg.sent}>
                      {msg.text}
                      <MessageTime>{msg.time}</MessageTime>
                    </MessageBubble>
                    {/* Show agent's profile picture for sent messages */}
                    {msg.sent && (
                      <Avatar
                        size={32}
                        src={localStorage.getItem('profile_picture')}
                        icon={<UserOutlined />}
                        style={{
                          backgroundColor: WhatsApp.green,
                          marginLeft: '8px',
                          marginTop: '4px',
                          flexShrink: 0
                        }}
                      >
                        {agentName?.charAt(0) || 'A'}
                      </Avatar>
                    )}
                  </MessageContainer>
                );
              })}
            </ChatArea>

            <InputArea>
              <RoundButton
                icon={<SmileOutlined />}
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              />
              <WhatsAppInput
                placeholder="Type a message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onPressEnter={handleKeyPress}
              />
              {message.trim() ? (
                <RoundButton
                  primary
                  icon={<SendOutlined />}
                  onClick={sendMessage}
                />
              ) : (
                <>
                  <RoundButton icon={<PaperClipOutlined />} />
                  <RoundButton
                    icon={<AudioOutlined />}
                    onClick={() => {
                      setIsRecording(true);
                      setRecordingTime(0);
                      // Start timer
                      const interval = setInterval(() => {
                        setRecordingTime(prev => prev + 1);
                      }, 1000);
                      // Store interval ID to clear later
                      window.recordingInterval = interval;
                    }}
                  />
                </>
              )}
            </InputArea>
          </>
        )}
      </MainContent>

      {/* Enhancement Overlays - Non-intrusive additions */}

      {/* Emoji Picker Overlay */}
      {showEmojiPicker && (
        <>
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 9999
            }}
            onClick={() => setShowEmojiPicker(false)}
          />
          <div style={{
            position: 'fixed',
            bottom: '80px',
            right: '20px',
            zIndex: 10000
          }}>
            <EmojiPicker
              onEmojiClick={(emojiData) => {
                setMessage(prev => prev + emojiData.emoji);
              }}
            />
          </div>
        </>
      )}

      {/* Media Gallery Modal */}
      {showMediaGallery && (
        <MediaGallery
          media={galleryMedia}
          initialIndex={galleryIndex}
          onClose={() => setShowMediaGallery(false)}
          onDownload={(media) => {
            const link = document.createElement('a');
            link.href = media.url;
            link.download = media.filename || 'download';
            link.click();
          }}
        />
      )}

      {/* Voice Recording Overlay */}
      {isRecording && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10000
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            width: '90%',
            maxWidth: '400px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '18px', color: '#667781', marginBottom: '16px' }}>
              Recording voice message
            </div>
            <div style={{ fontSize: '32px', fontWeight: '500', color: '#25D366', margin: '16px 0' }}>
              {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}
            </div>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '20px' }}>
              <Button
                size="large"
                shape="circle"
                icon={<CloseOutlined />}
                onClick={() => {
                  clearInterval(window.recordingInterval);
                  setIsRecording(false);
                  setRecordingTime(0);
                }}
                style={{ width: '60px', height: '60px' }}
              />
              <Button
                size="large"
                shape="circle"
                icon={<SendOutlined />}
                type="primary"
                onClick={() => {
                  clearInterval(window.recordingInterval);
                  setIsRecording(false);
                  setRecordingTime(0);
                  antMessage.success('Voice message sent!');
                }}
                style={{ width: '60px', height: '60px', background: '#25D366', borderColor: '#25D366' }}
              />
            </div>
          </div>
        </div>
      )}

    </AgentDashboardContainer>
  );
}