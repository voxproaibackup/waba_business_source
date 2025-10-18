import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Layout,
  Avatar,
  Input,
  Select,
  DatePicker,
  Typography,
  Badge,
  Card,
  Button,
} from "antd";
import {
  SearchOutlined,
  UserOutlined,
  RobotOutlined,
  DownloadOutlined,
  MessageOutlined,
  FilterOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);
const { Content } = Layout;
const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;
const dummyChats = [
  {
    id: "1",
    sender: "user",
    message: "Hello, I need help with my account. 😊",
    timestamp: dayjs().subtract(1, "hour").toISOString(),
    status: "read",
    type: "text",
    reactions: ["👍", "❤️"],
    edited: false,
  },
  {
    id: "2",
    sender: "agent",
    message: "Sure, I can assist you. What seems to be the issue? 🤔",
    timestamp: dayjs().subtract(50, "minute").toISOString(),
    status: "read",
    type: "text",
    reactions: [],
    edited: false,
  },
  {
    id: "3",
    sender: "user",
    message: "I can't log in. It says invalid credentials. 😕",
    timestamp: dayjs().subtract(45, "minute").toISOString(),
    status: "read",
    type: "text",
    reactions: [],
    edited: false,
  },
  {
    id: "4",
    sender: "agent",
    message:
      "Please try resetting your password using the 'Forgot Password' link. 🔑",
    timestamp: dayjs().subtract(30, "minute").toISOString(),
    status: "read",
    type: "text",
    reactions: [],
    edited: false,
  },
  {
    id: "5",
    sender: "user",
    message: "Thanks, that worked perfectly! 🎉",
    timestamp: dayjs().subtract(25, "minute").toISOString(),
    status: "delivered",
    type: "text",
    reactions: ["✅"],
    edited: false,
  },
  {
    id: "6",
    sender: "agent",
    message: "Glad we could help! Anything else? 😄",
    timestamp: dayjs().subtract(20, "minute").toISOString(),
    status: "sent",
    type: "text",
    reactions: [],
    edited: false,
  },
];
const ChatHistoryViewer = ({ selectedContact, selectedAgent }) => {
  const [chatHistory] = useState(dummyChats);
  const [dateRange, setDateRange] = useState([]);
  const [timeFilter, setTimeFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const chatContainerRef = useRef(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const filteredChatHistory = useMemo(() => {
    let filtered = [...chatHistory];
    if (searchQuery) {
      filtered = filtered.filter((msg) =>
        msg.message.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (dateRange.length === 2) {
      const [start, end] = dateRange;
      filtered = filtered.filter((msg) => {
        const msgDate = dayjs(msg.timestamp);
        return (
          msgDate.isAfter(start.startOf("day")) &&
          msgDate.isBefore(end.endOf("day"))
        );
      });
    }
    if (timeFilter !== "all") {
      const now = dayjs();
      filtered = filtered.filter((msg) => {
        const msgDate = dayjs(msg.timestamp);
        switch (timeFilter) {
          case "today":
            return msgDate.isSame(now, "day");
          case "week":
            return msgDate.isAfter(now.subtract(7, "day"));
          case "month":
            return msgDate.isAfter(now.subtract(30, "day"));
          case "year":
            return msgDate.isAfter(now.subtract(1, "year"));
          default:
            return true;
        }
      });
    }
    return filtered.sort((a, b) => dayjs(a.timestamp) - dayjs(b.timestamp));
  }, [chatHistory, dateRange, timeFilter, searchQuery]);

  const handleDownloadChat = () => {
    const chatText = filteredChatHistory
      .map(
        (msg) =>
          `[${dayjs(msg.timestamp).format("YYYY-MM-DD HH:mm")}] ${
            msg.sender === "user" ? selectedContact.name : "Agent"
          }: ${msg.message}${
            msg.reactions.length > 0
              ? ` (Reactions: ${msg.reactions.join(", ")})`
              : ""
          }${msg.edited ? " (edited)" : ""}`
      )
      .join("\n");
    const blob = new Blob([chatText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `chat_history_${selectedContact.name}_${dayjs().format(
      "YYYYMMDD"
    )}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  return (
    <Content className="bg-white overflow-hidden flex-1">
      <div className="flex flex-col h-full">
        {selectedContact ? (
          <>
            {/* Professional Chat Header */}
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar
                      size={48}
                      src={selectedContact?.avatar}
                      className="border-2 border-gray-200"
                      icon={<UserOutlined />}
                    />
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                      selectedContact?.status === "active" ? "bg-green-500" : "bg-gray-400"
                    }`}></div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {selectedContact?.name}
                    </h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span>{selectedContact?.phone}</span>
                      <span>•</span>
                      <span>{selectedContact?.email}</span>
                    </div>
                    <span className="text-xs text-gray-500">
                      {selectedContact?.status === "active"
                        ? "Active now"
                        : `Last active: ${dayjs(selectedContact?.lastActive).format("MMM D, YYYY")}`}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="text-sm text-gray-600 mr-4">
                    <span className="font-medium">{filteredChatHistory.length}</span> messages
                    {dateRange.length === 2 && (
                      <span className="ml-2 text-gray-500">
                        • {dateRange[0].format("MMM D")} - {dateRange[1].format("MMM D")}
                      </span>
                    )}
                  </div>
                  <Button
                    icon={<FilterOutlined />}
                    onClick={toggleFilters}
                    className="border-gray-300 text-gray-700 hover:border-green-500 hover:text-green-600"
                    title={showFilters ? "Hide Filters" : "Show Filters"}
                  >
                    {showFilters ? "Hide" : "Show"} Filters
                  </Button>
                  <Button
                    icon={<DownloadOutlined />}
                    onClick={handleDownloadChat}
                    className="border-gray-300 text-gray-700 hover:border-green-500 hover:text-green-600"
                    title="Download Chat History"
                  >
                    Export
                  </Button>
                </div>
              </div>
              
              {/* Professional Filters */}
              {showFilters && (
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Search Messages</label>
                      <Input
                        prefix={<SearchOutlined />}
                        placeholder="Search messages..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Date Range</label>
                      <RangePicker
                        value={dateRange}
                        onChange={setDateRange}
                        className="w-full rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Time Filter</label>
                      <Select
                        value={timeFilter}
                        onChange={setTimeFilter}
                        className="w-full"
                      >
                        <Option value="all">All Time</Option>
                        <Option value="today">Today</Option>
                        <Option value="week">This Week</Option>
                        <Option value="month">This Month</Option>
                      </Select>
                    </div>
                  </div>
                </div>
              )}
            </div>
            {/* Professional Chat Messages Area */}
            <div
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto p-4 bg-gray-50 thin-chat-scrollbar"
            >
              {filteredChatHistory.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                    <MessageOutlined className="text-2xl text-gray-500" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No messages found
                  </h3>
                  <p className="text-sm text-gray-600">
                    Try adjusting your search or filter criteria
                  </p>
                </div>
              ) : (
                filteredChatHistory.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex items-end gap-2 mb-4 ${
                      msg.sender === "agent" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {/* User Avatar */}
                    {msg.sender === "user" && (
                      <div className="shrink-0">
                        <Avatar
                          size={36}
                          icon={<UserOutlined />}
                          className="bg-blue-900 text-blue-100 ring-2 ring-blue-300 shadow"
                          style={{
                            border: "2px solid #fff",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                          }}
                        />
                      </div>
                    )}

                    {/* Message Container */}
                    <div
                      className={`group max-w-[80%] ${
                        msg.sender === "agent"
                          ? "order-2 text-right"
                          : "text-left"
                      }`}
                    >
                      {/* Message Bubble */}
                      <Card
                        size="small"
                        className={`relative px-4  rounded-2xl shadow-md border-0 transition-transform duration-300 transform group-hover:scale-[1.01] ${
                          msg.sender === "agent"
                            ? "bg-gradient-to-br from-indigo-700 to-blue-700  text-gray-800 rounded-br-none"
                            : "bg-white text-gray-800 rounded-bl-none"
                        }`}
                      >
                        <div className="whitespace-pre-wrap break-words text-sm leading-relaxed">
                          <Text
                            className={` ${
                              msg.sender === "agent"
                                ? "  text-gray-100"
                                : " text-gray-900"
                            }`}
                          >
                            {msg.message}
                          </Text>
                          {msg.edited && (
                            <Text className="text-xs italic text-gray-500 ml-1">
                              (edited)
                            </Text>
                          )}
                        </div>
                      </Card>

                      {/* Reactions */}
                      {msg.reactions.length > 0 && (
                        <div className="flex gap-2 mt-1">
                          {msg.reactions.map((reaction, i) => (
                            <span
                              key={i}
                              className="h-6 px-2 text-xs bg-white border border-gray-300 rounded-full cursor-pointer hover:bg-gray-100"
                            >
                              {reaction}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Timestamp */}
                      <div
                        className={`flex items-center text-md text-gray-500 mt-1 ${
                          msg.sender === "agent" ? "justify-end" : ""
                        }`}
                      >
                        <span>{dayjs(msg.timestamp).format("HH:mm")}</span>
                      </div>
                    </div>
                    {/* Agent Avatar */}
                    {msg.sender === "agent" && (
                      <div className="shrink-0">
                        <Avatar
                          size={36}
                          icon={<RobotOutlined />}
                          className="bg-pink-900 text-white ring-2 ring-green-400 shadow"
                          style={{
                            border: "2px solid #fff",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                          }}
                        />
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </>
        ) : selectedAgent ? (
          <div className="flex items-center justify-center min-h-[90vh] bg-gradient-to-br from-gray-200 to-gray-200">
            <div className="bg-white shadow-lg rounded-2xl px-10 py-12 text-center max-w-lg w-full">
              <div className="flex justify-center mb-6">
                <MessageOutlined className="text-6xl text-gray-100 bg-green-900 p-4 rounded-full shadow-md" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-700 mb-3">
                Select a contact to view chat history
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Choose a contact from the list to see their conversation history
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center min-h-[90vh] bg-gradient-to-br from-gray-50 to-gray-200 bg-[#f0f2f5] bg-[url('https://www.transparenttextures.com/patterns/white-wall.png')] bg-repeat">
            <div className="bg-white shadow-lg rounded-2xl px-10 py-12 text-center max-w-lg w-full">
              <div className="flex justify-center mb-6">
                <RobotOutlined className="text-6xl text-gray-100 bg-green-900 p-4 rounded-full shadow-md" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-700 mb-3">
                Welcome to Agent Management
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Select an agent to view their contacts and chat history
              </p>
            </div>
          </div>
        )}
      </div>
    </Content>
  );
};

export default ChatHistoryViewer;
