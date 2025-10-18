import React, { useState, useRef, useEffect } from "react";
import styled, { keyframes, css } from "styled-components";
import {
  ArrowLeftOutlined,
  PhoneOutlined,
  VideoCameraOutlined,
  MoreOutlined,
  SmileOutlined,
  PlusOutlined,
  SendOutlined,
  FileImageOutlined,
  FileOutlined,
  ContactsOutlined,
  EnvironmentOutlined,
  AudioOutlined,
  CloseOutlined,
  SearchOutlined,
  StarOutlined,
  EnterOutlined,
  ShareAltOutlined,
  DeleteOutlined,
  CheckOutlined,
  FileTextOutlined,
  PushpinOutlined,
  DownloadOutlined,
} from "@ant-design/icons";
import {
  Avatar,
  Input,
  Modal,
  message as antMessage,
  Spin,
  Radio,
  Space,
} from "antd";
import EmojiPicker from "emoji-picker-react";
import { useDispatch, useSelector } from "react-redux";
import { WhatsAppAPI } from "../../../../services/api/whatsappAPI.js";
import whatsAppWebRTC from "../../../../services/webrtc/WhatsAppWebRTC";
import { startGetMedia } from "../../../../actions/MediaUploading/MediaUploading";
import socketService from "../../../../services/websocket/socketService";

// WhatsApp Colors
const WhatsApp = {
  green: "#25D366",
  lightGreen: "#DCF8C6",
  gray: "#F0F0F0",
  darkGray: "#303030",
  blue: "#34B7F1",
  teal: "#00897B",
  background: "#ECE5DD",
  headerBg: "#075E54",
};

// Animations
const slideIn = keyframes`
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.7); }
  70% { box-shadow: 0 0 0 10px rgba(37, 211, 102, 0); }
  100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
`;

const typing = keyframes`
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-10px); }
`;

// Styled Components
const ChatContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  background: ${WhatsApp.background};
  position: ${(props) => (props.$desktopMode ? "relative" : "absolute")};
  top: ${(props) => (props.$desktopMode ? "auto" : "0")};
  left: ${(props) => (props.$desktopMode ? "auto" : "0")};
  right: ${(props) => (props.$desktopMode ? "auto" : "0")};
  bottom: ${(props) => (props.$desktopMode ? "auto" : "0")};
  ${(props) =>
    !props.$desktopMode &&
    css`
      animation: ${slideIn} 0.3s ease-out;
    `}
`;

const ChatHeader = styled.div`
  background: ${WhatsApp.headerBg};
  color: white;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  z-index: 10;
`;

const HeaderInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const ProfileClickableArea = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  flex: 1;
  min-width: 0;
  padding: 4px 0;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;

const HeaderName = styled.div`
  font-size: 16px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const HeaderStatus = styled.div`
  font-size: 13px;
  opacity: 0.8;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const OnlineStatusDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${(props) => (props.$isOnline ? WhatsApp.green : "#999")};
  animation: ${(props) => (props.$isOnline ? pulse : "none")} 2s infinite;
`;

const WebSocketIndicator = styled.div`
  position: absolute;
  top: 8px;
  right: 60px;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  font-size: 10px;
  color: white;
  opacity: 0.7;
  transition: opacity 0.3s;

  &:hover {
    opacity: 1;
  }

  .ws-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: ${(props) => (props.$connected ? WhatsApp.green : "#ff4444")};
    animation: ${(props) => (props.$connected ? pulse : "none")} 2s infinite;
  }
`;

const HeaderActions = styled.div`
  display: flex;
  gap: 20px;
  font-size: 20px;

  > * {
    cursor: pointer;
    opacity: 0.9;
    transition: opacity 0.2s;

    &:hover {
      opacity: 1;
    }
  }
`;

const ChatBackground = styled.div`
  position: absolute;
  top: 60px;
  left: 0;
  right: 0;
  bottom: 70px;
  background-image: url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0icGF0dGVybiIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIj48cGF0aCBkPSJNMCAyMGgyME0yMCAwdjIwIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMC41IiBmaWxsPSJub25lIiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIiBmaWxsPSJ1cmwoI3BhdHRlcm4pIi8+PC9zdmc+");
  opacity: 0.4;
  pointer-events: none;
`;

const MessagesContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 12px 8px 80px 8px;
  position: relative;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 3px;
  }
`;

const DateDivider = styled.div`
  text-align: center;
  margin: 12px 0;

  span {
    background: rgba(255, 255, 255, 0.9);
    padding: 6px 12px;
    border-radius: 8px;
    font-size: 12px;
    color: #666;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  }
`;

const MessageWrapper = styled.div`
  display: flex;
  justify-content: ${(props) => (props.$isSent ? "flex-end" : "flex-start")};
  margin-bottom: 8px;
  animation: ${fadeIn} 0.3s ease-out;

  ${(props) =>
    props.$isSelected &&
    `
    background: rgba(37, 211, 102, 0.1);
    margin: 0 -8px 8px -8px;
    padding: 0 8px;
  `}
`;

const MessageBubble = styled.div`
  max-width: 75%;
  background: ${(props) => (props.$isSent ? WhatsApp.lightGreen : "white")};
  padding: 6px 10px 8px 10px;
  border-radius: 8px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  position: relative;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
  }

  ${(props) =>
    props.$hasReply &&
    `
    padding-top: 4px;
  `}
