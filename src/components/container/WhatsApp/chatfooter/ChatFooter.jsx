import React, { useState, useEffect } from "react";
import { SendOutlined } from "@ant-design/icons";
import EmojiPicker from "emoji-picker-react";
import {
  FaVideo,
  FaFileAlt,
  FaUserFriends,
  FaReply,
  FaMusic,
  FaSmile,
  FaTimes,
  FaImage,
  FaCheck,
} from "react-icons/fa";
import { RiShareForwardFill } from "react-icons/ri";
import { IoSend } from "react-icons/io5";
import { MdError } from "react-icons/md";
import { MdPermMedia, MdDevices } from "react-icons/md";
import { TbMessageChatbotFilled } from "react-icons/tb";
import { LuLayoutTemplate } from "react-icons/lu";
import { AiOutlinePlus, AiOutlineClose } from "react-icons/ai";
import { CloseOutlined, SearchOutlined } from "@ant-design/icons";
import {
  Row,
  Col,
  Typography,
  Space,
  Flex,
  Popover,
  Button,
  Tooltip,
  Modal as AntdModal,
  List,
  Spin,
  Dropdown,
  Menu,
  Avatar,
} from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import {
  StyledInput,
  StyledLoginButton,
  FlipContainer,
  FlipInner,
  FlipFront,
  FlipBack,
  IconWrapper,
  QuickReplyButton,
  FlipItem,
  ToggleButton,
  TemplateButton,
} from "../../../common/styles/GlobalStyles";
import { useDispatch, useSelector } from "react-redux";
import {
  startGetWhatsAppMsgList,
  startGetWhatsAppSendMsg,
  startGetWhatsAppSendTemplate,
  startGetWhatsAppTemplates,
} from "../../../../actions/whatsApp/chat";
import { startGetMedia } from "../../../../actions/MediaUploading/MediaUploading";
import View from "../../Template/list/View";
import RenderMediaItem from "../rendermediaitem/RenderMediaItem";
import ContactSelection from "../contactselection/ContactSelection";
import { startGetReplyListOnly } from "../../../../actions/QuickReplay/QuickReplay";
import ReplyMessage from "../replymessage/ReplyMessage";

