import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";
import {
  Modal,
  Form,
  Input,
  Button,
  notification,
  Avatar,
  Row,
  Col,
  Tooltip,
  Flex,
  Switch,
} from "antd";
import styled from "styled-components";
import {
  Plus,
  Search,
  X,
  Edit3,
  Trash2,
  Bot,
  Settings,
  Lightbulb,
  ChevronRight,
  Activity,
  Zap,
} from "lucide-react";

import { SearchOutlined, CloseOutlined } from "@ant-design/icons";
import { PiPathBold } from "react-icons/pi";
import FlowToolbar from "./FlowToolBar";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { MdDelete } from "react-icons/md";
import { AiFillEdit } from "react-icons/ai";
import List from "../flows/AddFlows/List";
import FlowIndex from "../flows/AddFlows/Index";
import { GlobalGreenSwitch } from "../../common/styles/GlobalStyles";

// Styled Components
const ModernContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
`;

const initialBots = [
  {
    key: "1",
    name: "📬 On Template Sent",
    nodes: [
      {
        id: "start",
        type: "startButtonNode",
        position: { x: 60, y: 0 },
        data: {
          label: "Start",
          content: "Welcome to Template Sent!",
          options: ["start"],
        },
      },
      {
        id: "msg1",
        type: "messageNode",
        position: { x: 150, y: 150 },
        data: {
          label: "Greeting",
          content: "Template sent successfully.",
        },
      },
    ],
    edges: [{ id: "e1", source: "start", target: "msg1", animated: true }],
  },
  {
    key: "2",
    name: "💬 On Message Received",
    nodes: [
      {
        id: "start",
        type: "startButtonNode",
        position: { x: 150, y: 0 },
        data: { label: "Start", content: "Message received!" },
      },
      {
        id: "q1",
        type: "questionNode",
        position: { x: 150, y: 0 },
        data: { label: "Question", content: "How can I assist you?" },
      },
    ],
    edges: [{ id: "e1", source: "start", target: "q1", animated: true }],
  },
  {
    key: "3",
    name: "🌐 Webhook",
    nodes: [
      {
        id: "start",
        type: "startButtonNode",
        position: { x: 150, y: 0 },
        data: { label: "Start", content: "Webhook triggered!" },
      },
    ],
    edges: [],
  },
];
const ChatBotFlow = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [activeKey, setActiveKey] = useState("1");
  const [bots, setBots] = useState(initialBots);
  const [searchTerm, setSearchTerm] = useState("");
  const [form] = Form.useForm();

  const onClose = () => {
    setOpen(false);
    form.resetFields();
  };

  const onBotCreate = (values) => {
    const newBot = {
      key: `${bots.length + 1}`,
      name: `🤖 ${values.bot_name}`,
      nodes: [
        {
          id: "start",
          type: "startButtonNode",
          position: { x: 150, y: 0 },
          data: {
            label: "Start",
            content: `Welcome to ${values.bot_name}!`,
          },
        },
      ],
      edges: [],
    };
    setBots([...bots, newBot]);
    setActiveKey(newBot.key);
    onClose();
    notification.success({
      message: "Bot Created",
      description: `${values.bot_name} has been added to the bot list!`,
      placement: "topRight",
    });
  };

  const filteredBots = bots.filter((bot) =>
    bot.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleFlowUpdate = (botKey, updatedNodes, updatedEdges) => {};

  const handleFlowSave = (botKey, flowData) => {
    localStorage.setItem(`flow_${botKey}`, JSON.stringify(flowData));
    notification.success({
      message: "Flow Saved",
      description: "The bot flow has been saved successfully!",
      placement: "topRight",
    });
  };

  const selectedBot = bots.find((bot) => bot.key === activeKey);
  const [selected, setSelected] = useState("nodes");
  const handleSwitchChange = (checked) => {
    setSelected(checked ? "flows" : "nodes");
  };

  return (
    <ModernContainer>
      <div className="bg-white  border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-0  py-0">
          <div className="flex justify-between items-center">
            <div className="p-1 rounded-full">
              <h1 className="text-3xl font-bold text-gray-800 mb-1">
                🤖 Bot Builder Studio
              </h1>
              <div className="mt-2 h-1 w-16 bg-gradient-to-r from-teal-800 to-teal-500 rounded-full" />
              <p className="text-gray-600">
                Create and manage your intelligent chatbots
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                  <Activity className="w-4 h-4" />
                  Active : {3}
                </div>
              </div>
              <div className="flex justify-end items-center space-x-2 mb-1">
                <GlobalGreenSwitch
                  checked={selected === "flows"}
                  onChange={handleSwitchChange}
                  checkedChildren="🟢Flows "
                  unCheckedChildren="Nodes 🔄"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-full p-2 max-h-[500px] overflow-y-auto thin-chat-scrollbar">
        {selected === "nodes" ? (
          <>
            <Row
              gutter={[10, 1]}
              className="from-teal-50 to-indigo-100 font-sans"
            >
              <Col
                span={24}
                className="w-80 bg-white shadow-2xl p-6 flex flex-col gap-6 transition-all duration-300 rounded-2xl"
              >
                <div className="flex justify-between items-center">
                  <div className="relative">
                    <Input
                      placeholder="Search Bots..."
                      prefix={<SearchOutlined className="text-gray-500" />}
                      onFocus={() => setIsSearchExpanded(true)}
                      on
                      onBlur={() => setIsSearchExpanded(false)}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      style={{ width: 600 }}
                      className={`w-full p-1 rounded-xl border border-teal-800 focus:border-teal-900 focus:ring-2  transition-all duration-300 placeholder-gray-400

            `}
                    />
                  </div>
                  <Button
                    type="primay"
                    onClick={() => setOpen(true)}
                    className="!bg-teal-900 hover:!bg-teal-700 !text-white px-5 py-2 rounded-xl shadow-md transition-all duration-200 flex items-center gap-2"
                  >
                    <FaPlus /> Add Bot
                  </Button>
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar p-2 max-h-[370px] min-h-[377px]">
                  {filteredBots.length > 0 ? (
                    filteredBots.map((bot) => (
                      <div
                        key={bot.key}
                        onClick={() => setActiveKey(bot.key)}
                        className={`p-3 my-2 rounded-xl cursor-pointer transition-all duration-200 hover:bg-teal-50 flex justify-between items-center ${
                          activeKey === bot.key
                            ? "bg-teal-100 text-teal-700 font-semibold"
                            : "text-gray-700"
                        } animate-slide-in`}
                      >
                        <span>{bot.name}</span>

                        {activeKey === bot.key && (
                          <div className="flex items-center gap-2">
                            <Tooltip
                              title="Edit"
                              color=" rgba(12, 72, 40, 0.6)"
                            >
                              <Avatar
                                shape="square"
                                size={30}
                                className="bg-blue-900 cursor-pointer hover:bg-blue-800 transition-colors duration-200"
                                icon={
                                  <AiFillEdit className="text-white text-sm size-5" />
                                }
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate(`/flowEditor/${bot.key}`);
                                }}
                              />
                            </Tooltip>
                            <Tooltip
                              title="Delete"
                              color=" rgba(12, 72, 40, 0.6)"
                            >
                              <Avatar
                                size={30}
                                shape="square"
                                className="bg-red-500 cursor-pointer hover:bg-red-600 transition-colors duration-200"
                                icon={
                                  <MdDelete className="text-white text-sm size-5" />
                                }
                                onClick={(e) => {
                                  e.stopPropagation(); // prevent changing active bot
                                  // Handle delete logic here
                                }}
                              />
                            </Tooltip>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <Bot className="w-16 h-16 text-gray-300 mb-4 mx-auto" />
                      <h4 className="text-xl font-medium text-gray-400 mb-2">
                        No bots found
                      </h4>
                      <p className="text-gray-500">
                        {searchTerm
                          ? "Try adjusting your search terms"
                          : "Create your first bot to get started"}
                      </p>
                    </div>
                  )}
                </div>
              </Col>
              <Modal
                open={open}
                onCancel={onClose}
                footer={null}
                closable={false}
                width={500}
                className="rounded-2xl animate-modal-pop"
              >
                <div className="bg-teal-50 p-2 rounded-t-2xl flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <Avatar
                      size={44}
                      className="bg-teal-800 cursor-pointer hover:bg-teal-700 transition-colors duration-200"
                      icon={<PiPathBold className="text-white text-xl" />}
                      onClick={onClose}
                    />
                    <span className="text-sm font-semibold text-gray-800 uppercase tracking-wide">
                      Create A New Bot 🚀
                    </span>
                  </div>
                  <Avatar
                    size={44}
                    className="bg-gray-100 cursor-pointer hover:bg-gray-200 transition-colors duration-200"
                    icon={<CloseOutlined className="text-gray-500 text-lg" />}
                    onClick={onClose}
                  />
                </div>
                <div className="p-6">
                  <Form form={form} onFinish={onBotCreate} layout="vertical">
                    <Form.Item
                      name="bot_name"
                      label="Bot Name"
                      rules={[
                        {
                          required: true,
                          message: "Please enter a bot name!",
                        },
                      ]}
                    >
                      <Input
                        placeholder="Enter bot name *"
                        className="w-full p-3 rounded-xl border border-teal-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all duration-300"
                      />
                    </Form.Item>
                    <div className="flex justify-end gap-4">
                      <Button
                        type="primary"
                        onClick={onClose}
                        className="!bg-red-900 hover:!bg-red-700 !text-white px-5 py-2 rounded-xl shadow-md transition-all duration-200 flex items-center gap-2"
                      >
                        <CloseOutlined /> Cancel
                      </Button>
                      <Button
                        type="primay"
                        htmlType="submit"
                        className="!bg-teal-900 hover:!bg-teal-700 !text-white px-5 py-2 rounded-xl shadow-md transition-all duration-200 flex items-center gap-2"
                      >
                        <FaPlus /> Create Bot
                      </Button>
                    </div>
                  </Form>
                </div>
              </Modal>
            </Row>
          </>
        ) : (
          <FlowIndex />
        )}
      </div>
    </ModernContainer>
  );
};
export default ChatBotFlow;