`;

const ReplyPreview = styled.div`
  background: rgba(0, 0, 0, 0.05);
  border-left: 4px solid ${WhatsApp.green};
  padding: 6px 8px;
  margin-bottom: 4px;
  border-radius: 4px;
  font-size: 13px;

  .reply-author {
    color: ${WhatsApp.green};
    font-weight: 500;
    margin-bottom: 2px;
  }

  .reply-text {
    color: #666;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const MessageContent = styled.div`
  font-size: 14.5px;
  line-height: 1.4;
  word-wrap: break-word;
  white-space: pre-wrap;
  color: #303030;
  margin-bottom: 2px;
`;

const MessageMedia = styled.div`
  margin: 4px 0;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;

  img,
  video {
    display: block;
    max-width: 100%;
    border-radius: 8px;
  }

  .document-preview {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8px;

    .doc-icon {
      font-size: 32px;
      color: ${WhatsApp.teal};
    }

    .doc-info {
      flex: 1;
      min-width: 0;

      .doc-name {
        font-weight: 500;
        margin-bottom: 2px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .doc-size {
        font-size: 12px;
        color: #666;
      }
    }
  }
`;

const MessageReactions = styled.div`
  position: absolute;
  bottom: -8px;
  right: 12px;
  background: white;
  border-radius: 12px;
  padding: 2px 6px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  display: flex;
  gap: 2px;
  font-size: 12px;
`;

const MessageFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #667781;
  margin-top: 2px;
`;

const MessageTime = styled.span`
  font-size: 11px;
  color: #667781;
`;

const MessageStatus = styled.span`
  font-size: 16px;
  color: ${(props) => (props.$isRead ? WhatsApp.blue : "#667781")};
  display: inline-flex;
  align-items: center;
  gap: 2px;
`;

const TypingIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;

  .typing-dots {
    display: flex;
    gap: 4px;

    span {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #90949c;
      animation: ${typing} 1.4s infinite;

      &:nth-child(2) {
        animation-delay: 0.2s;
      }

      &:nth-child(3) {
        animation-delay: 0.4s;
      }
    }
  }
`;

const ChatFooter = styled.div`
  background: white;
  padding: 8px 12px;
  display: flex;
  align-items: flex-end;
  gap: 8px;
  box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.05);
  // position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 10;
`;

const ReplyBar = styled.div`
  background: rgba(37, 211, 102, 0.1);
  padding: 8px 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  border-left: 4px solid ${WhatsApp.green};

  .reply-content {
    flex: 1;
    min-width: 0;

    .reply-to {
      font-size: 12px;
      color: ${WhatsApp.green};
      font-weight: 500;
    }

    .reply-message {
      font-size: 13px;
      color: #666;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
`;

const ActionButton = styled.div`
  width: 100px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #54656f;
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;

  &:hover {
    background: rgba(0, 0, 0, 0.05);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const MessageInput = styled.textarea`
  flex: 1;
  border: none;
  outline: none;
  resize: none;
  font-size: 15px;
  font-family: inherit;
  padding: 10px 12px;
  border-radius: 24px;
  background: white;
  max-height: 120px;
  min-height: 40px;
  line-height: 1.4;

  &::placeholder {
    color: #8696a0;
  }
`;

const SendButton = styled(ActionButton)`
  background: ${WhatsApp.green};
  color: white;
  width: 50%;

  &:hover {
    background: #1fa855;
  }
`;

const AttachmentMenu = styled.div`
  position: absolute;
  bottom: 70px;
  right: 20px;
  background: white;
  border-radius: 12px;
  padding: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  animation: ${fadeIn} 0.2s ease-out;
  z-index: 100;
`;

const AttachmentOption = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
  min-width: 200px;

  &:hover {
    background: ${WhatsApp.gray};
  }

  .icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    color: white;
    background: ${(props) => props.$color || WhatsApp.green};
  }

  .label {
    font-size: 14px;
    color: #303030;
  }
`;

const EmojiPickerWrapper = styled.div`
  position: absolute;
  bottom: 70px;
  right: 20px;
  z-index: 100;
  animation: ${fadeIn} 0.2s ease-out;
`;

const MessageActionsMenu = styled.div`
  position: absolute;
  top: ${(props) => props.$top}px;
  right: ${(props) => props.$right}px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  min-width: 180px;
  animation: ${fadeIn} 0.15s ease-out;
`;

const MessageAction = styled.div`
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: background 0.2s;
  font-size: 14px;
  color: #303030;

  &:hover {
    background: ${WhatsApp.gray};
  }

  &:first-child {
    border-radius: 8px 8px 0 0;
  }

  &:last-child {
    border-radius: 0 0 8px 8px;
  }

  .icon {
    font-size: 18px;
    color: #667781;
  }
`;

const VoiceRecordingOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  animation: ${fadeIn} 0.2s ease-out;
`;

const VoiceRecordingCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 24px;
  width: 90%;
  max-width: 400px;
  text-align: center;

  .recording-time {
    font-size: 32px;
    font-weight: 500;
    margin: 16px 0;
    color: ${WhatsApp.green};
  }

  .waveform {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2px;
    margin: 16px 0;

    span {
      width: 3px;
      background: ${WhatsApp.green};
      border-radius: 2px;
      animation: ${typing} 0.8s infinite;

      &:nth-child(2n) {
        animation-delay: 0.1s;
      }
      &:nth-child(3n) {
        animation-delay: 0.2s;
      }
    }
  }

  .actions {
    display: flex;
    gap: 16px;
    justify-content: center;
    margin-top: 20px;
  }
`;

export default function WhatsAppMobileChat({
  contact,
  messages,
  onBack,
  onSendMessage,
  onSendMedia,
  onTyping,
  onProfileClick,
}) {
  const dispatch = useDispatch();

  const [messageText, setMessageText] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [replyingTo, setReplyingTo] = useState(null);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showMessageActions, setShowMessageActions] = useState(null);
  const [selectedMessages, setSelectedMessages] = useState([]);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [templates, setTemplates] = useState([]);
  const [loadingTemplates, setLoadingTemplates] = useState(false);
  const [showMediaLibrary, setShowMediaLibrary] = useState(false);
  const [showTemplatePreview, setShowTemplatePreview] = useState(false);
  const [selectedTemplateForPreview, setSelectedTemplateForPreview] =
    useState(null);
  const [mediaFiles, setMediaFiles] = useState([]);
  const [loadingMedia, setLoadingMedia] = useState(false);
  const [mediaFilter, setMediaFilter] = useState("all");
  const [selectedMediaForPreview, setSelectedMediaForPreview] = useState(null);
  const [showMediaPreview, setShowMediaPreview] = useState(false);

  // Quick Reply states
  const [showQuickReplyModal, setShowQuickReplyModal] = useState(false);
  const [quickReplies, setQuickReplies] = useState([]);
  const [loadingQuickReplies, setLoadingQuickReplies] = useState(false);

  // WebSocket states
  const [isSocketConnected, setIsSocketConnected] = useState(false);
  const [localMessages, setLocalMessages] = useState([]);

  // Forward message states
  const [showForwardModal, setShowForwardModal] = useState(false);
  const [messageToForward, setMessageToForward] = useState(null);
  const [forwardContacts, setForwardContacts] = useState([]);
  const [loadingContacts, setLoadingContacts] = useState(false);
  const [selectedForwardContacts, setSelectedForwardContacts] = useState([]);
  const [contactSearchQuery, setContactSearchQuery] = useState("");

  // Starred messages state
  const [starredMessageIds, setStarredMessageIds] = useState(new Set());

  // Delete message states
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [messageToDelete, setMessageToDelete] = useState(null);

  // Reaction states
  const [showReactionPicker, setShowReactionPicker] = useState(false);
  const [messageToReact, setMessageToReact] = useState(null);
  const [messageReactions, setMessageReactions] = useState(new Map());

  // Search states
  const [searchActive, setSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [currentSearchIndex, setCurrentSearchIndex] = useState(0);

  // Redux selectors for media library
  const mediaLibraryData = useSelector(
    (state) => state.MediaUploading?.getListMedia
  );
  const mediaLoading = useSelector(
    (state) => state.MediaUploading?.getListLoad
  );

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const recordingIntervalRef = useRef(null);
  const fileInputRef = useRef(null);
  const isInitialLoadRef = useRef(true);

  useEffect(() => {
    // Scroll to bottom when messages change
    if (messages && messages.length > 0) {
      // Use setTimeout to ensure DOM has rendered
      setTimeout(() => {
        scrollToBottom(isInitialLoadRef.current);
        if (isInitialLoadRef.current) {
          isInitialLoadRef.current = false;
        }
      }, 100);
    }
  }, [messages]);

  // Cleanup WebRTC on component unmount
  useEffect(() => {
    return () => {
      // End any active calls when navigating away
      if (whatsAppWebRTC.callId) {
        whatsAppWebRTC.endCall();
      }
    };
  }, []);

  // Update media files when Redux state changes
  useEffect(() => {
    // MediaUploading returns { mediaList: [...], total: ... }
    if (mediaLibraryData?.mediaList && Array.isArray(mediaLibraryData.mediaList)) {
      setMediaFiles(mediaLibraryData.mediaList);
    }
  }, [mediaLibraryData]);

  // Mark messages as read when conversation opens
  useEffect(() => {
    const markMessagesAsRead = async () => {
      if (!contact || !messages || messages.length === 0) return;

      // Find unread incoming messages
      const unreadMessages = messages.filter(
        (msg) => msg.direction === "INBOUND" && msg.status !== "read"
      );

      if (unreadMessages.length === 0) return;

      console.log(`📖 Marking ${unreadMessages.length} messages as read for ${contact.phone_number}`);

      // Mark each unread message as read
      for (const msg of unreadMessages) {
        try {
          await WhatsAppAPI.messages.markAsRead(msg.id);
          console.log(`✅ Marked message ${msg.id} as read`);
        } catch (error) {
          console.warn(`⚠️ Failed to mark message ${msg.id} as read:`, error);
          // Continue marking other messages even if one fails
        }
      }
    };

    markMessagesAsRead();
  }, [contact?.phone_number, messages]);

  // Initialize local messages from props
  useEffect(() => {
    if (messages && Array.isArray(messages)) {
      setLocalMessages(messages);
    }
  }, [messages]);

  // Load starred messages on component mount
  useEffect(() => {
    const loadStarredMessages = async () => {
      try {
        const response = await WhatsAppAPI.messages.getStarred();
        console.log("⭐ Starred messages loaded:", response);

        if (response.success && response.data?.messages) {
          const starredIds = new Set(response.data.messages.map(msg => msg.id));
          setStarredMessageIds(starredIds);
        }
      } catch (error) {
        console.warn("⚠️ Failed to load starred messages:", error);
      }
    };

    loadStarredMessages();
  }, []);

  // Fetch WhatsApp profile when contact opens
  useEffect(() => {
    const fetchWhatsAppProfile = async () => {
      if (!contact || !contact.phone_number) return;

      try {
        console.log("👤 Fetching WhatsApp profile for:", contact.phone_number);
        const response = await WhatsAppAPI.contacts.getWhatsAppProfile(contact.phone_number);
        console.log("👤 WhatsApp profile fetched:", response);

        if (response.success && response.data) {
          // Update contact with WhatsApp profile data
          const updatedContact = {
            ...contact,
            profile_picture_url: response.data.profile_picture_url || contact.profile_picture_url,
            whatsapp_name: response.data.whatsapp_name || contact.whatsapp_name,
            about: response.data.about || contact.about,
          };

          console.log("👤 Updated contact with WhatsApp profile:", updatedContact);

          // Note: Since contact is passed as a prop, we can't directly update it here
          // The parent component should handle the contact update
          // For now, we'll just log the fetched data
        }
      } catch (error) {
        console.warn("⚠️ Failed to fetch WhatsApp profile:", error);
      }
    };

    fetchWhatsAppProfile();
  }, [contact?.phone_number]);

  // WebSocket connection management
  useEffect(() => {
    console.log("🔌 Initializing WebSocket connection...");

    // Connect to WebSocket
    const socket = socketService.connect();

    if (socket) {
      setIsSocketConnected(true);
      console.log("✅ WebSocket connected successfully");
    } else {
      console.warn("⚠️ WebSocket connection failed");
    }

    // Cleanup on unmount
    return () => {
      console.log("🔌 Disconnecting WebSocket...");
      socketService.disconnect();
      setIsSocketConnected(false);
    };
  }, []);

  // Join/leave conversation rooms based on active contact
  useEffect(() => {
    if (!contact || !contact.phone_number || !socketService.isConnected()) {
      return;
    }

    console.log(`📂 Joining conversation room for: ${contact.phone_number}`);
    socketService.joinConversation(contact.phone_number);

    // Cleanup: leave room when contact changes or component unmounts
    return () => {
      console.log(`👋 Leaving conversation room for: ${contact.phone_number}`);
      socketService.leaveConversation(contact.phone_number);
    };
  }, [contact?.phone_number]);

  // Listen for real-time message status updates
  useEffect(() => {
    if (!socketService.isConnected()) return;

    const handleMessageStatusUpdate = (data) => {
      console.log("📊 Message status update received:", data);

      // Update local message status in real-time
      setLocalMessages((prevMessages) =>
        prevMessages.map((msg) =>
          msg.id === data.message_id
            ? { ...msg, status: data.status }
            : msg
        )
      );
    };

    const handleNewMessage = (data) => {
      console.log("📬 New message received:", data);

      // Add new incoming message to local state
      if (data.direction === "INBOUND" && data.from === contact?.phone_number) {
        setLocalMessages((prevMessages) => [...prevMessages, data]);

        // Auto-mark as read
        setTimeout(() => {
          WhatsAppAPI.messages.markAsRead(data.id).catch(err =>
            console.warn("Failed to mark new message as read:", err)
          );
        }, 500);
      }
    };

    const handleTypingIndicator = (data) => {
      console.log("⌨️ Typing indicator:", data);
      // This would update contact.is_typing state in parent component
      // For now, we'll just log it
    };

    // Register event listeners
    socketService.on("message_status_update", handleMessageStatusUpdate);
    socketService.on("new_message", handleNewMessage);
    socketService.on("typing_start", handleTypingIndicator);
    socketService.on("typing_stop", handleTypingIndicator);

    // Cleanup listeners on unmount
    return () => {
      socketService.off("message_status_update", handleMessageStatusUpdate);
      socketService.off("new_message", handleNewMessage);
      socketService.off("typing_start", handleTypingIndicator);
      socketService.off("typing_stop", handleTypingIndicator);
    };
  }, [contact?.phone_number]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSend = async () => {
    if (!messageText.trim() && !replyingTo) return;

    // Create optimistic message for instant UI feedback
    const optimisticMessage = {
      id: `temp_${Date.now()}`,
      text: messageText,
      direction: "OUTBOUND",
      status: "sent",
      timestamp: Date.now(),
      replyTo: replyingTo,
    };

    // Add to local messages immediately for instant feedback
    setLocalMessages((prev) => [...prev, optimisticMessage]);

    // Stop typing indicator
    if (socketService.isConnected() && contact?.phone_number) {
      socketService.sendTypingStop(contact.phone_number);
    }

    try {
      // Send message via WhatsAppAPI
      const response = await WhatsAppAPI.messages.sendText(contact.phone_number, messageText);

      console.log("✅ Message sent to:", contact.phone_number, messageText);

      // Replace optimistic message with real message from server
      if (response.data?.message) {
        setLocalMessages((prev) =>
          prev.map((msg) =>
            msg.id === optimisticMessage.id ? response.data.message : msg
          )
        );
      }

      // Also call parent callback if provided
      if (onSendMessage) {
        onSendMessage({
          text: messageText,
          replyTo: replyingTo?.id,
        });
      }

      setMessageText("");
      setReplyingTo(null);
      inputRef.current?.focus();
    } catch (error) {
      console.error("❌ Failed to send message:", error);
      antMessage.error("Failed to send message");

      // Mark optimistic message as failed
      setLocalMessages((prev) =>
        prev.map((msg) =>
          msg.id === optimisticMessage.id ? { ...msg, status: "failed" } : msg
        )
      );
    }
  };

  const handleEmojiClick = (emojiData) => {
    setMessageText((prev) => prev + emojiData.emoji);
    inputRef.current?.focus();
  };

  const handleFileSelect = async (type) => {
    const input = document.createElement("input");
    input.type = "file";

    switch (type) {
      case "image":
        input.accept = "image/*";
        break;
      case "video":
        input.accept = "video/*";
        break;
      case "document":
        input.accept = ".pdf,.doc,.docx,.xls,.xlsx,.txt";
        break;
      case "audio":
        input.accept = "audio/*";
        break;
      default:
        break;
    }

    input.onchange = async (e) => {
      const file = e.target.files[0];
      if (file) {
        try {
          antMessage.loading(`Uploading ${type}...`, 0);

          // Upload file to backend
          const uploadResponse = await WhatsAppAPI.media.upload(file, {
            type: type,
            name: file.name,
            size: file.size,
          });

          console.log("✅ Media uploaded:", uploadResponse);

          // Send media message using the uploaded media URL
          const mediaUrl =
            uploadResponse.data?.url || uploadResponse.data?.media_url;
          if (mediaUrl) {
            await WhatsAppAPI.messages.sendMedia(
              contact.phone_number,
              type,
              mediaUrl,
              "" // caption
            );
            antMessage.success(
              `${
                type.charAt(0).toUpperCase() + type.slice(1)
              } sent successfully`
            );
          }

          // Call parent callback if provided
          if (onSendMedia) {
            onSendMedia({ type, file, url: mediaUrl });
          }
        } catch (error) {
          console.error("❌ Failed to send media:", error);
          antMessage.error(`Failed to send ${type}`);
        } finally {
          antMessage.destroy();
        }
      }
    };

    input.click();
    setShowAttachMenu(false);
  };

  // Fetch and show templates
  const handleShowTemplates = async () => {
    try {
      setShowAttachMenu(false);
      setLoadingTemplates(true);
      setShowTemplateModal(true);

      const response = await WhatsAppAPI.templates.whatsapp.getMetaTemplates();
      console.log("📄 Templates fetched:", response);

      // Ensure templates is always an array
      let templateData = response.data || response.templates || response || [];

      // Handle nested data structures
      if (!Array.isArray(templateData)) {
        if (templateData.templates && Array.isArray(templateData.templates)) {
          templateData = templateData.templates;
        } else if (templateData.data && Array.isArray(templateData.data)) {
          templateData = templateData.data;
        } else {
          console.warn("⚠️ Templates response is not an array:", templateData);
          templateData = [];
        }
      }

      // Filter only APPROVED templates for sending
      const approvedTemplates = templateData.filter(
        (t) => t.status === "APPROVED"
      );
      console.log(
        `✅ Found ${approvedTemplates.length} approved templates out of ${templateData.length} total`
      );

      setTemplates(approvedTemplates);
    } catch (error) {
      console.error("❌ Failed to fetch templates:", error);
      antMessage.error("Failed to load templates");
      setShowTemplateModal(false);
    } finally {
      setLoadingTemplates(false);
    }
  };

  // Show template preview
  const handleTemplateClick = (template) => {
    setSelectedTemplateForPreview(template);
    setShowTemplateModal(false);
    setShowTemplatePreview(true);
  };

  // Send template message
  const handleSendTemplate = async () => {
    if (!selectedTemplateForPreview) return;

    try {
      antMessage.loading("Sending template...", 0);

      await WhatsAppAPI.messages.sendTemplate(
        contact.phone_number,
        selectedTemplateForPreview.name,
        selectedTemplateForPreview.language || "en",
        [] // parameters - can be enhanced later
      );

      antMessage.success("Template sent successfully");
      setShowTemplatePreview(false);
      setSelectedTemplateForPreview(null);
      console.log("✅ Template sent:", selectedTemplateForPreview.name);
    } catch (error) {
      console.error("❌ Failed to send template:", error);
      antMessage.error("Failed to send template");
    } finally {
      antMessage.destroy();
    }
  };

  // Fetch and show quick replies
  const handleShowQuickReplies = async () => {
    try {
      setLoadingQuickReplies(true);
      setShowQuickReplyModal(true);

      const response = await WhatsAppAPI.quickReplies.getAll();
      console.log("⚡ Quick Replies fetched:", response);

      // Extract quick replies from response
      const quickRepliesData = response.data?.quick_replies || response.data || response.quick_replies || [];

      setQuickReplies(Array.isArray(quickRepliesData) ? quickRepliesData : []);

      if (quickRepliesData.length === 0) {
        console.warn("⚠️ No quick replies found");
      }
    } catch (error) {
      console.error("❌ Failed to fetch quick replies:", error);
      antMessage.error("Failed to load quick replies");
      setShowQuickReplyModal(false);
    } finally {
      setLoadingQuickReplies(false);
    }
  };

  // Send quick reply
  const handleSendQuickReply = async (quickReply) => {
    if (!quickReply || !quickReply.message) return;

    try {
      // Send the quick reply message as a regular text message
      await WhatsAppAPI.messages.sendText(contact.phone_number, quickReply.message);

      console.log("✅ Quick reply sent:", quickReply.shortcut);
      antMessage.success("Quick reply sent");

      setShowQuickReplyModal(false);

      // Refresh messages after sending
      if (onSendMessage) {
        onSendMessage({ text: quickReply.message });
      }
    } catch (error) {
      console.error("❌ Failed to send quick reply:", error);
      antMessage.error("Failed to send quick reply");
    }
  };

  // Get component from template
  const getTemplateComponent = (template, type) => {
    if (!template || !template.components) return null;
    // Safety check: ensure components is an array before calling .find()
    if (!Array.isArray(template.components)) return null;
    return template.components.find((c) => c.type === type);
  };

  // Show media library for gallery
  const handleShowMediaLibrary = async () => {
    setShowAttachMenu(false);

    // Temporary: Show info message until backend endpoint is ready
    // antMessage.info(
    //   "Media Library feature is being configured. Please use direct file upload for now."
    // );

    // Alternative: Open file picker directly
    // handleFileSelect("image");

    //TODO: Enable when backend endpoint is ready
    try {
      setLoadingMedia(true);
      setShowMediaLibrary(true);
      // Fetch tenant's media library (not template library)
      await dispatch(startGetMedia({
        type: 'all',
        category: 'all',
        pagination: { current: 1, pageSize: 20 }
      }));
      console.log("📁 Media library opened (tenant-specific)");
    } catch (error) {
      console.error("❌ Failed to fetch media library:", error);
      antMessage.error("Failed to load media library");
      setShowMediaLibrary(false);
    } finally {
      setLoadingMedia(false);
    }
  };

  // Handle media file click for preview
  const handleMediaClick = (media) => {
    setSelectedMediaForPreview(media);
    setShowMediaLibrary(false);
    setShowMediaPreview(true);
  };

  // Send selected media from library
  const handleSendMediaFromLibrary = async () => {
    if (!selectedMediaForPreview) return;

    try {
      antMessage.loading("Sending media...", 0);

      // Send media using the stored URL
      await WhatsAppAPI.messages.sendMedia(
        contact.phone_number,
        selectedMediaForPreview.type,
        selectedMediaForPreview.link,
        "" // caption
      );

      antMessage.success(
        `${
          selectedMediaForPreview.type.charAt(0).toUpperCase() +
          selectedMediaForPreview.type.slice(1)
        } sent successfully`
      );
      setShowMediaPreview(false);
      setSelectedMediaForPreview(null);
      console.log("✅ Media sent from library:", selectedMediaForPreview.type);
    } catch (error) {
      console.error("❌ Failed to send media:", error);
      antMessage.error("Failed to send media");
    } finally {
      antMessage.destroy();
    }
  };

  // Get filtered media files based on current filter
  const getFilteredMedia = () => {
    if (!mediaFiles || !Array.isArray(mediaFiles)) return [];

    if (mediaFilter === "all") {
      return mediaFiles;
    }
    return mediaFiles.filter((file) => file.type === mediaFilter);
  };

  // Send location
  const handleSendLocation = () => {
    setShowAttachMenu(false);
    // Simple location prompt
    Modal.confirm({
      title: "Send Location",
      content: (
        <div>
          <p>Send your current location?</p>
          <small>This will share your coordinates with the contact.</small>
        </div>
      ),
      onOk: async () => {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              try {
                antMessage.loading("Sending location...", 0);
                const { latitude, longitude } = position.coords;

                await WhatsAppAPI.messages.sendLocation(
                  contact.phone_number,
                  latitude,
                  longitude,
                  "My Location",
                  ""
                );

                antMessage.success("Location sent successfully");
                console.log("✅ Location sent:", latitude, longitude);
              } catch (error) {
                console.error("❌ Failed to send location:", error);
                antMessage.error("Failed to send location");
              } finally {
                antMessage.destroy();
              }
            },
            (error) => {
              console.error("Location error:", error);
              antMessage.error("Unable to get your location");
            }
          );
        } else {
          antMessage.error("Geolocation is not supported by your browser");
        }
      },
    });
  };

  // Send contact
  const handleSendContact = () => {
    setShowAttachMenu(false);
    // Simple contact form
    let contactName = "";
    let contactPhone = "";

    Modal.confirm({
      title: "Send Contact",
      content: (
        <div>
          <Input
            placeholder="Contact Name"
            style={{ marginBottom: 10 }}
            onChange={(e) => (contactName = e.target.value)}
          />
          <Input
            placeholder="Phone Number"
            onChange={(e) => (contactPhone = e.target.value)}
          />
        </div>
      ),
      onOk: async () => {
        if (!contactName || !contactPhone) {
          antMessage.error("Please enter both name and phone number");
          return;
        }

        try {
          antMessage.loading("Sending contact...", 0);

          await WhatsAppAPI.messages.sendContact(
            contact.phone_number,
            contactName,
            contactPhone
          );

          antMessage.success("Contact sent successfully");
          console.log("✅ Contact sent:", contactName, contactPhone);
        } catch (error) {
          console.error("❌ Failed to send contact:", error);
          antMessage.error("Failed to send contact");
        } finally {
          antMessage.destroy();
        }
      },
    });
  };

  const startVoiceRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      const audioChunks = [];
      mediaRecorder.ondataavailable = (event) => {
        audioChunks.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunks, { type: "audio/webm" });
        const audioFile = new File([audioBlob], `voice_${Date.now()}.webm`, {
          type: "audio/webm",
        });

        try {
          antMessage.loading("Uploading voice message...", 0);

          // Upload audio to backend
          const uploadResponse = await WhatsAppAPI.media.upload(audioFile, {
            type: "audio",
            name: audioFile.name,
            size: audioFile.size,
          });

          console.log("✅ Voice message uploaded:", uploadResponse);

          // Send audio message
          const mediaUrl =
            uploadResponse.data?.url || uploadResponse.data?.media_url;
          if (mediaUrl) {
            await WhatsAppAPI.messages.sendMedia(
              contact.phone_number,
              "audio",
              mediaUrl,
              ""
            );
            antMessage.success("Voice message sent");
          }

          // Call parent callback if provided
          if (onSendMedia) {
            onSendMedia({ type: "audio", file: audioFile, url: mediaUrl });
          }
        } catch (error) {
          console.error("❌ Failed to send voice message:", error);
          antMessage.error("Failed to send voice message");
        } finally {
          antMessage.destroy();
        }

        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } catch (error) {
      antMessage.error("Microphone access denied");
    }
  };

  const stopVoiceRecording = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state === "recording"
    ) {
      mediaRecorderRef.current.stop();
      clearInterval(recordingIntervalRef.current);
      setIsRecording(false);
    }
  };

  const cancelVoiceRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      clearInterval(recordingIntervalRef.current);
      setIsRecording(false);
      setRecordingTime(0);
    }
  };

  const formatRecordingTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleMessageLongPress = (message, event) => {
    event.preventDefault();
    setShowMessageActions({
      message,
      x: event.clientX,
      y: event.clientY,
    });
  };

  const handleReply = (message) => {
    setReplyingTo(message);
    setShowMessageActions(null);
    inputRef.current?.focus();
  };

  const handleForward = async (message) => {
    try {
      setMessageToForward(message);
      setLoadingContacts(true);
      setShowForwardModal(true);
      setShowMessageActions(null);

      // Fetch contacts for forwarding
      const response = await WhatsAppAPI.contacts.getAll("", "all", 100, 0);
      console.log("📋 Contacts fetched for forwarding:", response);

      const contactsData = response.data?.contacts || response.data || response.contacts || [];
      setForwardContacts(Array.isArray(contactsData) ? contactsData : []);

      if (contactsData.length === 0) {
        console.warn("⚠️ No contacts available for forwarding");
      }
    } catch (error) {
      console.error("❌ Failed to fetch contacts:", error);
      antMessage.error("Failed to load contacts");
      setShowForwardModal(false);
    } finally {
      setLoadingContacts(false);
    }
  };

  // Send forwarded message to selected contacts
  const handleSendForward = async () => {
    if (!messageToForward || selectedForwardContacts.length === 0) {
      antMessage.warning("Please select at least one contact");
      return;
    }

    try {
      antMessage.loading("Forwarding message...", 0);

      // Forward to each selected contact
      for (const contactId of selectedForwardContacts) {
        const selectedContact = forwardContacts.find((c) => c.id === contactId);
        if (!selectedContact) continue;

        // Extract message content
        const messageText =
          messageToForward.text ||
          messageToForward.body ||
          messageToForward.content ||
          messageToForward.message;

        // Forward message based on type
        if (messageToForward.media) {
          // Forward media message
          await WhatsAppAPI.messages.sendMedia(
            selectedContact.phone_number,
            messageToForward.media.type,
            messageToForward.media.url,
            messageText || ""
          );
        } else if (messageText) {
          // Forward text message
          await WhatsAppAPI.messages.sendText(
            selectedContact.phone_number,
            messageText
          );
        }

        console.log(`✅ Message forwarded to: ${selectedContact.phone_number}`);
      }

      antMessage.success(
        `Message forwarded to ${selectedForwardContacts.length} contact(s)`
      );
      setShowForwardModal(false);
      setSelectedForwardContacts([]);
      setMessageToForward(null);
      setContactSearchQuery("");
    } catch (error) {
      console.error("❌ Failed to forward message:", error);
      antMessage.error("Failed to forward message");
    } finally {
      antMessage.destroy();
    }
  };

  // Toggle contact selection for forwarding
  const toggleContactSelection = (contactId) => {
    setSelectedForwardContacts((prev) =>
      prev.includes(contactId)
        ? prev.filter((id) => id !== contactId)
        : [...prev, contactId]
    );
  };

  // Get filtered contacts based on search query
  const getFilteredForwardContacts = () => {
    if (!contactSearchQuery) return forwardContacts;

    const query = contactSearchQuery.toLowerCase();
    return forwardContacts.filter(
      (contact) =>
        contact.name?.toLowerCase().includes(query) ||
        contact.display_name?.toLowerCase().includes(query) ||
        contact.phone_number?.includes(query)
    );
  };

  const handleStar = async (message) => {
    try {
      const isCurrentlyStarred = starredMessageIds.has(message.id);

      // Optimistic UI update
      setStarredMessageIds((prev) => {
        const newSet = new Set(prev);
        if (isCurrentlyStarred) {
          newSet.delete(message.id);
        } else {
          newSet.add(message.id);
        }
        return newSet;
      });

      // Call API to toggle star
      const response = await WhatsAppAPI.messages.toggleStar(message.id);
      console.log(isCurrentlyStarred ? "⭐ Message unstarred:" : "⭐ Message starred:", message.id);

      antMessage.success(isCurrentlyStarred ? "Message unstarred" : "Message starred");
      setShowMessageActions(null);
    } catch (error) {
      console.error("❌ Failed to toggle star:", error);

      // Revert optimistic update on error
      setStarredMessageIds((prev) => {
        const newSet = new Set(prev);
        if (starredMessageIds.has(message.id)) {
          newSet.delete(message.id);
        } else {
          newSet.add(message.id);
        }
        return newSet;
      });

      antMessage.error("Failed to star message");
    }
  };

  const handleDelete = (message) => {
    setMessageToDelete(message);
    setShowDeleteModal(true);
    setShowMessageActions(null);
  };

  const handleDeleteForMe = async () => {
    if (!messageToDelete) return;

    try {
      antMessage.loading("Deleting message...", 0);

      const response = await WhatsAppAPI.messages.deleteForMe(messageToDelete.id);
      console.log("🗑️ Message deleted for me:", messageToDelete.id);

      // Remove message from local state
      setLocalMessages((prev) =>
        prev.filter((msg) => msg.id !== messageToDelete.id)
      );

      antMessage.destroy();
      antMessage.success("Message deleted");
      setShowDeleteModal(false);
      setMessageToDelete(null);
    } catch (error) {
      console.error("❌ Failed to delete message:", error);
      antMessage.destroy();
      antMessage.error("Failed to delete message");
    }
  };

  const handleDeleteForEveryone = async () => {
    if (!messageToDelete) return;

    // Check if message is outbound
    if (messageToDelete.direction !== "OUTBOUND") {
      antMessage.warning("You can only delete your own messages for everyone");
      return;
    }

    // Check 48-hour limit
    const messageTime = new Date(messageToDelete.timestamp || messageToDelete.created_at).getTime();
    const currentTime = Date.now();
    const hoursDiff = (currentTime - messageTime) / (1000 * 60 * 60);

    if (hoursDiff > 48) {
      antMessage.warning("Messages can only be deleted for everyone within 48 hours");
      return;
    }

    try {
      antMessage.loading("Deleting message for everyone...", 0);

      const response = await WhatsAppAPI.messages.deleteForEveryone(messageToDelete.id);
      console.log("🗑️ Message deleted for everyone:", messageToDelete.id);

      // Replace message with "This message was deleted" placeholder
      setLocalMessages((prev) =>
        prev.map((msg) =>
          msg.id === messageToDelete.id
            ? { ...msg, deleted: true, text: "This message was deleted" }
            : msg
        )
      );

      antMessage.destroy();
      antMessage.success("Message deleted for everyone");
      setShowDeleteModal(false);
      setMessageToDelete(null);
    } catch (error) {
      console.error("❌ Failed to delete message for everyone:", error);
      antMessage.destroy();
      antMessage.error("Failed to delete message for everyone");
    }
  };

  const handleReact = (message) => {
    setMessageToReact(message);
    setShowReactionPicker(true);
    setShowMessageActions(null);
  };

  const handleAddReaction = async (emojiObject) => {
    if (!messageToReact) return;

    try {
      const emoji = emojiObject.emoji;
      console.log("🎭 Adding reaction:", emoji, "to message:", messageToReact.id);

      // Optimistic UI update
      setMessageReactions((prev) => {
        const newMap = new Map(prev);
        newMap.set(messageToReact.id, emoji);
        return newMap;
      });

      // Call API to add reaction
      const response = await WhatsAppAPI.messages.addReaction(messageToReact.id, emoji);
      console.log("🎭 Reaction added:", response);

      antMessage.success("Reaction added");
      setShowReactionPicker(false);
      setMessageToReact(null);
    } catch (error) {
      console.error("❌ Failed to add reaction:", error);

      // Revert optimistic update on error
      setMessageReactions((prev) => {
        const newMap = new Map(prev);
        newMap.delete(messageToReact.id);
        return newMap;
      });

      antMessage.error("Failed to add reaction");
    }
  };

  const handleRemoveReaction = async (message) => {
    try {
      console.log("🎭 Removing reaction from message:", message.id);

      // Optimistic UI update
      setMessageReactions((prev) => {
        const newMap = new Map(prev);
        newMap.delete(message.id);
        return newMap;
      });

      // Call API to remove reaction
      const response = await WhatsAppAPI.messages.removeReaction(message.id);
      console.log("🎭 Reaction removed:", response);

      antMessage.success("Reaction removed");
      setShowMessageActions(null);
    } catch (error) {
      console.error("❌ Failed to remove reaction:", error);
      antMessage.error("Failed to remove reaction");
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);

    if (!query.trim()) {
      setSearchResults([]);
      setCurrentSearchIndex(0);
      return;
    }

    // Search through local messages
    const results = localMessages
      .map((msg, index) => ({ msg, index }))
      .filter(({ msg }) => {
        const text =
          msg.text ||
          msg.body ||
          msg.content ||
          msg.message ||
          "";
        return text.toLowerCase().includes(query.toLowerCase());
      });

    console.log(`🔍 Search results for "${query}":`, results.length, "matches");
    setSearchResults(results);
    setCurrentSearchIndex(0);

    // Scroll to first result
    if (results.length > 0) {
      scrollToMessage(results[0].msg.id);
    }
  };

  const handleNextSearchResult = () => {
    if (searchResults.length === 0) return;

    const nextIndex = (currentSearchIndex + 1) % searchResults.length;
    setCurrentSearchIndex(nextIndex);
    scrollToMessage(searchResults[nextIndex].msg.id);
  };

  const handlePrevSearchResult = () => {
    if (searchResults.length === 0) return;

    const prevIndex =
      currentSearchIndex === 0
        ? searchResults.length - 1
        : currentSearchIndex - 1;
    setCurrentSearchIndex(prevIndex);
    scrollToMessage(searchResults[prevIndex].msg.id);
  };

  const scrollToMessage = (messageId) => {
    const element = document.getElementById(`message-${messageId}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
      // Highlight the message briefly
      element.style.backgroundColor = "rgba(37, 211, 102, 0.2)";
      setTimeout(() => {
        element.style.backgroundColor = "";
      }, 2000);
    }
  };

  const handleMediaDownload = async (media, messageId) => {
    if (!media || !media.url) {
      antMessage.error("No media URL available");
      return;
    }

    try {
      console.log("📥 Downloading media:", media);
      antMessage.loading("Downloading...", 0);

      // Fetch the media file
      const response = await fetch(media.url);
      const blob = await response.blob();

      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;

      // Set filename
      const filename = media.filename || `media-${messageId}.${getFileExtension(media.type, media.url)}`;
      link.download = filename;

      // Trigger download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Clean up
      window.URL.revokeObjectURL(url);

      antMessage.destroy();
      antMessage.success("Media downloaded successfully");
      console.log("✅ Media downloaded:", filename);
    } catch (error) {
      console.error("❌ Failed to download media:", error);
      antMessage.destroy();
      antMessage.error("Failed to download media");
    }
  };

  const getFileExtension = (mediaType, url) => {
    // Try to get extension from media type
    const typeMap = {
      image: "jpg",
      video: "mp4",
      document: "pdf",
      audio: "mp3",
    };

    if (typeMap[mediaType]) {
      return typeMap[mediaType];
    }

    // Try to get extension from URL
    const urlParts = url.split(".");
    if (urlParts.length > 1) {
      return urlParts[urlParts.length - 1].split("?")[0];
    }

    return "bin"; // fallback
  };

  const handleVoiceCall = async () => {
    try {
      console.log("🎙️ Voice call button clicked");
      console.log("📱 WhatsAppWebRTC instance:", whatsAppWebRTC);
      console.log("🔍 navigator.mediaDevices:", navigator.mediaDevices);
      console.log(
        "🔍 navigator.mediaDevices.getUserMedia:",
        navigator.mediaDevices?.getUserMedia
      );
      console.log("🔍 window.RTCPeerConnection:", window.RTCPeerConnection);

      // Check WebRTC support
      const isSupported = whatsAppWebRTC.isSupported();
      console.log("✅ WebRTC supported:", isSupported);

      if (!isSupported) {
        console.error("❌ Browser does not support WebRTC");
        antMessage.error(
          "Your browser does not support voice calling. Please use Chrome, Firefox, or Edge."
        );
        return;
      }

      antMessage.loading(`Requesting microphone access...`, 0);

      // Initialize WebRTC and create SDP offer
      const sdpSession = await whatsAppWebRTC.createOffer();

      antMessage.destroy();
      antMessage.loading(`Initiating voice call to ${contact.name}...`, 0);

      // Call WhatsApp Business Calling API with SDP
      const response = await WhatsAppAPI.calling.initiateCall(
        contact.phone_number,
        sdpSession.sdp
      );

      console.log("🤙 Voice call initiated:", response);

      // Store call ID for later operations
      whatsAppWebRTC.callId = response.data?.call_id;

      antMessage.destroy();
      antMessage.success(`Voice call connected to ${contact.name}`, 3);

      // If Meta returns SDP answer, handle it
      if (response.data?.meta_response?.session?.sdp) {
        await whatsAppWebRTC.handleAnswer(
          response.data.meta_response.session.sdp
        );
      }

      // Show call controls (you can add UI for mute, end call, etc.)
      console.log("📞 Call in progress. Call ID:", whatsAppWebRTC.callId);
    } catch (error) {
      console.error("❌ Failed to initiate voice call:", error);
      antMessage.destroy();

      if (error.message?.includes("Microphone")) {
        antMessage.error(
          "Microphone access denied. Please allow microphone access and try again."
        );
      } else if (error.response?.data?.errors?.meta_error_message) {
        antMessage.error(
          `Call failed: ${error.response.data.errors.meta_error_message}`
        );
      } else {
        antMessage.error("Failed to initiate voice call. Please try again.");
      }

      // Cleanup on error
      whatsAppWebRTC.endCall();
    }
  };

  const formatMessageTime = (timestamp) => {
    if (!timestamp) return "";

    // Handle Unix timestamp (seconds)
    let date;
    if (
      typeof timestamp === "string" &&
      !timestamp.includes("-") &&
      !isNaN(timestamp)
    ) {
      date = new Date(parseInt(timestamp) * 1000);
    } else {
      date = new Date(timestamp);
    }

    if (isNaN(date.getTime())) return "";

    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  const renderMessage = (msg) => {
    // Debug: Log message structure to identify field names
    if (!msg._logged) {
      console.log("📧 Message structure:", msg);
      console.log("📧 Message fields:", Object.keys(msg));
      console.log("📧 Message status:", msg.status, "Direction:", msg.direction);
      msg._logged = true; // Prevent repeated logging
    }

    const isSent = msg.direction === "OUTBOUND";
    const hasReply = !!msg.replyTo;

    // Normalize message status for consistent display
    const messageStatus = (msg.status || "sent").toLowerCase();

    return (
      <div id={`message-${msg.id}`} className="message-item relative" key={msg.id}>
        <MessageWrapper
          key={msg.id}
          $isSent={isSent}
          $isSelected={selectedMessages.includes(msg.id)}
        >
          {!isSent && (
            <Avatar
              size={32}
              src={contact.profile_picture_url}
              style={{
                backgroundColor: WhatsApp.green,
                marginRight: "8px",
                flexShrink: 0,
              }}
            >
              {contact.name?.charAt(0)}
            </Avatar>
          )}
          <MessageBubble
            $isSent={isSent}
            $hasReply={hasReply}
            onClick={() => setSelectedMessage(msg.id)}
            onContextMenu={(e) => handleMessageLongPress(msg, e)}
            className="relative group"
          >
            {hasReply && (
              <ReplyPreview>
                <div className="reply-author">{msg.replyTo.author}</div>
                <div className="reply-text">{msg.replyTo.text}</div>
              </ReplyPreview>
            )}

            {msg.media && (
              <MessageMedia style={{ position: "relative" }}>
                {msg.media.type === "image" && (
                  <>
                    <img src={msg.media.url} alt="Image" loading="lazy" />
                    <div
                      style={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        background: "rgba(0, 0, 0, 0.6)",
                        borderRadius: "50%",
                        width: 32,
                        height: 32,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        opacity: 0.8,
                        transition: "opacity 0.2s",
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleMediaDownload(msg.media, msg.id);
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                      onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.8")}
                      title="Download image"
                    >
                      <DownloadOutlined style={{ color: "white", fontSize: 16 }} />
                    </div>
                  </>
                )}
                {msg.media.type === "video" && (
                  <>
                    <video src={msg.media.url} controls />
                    <div
                      style={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        background: "rgba(0, 0, 0, 0.6)",
                        borderRadius: "50%",
                        width: 32,
                        height: 32,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        opacity: 0.8,
                        transition: "opacity 0.2s",
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleMediaDownload(msg.media, msg.id);
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                      onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.8")}
                      title="Download video"
                    >
                      <DownloadOutlined style={{ color: "white", fontSize: 16 }} />
                    </div>
                  </>
                )}
                {msg.media.type === "document" && (
                  <div className="document-preview" style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <FileOutlined className="doc-icon" />
                    <div className="doc-info" style={{ flex: 1 }}>
                      <div className="doc-name">{msg.media.filename}</div>
                      <div className="doc-size">{msg.media.size}</div>
                    </div>
                    <div
                      style={{
                        background: WhatsApp.green,
                        borderRadius: "50%",
                        width: 36,
                        height: 36,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        transition: "background 0.2s",
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleMediaDownload(msg.media, msg.id);
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#1db954")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = WhatsApp.green)}
                      title="Download document"
                    >
                      <DownloadOutlined style={{ color: "white", fontSize: 18 }} />
                    </div>
                  </div>
                )}
              </MessageMedia>
            )}

            {/* Message text - check multiple possible field names */}
            {(() => {
              // Try multiple field names for message content
              let messageText =
                msg.text ||
                msg.body ||
                msg.content ||
                msg.message ||
                msg.message_body;

              // If content is JSON string, try to parse it
              if (
                typeof messageText === "string" &&
                messageText.trim().startsWith("{")
              ) {
                try {
                  const parsed = JSON.parse(messageText);
                  messageText =
                    parsed.text || parsed.message || parsed.body || messageText;
                } catch (e) {
                  // Keep original if parsing fails
                }
              }

              return messageText ? (
                <MessageContent>{messageText}</MessageContent>
              ) : null;
            })()}

            {msg.reactions && msg.reactions.length > 0 && (
              <MessageReactions>
                {msg.reactions.map((r, i) => (
                  <span key={i}>{r}</span>
                ))}
              </MessageReactions>
            )}

            <MessageFooter>
              <MessageTime>
                {formatMessageTime(msg.timestamp || msg.created_at || msg.time)}
              </MessageTime>
              {/* Star indicator */}
              {starredMessageIds.has(msg.id) && (
                <StarOutlined
                  style={{
                    fontSize: 12,
                    color: "#F59E0B",
                    marginLeft: 4,
                  }}
                  title="Starred message"
                />
              )}
              {/* Reaction indicator */}
              {messageReactions.has(msg.id) && (
                <span
                  style={{
                    fontSize: 16,
                    marginLeft: 6,
                    cursor: "pointer",
                  }}
                  title="Click to change or remove reaction"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowMessageActions({ msg, target: e.currentTarget });
                  }}
                >
                  {messageReactions.get(msg.id)}
                </span>
              )}
              {isSent && (
                <MessageStatus $isRead={messageStatus === "read"}>
                  {messageStatus === "sent" && "✓"}
                  {(messageStatus === "delivered" || messageStatus === "sent") && "✓✓"}
                  {messageStatus === "read" && "✓✓"}
                  {messageStatus === "failed" && "❌"}
                </MessageStatus>
              )}
              {/* <button
              onClick={(e) => {
                e.stopPropagation(); // prevent bubble click
                setShowMessageActions(true);
              }}
              className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="gray"
                className="w-4 h-4 hover:stroke-black cursor-pointer"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button> */}
              {/* Your message content */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMessageActions({ msg, target: e.currentTarget });
                }}
                className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              >
                {/* SVG icon */}
              </button>

              {showMessageActions?.msg.id === msg.id && (
                <MessageActionsMenu
                  $top={0}
                  $right={0}
                  className="absolute z-50"
                >
                  <MessageAction onClick={() => handleReply(msg)}>
                    Reply
                  </MessageAction>
                  <MessageAction onClick={() => handleForward(msg)}>
                    Forward
                  </MessageAction>
                  <MessageAction onClick={() => handleStar(msg)}>
                    {starredMessageIds.has(msg.id) ? "Unstar" : "Star"}
                  </MessageAction>
                  <MessageAction onClick={() => handleReact(msg)}>
                    {messageReactions.has(msg.id) ? "Change Reaction" : "React"}
                  </MessageAction>
                  {messageReactions.has(msg.id) && (
                    <MessageAction onClick={() => handleRemoveReaction(msg)}>
                      Remove Reaction
                    </MessageAction>
                  )}
                  <MessageAction onClick={() => handleDelete(msg)}>
                    Delete
                  </MessageAction>
                </MessageActionsMenu>
              )}
            </MessageFooter>
          </MessageBubble>
        </MessageWrapper>
      </div>
    );
  };

  return (
    <ChatContainer $desktopMode={!onBack}>
      <ChatHeader>
        {onBack && (
          <ArrowLeftOutlined
            onClick={onBack}
            style={{ fontSize: "20px", cursor: "pointer", marginRight: "12px" }}
          />
        )}

        {/* WebSocket Connection Indicator */}
        <WebSocketIndicator $connected={isSocketConnected} title={isSocketConnected ? "Real-time connected" : "Real-time disconnected"}>
          <div className="ws-dot"></div>
          <span>{isSocketConnected ? "Live" : "Offline"}</span>
        </WebSocketIndicator>

        <ProfileClickableArea onClick={onProfileClick}>
          <Avatar
            size={40}
            src={
              contact.profile_picture_url ||
              contact.avatar_url ||
              contact.profile_pic ||
              contact.image_url
            }
            style={{ backgroundColor: WhatsApp.green }}
          >
            {(
              contact.display_name ||
              contact.profile_name ||
              contact.name
            )?.charAt(0)}
          </Avatar>
          <HeaderInfo>
            <HeaderName>
              {contact.display_name ||
                contact.profile_name ||
                contact.name ||
                contact.phone_number}
            </HeaderName>
            <HeaderStatus>
              {contact.is_typing ? (
                <span style={{ color: WhatsApp.green, fontStyle: "italic" }}>
                  typing...
                </span>
              ) : (
                <>
                  {contact.is_online && <OnlineStatusDot $isOnline={true} />}
                  <span>
                    {contact.is_online
                      ? "online"
                      : contact.last_seen || "offline"}
                  </span>
                </>
              )}
            </HeaderStatus>
          </HeaderInfo>
        </ProfileClickableArea>
        <HeaderActions>
          <SearchOutlined
            onClick={() => setSearchActive(!searchActive)}
            style={{ cursor: "pointer", color: searchActive ? WhatsApp.green : "inherit" }}
            title="Search in conversation"
          />
          <PhoneOutlined
            onClick={handleVoiceCall}
            style={{ cursor: "pointer" }}
            title="Voice Call (WhatsApp Business Calling API)"
          />
          <MoreOutlined style={{ cursor: "pointer" }} />
        </HeaderActions>
      </ChatHeader>

      {/* Search Bar */}
      {searchActive && (
        <div
          style={{
            background: "white",
            padding: "12px 16px",
            borderBottom: "1px solid #E0E0E0",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <Input
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search messages..."
            prefix={<SearchOutlined />}
            suffix={
              searchQuery && (
                <CloseOutlined
                  onClick={() => {
                    setSearchQuery("");
                    setSearchResults([]);
                    setCurrentSearchIndex(0);
                  }}
                  style={{ cursor: "pointer", color: "#999" }}
                />
              )
            }
            style={{ flex: 1 }}
          />
          {searchResults.length > 0 && (
            <>
              <span style={{ fontSize: 13, color: "#667781", whiteSpace: "nowrap" }}>
                {currentSearchIndex + 1} of {searchResults.length}
              </span>
              <div style={{ display: "flex", gap: 4 }}>
                <ActionButton
                  onClick={handlePrevSearchResult}
                  style={{ padding: "4px 8px", minHeight: "auto" }}
                  disabled={searchResults.length === 0}
                >
                  ↑
                </ActionButton>
                <ActionButton
                  onClick={handleNextSearchResult}
                  style={{ padding: "4px 8px", minHeight: "auto" }}
                  disabled={searchResults.length === 0}
                >
                  ↓
                </ActionButton>
              </div>
            </>
          )}
          <CloseOutlined
            onClick={() => {
              setSearchActive(false);
              setSearchQuery("");
              setSearchResults([]);
              setCurrentSearchIndex(0);
            }}
            style={{ cursor: "pointer", color: "#999" }}
            title="Close search"
          />
        </div>
      )}

      <ChatBackground />

      <MessagesContainer>
        <DateDivider>
          <span>Today</span>
        </DateDivider>

        {localMessages.map(renderMessage)}

        {contact.is_typing && (
          <TypingIndicator>
            <Avatar size={32} src={contact.profile_picture_url}>
              {contact.name?.charAt(0)}
            </Avatar>
            <div className="typing-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </TypingIndicator>
        )}

        <div ref={messagesEndRef} />
      </MessagesContainer>

      {replyingTo && (
        <ReplyBar>
          <div className="reply-content">
            <div className="reply-to">Replying to {replyingTo.author}</div>
            <div className="reply-message">{replyingTo.text}</div>
          </div>
          <CloseOutlined
            onClick={() => setReplyingTo(null)}
            style={{ cursor: "pointer" }}
          />
        </ReplyBar>
      )}

      <ChatFooter>
        <ActionButton onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
          <SmileOutlined />
        </ActionButton>

        <ActionButton onClick={handleShowTemplates} style={{ background: "#25D366", color: "white" }}>
          <FileTextOutlined />
        </ActionButton>

        <ActionButton onClick={handleShowQuickReplies} style={{ background: "#007acc", color: "white" }}>
          <EnterOutlined />
        </ActionButton>

        <MessageInput
          ref={inputRef}
          value={messageText}
          onChange={(e) => {
            setMessageText(e.target.value);
            onTyping?.(true);

            // Send typing indicator via WebSocket
            if (socketService.isConnected() && contact?.phone_number) {
              socketService.sendTypingStart(contact.phone_number);
            }
          }}
          onBlur={() => {
            onTyping?.(false);

            // Stop typing indicator via WebSocket
            if (socketService.isConnected() && contact?.phone_number) {
              socketService.sendTypingStop(contact.phone_number);
            }
          }}
          placeholder="Type a message"
          onKeyPress={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          rows={1}
        />

        <ActionButton onClick={() => setShowAttachMenu(!showAttachMenu)}>
          <PlusOutlined />
        </ActionButton>

        {messageText.trim() ? (
          <SendButton onClick={handleSend} style={{ width: "10%" }}>
            <SendOutlined />
          </SendButton>
        ) : (
          <ActionButton onMouseDown={startVoiceRecording}>
            <AudioOutlined />
          </ActionButton>
        )}
      </ChatFooter>

      {showEmojiPicker && (
        <EmojiPickerWrapper>
          <EmojiPicker onEmojiClick={handleEmojiClick} />
        </EmojiPickerWrapper>
      )}

      {showAttachMenu && (
        <AttachmentMenu>
          <AttachmentOption
            $color="#7F66FF"
            // onClick={() => handleFileSelect("document")}
            onClick={handleShowMediaLibrary}
          >
            <div className="icon">
              <FileOutlined />
            </div>
            <div className="label">Document</div>
          </AttachmentOption>
          <AttachmentOption $color="#FE2C55" onClick={handleShowMediaLibrary}>
            <div className="icon">
              <FileImageOutlined />
            </div>
            <div className="label">Gallery</div>
          </AttachmentOption>
          <AttachmentOption
            $color="#F33E58"
            // onClick={() => handleFileSelect("audio")}
            onClick={handleShowMediaLibrary}
          >
            <div className="icon">
              <AudioOutlined />
            </div>
            <div className="label">Audio</div>
          </AttachmentOption>
          <AttachmentOption $color="#00A5F4" onClick={handleSendLocation}>
            <div className="icon">
              <EnvironmentOutlined />
            </div>
            <div className="label">Location</div>
          </AttachmentOption>
          <AttachmentOption $color="#009DE0" onClick={handleSendContact}>
            <div className="icon">
              <ContactsOutlined />
            </div>
            <div className="label">Contact</div>
          </AttachmentOption>
          <AttachmentOption $color="#25D366" onClick={handleShowTemplates}>
            <div className="icon">
              <FileTextOutlined />
            </div>
            <div className="label">Templates</div>
          </AttachmentOption>
        </AttachmentMenu>
      )}

      {/* {showMessageActions && (
        <>
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 999,
            }}
            onClick={() => setShowMessageActions(null)}
          />
          <MessageActionsMenu $top={showMessageActions.y} $right={20}>
            <MessageAction
              onClick={() => handleReply(showMessageActions.message)}
            >
              <EnterOutlined className="icon" />
              Reply
            </MessageAction>
            <MessageAction
              onClick={() => handleForward(showMessageActions.message)}
            >
              <ShareAltOutlined className="icon" />
              Forward
            </MessageAction>
            <MessageAction
              onClick={() => handleStar(showMessageActions.message)}
            >
              <StarOutlined className="icon" />
              Star
            </MessageAction>
            <MessageAction
              onClick={() => handleDelete(showMessageActions.message)}
            >
              <DeleteOutlined className="icon" />
              Delete
            </MessageAction>
          </MessageActionsMenu>
        </>
      )} */}

      {isRecording && (
        <VoiceRecordingOverlay>
          <VoiceRecordingCard>
            <div style={{ fontSize: "18px", color: "#667781" }}>
              Recording voice message
            </div>
            <div className="recording-time">
              {formatRecordingTime(recordingTime)}
            </div>
            <div className="waveform">
              {[...Array(20)].map((_, i) => (
                <span
                  key={i}
                  style={{ height: `${Math.random() * 40 + 20}px` }}
                ></span>
              ))}
            </div>
            <div className="actions">
              <ActionButton
                onClick={cancelVoiceRecording}
                style={{ background: "#F0F2F5", width: "60px", height: "60px" }}
              >
                <CloseOutlined style={{ fontSize: "28px" }} />
              </ActionButton>
              <SendButton
                onClick={stopVoiceRecording}
                style={{ width: "60px", height: "60px" }}
              >
                <SendOutlined style={{ fontSize: "28px" }} />
              </SendButton>
            </div>
          </VoiceRecordingCard>
        </VoiceRecordingOverlay>
      )}

      {/* Template Selector Modal */}
      <Modal
        title="Select Template"
        open={showTemplateModal}
        onCancel={() => setShowTemplateModal(false)}
        footer={null}
        width={700}
        bodyStyle={{ maxHeight: "70vh", overflowY: "auto" }}
      >
        {loadingTemplates ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <Spin size="large" />
            <div style={{ marginTop: 16, color: "#667781" }}>
              Loading templates...
            </div>
          </div>
        ) : templates.length === 0 ? (
          <div
            style={{ textAlign: "center", padding: "40px", color: "#667781" }}
          >
            <FileTextOutlined
              style={{ fontSize: 48, marginBottom: 16, color: "#ccc" }}
            />
            <div>No templates available</div>
            <div style={{ fontSize: 12, marginTop: 8 }}>
              Create templates in the Templates section
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {templates.map((template, index) => (
              <div
                key={index}
                style={{
                  border: "1px solid #E0E0E0",
                  borderRadius: 8,
                  padding: 16,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  "&:hover": {
                    background: "#f5f5f5",
                    borderColor: WhatsApp.green,
                  },
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#f5f5f5";
                  e.currentTarget.style.borderColor = WhatsApp.green;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "white";
                  e.currentTarget.style.borderColor = "#E0E0E0";
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "start",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: 16,
                        marginBottom: 8,
                        color: WhatsApp.darkGray,
                      }}
                    >
                      {template.name}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: "#667781",
                        marginBottom: 8,
                        lineHeight: "1.4",
                      }}
                    >
                      {(() => {
                        // Safely get body text - check if components is an array
                        if (Array.isArray(template.components)) {
                          const bodyComponent = template.components.find(
                            (c) => c.type === "BODY"
                          );
                          return (
                            bodyComponent?.text || template.body || "No content"
                          );
                        }
                        return template.body || "No content";
                      })()}
                    </div>
                    <div style={{ display: "flex", gap: 8, fontSize: 11 }}>
                      <span
                        style={{
                          background: "#E8F5E9",
                          color: "#2E7D32",
                          padding: "2px 8px",
                          borderRadius: 4,
                        }}
                      >
                        {template.language || "en"}
                      </span>
                      <span
                        style={{
                          background: "#E3F2FD",
                          color: "#1565C0",
                          padding: "2px 8px",
                          borderRadius: 4,
                        }}
                      >
                        {template.status || template.category || "Template"}
                      </span>
                    </div>
                  </div>
                  <ActionButton
                    onClick={() => handleTemplateClick(template)}
                    style={{ marginLeft: 16, background: WhatsApp.blue }}
                  >
                    <SearchOutlined style={{ color: "white" }} />
                  </ActionButton>
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>

      {/* Template Preview Modal */}
      <Modal
        title="Template Preview"
        open={showTemplatePreview}
        onCancel={() => {
          setShowTemplatePreview(false);
          setSelectedTemplateForPreview(null);
        }}
        footer={[
          <div className="flex align-center justify-between gap-10 w-full mt-5 p-2">
            <ActionButton
              key="back"
              onClick={() => {
                setShowTemplatePreview(false);
                setShowTemplateModal(true);
              }}
              style={{
                borderRadius: 8,
                fontSize: 18,
                display: "flex",
                gap: "8px",
              }}
            >
              <ArrowLeftOutlined /> Back
            </ActionButton>
            <SendButton
              key="send"
              onClick={handleSendTemplate}
              style={{
                padding: "6px 20px",
                display: "flex",
                gap: "8px",
                height: "auto",
                borderRadius: 8,
                fontSize: 18,
              }}
            >
              <SendOutlined /> Send Template
            </SendButton>
          </div>,
        ]}
        width={600}
        bodyStyle={{ padding: 0 }}
      >
        {selectedTemplateForPreview && (
          <div style={{ background: WhatsApp.background, padding: 20 }}>
            {/* Template Info */}
            <div
              style={{
                background: "white",
                padding: 16,
                borderRadius: 8,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  fontWeight: 600,
                  fontSize: 18,
                  marginBottom: 8,
                  color: WhatsApp.darkGray,
                }}
              >
                {selectedTemplateForPreview.name}
              </div>
              <div style={{ display: "flex", gap: 8, fontSize: 12 }}>
                <span
                  style={{
                    background: "#E8F5E9",
                    color: "#2E7D32",
                    padding: "4px 12px",
                    borderRadius: 4,
                  }}
                >
                  {selectedTemplateForPreview.language || "en"}
                </span>
                <span
                  style={{
                    background: "#E3F2FD",
                    color: "#1565C0",
                    padding: "4px 12px",
                    borderRadius: 4,
                  }}
                >
                  {selectedTemplateForPreview.category || "UTILITY"}
                </span>
                <span
                  style={{
                    background: "#FFF3E0",
                    color: "#E65100",
                    padding: "4px 12px",
                    borderRadius: 4,
                  }}
                >
                  {selectedTemplateForPreview.status || "APPROVED"}
                </span>
              </div>
            </div>

            {/* Template Preview in WhatsApp Style */}
            <div
              style={{
                background: "white",
                borderRadius: 8,
                padding: 16,
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <div
                style={{
                  color: "#667781",
                  fontSize: 12,
                  marginBottom: 12,
                  textAlign: "center",
                }}
              >
                📱 Preview
              </div>

              {/* Message Bubble */}
              <div
                style={{
                  background: WhatsApp.lightGreen,
                  borderRadius: 8,
                  padding: 12,
                  maxWidth: "85%",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
                }}
              >
                {/* Header */}
                {(() => {
                  const header = getTemplateComponent(
                    selectedTemplateForPreview,
                    "HEADER"
                  );
                  if (header) {
                    if (header.format === "TEXT") {
                      return (
                        <div
                          style={{
                            fontWeight: 600,
                            fontSize: 15,
                            marginBottom: 8,
                            color: "#303030",
                          }}
                        >
                          {header.text}
                        </div>
                      );
                    } else if (header.format === "IMAGE") {
                      return (
                        <div
                          style={{
                            marginBottom: 8,
                            borderRadius: 6,
                            overflow: "hidden",
                            background: "#f0f0f0",
                            padding: 40,
                            textAlign: "center",
                          }}
                        >
                          <FileImageOutlined
                            style={{ fontSize: 48, color: "#ccc" }}
                          />
                          <div
                            style={{
                              fontSize: 12,
                              color: "#999",
                              marginTop: 8,
                            }}
                          >
                            Image Header
                          </div>
                        </div>
                      );
                    } else if (header.format === "VIDEO") {
                      return (
                        <div
                          style={{
                            marginBottom: 8,
                            borderRadius: 6,
                            overflow: "hidden",
                            background: "#f0f0f0",
                            padding: 40,
                            textAlign: "center",
                          }}
                        >
                          <VideoCameraOutlined
                            style={{ fontSize: 48, color: "#ccc" }}
                          />
                          <div
                            style={{
                              fontSize: 12,
                              color: "#999",
                              marginTop: 8,
                            }}
                          >
                            Video Header
                          </div>
                        </div>
                      );
                    } else if (header.format === "DOCUMENT") {
                      return (
                        <div
                          style={{
                            marginBottom: 8,
                            borderRadius: 6,
                            overflow: "hidden",
                            background: "#f0f0f0",
                            padding: 20,
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                          }}
                        >
                          <FileOutlined
                            style={{ fontSize: 32, color: WhatsApp.teal }}
                          />
                          <div style={{ fontSize: 12, color: "#666" }}>
                            Document Header
                          </div>
                        </div>
                      );
                    }
                  }
                  return null;
                })()}

                {/* Body */}
                {(() => {
                  const body = getTemplateComponent(
                    selectedTemplateForPreview,
                    "BODY"
                  );
                  if (body) {
                    return (
                      <div
                        style={{
                          fontSize: 14,
                          lineHeight: 1.5,
                          color: "#303030",
                          whiteSpace: "pre-wrap",
                          marginBottom: 8,
                        }}
                      >
                        {body.text}
                      </div>
                    );
                  }
                  return null;
                })()}

                {/* Footer */}
                {(() => {
                  const footer = getTemplateComponent(
                    selectedTemplateForPreview,
                    "FOOTER"
                  );
                  if (footer) {
                    return (
                      <div
                        style={{
                          fontSize: 12,
                          color: "#667781",
                          marginTop: 8,
                          fontStyle: "italic",
                        }}
                      >
                        {footer.text}
                      </div>
                    );
                  }
                  return null;
                })()}

                {/* Buttons */}
                {(() => {
                  const buttons = getTemplateComponent(
                    selectedTemplateForPreview,
                    "BUTTONS"
                  );
                  if (
                    buttons &&
                    buttons.buttons &&
                    buttons.buttons.length > 0
                  ) {
                    return (
                      <div
                        style={{
                          marginTop: 12,
                          borderTop: "1px solid rgba(0,0,0,0.1)",
                          paddingTop: 8,
                        }}
                      >
                        {buttons.buttons.map((button, idx) => (
                          <div
                            key={idx}
                            style={{
                              textAlign: "center",
                              padding: "8px 12px",
                              color: WhatsApp.blue,
                              fontWeight: 500,
                              fontSize: 14,
                              cursor: "pointer",
                              borderBottom:
                                idx < buttons.buttons.length - 1
                                  ? "1px solid rgba(0,0,0,0.05)"
                                  : "none",
                            }}
                          >
                            {button.type === "URL" && "🔗 "}
                            {button.type === "PHONE_NUMBER" && "📞 "}
                            {button.type === "QUICK_REPLY" && "↩️ "}
                            {button.text}
                          </div>
                        ))}
                      </div>
                    );
                  }
                  return null;
                })()}

                {/* Time */}
                <div
                  style={{
                    textAlign: "right",
                    fontSize: 11,
                    color: "#667781",
                    marginTop: 4,
                  }}
                >
                  {new Date().toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: false,
                  })}{" "}
                  ✓✓
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Media Library Modal */}
      <Modal
        title="Media Library"
        open={showMediaLibrary}
        onCancel={() => setShowMediaLibrary(false)}
        footer={null}
        width={800}
        bodyStyle={{ maxHeight: "70vh", overflowY: "auto" }}
      >
        {/* Filter Options */}
        <div
          style={{
            marginBottom: 16,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Radio.Group
            value={mediaFilter}
            onChange={(e) => setMediaFilter(e.target.value)}
            buttonStyle="solid"
          >
            <Radio.Button value="all">All</Radio.Button>
            <Radio.Button value="image">
              <Space>
                <FileImageOutlined style={{ color: "#4dabf7" }} />
                Images
              </Space>
            </Radio.Button>
            <Radio.Button value="video">
              <Space>
                <VideoCameraOutlined style={{ color: "#862e9c" }} />
                Videos
              </Space>
            </Radio.Button>
            <Radio.Button value="audio">
              <Space>
                <AudioOutlined />
                Audio
              </Space>
            </Radio.Button>
            <Radio.Button value="document">
              <Space>
                <FileOutlined style={{ color: "#f03e3e" }} />
                Documents
              </Space>
            </Radio.Button>
            <Radio.Button value="sticker">
              <Space>
                <PushpinOutlined style={{ color: "#e67700" }} />
                Stickers
              </Space>
            </Radio.Button>
          </Radio.Group>
        </div>

        {/* Media Grid */}
        {loadingMedia || mediaLoading ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <Spin size="large" />
            <div style={{ marginTop: 16, color: "#667781" }}>
              Loading media...
            </div>
          </div>
        ) : getFilteredMedia().length === 0 ? (
          <div
            style={{ textAlign: "center", padding: "40px", color: "#667781" }}
          >
            <FileImageOutlined
              style={{ fontSize: 48, marginBottom: 16, color: "#ccc" }}
            />
            <div>No media files available</div>
            <div style={{ fontSize: 12, marginTop: 8 }}>
              Upload media files in Media Library section
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
              gap: 12,
            }}
          >
            {getFilteredMedia().map((media, index) => (
              <div
                key={index}
                style={{
                  border: "1px solid #E0E0E0",
                  borderRadius: 8,
                  overflow: "hidden",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  background: "white",
                }}
                onClick={() => handleMediaClick(media)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = WhatsApp.green;
                  e.currentTarget.style.transform = "scale(1.02)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#E0E0E0";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                {/* Media Preview */}
                <div
                  style={{
                    height: 150,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#f5f5f5",
                    overflow: "hidden",
                  }}
                >
                  {media.type === "image" && (
                    <img
                      src={media.link}
                      alt="media"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.parentElement.innerHTML =
                          '<FileImageOutlined style="font-size: 48px; color: #ccc;" />';
                      }}
                    />
                  )}
                  {media.type === "video" && (
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                      }}
                    >
                      <VideoCameraOutlined
                        style={{ fontSize: 48, color: "#862e9c" }}
                      />
                      <div style={{ fontSize: 10, marginTop: 8 }}>VIDEO</div>
                    </div>
                  )}
                  {media.type === "audio" && (
                    <div>
                      <AudioOutlined style={{ fontSize: 48, color: "#555" }} />
                      <div style={{ fontSize: 10, marginTop: 8 }}>AUDIO</div>
                    </div>
                  )}
                  {media.type === "document" && (
                    <div>
                      <FileOutlined
                        style={{ fontSize: 48, color: WhatsApp.teal }}
                      />
                      <div style={{ fontSize: 10, marginTop: 8 }}>DOCUMENT</div>
                    </div>
                  )}
                  {media.type === "sticker" && (
                    <div>
                      <PushpinOutlined
                        style={{ fontSize: 48, color: "#e67700" }}
                      />
                      <div style={{ fontSize: 10, marginTop: 8 }}>STICKER</div>
                    </div>
                  )}
                </div>

                {/* Media Info */}
                <div style={{ padding: 8, background: "white" }}>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#667781",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {media.type?.toUpperCase()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>

      {/* Media Preview Modal */}
      <Modal
        title="Media Preview"
        open={showMediaPreview}
        onCancel={() => {
          setShowMediaPreview(false);
          setSelectedMediaForPreview(null);
        }}
        footer={[
          <ActionButton
            key="back"
            onClick={() => {
              setShowMediaPreview(false);
              setShowMediaLibrary(true);
            }}
            style={{ marginRight: 8 }}
          >
            <ArrowLeftOutlined /> Back
          </ActionButton>,
          <SendButton
            key="send"
            onClick={handleSendMediaFromLibrary}
            style={{ padding: "8px 24px", height: "auto", borderRadius: 8 }}
          >
            <SendOutlined /> Send Media
          </SendButton>,
        ]}
        width={600}
        bodyStyle={{ padding: 0 }}
      >
        {selectedMediaForPreview && (
          <div style={{ background: WhatsApp.background, padding: 20 }}>
            {/* Media Info */}
            <div
              style={{
                background: "white",
                padding: 16,
                borderRadius: 8,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  fontWeight: 600,
                  fontSize: 18,
                  marginBottom: 8,
                  color: WhatsApp.darkGray,
                }}
              >
                {selectedMediaForPreview.type?.toUpperCase()} File
              </div>
              <div style={{ display: "flex", gap: 8, fontSize: 12 }}>
                <span
                  style={{
                    background: "#E3F2FD",
                    color: "#1565C0",
                    padding: "4px 12px",
                    borderRadius: 4,
                  }}
                >
                  {selectedMediaForPreview.type}
                </span>
              </div>
            </div>

            {/* Media Preview */}
            <div
              style={{
                background: "white",
                borderRadius: 8,
                padding: 16,
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <div
                style={{
                  color: "#667781",
                  fontSize: 12,
                  marginBottom: 12,
                  textAlign: "center",
                }}
              >
                📱 Preview
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  minHeight: 200,
                }}
              >
                {selectedMediaForPreview.type === "image" && (
                  <img
                    src={selectedMediaForPreview.link}
                    alt="preview"
                    style={{
                      maxWidth: "100%",
                      maxHeight: 400,
                      borderRadius: 8,
                    }}
                  />
                )}
                {selectedMediaForPreview.type === "video" && (
                  <video
                    src={selectedMediaForPreview.link}
                    controls
                    style={{
                      maxWidth: "100%",
                      maxHeight: 400,
                      borderRadius: 8,
                    }}
                  />
                )}
                {selectedMediaForPreview.type === "audio" && (
                  <div style={{ width: "100%" }}>
                    <audio
                      src={selectedMediaForPreview.link}
                      controls
                      style={{ width: "100%" }}
                    />
                  </div>
                )}
                {selectedMediaForPreview.type === "document" && (
                  <div style={{ textAlign: "center", padding: 40 }}>
                    <FileOutlined
                      style={{ fontSize: 64, color: WhatsApp.teal }}
                    />
                    <div
                      style={{ marginTop: 16, fontSize: 14, color: "#667781" }}
                    >
                      Document File
                    </div>
                  </div>
                )}
                {selectedMediaForPreview.type === "sticker" && (
                  <div style={{ textAlign: "center", padding: 40 }}>
                    <PushpinOutlined
                      style={{ fontSize: 64, color: "#e67700" }}
                    />
                    <div
                      style={{ marginTop: 16, fontSize: 14, color: "#667781" }}
                    >
                      Sticker File
                    </div>
                  </div>
                )}
              </div>

              {/* URL Display */}
              <div
                style={{
                  marginTop: 16,
                  padding: 12,
                  background: "#f5f5f5",
                  borderRadius: 6,
                }}
              >
                <div
                  style={{ fontSize: 11, color: "#667781", marginBottom: 4 }}
                >
                  Media URL:
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: "#303030",
                    wordBreak: "break-all",
                  }}
                >
                  {selectedMediaForPreview.link}
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Quick Reply Selector Modal */}
      <Modal
        title="Select Quick Reply"
        open={showQuickReplyModal}
        onCancel={() => setShowQuickReplyModal(false)}
        footer={null}
        width={600}
        bodyStyle={{ maxHeight: "70vh", overflowY: "auto" }}
      >
        {loadingQuickReplies ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <Spin size="large" />
            <div style={{ marginTop: 16, color: "#667781" }}>
              Loading quick replies...
            </div>
          </div>
        ) : quickReplies.length === 0 ? (
          <div
            style={{ textAlign: "center", padding: "40px", color: "#667781" }}
          >
            <EnterOutlined
              style={{ fontSize: 48, marginBottom: 16, color: "#ccc" }}
            />
            <div>No quick replies available</div>
            <div style={{ fontSize: 12, marginTop: 8 }}>
              Create quick replies in the Quick Replies section
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {quickReplies.map((quickReply, index) => (
              <div
                key={index}
                style={{
                  border: "1px solid #E0E0E0",
                  borderRadius: 8,
                  padding: 16,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  background: "white",
                }}
                onClick={() => handleSendQuickReply(quickReply)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#f5f5f5";
                  e.currentTarget.style.borderColor = "#007acc";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "white";
                  e.currentTarget.style.borderColor = "#E0E0E0";
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "start",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: 16,
                        marginBottom: 8,
                        color: "#007acc",
                      }}
                    >
                      /{quickReply.shortcut || quickReply.name || quickReply.title}
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        color: "#303030",
                        marginBottom: 8,
                        lineHeight: "1.4",
                      }}
                    >
                      {quickReply.message || quickReply.content || quickReply.text}
                    </div>
                    <div style={{ display: "flex", gap: 8, fontSize: 11 }}>
                      <span
                        style={{
                          background: "#E3F2FD",
                          color: "#1565C0",
                          padding: "2px 8px",
                          borderRadius: 4,
                        }}
                      >
                        Quick Reply
                      </span>
                    </div>
                  </div>
                  <ActionButton
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSendQuickReply(quickReply);
                    }}
                    style={{ marginLeft: 16, background: "#007acc" }}
                  >
                    <SendOutlined style={{ color: "white" }} />
                  </ActionButton>
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>

      {/* Forward Message Modal */}
      <Modal
        title="Forward Message"
        open={showForwardModal}
        onCancel={() => {
          setShowForwardModal(false);
          setSelectedForwardContacts([]);
          setMessageToForward(null);
          setContactSearchQuery("");
        }}
        footer={[
          <ActionButton
            key="cancel"
            onClick={() => {
              setShowForwardModal(false);
              setSelectedForwardContacts([]);
              setMessageToForward(null);
              setContactSearchQuery("");
            }}
            style={{ marginRight: 8 }}
          >
            Cancel
          </ActionButton>,
          <SendButton
            key="forward"
            onClick={handleSendForward}
            disabled={selectedForwardContacts.length === 0}
            style={{
              padding: "8px 24px",
              height: "auto",
              borderRadius: 8,
              opacity: selectedForwardContacts.length === 0 ? 0.5 : 1,
            }}
          >
            <ShareAltOutlined /> Forward ({selectedForwardContacts.length})
          </SendButton>,
        ]}
        width={600}
        bodyStyle={{ maxHeight: "70vh", overflowY: "auto" }}
      >
        {/* Search Input */}
        <div style={{ marginBottom: 16 }}>
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search contacts..."
            value={contactSearchQuery}
            onChange={(e) => setContactSearchQuery(e.target.value)}
            style={{ borderRadius: 8 }}
          />
        </div>

        {/* Selected Contacts Counter */}
        {selectedForwardContacts.length > 0 && (
          <div
            style={{
              marginBottom: 16,
              padding: "8px 12px",
              background: "rgba(37, 211, 102, 0.1)",
              border: "1px solid rgba(37, 211, 102, 0.3)",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <CheckOutlined style={{ color: WhatsApp.green }} />
            <span style={{ color: "#303030", fontSize: 14 }}>
              {selectedForwardContacts.length} contact(s) selected
            </span>
          </div>
        )}

        {/* Contacts List */}
        {loadingContacts ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <Spin size="large" />
            <div style={{ marginTop: 16, color: "#667781" }}>
              Loading contacts...
            </div>
          </div>
        ) : getFilteredForwardContacts().length === 0 ? (
          <div
            style={{ textAlign: "center", padding: "40px", color: "#667781" }}
          >
            <ContactsOutlined
              style={{ fontSize: 48, marginBottom: 16, color: "#ccc" }}
            />
            <div>
              {contactSearchQuery ? "No matching contacts" : "No contacts available"}
            </div>
            <div style={{ fontSize: 12, marginTop: 8 }}>
              {contactSearchQuery
                ? "Try a different search term"
                : "Add contacts to forward messages"}
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {getFilteredForwardContacts().map((contact) => (
              <div
                key={contact.id}
                style={{
                  border: `2px solid ${
                    selectedForwardContacts.includes(contact.id)
                      ? WhatsApp.green
                      : "#E0E0E0"
                  }`,
                  borderRadius: 8,
                  padding: 12,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  background: selectedForwardContacts.includes(contact.id)
                    ? "rgba(37, 211, 102, 0.05)"
                    : "white",
                }}
                onClick={() => toggleContactSelection(contact.id)}
                onMouseEnter={(e) => {
                  if (!selectedForwardContacts.includes(contact.id)) {
                    e.currentTarget.style.background = "#f5f5f5";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!selectedForwardContacts.includes(contact.id)) {
                    e.currentTarget.style.background = "white";
                  }
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  {/* Avatar */}
                  <Avatar
                    size={48}
                    src={contact.profile_picture_url || contact.avatar_url}
                    style={{
                      backgroundColor: WhatsApp.green,
                      flexShrink: 0,
                    }}
                  >
                    {(contact.name || contact.display_name)?.charAt(0)}
                  </Avatar>

                  {/* Contact Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: 15,
                        color: "#303030",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {contact.name || contact.display_name || "Unknown"}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: "#667781",
                        marginTop: 2,
                      }}
                    >
                      {contact.phone_number}
                    </div>
                  </div>

                  {/* Selection Checkbox */}
                  <div
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      border: `2px solid ${
                        selectedForwardContacts.includes(contact.id)
                          ? WhatsApp.green
                          : "#D1D5DB"
                      }`,
                      background: selectedForwardContacts.includes(contact.id)
                        ? WhatsApp.green
                        : "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.2s",
                    }}
                  >
                    {selectedForwardContacts.includes(contact.id) && (
                      <CheckOutlined
                        style={{ fontSize: 14, color: "white" }}
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>

      {/* Delete Message Confirmation Modal */}
      <Modal
        title="Delete Message"
        open={showDeleteModal}
        onCancel={() => {
          setShowDeleteModal(false);
          setMessageToDelete(null);
        }}
        footer={null}
        width={460}
        centered
      >
        <div style={{ padding: "8px 0" }}>
          {/* Message Preview */}
          {messageToDelete && (
            <div
              style={{
                background: "#F7F8FA",
                padding: 12,
                borderRadius: 8,
                marginBottom: 20,
                border: "1px solid #E9EDEF",
              }}
            >
              <div style={{ fontSize: 13, color: "#667781", marginBottom: 4 }}>
                Message:
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: "#303030",
                  fontStyle: messageToDelete.deleted ? "italic" : "normal",
                }}
              >
                {messageToDelete.text ||
                  messageToDelete.body ||
                  messageToDelete.content ||
                  messageToDelete.message ||
                  "(Media message)"}
              </div>
            </div>
          )}

          {/* Warning Info */}
          <div
            style={{
              background: "rgba(37, 211, 102, 0.08)",
              padding: 12,
              borderRadius: 8,
              marginBottom: 20,
              border: "1px solid rgba(37, 211, 102, 0.2)",
            }}
          >
            <div
              style={{
                fontSize: 13,
                color: "#303030",
                lineHeight: 1.5,
              }}
            >
              <strong>Delete for Me:</strong> Removes the message from your chat
              only
              <br />
              <strong>Delete for Everyone:</strong> Removes the message for all
              participants (available for your messages within 48 hours)
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {/* Delete for Me Button */}
            <ActionButton
              onClick={handleDeleteForMe}
              style={{
                width: "100%",
                justifyContent: "center",
                border: "1px solid #E0E0E0",
              }}
            >
              <DeleteOutlined />
              Delete for Me
            </ActionButton>

            {/* Delete for Everyone Button */}
            {messageToDelete?.direction === "OUTBOUND" && (
              <ActionButton
                onClick={handleDeleteForEveryone}
                style={{
                  width: "100%",
                  justifyContent: "center",
                  border: "1px solid #FF4444",
                  color: "#FF4444",
                }}
              >
                <DeleteOutlined />
                Delete for Everyone
              </ActionButton>
            )}

            {/* Cancel Button */}
            <ActionButton
              onClick={() => {
                setShowDeleteModal(false);
                setMessageToDelete(null);
              }}
              style={{
                width: "100%",
                justifyContent: "center",
                background: "white",
                border: "1px solid #E0E0E0",
              }}
            >
              Cancel
            </ActionButton>
          </div>
        </div>
      </Modal>

      {/* Reaction Picker Modal */}
      <Modal
        title="React to Message"
        open={showReactionPicker}
        onCancel={() => {
          setShowReactionPicker(false);
          setMessageToReact(null);
        }}
        footer={null}
        width={400}
        centered
        bodyStyle={{ padding: "16px" }}
      >
        <div style={{ textAlign: "center" }}>
          {messageToReact && (
            <div
              style={{
                background: "#F7F8FA",
                padding: 12,
                borderRadius: 8,
                marginBottom: 16,
                border: "1px solid #E9EDEF",
              }}
            >
              <div style={{ fontSize: 13, color: "#667781", marginBottom: 4 }}>
                Message:
              </div>
              <div style={{ fontSize: 14, color: "#303030" }}>
                {messageToReact.text ||
                  messageToReact.body ||
                  messageToReact.content ||
                  messageToReact.message ||
                  "(Media message)"}
              </div>
            </div>
          )}

          <div style={{ fontSize: 14, color: "#667781", marginBottom: 12 }}>
            Choose a reaction:
          </div>

          <EmojiPicker
            onEmojiClick={handleAddReaction}
            width="100%"
            height={350}
            searchDisabled={false}
            skinTonesDisabled={false}
            previewConfig={{ showPreview: false }}
          />
        </div>
      </Modal>
    </ChatContainer>
  );
}