const ChatFooter = ({
  replyMessage,
  isForward,
  updateForwardState,
  updateReplyMessage,
  isExpired,
  contact,
  selectedMsg,
}) => {
  const dispatch = useDispatch();
  const handleCancelReply = () => {
    updateForwardState(false);
    updateReplyMessage(null);
  };
  const [inputText, setInputText] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [caption, setCaption] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [templateModal, setTemplateModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [flipped, setFlipped] = useState(false);
  const [open, setOpen] = useState(false);
  const [mediaModal, setMediaModal] = useState(false);
  const [mediaType, setMediaType] = useState("");
  const [selectedMedia, setSelectedMedia] = useState("");
  const [playingVideo, setPlayingVideo] = useState(null);
  const [playingAudio, setPlayingAudio] = useState(null);

  const handleEmojiSelect = (emojiObject) => {
    setInputText(inputText + emojiObject.emoji);
  };

  useEffect(() => {
    dispatch(startGetWhatsAppTemplates());
  }, []);

  useEffect(() => {
    dispatch(startGetReplyListOnly());
  }, []);

  useEffect(() => {
    if (mediaModal) {
      dispatch(startGetMedia({ type: mediaType }));
    }
  }, [mediaModal]);

  const getTemplates = useSelector((state) => {
    return state.chatSlice?.whatsAppTemplates || [];
  });

  const templateSendLoad = useSelector((state) => {
    return state.chatSlice?.sendTemplateLoad || false;
  });

  const sendMsgLoding = useSelector((state) => {
    return state.chatSlice?.addMsgLoad || false;
  });

  const imageList = useSelector((state) => {
    return state.MediaUploading?.getListMedia || [];
  });

  const imageListLoading = useSelector((state) => {
    return state.MediaUploading?.getListLoad || false;
  });

  const replyList = useSelector((state) => {
    return state.QuickReplay?.getListOnly || [];
  });

  const replyLoad = useSelector((state) => {
    return state.QuickReplay?.getListOnlyLoad || false;
  });

  const handleTemplateClick = () => {
    setTemplateModal(true);
  };

  const onClose = () => {
    setTemplateModal(false);
    setSelectedTemplate(null);
    setFlipped(false);
  };

  const handleSendTemplate = () => {
    // Build components array based on template structure
    const components = [];

    // Handle HEADER component with media or text parameters
    const headerComponent = selectedTemplate?.components?.find(c => c.type === "HEADER");
    if (headerComponent) {
      if (headerComponent.format === "TEXT" && headerComponent.text && Object.keys(headerInputs).length > 0) {
        // Text header with variables
        const headerParams = Object.entries(headerInputs).map(([key, value]) => ({
          type: "text",
          text: value || ""
        }));
        if (headerParams.length > 0) {
          components.push({
            type: "header",
            parameters: headerParams
          });
        }
      } else if (["IMAGE", "VIDEO", "DOCUMENT"].includes(headerComponent.format)) {
        // Media header - would need media ID from user (not implemented in current UI)
        // Skip for now as UI doesn't support media header parameter input
      }
    }

    // Handle BODY component with text parameters
    const bodyComponent = selectedTemplate?.components?.find(c => c.type === "BODY");
    if (bodyComponent && bodyComponent.text && Object.keys(inputs).length > 0) {
      const bodyParams = Object.entries(inputs).map(([key, value]) => ({
        type: "text",
        text: value || ""
      }));
      if (bodyParams.length > 0) {
        components.push({
          type: "body",
          parameters: bodyParams
        });
      }
    }

    // Build language code in WhatsApp format (e.g., en_US, en, es_MX)
    let languageCode = selectedTemplate?.language;
    if (languageCode && !languageCode.includes('_')) {
      // If language is just 'en', keep it as is
      languageCode = languageCode.toLowerCase();
    }

    const formData = {
      messaging_product: "whatsapp",
      to: contact?.phone_number,
      type: "template",
      template: {
        name: selectedTemplate?.name,
        language: {
          code: languageCode || "en",
        },
        components: components
      },
      conversation_type: "marketing" // Default to marketing, can be utility or authentication
    };

    console.log("📤 Sending template:", formData);
    dispatch(startGetWhatsAppSendTemplate(formData)).then((result) => {
      if (result.meta.requestStatus === "fulfilled") {
        console.log("✅ Template sent successfully");
        //dispatch(startGetWhatsAppMsgList({ msgFrom: contact.phone_number }));
        onClose();
        setSelectedTemplate(null);
        setInputs({});
        setHeaderInputs({});
      } else if (result.meta.requestStatus === "rejected") {
        console.error("❌ Failed to send template:", result.error || result.payload);
      }
    });
  };

  // this is for preview the template for without dynamic variable

  const [inputs, setInputs] = useState({});
  const [headerInputs, setHeaderInputs] = useState({});

  const filterTemplate = (name) =>
    getTemplates?.data?.filter((template) => template?.name === name) || [];

  const templateButtons = selectedTemplate?.components?.find((e) => {
    return e.type == "BUTTONS";
  });
  const headerContent = selectedTemplate?.components?.find((e) => {
    return e.type == "HEADER";
  });
  const bodyContent = selectedTemplate?.components?.find((e) => {
    return e.type == "BODY";
  });
  const footerContent = selectedTemplate?.components?.find((e) => {
    return e.type == "FOOTER";
  });

  useEffect(() => {
    const extractPlaceholders = (template) => {
      const placeholderRegex = /\{\{(\d+)\}\}/g;
      const matches = [...new Set(template?.matchAll(placeholderRegex))];
      const uniquePlaceholders = {};
      matches.forEach((match) => {
        const placeholder = match[0];
        const placeholderId = match[1];
        uniquePlaceholders[placeholderId] = "";
      });
      setInputs(uniquePlaceholders);
    };

    extractPlaceholders(bodyContent?.text);
  }, [bodyContent]);

  useEffect(() => {
    const extractPlaceholders = (template) => {
      const placeholderRegex = /\{\{(\d+)\}\}/g;
      const matches = [...new Set(template?.matchAll(placeholderRegex))];
      const uniquePlaceholders = {};
      matches.forEach((match) => {
        const placeholder = match[0];
        const placeholderId = match[1];
        uniquePlaceholders[placeholderId] = "";
      });
      setHeaderInputs(uniquePlaceholders);
    };

    extractPlaceholders(headerContent?.text);
  }, [headerContent]);

  const handleMediaSelect = (type) => {
    setMediaType(type);
    setMediaModal(true);
    setOpen(false);
    setShowMediaLibrary(false);
    setSelectedMedia(null);
  };

  const mediaOnClose = () => {
    setMediaModal(false);
    setShowMediaLibrary(false);
    setSelectedMedia(null);
  };

  const handleFileUpload = () => {
    document.getElementById("fileInput").click();
  };

  const [showMediaLibrary, setShowMediaLibrary] = useState(false);

  const handleSendMedia = () => {
    // ✅ ADDED: Get window status for billing
    const windowStatus = checkConversationWindow();

    let formData;
    if (mediaType === "image") {
      const imageFormData = {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: contact?.phone_number,
        type: "image",
        image: {
          id: selectedMedia?.mediaId,
        },
        conversation_type: windowStatus.conversationType // ✅ ADDED for billing
      };
      formData = imageFormData;
    } else if (mediaType === "audio") {
      const audioFormData = {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: contact?.phone_number,
        type: "audio",
        audio: {
          id: selectedMedia?.mediaId,
        },
        conversation_type: windowStatus.conversationType // ✅ ADDED for billing
      };
      formData = audioFormData;
    } else if (mediaType === "video") {
      const videoFormData = {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: contact?.phone_number,
        type: "video",
        video: {
          // "caption": "<VIDEO_CAPTION_TEXT>",
          id: selectedMedia?.mediaId,
        },
        conversation_type: windowStatus.conversationType // ✅ ADDED for billing
      };
      formData = videoFormData;
    } else if (mediaType === "document") {
      const documentFormData = {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: contact?.phone_number,
        type: "document",
        document: {
          id: selectedMedia?.mediaId,
          // "caption": "Test",
          // "filename": "test.pdf"
        },
        conversation_type: windowStatus.conversationType // ✅ ADDED for billing
      };
      formData = documentFormData;
    } else if (mediaType === "sticker") {
      const stickerFormData = {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: contact?.phone_number,
        type: "sticker",
        sticker: {
          id: selectedMedia?.mediaId,
        },
        conversation_type: windowStatus.conversationType // ✅ ADDED for billing
      };
      formData = stickerFormData;
    } else {
      console.log("No media Selected to send");
    }

    console.log("📤 Sending media with billing:", formData);
    dispatch(startGetWhatsAppSendMsg(formData)).then((result) => {
      if (result.meta.requestStatus === "fulfilled") {
        dispatch(startGetWhatsAppMsgList({ msgFrom: contact.phone_number }));
        mediaOnClose();
        setSelectedMedia(null);
      }
    });
  };

  const [contactOpen, setContactOpen] = useState(false);
  const [forwardContact, setForwardContact] = useState({});

  const onContactClose = () => {
    setContactOpen(false);
    setForwardContact({});
  };

  const handleForwardClick = () => {
    setContactOpen(true);
  };

  const handleForwardSend = () => {
    // ✅ ADDED: Get window status for billing (using forwardContact)
    const windowStatus = checkConversationWindow();

    const textMsgFormat = {
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: forwardContact?.phone_number,
      type: "text",
      text: {
        preview_url: false,
        body: JSON.parse(selectedMsg[0]?.msgTypeData)?.body,
      },
      conversation_type: windowStatus.conversationType // ✅ ADDED for billing
    };
    console.log("📤 Forwarding message with billing:", textMsgFormat);
    dispatch(startGetWhatsAppSendMsg(textMsgFormat)).then((result) => {
      if (result.meta.requestStatus === "fulfilled") {
        setInputText("");
        onContactClose();
        setIsForWard(false);
      }
    });
  };

  //this is for searchTerm
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedContact, setSelectedContact] = useState([]);

  const updateContacts = (contactData) => {
    setSelectedContact(contactData);
    setForwardContact(contactData);
  };

  //this is for reply actions
  const [replyVisible, setReplyVisible] = useState(false);
  const [selectedReply, setSelectedReply] = useState(null);
  const [replyId, setReplyId] = useState(null);

  const handleReplySelect = (reply) => {
    setSelectedReply(reply?.id === selectedReply?.id ? null : reply);
  };

  const [inputValue, setInputValue] = useState("");

  const handleSendReply = () => {
    if (selectedReply) {
      // ✅ ADDED: Get window status for billing
      const windowStatus = checkConversationWindow();

      const textMsgFormat = {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: contact.phone_number,
        type: "text",
        text: {
          preview_url: false,
          body: `${selectedReply?.reply}`,
        },
        conversation_type: windowStatus.conversationType // ✅ ADDED for billing
      };
      console.log("📤 Sending quick reply with billing:", textMsgFormat);
      dispatch(startGetWhatsAppSendMsg(textMsgFormat)).then((result) => {
        if (result.meta.requestStatus === "fulfilled") {
          setSelectedReply(null);
          setReplyVisible(false);
          dispatch(startGetWhatsAppMsgList({ msgFrom: contact.phone_number }));
        }
      });
    }
  };

  const replyActions = () => (
    <Menu
      style={{
        padding: 10,
        width: 200,
        borderRadius: 0,
        maxHeight: 250,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          flexGrow: 1,
          overflowY: "auto",
          maxHeight: 200,
        }}
        className="thin-scrollbar"
      >
        {replyList?.map((item, index) => (
          <Menu.Item
            key={index}
            style={{
              padding: "6px 12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              backgroundColor:
                replyId?.id === item?.id
                  ? "#e6f7ff"
                  : selectedReply?.id === item.id
                  ? "#e6f7ff"
                  : "transparent",
              cursor: "pointer",
              borderBottom: "1px solid #f1f3f5",
            }}
            onClick={() => handleReplySelect(item)}
            onMouseEnter={() => setReplyId(item)}
            onMouseLeave={() => setReplyId(null)}
          >
            <span style={{ flexGrow: 1 }}>{item?.reply}</span>
          </Menu.Item>
        ))}
      </div>
      <div style={{ textAlign: "end", paddingTop: 8 }}>
        {sendMsgLoding ? (
          <Spin
            indicator={<LoadingOutlined style={{ color: "#2d654d" }} spin />}
            size="small"
          />
        ) : (
          <FaReply
            size={20}
            style={{
              transform: "rotate(180deg)",
              color: selectedReply ? "#2d654d" : "#ccc",
              marginTop: 10,
              cursor: selectedReply ? "pointer" : "not-allowed",
              pointerEvents: selectedReply ? "auto" : "none",
            }}
            onClick={handleSendReply}
          />
        )}
      </div>
    </Menu>
  );

  // ========== 24-HOUR WINDOW BILLING HELPER ==========
  // Helper function to check conversation window and determine billing type
  const checkConversationWindow = () => {
    // Get last message timestamp from contact object
    const lastMessageTime = contact?.last_message_at || contact?.last_message_timestamp || contact?.lastMessageAt;

    if (!lastMessageTime) {
      // No previous messages - can send freely (user just contacted us)
      return {
        isExpired: false,
        canSendRegular: true,
        conversationType: "service", // FREE - user-initiated
        hoursRemaining: 24,
        requiresTemplate: false
      };
    }

    const now = new Date();
    const lastMessage = new Date(lastMessageTime);
    const hoursSinceLastMessage = (now - lastMessage) / (1000 * 60 * 60);
    const hoursRemaining = Math.max(0, 24 - hoursSinceLastMessage);

    if (hoursSinceLastMessage > 24) {
      // Window EXPIRED - must use template (charged)
      return {
        isExpired: true,
        canSendRegular: false,
        conversationType: "utility", // CHARGED - outside window
        hoursRemaining: 0,
        requiresTemplate: true,
        billingWarning: "⚠️ 24-hour window expired. Template message will incur charges."
      };
    } else {
      // Window ACTIVE - can send free messages
      return {
        isExpired: false,
        canSendRegular: true,
        conversationType: "service", // FREE - within window
        hoursRemaining: hoursRemaining,
        requiresTemplate: false
      };
    }
  };

  //this is for send normal message and reply for individual message
  const handleSendMessage = () => {
    if (selectedFiles.length > 0 && caption.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text:
          selectedFiles.map((file) => file.name).join(", ") + `\n  ${caption}`,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        status: "sent",
      };
      setMessages([...messages, newMessage]);
      setSelectedFiles([]);
      setCaption("");
    } else if (inputText) {
      if (replyMessage) {
        // ✅ ADDED: Get window status for billing
        const windowStatus = checkConversationWindow();

        const replyTextFormat = {
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to: contact?.phone_number,
          context: {
            message_id: replyMessage?.msgId,
          },
          type: "text",
          text: {
            preview_url: false,
            body: `${inputText}`,
          },
          conversation_type: windowStatus.conversationType // ✅ ADDED for billing
        };
        console.log("📤 Sending reply with billing:", replyTextFormat);
        dispatch(startGetWhatsAppSendMsg(replyTextFormat)).then((result) => {
          if (result.meta.requestStatus === "fulfilled") {
            setInputText("");
            setReplyMessage(null);
          }
        });
      } else if (!replyMessage) {
        // ✅ ADDED: Check 24-hour window before sending
        const windowStatus = checkConversationWindow();

        if (windowStatus.requiresTemplate) {
          // ✅ ADDED: Block regular messages, show template requirement
          AntdModal.warning({
            title: '24-Hour Window Expired',
            content: (
              <div>
                <p>This conversation window has expired. You must use a pre-approved template to continue.</p>
                <p style={{ color: '#ff4d4f', fontWeight: 'bold', marginTop: 12 }}>
                  {windowStatus.billingWarning}
                </p>
              </div>
            ),
            okText: 'Use Template',
            onOk: () => {
              setTemplateModal(true); // Open template modal
            }
          });
          return; // ✅ STOP regular message send
        }

        // ✅ ADDED: Include conversation_type for billing
        const textMsgFormat = {
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to: contact.phone_number,
          type: "text",
          text: {
            preview_url: false,
            body: `${inputText}`,
          },
          conversation_type: windowStatus.conversationType // ✅ ADDED: service (free) or utility (charged)
        };

        console.log("📤 Sending message with billing:", textMsgFormat);
        dispatch(startGetWhatsAppSendMsg(textMsgFormat)).then((result) => {
          if (result.meta.requestStatus === "fulfilled") {
            setInputText("");
          }
        });
      }
    }
  };

  const docOrImageCheckFunc = (selectTemplate) => {
    const hasHeaderWithDocOrImage = selectTemplate?.components?.some(
      (comp) =>
        comp.type?.toLowerCase() === "header" &&
        ["DOCUMENT", "IMAGE"].includes(comp.format?.toUpperCase())
    );
    return hasHeaderWithDocOrImage;
  };

  return (
    <>
      <div style={{ background: "red", color: "white", padding: "10px", fontWeight: "bold" }}>
        TEST: ChatFooter is rendering. isForward={isForward ? "TRUE" : "FALSE"}
      </div>
      <div
        className={`reply-container ${replyMessage ? "open" : "closed"}`}
        style={{ transition: "height 0.3s ease-in-out" }}
      >
        {replyMessage && (
          <ReplyMessage msgData={replyMessage} contact={contact} />
        )}
        <CloseOutlined
          style={{ cursor: "pointer", fontSize: 18 }}
          onClick={handleCancelReply}
        />
      </div>
      {isForward ? (
        <>
          <div
            style={{
              width: "100%",
              backgroundColor: "#F0F2F5",
              border: "none",
              padding: "10px",
              outline: "none",
              boxShadow: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <FaTimes
                style={{
                  cursor: "pointer",
                  fontSize: "18px",
                  color: "#333",
                }}
                onClick={() => {
                  //setIsForWard(false);
                  updateForwardState(false);
                  setSelectedMsg([]);
                }}
              />
              <span style={{ fontSize: "16px", color: "#333" }}>
                {selectedMsg?.length} Selected
              </span>
            </div>
            {selectedMsg?.length > 0 && (
              <>
                <RiShareForwardFill
                  style={{
                    fontSize: "1.8rem",
                    color: "#868e96",
                    cursor: "pointer",
                  }}
                  onClick={handleForwardClick}
                />
              </>
            )}
          </div>
        </>
      ) : (
        <>
          <Flex
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 10,
              gap: 10,
            }}
          >
            <Popover
              trigger="click"
              open={open}
              onOpenChange={(visible) => setOpen(visible)}
              content={
                <Space direction="vertical" style={{ textAlign: "center" }}>
                  <IconWrapper onClick={() => handleMediaSelect("image")}>
                    <FaImage size={18} color="#1890ff" />
                    <span style={{ fontSize: "12px" }}>Images</span>
                  </IconWrapper>
                  <IconWrapper onClick={() => handleMediaSelect("audio")}>
                    <FaMusic size={18} color="#722ed1" />
                    <span style={{ fontSize: "12px" }}>Audio</span>
                  </IconWrapper>
                  <IconWrapper onClick={() => handleMediaSelect("video")}>
                    <FaVideo size={18} color="#ff4d4f" />
                    <span style={{ fontSize: "12px" }}>Videos</span>
                  </IconWrapper>
                  <IconWrapper onClick={() => handleMediaSelect("document")}>
                    <FaFileAlt size={18} color="#52c41a" />
                    <span style={{ fontSize: "12px" }}>Files</span>
                  </IconWrapper>
                  <IconWrapper onClick={() => handleMediaSelect("sticker")}>
                    <FaSmile size={18} color="#eb2f96" />
                    <span style={{ fontSize: "12px" }}>Stickers</span>
                  </IconWrapper>
                  <IconWrapper onClick={() => handleMediaSelect("contacts")}>
                    <FaUserFriends size={18} color="#faad14" />
                    <span style={{ fontSize: "12px" }}>Contacts</span>
                  </IconWrapper>
                </Space>
              }
            >
              <Tooltip title="Attach">
                <ToggleButton
                  open={open}
                  onClick={() => setOpen(!open)}
                  disabled={isExpired}
                >
                  {open ? (
                    <AiOutlineClose size={24} color="white" />
                  ) : (
                    <AiOutlinePlus size={24} color="white" />
                  )}
                </ToggleButton>
              </Tooltip>
            </Popover>
            <Space>
              <Tooltip
                title={
                  isExpired
                    ? "Please send the template first"
                    : "Select Template"
                }
              >
                <TemplateButton
                  icon={<LuLayoutTemplate size={18} />}
                  onClick={handleTemplateClick}
                  isExpired={isExpired}
                />
              </Tooltip>

              <Tooltip title="Quick Reply">
                <Dropdown
                  overlay={replyActions}
                  trigger={["click"]}
                  placement="bottomRight"
                  visible={replyVisible}
                  onVisibleChange={(flag) => setReplyVisible(flag)}
                  style={{ zIndex: 1000 }}
                  arrow={{ pointAtCenter: true }}
                >
                  <QuickReplyButton
                    icon={<FaReply size={18} />}
                    style={{
                      height: "30px",
                      fontSize: "12px",
                      marginTop: "2px",
                    }}
                    disabled={(!!inputText && !contact) || isExpired}
                  ></QuickReplyButton>
                </Dropdown>
              </Tooltip>
            </Space>
            <AntdModal
        open={mediaModal}
        title={
          <Space
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <StyledLoginButton
              type="primary"
              icon={<MdPermMedia />}
              onClick={() => setShowMediaLibrary(true)}
              style={{ height: "30px", fontSize: "12px" }}
            >
              From Media Library
            </StyledLoginButton>
            <StyledLoginButton
              type="default"
              icon={<MdDevices />}
              onClick={handleFileUpload}
              disabled
              style={{ height: "30px", fontSize: "12px" }}
            >
              From Devices
            </StyledLoginButton>
          </Space>
        }
        onCancel={mediaOnClose}
        centered
        width={400}
        bodyStyle={{
          padding: "20px",
          borderRadius: "8px",
          maxHeight: "300px",
          overflow: "auto",
        }}
        style={{ zIndex: 10001 }}
        footer={[
          showMediaLibrary ? (
            <StyledLoginButton
              type="primary"
              block
              size="large"
              style={{
                fontWeight: "bold",
                borderRadius: "6px",
                marginTop: "10px",
              }}
              icon={<SendOutlined />}
              onClick={handleSendMedia}
              disabled={!selectedMedia || !contact}
              loading={sendMsgLoding}
            >
              Send {mediaType}
            </StyledLoginButton>
          ) : null,
        ]}
      >
        <input type="file" id="fileInput" style={{ display: "none" }} />
        {showMediaLibrary && (
          <div
            style={{
              marginTop: "20px",
              display: "grid",
              gridTemplateColumns:
                mediaType === "audio"
                  ? "1fr"
                  : mediaType === "document" || mediaType === "video"
                  ? "repeat(2, 1fr)"
                  : "repeat(3, 1fr)",
              gap: "10px",
              height: "100%",
            }}
          >
            {imageList?.mediaList?.map((media, index) => (
              <RenderMediaItem
                key={index}
                media={media}
                index={index}
                selectedMedia={selectedMedia}
                setSelectedMedia={setSelectedMedia}
                playingVideo={playingVideo}
                setPlayingVideo={setPlayingVideo}
                playingAudio={playingAudio}
                setPlayingAudio={setPlayingAudio}
              />
            ))}
          </div>
        )}
      </AntdModal>
            <StyledInput
              disabled={!contact || isExpired}
              placeholder="Type a message"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              style={{ width: "80%", border: "none" }}
              size="small"
              prefix={
                <Popover
                  placement="left"
                  content={
                    <EmojiPicker
                      onEmojiClick={handleEmojiSelect}
                      style={{
                        width: "100%",
                        overflow: "auto",
                        marginRight: "10px",
                      }}
                    />
                  }
                  trigger="click"
                  visible={showEmojiPicker}
                  onVisibleChange={() => setShowEmojiPicker(!showEmojiPicker)}
                >
                  <TbMessageChatbotFilled
                    style={{
                      color: isExpired ? "#ccc" : "#000",
                      fontSize: "20px",
                      borderRadius: "50%",
                      margin: "5px",
                      cursor: isExpired ? "not-allowed" : "pointer",
                      pointerEvents: isExpired ? "none" : "auto",
                    }}
                  />
                </Popover>
              }
            />
            {sendMsgLoding ? (
              <Spin
                indicator={
                  <LoadingOutlined style={{ color: "#2d654d" }} spin />
                }
                size="large"
              />
            ) : contact ? (
              <SendOutlined
                style={{
                  cursor: inputText.length === 0 ? "not-allowed" : "pointer",
                  color: inputText.length === 0 ? "#ccc" : "#2d654d",
                  pointerEvents: inputText.length === 0 ? "none" : "auto",
                }}
                onClick={inputText.length > 0 ? handleSendMessage : undefined}
              />
            ) : (
              <MdError />
            )}
          </Flex>
        </>
      )}

      <AntdModal
        // title={
        //   flipped ? (
        //     <>
        //       <StyledLoginButton
        //         style={{ width: "20%" }}
        //         onClick={() => setFlipped(false)}
        //       >
        //         Back
        //       </StyledLoginButton>
        //     </>
        //   ) : (
        //     <>
        //       <Row
        //         justify="space-between"
        //         align="middle"
        //         style={{ marginBottom: "10px" }}
        //       >
        //         <Col>
        //           <Typography.Title
        //             level={5}
        //             style={{
        //               fontWeight: "bold",
        //               textAlign: "center",
        //             }}
        //           >
        //             {flipped
        //               ? "Preview the template and Send."
        //               : "Choose a template from the list below to proceed."}
        //           </Typography.Title>
        //           <Typography.Text
        //             type="warning"
        //             style={{
        //               fontSize: "12px",
        //               display: "block",
        //               textAlign: "center",
        //             }}
        //           >
        //             🚨 Warning: To maintain a healthy messaging ecosystem on
        //             WhatsApp, limit marketing template messages to no more than
        //             two per day.
        //           </Typography.Text>
        //         </Col>
        //       </Row>
        //     </>
        //   )
        // }
        open={templateModal}
        closable={false}
        centered
        width={600}
        bodyStyle={{
          padding: "30px",
          borderRadius: "8px",
          maxHight: "400px",
          overflow: "auto",
          overflowY: "scroll",
          overflowX: "hidden",
        }}
        footer={[
          flipped ? (
            <>
              <Button
                key="send"
                type="primary"
                block
                size="large"
                style={{
                  fontWeight: "bold",
                  borderRadius: "6px",
                  marginTop: "10px",
                }}
                loading={templateSendLoad}
                onClick={handleSendTemplate}
                disabled={
                  !contact || !selectedTemplate
                }
              >
                Send Template
              </Button>
            </>
          ) : null,
        ]}
        title={
          flipped ? (
            <Row
              justify="space-between"
              align="middle"
              style={{ padding: "5px" }}
            >
              <Col>
                <StyledLoginButton onClick={() => setFlipped(false)}>
                  Back
                </StyledLoginButton>
              </Col>
              <Col flex="auto" style={{ textAlign: "center" }}>
                <Typography.Title
                  level={5}
                  style={{ margin: 0, fontWeight: "bold" }}
                >
                  Preview the template and Send.
                </Typography.Title>
              </Col>
              <Col>
                <Avatar
                  size={43}
                  style={{ backgroundColor: "#fafafa", cursor: "pointer" }}
                  icon={<CloseOutlined style={{ color: "#23523d" }} />}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#d3d3d3")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#fafafa")
                  }
                  onClick={onClose}
                />
              </Col>
            </Row>
          ) : (
            <Row
              justify="space-between"
              align="middle"
              style={{ padding: "5px" }}
            >
              <Col span={22}>
                <Typography.Title
                  level={5}
                  style={{
                    fontWeight: "500",
                    marginBottom: 5,
                    textAlign: "center",
                    color: "#868e96",
                    fontSize: "14px",
                  }}
                >
                  Choose a template from the list below to proceed.
                </Typography.Title>
                <Typography.Text
                  type="warning"
                  style={{
                    fontSize: "12px",
                    display: "block",
                    textAlign: "center",
                  }}
                >
                  🚨 Warning: To maintain a healthy messaging ecosystem on
                  WhatsApp, limit marketing template messages to no more than
                  two per day.
                </Typography.Text>
              </Col>
              <Col>
                <Avatar
                  size={43}
                  style={{ backgroundColor: "#fafafa", cursor: "pointer" }}
                  icon={<CloseOutlined style={{ color: "#23523d" }} />}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#d3d3d3")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#fafafa")
                  }
                  onClick={onClose}
                />
              </Col>
            </Row>
          )
        }
      >
        {/* <FlipContainer>
          <FlipInner flipped={flipped}>
            <FlipFront onClick={() => setFlipped(true)}>
              <List
                dataSource={getTemplates?.data}
                renderItem={(template) => (
                  <FlipItem
                    onClick={() => {
                      setSelectedTemplate(template);
                      setFlipped(true);
                    }}
                  >
                    <LuLayoutTemplate
                      size={20}
                      style={{
                        marginRight: "10px",
                        color: "#1890ff",
                      }}
                    />
                    <Typography.Text
                      style={{ fontSize: "16px", fontWeight: "500" }}
                    >
                      {template.name}
                    </Typography.Text>
                    {selectedTemplate?.name === template?.name && (
                      <FaCheck
                        style={{
                          marginLeft: "10px",
                          color: "#1890ff",
                        }}
                      />
                    )}
                  </FlipItem>
                )}
              />
            </FlipFront>

            <FlipBack onClick={() => setFlipped(false)}>
              {selectedTemplate ? (
                <View data={filterTemplate(selectedTemplate.name)[0]} />
              ) : (
                <Typography.Text>No template selected</Typography.Text>
              )}
            </FlipBack>
          </FlipInner>
        </FlipContainer> */}
        <FlipContainer>
          <FlipInner flipped={flipped}>
            <FlipFront className="thin-chat-scrollbar">
              <List
                style={{ width: "100%" }}
                dataSource={getTemplates?.data}
                renderItem={(template) => (
                  <FlipItem
                    onClick={() => {
                      setSelectedTemplate(template);
                      setFlipped(true);
                    }}
                  >
                    <LuLayoutTemplate
                      size={20}
                      style={{
                        marginRight: "10px",
                        color: "#1890ff",
                      }}
                    />
                    <Typography.Text
                      style={{ fontSize: "16px", fontWeight: "500" }}
                    >
                      {template.name}
                    </Typography.Text>
                    {selectedTemplate?.name === template?.name && (
                      <FaCheck
                        style={{
                          marginLeft: "10px",
                          color: "#1890ff",
                        }}
                      />
                    )}
                  </FlipItem>
                )}
              />
            </FlipFront>

            <FlipBack>
              {selectedTemplate ? (
                <View data={filterTemplate(selectedTemplate.name)[0]} />
              ) : (
                <Typography.Text>No template selected</Typography.Text>
              )}
            </FlipBack>
          </FlipInner>
        </FlipContainer>
      </AntdModal>
      <AntdModal
        title={
          <>
            <Row
              justify="space-between"
              align="middle"
              style={{
                width: "100%",
                padding: 15,
                backgroundColor: "#087f5b",
                marginBottom: 5,
              }}
            >
              <CloseOutlined
                style={{ fontSize: "18px", cursor: "pointer", color: "#fff" }}
                onClick={onContactClose}
              />
              <Typography.Title
                level={4}
                style={{
                  fontWeight: "500",
                  margin: 0,
                  color: "#fff",
                  fontSize: "18px",
                }}
              >
                Forward message to
              </Typography.Title>
            </Row>
            <Row style={{ borderBottom: "1px solid lightgray", padding: 5 }}>
              <Col span={24}>
                <StyledInput
                  size="small"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search"
                  prefix={
                    <SearchOutlined
                      style={{
                        color: "#8696a0",
                        marginLeft: "10px",
                        marginRight: "20px",
                      }}
                    />
                  }
                  style={{
                    width: "100%",
                    backgroundColor: "#F0F2F5",
                    borderRadius: "20px",
                    border: "none",
                    padding: "6px 12px",
                    outline: "none",
                    boxShadow: "none",
                    marginBottom: 5,
                  }}
                />
              </Col>
            </Row>
          </>
        }
        open={contactOpen}
        onCancel={onContactClose}
        centered
        width={400}
        footer={
          // selectedContact?.length > 0 ||
          Object.keys(forwardContact).length > 0 && (
            <>
              <Row gutter={[0, 10]} style={{ padding: 10 }}>
                {/* <Col span={20}>
                        {selectedContact?.map((contact, index) => {
                          return (
                            <span style={{ color: "#087f5b", fontWeight: "bold" }}>
                              {index > 0 && ", "}
                              {contact?.displayName
                                ? contact?.displayName
                                : contact?.name
                                ? contact?.name
                                : contact?.phone_number}
                            </span>
                          );
                        })}
                      </Col> */}
                <Col>
                  <span style={{ color: "#087f5b", fontWeight: "bold" }}>
                    {/* {index > 0 && ", "} */}
                    {forwardContact?.displayName
                      ? forwardContact?.displayName
                      : forwardContact?.name
                      ? forwardContact?.name
                      : forwardContact?.phone_number}
                  </span>
                </Col>
                <Col span={4}>
                  <StyledLoginButton
                    type="primary"
                    shape="circle"
                    size="small"
                    icon={
                      sendMsgLoding ? (
                        <>
                          <Spin
                            indicator={
                              <LoadingOutlined style={{ color: "#fff" }} spin />
                            }
                            size="large"
                          />
                        </>
                      ) : (
                        <>
                          <IoSend
                            style={{
                              fontSize: "1rem",
                              color: "#fff",
                              cursor: "pointer",
                            }}
                          />
                        </>
                      )
                    }
                    onClick={handleForwardSend}
                    style={{
                      height: "30px",
                      fontSize: "12px",
                      marginTop: "2px",
                      padding: "20px",
                    }}
                  ></StyledLoginButton>
                </Col>
              </Row>
            </>
          )
        }
        closable={false}
      >
        <Row
          className="thin-scrollbar"
          style={{
            maxHeight: "60vh",
            overflowY: "auto",
            overflowX: "hidden",
            color: "#fff",
            padding: 5,
          }}
        >
          <Col span={24}>
            <ContactSelection
              searchTerm={searchTerm}
              updateContacts={updateContacts}
              selectedMsg={selectedMsg}
              contactOpen={contactOpen}
            />
          </Col>
        </Row>
      </AntdModal>
      {/* REMOVED: Debug spam - {console.log(selectedTemplate, "this is Templateeeee")} */}
    </>
  );
};

export default ChatFooter;
