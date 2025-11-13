import React, { useState, useRef, useEffect } from "react";
import styled from "styled-components";
import {
  Input,
  Avatar,
  Badge,
  Empty,
  Tabs,
  Dropdown,
  Switch,
  Space,
  Tooltip,
  message as antMessage,
} from "antd";
import {
  SearchOutlined,
  MoreOutlined,
  MessageOutlined,
  UserOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { FaUser, FaUserPlus } from "react-icons/fa";
import { RiWifiFill, RiWifiOffLine } from "react-icons/ri";
import { FiMoreVertical } from "react-icons/fi";
import { BiCheck, BiCheckDouble } from "react-icons/bi";
import { MdError } from "react-icons/md";
import WhatsAppMobileChat from "./mobile/WhatsAppMobileChat";
import ContactInfoPanel from "./ContactInfoPanel";
import { WhatsAppAPI } from "../../../services/api/whatsappAPI";
import socketService from "../../../services/websocket/socketService";
import { useDispatch, useSelector } from "react-redux";
import { startGetWhatsAppContactList } from "../../../actions/whatsApp/chat";
import { startGetAgentConversations } from "../../../actions/whatsApp/agentChat";

// WhatsApp Colors - Updated to match whatsapp-agent design
const WhatsApp = {
  green: "#087f5b", // Primary green (from whatsapp-agent)
  accentGreen: "#51cf66", // Badge green
  darkGreen: "#075E54",
  lightGreen: "#DCF8C6",
  gray: "#F0F2F5", // Hover/selected background (from whatsapp-agent)
  avatarGray: "#e9ecef", // Avatar background (from whatsapp-agent)
  darkGray: "#495057", // Text color
  borderGray: "#e0e0e0", // Border color (from whatsapp-agent)
  hoverGray: "#F0F2F5", // Same as gray
  background: "#ECE5DD",
  textGray: "#666", // Secondary text
  timeGray: "gray", // Timestamp color
};

// Main Container - WhatsApp Web Layout
const WhatsAppContainer = styled.div`
  display: flex;
  height: 100vh;
  overflow: hidden;
  background: ${WhatsApp.darkGreen};
  font-family: "Segoe UI", Helvetica, Arial, sans-serif;
`;

// Left Sidebar - Contacts List
const Sidebar = styled.div`
  width: 420px;
  height: 100vh; /* Fix: Constrain to viewport height */
  background: white;
  display: flex;
  flex-direction: column;
  border-right: 1px solid ${WhatsApp.borderGray};
  overflow: hidden; /* Fix: Prevent sidebar scroll, only ContactsList scrolls */
`;

// Sidebar Header - Updated to match whatsapp-agent design
const SidebarHeader = styled.div`
  background: ${WhatsApp.gray};
  display: flex;
  flex-direction: column;
  padding: 15px;
  border-bottom: 1px solid ${WhatsApp.borderGray};
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  color: #54656f;
  font-size: 20px;

  svg {
    cursor: pointer;

    &:hover {
      color: ${WhatsApp.darkGray};
    }
  }
`;

// Search Bar - Updated to match whatsapp-agent design
const SearchBar = styled.div`
  padding: 5px;
  background: white;
`;

const SearchInput = styled(Input)`
  width: 100%;
  background: ${WhatsApp.gray};
  border: none;
  border-radius: 6px;
  padding: 6px 12px;
  outline: none;
  box-shadow: none;

  &:hover,
  &:focus {
    background: ${WhatsApp.gray};
    border: none;
    box-shadow: none;
  }

  .ant-input {
    background: transparent;
  }
`;

// Contacts List
const ContactsList = styled.div`
  flex: 1;
  overflow-y: auto;
  background: white;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background: #ccc;
    border-radius: 3px;
  }
`;

// Contact Item - Updated to match whatsapp-agent design
const ContactItem = styled.div`
  display: flex;
  align-items: center;
  padding: 12px 15px;
  cursor: pointer;
  border-bottom: 1px solid ${WhatsApp.borderGray};
  background: ${(props) => (props.selected ? WhatsApp.gray : "transparent")};
  transition: background 0.2s;

  &:hover {
    background: ${WhatsApp.gray};
  }
`;

const ContactAvatar = styled.div`
  margin-right: 12px;
  position: relative;
`;

const ContactInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const ContactHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
`;

const ContactName = styled.div`
  font-size: 16px;
  font-weight: 500;
  color: ${WhatsApp.darkGray};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const ContactTime = styled.div`
  font-size: 12px;
  color: ${WhatsApp.timeGray};
`;

const ContactLastMessage = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const LastMessageText = styled.div`
  font-size: 13px;
  color: ${WhatsApp.textGray};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
`;

const UnreadBadge = styled(Badge)`
  .ant-badge-count {
    background: ${WhatsApp.accentGreen};
    font-weight: 600;
    box-shadow: none;
  }
`;

// Right Side - Chat Window
const ChatWindow = styled.div`
  flex: 1;
  height: 100vh; /* Fix: Constrain to viewport height */
  display: flex;
  flex-direction: column;
  background: ${WhatsApp.background};
  position: relative;
  overflow: hidden; /* Fix: Prevent chat window scroll, internal components handle scrolling */
`;

// Empty State
const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  background: ${WhatsApp.gray};

  .ant-empty-description {
    color: #667781;
    font-size: 16px;
  }
`;

const EmptyIcon = styled.div`
  width: 250px;
  height: 250px;
  margin-bottom: 30px;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23DDD"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>')
    center/contain no-repeat;
  opacity: 0.1;
`;

const EmptyTitle = styled.div`
  font-size: 32px;
  color: #41525d;
  font-weight: 300;
  margin-bottom: 12px;
`;

const EmptyDescription = styled.div`
  font-size: 14px;
  color: #667781;
  text-align: center;
  max-width: 450px;
  line-height: 1.5;
`;

const WhatsAppWebLayout = () => {
  console.log("🌐 WhatsAppWebLayout component loaded");

  // Auto-login from URL parameters (cross-origin token passing)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const tokenFromUrl = urlParams.get('token');
    const autoLogin = urlParams.get('auto_login');

    if (tokenFromUrl && autoLogin === 'true') {
      console.log('✅ Auto-login: Received token from URL parameters');

      // Store all authentication data in localStorage
      localStorage.setItem('token', tokenFromUrl);

      const role = urlParams.get('role');
      const userId = urlParams.get('userId');
      const email = urlParams.get('email');
      const tenantId = urlParams.get('tenant_id');

      if (role) localStorage.setItem('role', role);
      if (userId) localStorage.setItem('userId', userId);
      if (email) localStorage.setItem('email_id', email);
      if (tenantId) localStorage.setItem('tenant_id', tenantId);

      // Clean URL by removing parameters and reload
      const cleanUrl = window.location.origin + window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);

      console.log('✅ Auto-login: Token stored, reloading page...');
      window.location.reload();
    }
  }, []);

  const dispatch = useDispatch();
  const profileRef = useRef(null);

  // Get contacts from Redux - FIXED VERSION 2.0 ✅ + Agent support
  const userRole = localStorage.getItem("role") || localStorage.getItem("user_type");
  const isAgent = userRole?.toLowerCase() === "agent";

  const getContacts = useSelector((state) => {
    console.log("🔍✅ FIXED v2.0 - Redux state.chatSlice:", state.chatSlice);
    console.log("🔍 Redux state.agentChat:", state.agentChat);
    console.log(
      "⚠️ If you see 'state.chat: undefined', DO HARD REFRESH: Ctrl+Shift+R"
    );

    // Use agent conversations for agents, admin contacts for admins
    if (isAgent) {
      return state.agentChat?.conversations || [];
    }
    return state.chatSlice?.getContactList || [];
  });

  const getLoading = useSelector((state) => {
    if (isAgent) {
      return state.agentChat?.conversationsLoading || false;
    }
    return state.chatSlice?.getContactLoad || false;
  });

  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [showContactInfo, setShowContactInfo] = useState(false);
  const [contactProfile, setContactProfile] = useState(null);

  // Category tabs state
  const [activeTab, setActiveTab] = useState("all");
  const [statusTabsData, setStatusTabsData] = useState({
    new: 0,
    active: 0,
    assigned: 0,
    all: 0,
  });

  // VERSION CHECK: Log this to verify fresh code is loading
  useEffect(() => {
    console.log(
      "✨✨✨ WhatsAppWebLayout VERSION 3.0 LOADED - Tab counts enabled ✨✨✨"
    );
    console.log("📍 If you see this, the new code is loaded successfully!");
  }, []);

  const [statusMessages, setStatusMessages] = useState({
    new: [],
    active: [],
    assigned: [],
    all: [],
  });

  // Agent status
  const [agentStatus, setAgentStatus] = useState("online");
  const agentName =
    localStorage.getItem("fname") ||
    localStorage.getItem("first_name") ||
    "Agent";

  // Fetch contacts on mount using Redux
  useEffect(() => {
    console.log(
      "🔄 WhatsAppWebLayout mounting, fetching contacts from Redux..."
    );

    // Use agent endpoint for agents, admin endpoint for admins
    const userRole = localStorage.getItem("role") || localStorage.getItem("user_type");
    const isAgent = userRole?.toLowerCase() === "agent";

    if (isAgent) {
      console.log("👤 Agent detected - using agent conversations endpoint");
      dispatch(startGetAgentConversations());
    } else {
      console.log("👨‍💼 Admin detected - using admin contacts endpoint");
      dispatch(startGetWhatsAppContactList());
    }

    // Initialize WebSocket
    try {
      socketService.connect();
      setupWebSocketListeners();
    } catch (error) {
      console.error("❌ WebSocket connection failed:", error);
    }

    return () => {
      cleanupWebSocketListeners();
    };
  }, []);

  // Sync Redux contacts to status messages when contacts change
  useEffect(() => {
    if (getContacts) {
      console.log("📦 Raw getContacts:", getContacts);

      // Extract contacts array from API response
      const contactsArray = Array.isArray(getContacts)
        ? getContacts
        : getContacts.data || getContacts.contacts || [];

      console.log("✅ Contacts from Redux:", contactsArray.length, "contacts");

      if (contactsArray.length > 0) {
        // Categorize contacts based on user's logic:
        // - Initially assigned (from admin) → "Assigned" category
        // - After agent replies → "Active" category
        const categorizedMessages = {
          new: contactsArray.filter((c) => !c.assigned_to || c.unreadCount > 0),
          active: contactsArray.filter(
            (c) => c.last_interaction || c.msgTimestamp
          ),
          assigned: contactsArray, // All contacts are assigned to this agent
          all: contactsArray,
        };

        const tabCounts = {
          new: categorizedMessages.new.length,
          active: categorizedMessages.active.length,
          assigned: categorizedMessages.assigned.length,
          all: categorizedMessages.all.length,
        };

        console.log("📊 ===== TAB COUNTS CALCULATED =====");
        console.log("📊 NEW:", tabCounts.new);
        console.log("📊 ACTIVE:", tabCounts.active);
        console.log("📊 ASSIGNED:", tabCounts.assigned);
        console.log("📊 ALL:", tabCounts.all);
        console.log("📊 ==================================");

        setStatusMessages(categorizedMessages);
        setStatusTabsData(tabCounts);

        console.log(
          "✅ statusTabsData updated successfully! You should see counts in tabs NOW!"
        );

        // Set loading to false once contacts are loaded
        setLoading(false);
      } else {
        // If empty array, still set loading to false
        setLoading(false);
      }
    }
  }, [getContacts]);

  // 🧠 Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      // if click is outside the profileRef element
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowContactInfo(false);
      }
    }

    // add event listener to entire document
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Fetch messages when contact is selected and mark as viewed
  useEffect(() => {
    if (selectedContact) {
      console.log("📨 Selected contact data:", selectedContact);
      console.log("📨 Contact fields:", Object.keys(selectedContact));
      console.log(
        "📨 Fetching messages for contact:",
        selectedContact.phone_number
      );
      fetchMessages(selectedContact.phone_number);
      // Don't call profile API - use contact data directly
      // fetchContactProfile(selectedContact.phone_number);
      // Mark message as viewed/active (skip if endpoint doesn't exist)
      // markMessageAsActive(selectedContact.id);
    }
  }, [selectedContact]);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const response = await WhatsAppAPI.contacts.getAll("", "all", 100, 0);

      console.log("✅ Contacts fetched:", response);

      // Extract contacts from response
      const contactsData = response.data?.contacts || response.contacts || [];

      console.log("📸 ===== CONTACT DATA DEBUG =====");
      console.log("📸 Total contacts loaded:", contactsData.length);
      console.log("📸 First contact full data:", contactsData[0]);
      console.log(
        "📸 Available fields:",
        contactsData[0] ? Object.keys(contactsData[0]) : "No contacts"
      );
      console.log(
        "📸 Profile Picture URL:",
        contactsData[0]?.profile_picture_url
      );
      console.log("📸 Avatar URL:", contactsData[0]?.avatar_url);
      console.log("📸 Profile Pic:", contactsData[0]?.profile_pic);
      console.log("📸 Image URL:", contactsData[0]?.image_url);
      console.log("📸 Display Name:", contactsData[0]?.display_name);
      console.log("📸 Profile Name:", contactsData[0]?.profile_name);
      console.log("📸 Name:", contactsData[0]?.name);
      console.log("📸 ==============================");

      setContacts(contactsData);

      if (contactsData.length === 0) {
        console.warn("⚠️ No contacts found");
      }
    } catch (error) {
      console.error("❌ Failed to fetch contacts:", error);
      setContacts([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (phoneNumber) => {
    try {
      setLoadingMessages(true);
      setMessages([]); // Clear previous messages

      // Use the correct API endpoint that works with Redux
      const API_URL = import.meta.env.VITE_API_URL;
      const response = await fetch(
        `${API_URL}/communication/whatsapp/messages?phone_number=${phoneNumber}&limit=50&offset=0`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();
      console.log("✅ Messages fetched:", data);

      // Extract messages from response
      const messagesData = data.data || data.messages || [];

      setMessages(messagesData);

      if (messagesData.length === 0) {
        console.warn("⚠️ No messages found for contact:", phoneNumber);
      }
    } catch (error) {
      console.error("❌ Failed to fetch messages:", error);
      setMessages([]);
    } finally {
      setLoadingMessages(false);
    }
  };

  const handleSendMessage = async (text) => {
    if (!selectedContact || !text || typeof text !== "string" || !text.trim())
      return;

    try {
      console.log("📤 Sending message:", text);

      // Use the correct API endpoint
      const API_URL = import.meta.env.VITE_API_URL;
      const response = await fetch(
        `${API_URL}/communication/whatsapp/agent/send-text`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            to: selectedContact.phone_number,
            message: text,
          }),
        }
      );

      const data = await response.json();
      console.log("✅ Message sent:", data);

      // Refresh messages after sending
      await fetchMessages(selectedContact.phone_number);

      // Refresh categories to move contact from "New" to "Active"
      dispatch(startGetWhatsAppContactList());
    } catch (error) {
      console.error("❌ Failed to send message:", error);
      antMessage.error("Failed to send message");
    }
  };

  const handleSendMedia = async (mediaData) => {
    if (!selectedContact) return;

    try {
      console.log("📤 Sending media:", mediaData);

      const API_URL = import.meta.env.VITE_API_URL;
      const { type, mediaId, caption } = mediaData;

      // Determine the correct endpoint and payload based on media type
      let endpoint = "";
      let payload = { to: selectedContact.phone_number };

      if (type === "image") {
        endpoint = "/communication/whatsapp/agent/send-image";
        payload.image_id = mediaId;
        payload.caption = caption || "";
      } else if (type === "video") {
        // Note: Backend doesn't have dedicated video endpoint, use document with video type
        endpoint = "/communication/whatsapp/agent/send-document";
        payload.document_id = mediaId;
        payload.caption = caption || "";
      } else if (type === "document") {
        endpoint = "/communication/whatsapp/agent/send-document";
        payload.document_id = mediaId;
        payload.caption = caption || "";
      } else if (type === "audio") {
        // Note: Backend doesn't have dedicated audio endpoint, use document
        endpoint = "/communication/whatsapp/agent/send-document";
        payload.document_id = mediaId;
        payload.caption = caption || "";
      } else if (type === "sticker") {
        endpoint = "/communication/whatsapp/agent/send-sticker";
        payload.sticker_id = mediaId;
      }

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.success) {
        console.log("✅ Media sent successfully:", data);
        antMessage.success(
          `${type.charAt(0).toUpperCase() + type.slice(1)} sent successfully`
        );

        // Refresh messages and contacts
        await fetchMessages(selectedContact.phone_number);
        dispatch(startGetWhatsAppContactList());
      } else {
        throw new Error(data.message || "Failed to send media");
      }
    } catch (error) {
      console.error("❌ Failed to send media:", error);
      antMessage.error("Failed to send media: " + error.message);
    }
  };

  const handleTyping = () => {
    console.log("⌨️ User is typing...");
    // TODO: Implement typing indicator API if available
  };

  // Mark message as active (viewed or replied)
  const markMessageAsActive = async (messageId) => {
    if (!messageId) return;

    try {
      console.log("👁️ Marking message as active:", messageId);

      // Update message status to ACTIVE
      await WhatsAppAPI.messages.updateStatus(messageId, "ACTIVE");

      console.log("✅ Message marked as active");

      // Refresh categories after status update
      setTimeout(() => {
        dispatch(startGetWhatsAppContactList());
      }, 500); // Small delay to ensure API update completes
    } catch (error) {
      console.error("❌ Failed to mark message as active:", error);
      // Non-critical error, don't block user
    }
  };

  // Contacts are now loaded via Redux (see useEffect above)

  // Agent status change handler
  const handleStatusChange = async (newStatus) => {
    try {
      const response = await WhatsAppAPI.users.toggleStatus(newStatus);
      if (response.success) {
        setAgentStatus(newStatus);
        socketService.changeStatus(newStatus);
        antMessage.success(`Status changed to ${newStatus}`);
      }
    } catch (error) {
      console.error("Error toggling status:", error);
      antMessage.error("Failed to update status");
    }
  };

  // WebSocket listeners
  const setupWebSocketListeners = () => {
    // Listen for new messages
    socketService.on("new_message", (messageData) => {
      console.log("📨 New message via WebSocket:", messageData);
      antMessage.info(
        `New message from ${
          messageData.contact_name || messageData.from_number
        }`
      );
      dispatch(startGetWhatsAppContactList()); // Refresh categories
    });

    // Listen for message assignment
    socketService.on("message_assigned", (assignmentData) => {
      console.log("📋 Message assigned:", assignmentData);
      dispatch(startGetWhatsAppContactList()); // Refresh categories
    });

    // Listen for contact online status
    socketService.on("contact_online", (data) => {
      console.log("🟢 Contact online:", data);
      // Update contact status in real-time
    });
  };

  const cleanupWebSocketListeners = () => {
    socketService.off("new_message");
    socketService.off("message_assigned");
    socketService.off("contact_online");
  };

  const formatPhoneNumber = (phone) => {
    if (!phone) return "";
    // Remove any non-digit characters
    const cleaned = phone.replace(/\D/g, "");
    // If starts with country code, format it nicely
    if (cleaned.length > 10) {
      // Format: +XX XXX XXX XXXX
      return `+${cleaned.slice(0, -10)} ${cleaned.slice(
        -10,
        -7
      )} ${cleaned.slice(-7, -4)} ${cleaned.slice(-4)}`;
    }
    return phone;
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;

    // Today - show time
    if (diff < 86400000) {
      return date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    }

    // Yesterday
    if (diff < 172800000) {
      return "Yesterday";
    }

    // This week - show day
    if (diff < 604800000) {
      return date.toLocaleDateString("en-US", { weekday: "short" });
    }

    // Older - show date
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  // Get contacts based on active tab
  const getActiveTabContacts = () => {
    const tabContacts = statusMessages[activeTab] || [];
    return tabContacts;
  };

  const filteredContacts = getActiveTabContacts().filter(
    (contact) =>
      (contact.name &&
        contact.name.toLowerCase().includes(searchText.toLowerCase())) ||
      (contact.phone_number && contact.phone_number.includes(searchText))
  );

  // Status menu for dropdown
  const statusMenuItems = [
    {
      key: "online",
      label: (
        <>
          <Badge status="success" /> Online
        </>
      ),
    },
    {
      key: "away",
      label: (
        <>
          <Badge status="warning" /> Away
        </>
      ),
    },
    {
      key: "busy",
      label: (
        <>
          <Badge status="error" /> Busy
        </>
      ),
    },
    {
      key: "offline",
      label: (
        <>
          <Badge status="default" /> Offline
        </>
      ),
    },
  ];

  return (
    <WhatsAppContainer>
      {/* Left Sidebar - Contacts */}
      <Sidebar>
        <SidebarHeader>
          {/* Online/Offline Status Box - whatsapp-agent style */}
          <Space
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
              borderRadius: "12px",
              boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
              background: "#fff",
              padding: 10,
              marginBottom: 10,
            }}
          >
            <Space
              style={{ fontSize: "16px", fontWeight: "500", color: "#333" }}
            >
              {agentStatus === "online" ? (
                <>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <div
                      style={{
                        width: "8px",
                        height: "8px",
                        backgroundColor: "#4CAF50",
                        borderRadius: "50%",
                      }}
                    ></div>
                    <span style={{ fontSize: "14px" }}>Online</span>
                  </div>
                  <RiWifiFill size={20} color="#4CAF50" />
                </>
              ) : (
                <>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <div
                      style={{
                        width: "8px",
                        height: "8px",
                        backgroundColor: "#D9D9D9",
                        borderRadius: "50%",
                      }}
                    ></div>
                    <span style={{ fontSize: "14px" }}>Offline</span>
                  </div>
                  <RiWifiOffLine size={20} color="#D9D9D9" />
                </>
              )}
            </Space>

            <Switch
              checked={agentStatus === "online"}
              size="default"
              onChange={(checked) =>
                handleStatusChange(checked ? "online" : "offline")
              }
              checkedChildren="On"
              unCheckedChildren="Off"
              style={{
                backgroundColor:
                  agentStatus === "online" ? "#4CAF50" : "#D9D9D9",
                fontWeight: "500",
                transition: "all 0.3s ease",
              }}
            />
          </Space>

          {/* Action Buttons - whatsapp-agent style */}
          <Space
            style={{
              display: "flex",
              justifyContent: "flex-end",
              width: "100%",
              gap: "10px",
            }}
          >
            <Tooltip title="Add New Contact">
              <Avatar
                size={30}
                style={{ backgroundColor: WhatsApp.green, cursor: "pointer" }}
              >
                <FaUserPlus style={{ fontSize: "16px", marginTop: "2px" }} />
              </Avatar>
            </Tooltip>
            <Dropdown
              menu={{
                items: statusMenuItems,
                onClick: ({ key }) => handleStatusChange(key),
              }}
              trigger={["click"]}
              placement="bottomRight"
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  backgroundColor: "transparent",
                  transition: "background-color 0.3s",
                  cursor: "pointer",
                }}
              >
                <FiMoreVertical
                  style={{ fontSize: "22px", color: "#868e96" }}
                />
              </span>
            </Dropdown>
          </Space>
        </SidebarHeader>

        <SearchBar>
          <SearchInput
            placeholder="Search or start new chat"
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </SearchBar>

        {/* Category Tabs - Updated to whatsapp-agent style (PRESERVING all/new/active/assigned functionality) */}
        <div style={{ borderBottom: "1px solid #DADADA", background: "white" }}>
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            size="small"
            style={{
              padding: "0 12px",
              fontSize: "10px",
              textTransform: "uppercase",
            }}
            tabBarStyle={{
              fontSize: "10px",
              textTransform: "uppercase",
              display: "flex",
              justifyContent: "space-around",
            }}
            items={[
              {
                key: "all",
                label: (
                  <Badge
                    count={statusTabsData.all}
                    style={{ backgroundColor: "#1890ff" }}
                    offset={[10, 0]}
                  >
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <TeamOutlined />
                      All
                    </span>
                  </Badge>
                ),
              },
              {
                key: "new",
                label: (
                  <Badge
                    count={statusTabsData.new}
                    style={{ backgroundColor: "#ff4d4f" }}
                    offset={[10, 0]}
                  >
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <ExclamationCircleOutlined />
                      New
                    </span>
                  </Badge>
                ),
              },
              {
                key: "active",
                label: (
                  <Badge
                    count={statusTabsData.active}
                    style={{ backgroundColor: "#52c41a" }}
                    offset={[10, 0]}
                  >
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <CheckCircleOutlined />
                      Active
                    </span>
                  </Badge>
                ),
              },
              {
                key: "assigned",
                label: (
                  <Badge
                    count={statusTabsData.assigned}
                    style={{ backgroundColor: "#1890ff" }}
                    offset={[10, 0]}
                  >
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <UserOutlined />
                      Assigned
                    </span>
                  </Badge>
                ),
              },
            ]}
          />
        </div>

        <ContactsList>
          {loading ? (
            <div
              style={{ padding: "20px", textAlign: "center", color: "#667781" }}
            >
              Loading contacts...
            </div>
          ) : filteredContacts.length === 0 ? (
            <div
              style={{ padding: "20px", textAlign: "center", color: "#667781" }}
            >
              No contacts found
            </div>
          ) : (
            filteredContacts.map((contact) => (
              <ContactItem
                key={contact.id}
                selected={selectedContact?.id === contact.id}
                onClick={() => setSelectedContact(contact)}
              >
                <ContactAvatar>
                  <Avatar
                    size={50}
                    src={
                      contact.profile_picture_url ||
                      contact.avatar_url ||
                      contact.profile_pic ||
                      contact.image_url
                    }
                    style={{
                      backgroundColor: WhatsApp.avatarGray,
                      color: "#fff",
                    }}
                    icon={
                      <FaUser
                        style={{ color: "#fff", marginTop: "18px" }}
                        size={35}
                      />
                    }
                  >
                    {contact.display_name ||
                    contact.profile_name ||
                    contact.name
                      ? (
                          contact.display_name ||
                          contact.profile_name ||
                          contact.name
                        )
                          .charAt(0)
                          .toUpperCase()
                      : null}
                  </Avatar>
                </ContactAvatar>

                <ContactInfo>
                  <ContactHeader>
                    <ContactName>
                      {contact.display_name ||
                        contact.profile_name ||
                        contact.name ||
                        formatPhoneNumber(contact.phone_number) ||
                        "Unknown"}
                    </ContactName>
                    <ContactTime>
                      {formatTime(contact.last_message_time)}
                    </ContactTime>
                  </ContactHeader>

                  <ContactLastMessage>
                    {/* Message Status Indicators - whatsapp-agent style */}
                    {contact.msgFrom !== contact.phone_number &&
                      contact.msgStatus && (
                        <>
                          {contact.msgStatus === "read" ? (
                            <BiCheckDouble
                              style={{
                                fontSize: "1.2rem",
                                color: "#4dabf7",
                                marginRight: "4px",
                              }}
                            />
                          ) : contact.msgStatus === "delivered" ? (
                            <BiCheckDouble
                              style={{
                                fontSize: "1.2rem",
                                color: "gray",
                                marginRight: "4px",
                              }}
                            />
                          ) : contact.msgStatus === "sent" ? (
                            <BiCheck
                              style={{
                                fontSize: "1.2rem",
                                color: "gray",
                                marginRight: "4px",
                              }}
                            />
                          ) : contact.msgStatus === "failed" ? (
                            <MdError
                              style={{
                                fontSize: "1.2rem",
                                color: "red",
                                marginRight: "4px",
                              }}
                            />
                          ) : null}
                        </>
                      )}
                    <LastMessageText>
                      {contact.last_message || "No messages yet"}
                    </LastMessageText>
                    {contact.unread_count > 0 && (
                      <UnreadBadge count={contact.unread_count} />
                    )}
                  </ContactLastMessage>
                </ContactInfo>
              </ContactItem>
            ))
          )}
        </ContactsList>
      </Sidebar>

      {/* Right Side - Chat Window */}
      <ChatWindow>
        {selectedContact ? (
          // loadingMessages ? (
          //   <EmptyState>
          //     <EmptyTitle>Loading messages...</EmptyTitle>
          //     <EmptyDescription>
          //       Please wait while we fetch your conversation.
          //     </EmptyDescription>
          //   </EmptyState>
          // ) : (
          <>
            <WhatsAppMobileChat
              contact={selectedContact}
              messages={messages}
              onBack={() => setSelectedContact(null)}
              onSendMessage={handleSendMessage}
              onSendMedia={handleSendMedia}
              onTyping={handleTyping}
              onProfileClick={() => setShowContactInfo(true)}
            />
            {showContactInfo && (
              <ContactInfoPanel
                ref={profileRef}
                contact={selectedContact}
                onClose={() => setShowContactInfo(false)}
              />
            )}
          </>
        ) : (
          // )
          <EmptyState>
            <EmptyIcon />
            <EmptyTitle>WhatsApp Web</EmptyTitle>
            <EmptyDescription>
              Send and receive messages without keeping your phone online.
              <br />
              Select a chat to start messaging.
            </EmptyDescription>
          </EmptyState>
        )}
      </ChatWindow>
    </WhatsAppContainer>
  );
};

export default WhatsAppWebLayout;
