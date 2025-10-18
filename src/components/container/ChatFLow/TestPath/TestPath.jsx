import React, { useState, useEffect, useRef } from "react";
import {
  Button,
  Input,
  Typography,
  Space,
  Card,
  Spin,
  Avatar,
  Flex,
  Badge,
  Tooltip,
  Divider,
} from "antd";
import {
  SendOutlined,
  UndoOutlined,
  RobotOutlined,
  UserOutlined,
  PlayCircleOutlined,
  FileTextOutlined,
  PictureOutlined,
  SoundOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import { BsFillSendFill } from "react-icons/bs";
const { Text, Title } = Typography;

const Chatbot = ({ edges, nodes, onClose, name }) => {
  console.log(nodes, "nodes");
  const initialNode =
    nodes?.find((n) => n.type === "startButtonNode") || nodes?.[0];
  const [currentNodeId, setCurrentNodeId] = useState(initialNode?.id || null);
  const [messages, setMessages] = useState([
    {
      text: initialNode?.data?.content || "👋 Hello! How can I help you today?",
      sender: "bot",
      contentType: initialNode?.type || "text",
      options: initialNode?.data?.options || [],
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      altText: initialNode?.data?.altText || "",
    },
  ]);
  const [userInput, setUserInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatContainerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const findNode = (nodeId) => nodes?.find((node) => node.id === nodeId);

  const getContentDetails = (node) => {
    if (!node || !node.data) return { contentType: "text", content: "" };

    const { type, data } = node;
    switch (type) {
      case "imageNode":
        return {
          contentType: "image",
          content: data.imageUrl || "",
          altText: data.altText || "Image",
        };
      case "videoNode":
        return {
          contentType: "video",
          content: data.videoUrl || "",
          altText: data.altText || "Video",
        };
      case "audioNode":
        return {
          contentType: "audio",
          content: data.audioUrl || "",
          altText: data.altText || "Audio",
        };
      case "documentNode":
        return {
          contentType: "document",
          content: data.docUrl || "",
          altText: data.altText || "Document",
        };
      default:
        return {
          contentType: "text",
          content: data.content || "",
          altText: data.altText || "",
        };
    }
  };

  const handleOptionClick = (option, index) => {
    const sourceHandle = `option-${index}`;
    const edge =
      edges?.find(
        (e) => e.source === currentNodeId && e.sourceHandle === sourceHandle
      ) || edges?.find((e) => e.source === currentNodeId && !e.sourceHandle);

    if (edge) {
      const nextNode = findNode(edge.target);
      if (nextNode) {
        const { contentType, content, altText } = getContentDetails(nextNode);
        setIsTyping(true);
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            {
              text: option,
              sender: "user",
              contentType: "text",
              timestamp: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),
            },
            {
              text: content,
              sender: "bot",
              contentType,
              altText,
              options: nextNode.data?.options || nextNode.options || [],
              timestamp: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),
            },
          ]);
          setCurrentNodeId(nextNode.id);
          setIsTyping(false);
        }, 1000);
      }
    }
  };

  const handleTextInput = () => {
    if (!userInput.trim()) return;

    const edgesFromCurrent =
      edges?.filter((e) => e.source === currentNodeId) || [];
    const edge =
      edgesFromCurrent.find(
        (e) =>
          e.sourceHandle &&
          userInput
            .toLowerCase()
            .includes(e.sourceHandle.replace("option-", "").toLowerCase())
      ) || edgesFromCurrent.find((e) => !e.sourceHandle);

    setMessages((prev) => [
      ...prev,
      {
        text: userInput,
        sender: "user",
        contentType: "text",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);

    if (edge) {
      const nextNode = findNode(edge.target);
      if (nextNode) {
        const { contentType, content, altText } = getContentDetails(nextNode);
        setIsTyping(true);
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            {
              text: content,
              sender: "bot",
              contentType,
              altText,
              options: nextNode.data?.options || nextNode.options || [],
              timestamp: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),
            },
          ]);
          setCurrentNodeId(nextNode.id);
          setIsTyping(false);
        }, 1000);
      }
    } else {
      setIsTyping(true);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            text: "🤔 I'm not sure I understand. Could you please try again or select one of the options below?",
            sender: "bot",
            contentType: "text",
            options:
              findNode(currentNodeId)?.data?.options ||
              findNode(currentNodeId)?.options ||
              [],
            timestamp: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
          },
        ]);
        setIsTyping(false);
      }, 1000);
    }
    setUserInput("");
  };

  const handleReset = () => {
    const startNode =
      nodes?.find((n) => n.type === "startButtonNode") || nodes?.[0];
    const { contentType, content, altText } = getContentDetails(startNode);
    setCurrentNodeId(startNode?.id || null);
    setMessages([
      {
        text: content || "👋 Hello! How can I help you today?",
        sender: "bot",
        contentType,
        altText,
        options: startNode?.data?.options || [],
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
  };

  const getMediaIcon = (contentType) => {
    switch (contentType) {
      case "image":
        return <PictureOutlined className="text-blue-500" />;
      case "video":
        return <PlayCircleOutlined className="text-red-500" />;
      case "audio":
        return <SoundOutlined className="text-green-500" />;
      case "document":
        return <FileTextOutlined className="text-orange-500" />;
      default:
        return null;
    }
  };

  const renderContent = (message) => {
    switch (message.contentType) {
      case "image":
        return (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              {getMediaIcon(message.contentType)}
              <Text type="secondary">Image</Text>
            </div>
            <img
              src={message.text}
              alt={message.altText || "Chatbot image"}
              className="max-w-full rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => window.open(message.text, "_blank")}
            />
          </div>
        );
      case "video":
        return (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              {getMediaIcon(message.contentType)}
              <Text type="secondary">Video</Text>
            </div>
            <video controls className="max-w-full rounded-lg shadow-sm">
              <source src={message.text} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        );
      case "audio":
        return (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              {getMediaIcon(message.contentType)}
              <Text type="secondary">Audio</Text>
            </div>
            <audio controls className="w-full">
              <source src={message.text} type="audio/mp3" />
              Your browser does not support the audio element.
            </audio>
          </div>
        );
      case "document":
        return (
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            {getMediaIcon(message.contentType)}
            <a
              href={message.text}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 font-medium flex-1"
            >
              {message.altText || "📄 View Document"}
            </a>
          </div>
        );
      default:
        return (
          <Text className="text-gray-800 leading-relaxed break-words">
            {message.text}
          </Text>
        );
    }
  };

  return (
    <div className=" w-full min-w-[480px] max-w-[480px] h-[580px] min-h-[580px] max-h-[600px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col">
      {/* Header - Fixed */}
      <div className="flex-shrink-0 bg-gradient-to-r from-green-900 via-green-800 to-green-900 p-2 rounded-t-2xl">
        <Flex justify="space-between" align="center">
          <Flex align="center" gap={12}>
            <Badge dot status="success" offset={[-2, 2]}>
              <Avatar
                icon={<RobotOutlined />}
                className="bg-teal-700 text-gray-100 shadow-md"
                size={40}
              />
            </Badge>
            <div>
              <Title level={4} className="!text-white !mb-0 font-semibold">
                {name || "Smart Bot"}
              </Title>
              <Text className="text-indigo-100 text-sm">Ready to assist!</Text>
            </div>
          </Flex>
          {onClose && (
            <Tooltip title="Close chat" placement="left">
              <Button
                type="text"
                icon={<CloseOutlined />}
                onClick={onClose}
                className="!text-white hover:!bg-white/20 !border-0"
                size="large"
                shape="circle"
              />
            </Tooltip>
          )}
        </Flex>
      </div>

      {/* Chat Messages - Scrollable */}
      <div
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 animated-background thin-chat-scrollbar"
        style={{ minHeight: 0 }}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex gap-3 animate-in slide-in-from-bottom-2 fade-in duration-500 ${
              msg.sender === "user" ? "flex-row-reverse" : "flex-row"
            }`}
          >
            <Avatar
              size={32}
              icon={msg.sender === "bot" ? <RobotOutlined /> : <UserOutlined />}
              className={`flex-shrink-0 shadow-md ${
                msg.sender === "bot"
                  ? "bg-gradient-to-r from-green-800 to-green-900"
                  : "bg-gradient-to-r from-gray-700 to-gray-800"
              }`}
            />
            <div
              className={`flex flex-col max-w-[75%] ${
                msg.sender === "user" ? "items-end" : "items-start"
              }`}
            >
              <Card
                size="small"
                className={`shadow-lg border-0 backdrop-blur-sm transition-all duration-300 hover:shadow-xl ${
                  msg.sender === "bot"
                    ? "bg-white/90 border-l-4 border-l-green-900"
                    : "bg-gradient-to-r from-emerald-50 to-teal-50 border-r-4 border-r-gray-700"
                }`}
                bodyStyle={{ padding: "16px" }}
              >
                {renderContent(msg)}
              </Card>
              <Text className="text-xs text-gray-400 mt-2 px-2 font-medium">
                {msg.timestamp}
              </Text>
              {msg.options && msg.options.length > 0 && (
                <div className="mt-4 w-full space-y-3">
                  <Divider className="!my-2 !border-indigo-200">
                    <Text className="text-xs text-green-900 font-semibold bg-green-50 px-2 py-1 rounded-full">
                      ⚡ Quick Actions
                    </Text>
                  </Divider>
                  <div className="grid gap-2">
                    {msg.options.map((option, idx) => (
                      <Button
                        key={option}
                        onClick={() => handleOptionClick(option, idx)}
                        className="w-full text-left justify-start hover:shadow-lg transition-all duration-300 border-green-900 hover:border-green-400 hover:bg-green-50 rounded-xl"
                        size="middle"
                      >
                        <span className="text-green-500 mr-2">💬</span>
                        <span className="font-medium">{option}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Enhanced Typing Indicator */}
        {isTyping && (
          <div className="flex gap-3 animate-in slide-in-from-bottom-2 fade-in duration-300">
            <Avatar
              size={32}
              icon={<RobotOutlined />}
              className="bg-gradient-to-r from-green-800 to-green-900 shadow-md"
            />
            <Card
              size="small"
              className="bg-white/90 shadow-lg border-0 border-l-4 border-l-green-700 backdrop-blur-sm"
              bodyStyle={{ padding: "12px 16px" }}
            >
              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-green-700 rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-green-800 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-green-900 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                </div>
                <Text className="text-green-800 text-sm font-medium">
                  Bot is thinking...
                </Text>
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Input Area - Fixed */}
      <div className="flex-shrink-0 p-3 bg-gradient-to-r from-gray-50 to-slate-100 border-t border-gray-200 rounded-b-2xl">
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <Input
              ref={inputRef}
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Type your message here..."
              onPressEnter={handleTextInput}
              className="!h-10 !resize-none border-gray-600 focus:!border-green-900 rounded-xl text-base px-3 shadow-sm"
            />
          </div>
          <Space size={8}>
            <Button
              type="primary"
              icon={<BsFillSendFill />}
              onClick={handleTextInput}
              disabled={!userInput.trim()}
              className="!bg-gradient-to-br !from-green-900 !to-green-700 hover:!from-green-700 hover:!to-green-700 !border-0 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 !h-10 !w-10"
            />

            <Button
              icon={<UndoOutlined />}
              onClick={handleReset}
              className="border-gray-300 hover:border-orange-400 hover:text-orange-600 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 !h-10 !w-12"
            />
          </Space>
        </div>
        <div className="flex justify-between items-center mt-2">
          <Text className="text-xs text-gray-500">💡 Press Enter to send</Text>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
