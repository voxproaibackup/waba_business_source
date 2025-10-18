import React, { useState, useEffect } from "react";
import {
  MessageSquare,
  FileText,
  Image,
  Sticker,
  GitBranch,
  Layout,
  Users,
  User,
  Plus,
  Edit3,
  Trash2,
  Check,
} from "lucide-react";
import { GrRobot } from "react-icons/gr";
import { useNavigate } from "react-router-dom";
import CardsView from "../../Template/list/Cards";
import MessagesTab from "./Tabes/TextTab";
import DocumentTab from "./Tabes/Doc";
import ImageTab from "./Tabes/Image";
import StickerTab from "./Tabes/Stickers";
import FlowsTab from "./Tabes/Flows";
import OperatorAssignment from "./Tabes/OperatorTab";
import TeamAssignmentTab from "./Tabes/TeamTab";
import { Button, Checkbox, Spin, Tag, message } from "antd";
import { FaReplyAll } from "react-icons/fa";
import axios from "axios";
// Dummy data for Text, Flows, Team, and Operator tabs

const flowData = [
  {
    name: "Onboarding Flow",
    description: "Guides new users through setup process",
  },
  {
    name: "Payment Flow",
    description: "Handles transaction processing securely",
  },
  { name: "Support Flow", description: "Routes customer support inquiries" },
];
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
          content: "How can I assist you today?",
        },
        options: ["Start"],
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
      {
        id: "decision1",
        type: "questionNode",
        position: { x: 150, y: 300 },
        data: {
          label: "User Response",
          optionsType: true,
          options: ["Confirm Receipt", "Request Resend", "Ask Question"],
          nodeId: "decision1",
          onConnectionChange:
            "(index, connected) => console.log(`Option ${index} ${connected ? 'connected' : 'disconnected'}`)",
        },
      },
      {
        id: "msg2",
        type: "messageNode",
        position: { x: 0, y: 450 },
        data: {
          label: "Confirmation",
          content: "Thank you for confirming receipt!",
        },
      },
      {
        id: "msg3",
        type: "messageNode",
        position: { x: 150, y: 450 },
        data: {
          label: "Resend Template",
          content: "Template has been resent.",
        },
      },
      {
        id: "decision2",
        type: "conditionNode",
        position: { x: 300, y: 450 },
        data: {
          label: "Question Type",
          optionsType: true,
          options: ["Technical Issue", "Content Clarification"],
          nodeId: "decision2",
          onConnectionChange:
            "(index, connected) => console.log(`Option ${index} ${connected ? 'connected' : 'disconnected'}`)",
        },
      },
      {
        id: "msg4",
        type: "messageNode",
        position: { x: 250, y: 600 },
        data: {
          label: "Technical Support",
          content: "Please describe the technical issue.",
        },
      },
      {
        id: "msg5",
        type: "messageNode",
        position: { x: 400, y: 600 },
        data: {
          label: "Content Clarification",
          content: "Can you specify which part needs clarification?",
        },
      },
      {
        id: "end",
        type: "messageNode",
        position: { x: 150, y: 750 },
        data: {
          label: "End",
          content: "Workflow completed.",
        },
      },
    ],
    edges: [
      {
        id: "e1",
        source: "start",
        target: "msg1",
        animated: true,
      },
      {
        id: "e2",
        source: "msg1",
        target: "decision1",
        animated: true,
      },
      {
        id: "e3",
        source: "decision1",
        sourceHandle: "option-0",
        target: "msg2",
        animated: true,
      },
      {
        id: "e4",
        source: "decision1",
        sourceHandle: "option-1",
        target: "msg3",
        animated: true,
      },
      {
        id: "e5",
        source: "decision1",
        sourceHandle: "option-2",
        target: "decision2",
        animated: true,
      },
      {
        id: "e6",
        source: "decision2",
        sourceHandle: "option-0",
        target: "msg4",
        animated: true,
      },
      {
        id: "e7",
        source: "decision2",
        sourceHandle: "option-1",
        target: "msg5",
        animated: true,
      },
      {
        id: "e8",
        source: "msg2",
        target: "end",
        animated: true,
      },
      {
        id: "e9",
        source: "msg3",
        target: "end",
        animated: true,
      },
      {
        id: "e10",
        source: "msg4",
        target: "end",
        animated: true,
      },
      {
        id: "e11",
        source: "msg5",
        target: "end",
        animated: true,
      },
    ],
  },
  {
    key: "2",
    name: "💬 On Message Received",
    nodes: [
      {
        id: "start",
        type: "startButtonNode",
        position: { x: 150, y: 0 },
        data: { label: "Start", content: "How can I assist you today?" },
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
function ReplyMaterial({ setSelectedKeywords = () => {}, mapping }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("text");
  const [flowCards, setFlowCards] = useState(flowData);
  const [selectedItems, setSelectedItems] = useState([]);
  const [showCheckboxes, setShowCheckboxes] = useState(mapping || false);
  const tabs = [
    { key: "text", label: "Text", icon: MessageSquare },
    { key: "document", label: "Documents", icon: FileText },
    { key: "image", label: "Images", icon: Image },
    { key: "stickers", label: "Stickers", icon: Sticker },
    { key: "flows", label: "Flows", icon: GitBranch },
    { key: "bot", label: "Bot", icon: GrRobot },
    { key: "templates", label: "Templates", icon: Layout },
    { key: "operator", label: "Assign to Operator", icon: User },
    { key: "team", label: "Assign to Team", icon: Users },
  ];
  const [bots, setBots] = useState([]);
  const [botsLoading, setBotsLoading] = useState(false);
  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  useEffect(() => {
    // Removed old Redux template media action - now using direct API calls in tabs
    if (activeTab === "bot") {
      fetchBots();
    }
  }, [activeTab]);
  // Handle checkbox selection
  const handleCheckboxChange = (type, id, checked) => {
    if (checked) {
      setSelectedItems((prev) => [...prev, { type, id }]);
      setSelectedKeywords((prev) => [...prev, { type, id }]);
    } else {
      setSelectedItems((prev) =>
        prev.filter((item) => !(item.type === type && item.id === id))
      );
      setSelectedKeywords((prev) =>
        prev.filter((item) => !(item.type === type && item.id === id))
      );
    }
  };

  const isItemSelected = (type, id) =>
    selectedItems.some((item) => item.type === type && item.id === id);

  const fetchBots = async () => {
    setBotsLoading(true);
    try {
      const response = await axios.get(`${API_URL}/bots`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        // API returns array directly in data, not data.bots
        const allBots = Array.isArray(response.data.data) ? response.data.data : [];
        // Filter to show only ACTIVE bots for routing
        const activeBots = allBots.filter(bot => bot.status === 'active');
        setBots(activeBots);
      }
    } catch (error) {
      console.error("Error fetching bots:", error);
      message.error("Failed to load bots");
    } finally {
      setBotsLoading(false);
    }
  };

  const renderTextTab = () => (
    <MessagesTab
      handleCheckboxChange={handleCheckboxChange}
      isItemSelected={isItemSelected}
      mapping={mapping}
      view={true}
    />
  );
  const [hoveredBotId, setHoveredBotId] = useState(null);

  const renderDocumentTab = () => (
    <DocumentTab
      handleCheckboxChange={handleCheckboxChange}
      isItemSelected={isItemSelected}
      mapping={mapping}
      view={true}
    />
  );

  const renderImageTab = () => (
    <ImageTab
      handleCheckboxChange={handleCheckboxChange}
      isItemSelected={isItemSelected}
      mapping={mapping}
      view={true}
    />
  );

  const renderStickersTab = () => (
    <StickerTab
      handleCheckboxChange={handleCheckboxChange}
      isItemSelected={isItemSelected}
      mapping={mapping}
      view={true}
    />
  );

  const renderFlowsTab = () => (
    <FlowsTab
      handleCheckboxChange={handleCheckboxChange}
      isItemSelected={isItemSelected}
      mapping={mapping}
      view={true}
    />
  );

  const renderTemplatesTab = () => (
    <div className="space-y-6">
      <div className="flex justify-end items-center">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/createtemplate")}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Plus size={16} />
            Add Template
          </button>
        </div>
      </div>
      <CardsView
        handleCheckboxChange={handleCheckboxChange}
        isItemSelected={isItemSelected}
        mapping={mapping}
        view={true}
      />
    </div>
  );

  const renderTeamTab = () => <TeamAssignmentTab />;

  const renderOperatorTab = () => (
    <OperatorAssignment
      handleCheckboxChange={handleCheckboxChange}
      isItemSelected={isItemSelected}
      mapping={mapping}
      view={true}
    />
  );

  const renderBotTab = () => (
    <div>
      {!mapping && (
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-green-800 to-green-900 rounded-xl shadow-lg">
              <GrRobot className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-green-800">
                Bots Gallery
              </h3>
              <p className="text-gray-600 text-sm">
                Manage your automated bot responses
              </p>
            </div>
          </div>
          <Button
            type="primary"
            size="large"
            icon={<Plus size={18} />}
            onClick={() => navigate("/chatbot")}
            className="bg-gradient-to-r from-green-800 to-green-900 border-none hover:from-blue-600 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl h-10 px-6"
          >
            Add Bot
          </Button>
        </div>
      )}

      {botsLoading ? (
        <div className="flex justify-center items-center p-12">
          <Spin size="large" tip="Loading bots..." />
        </div>
      ) : bots.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No bots available yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto thin-scrollbar">
          {bots.map((bot, index) => (
            <div
              key={bot.id}
              className="relative group border rounded-lg p-4 hover:shadow-md transition-all duration-200 bg-white"
              onMouseEnter={() => setHoveredBotId(bot.id)}
              onMouseLeave={() => setHoveredBotId(null)}
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 flex-1">
                  {mapping && (
                    <Checkbox
                      checked={isItemSelected("bot", bot.id)}
                      onChange={() =>
                        handleCheckboxChange(
                          "bot",
                          bot.id,
                          !isItemSelected("bot", bot.id)
                        )
                      }
                      className="rounded shadow-sm"
                      aria-label={`Select ${bot.name}`}
                    />
                  )}
                  <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
                    {bot.name}
                  </h3>
                </div>
                {hoveredBotId === bot.id && (
                  <button
                    onClick={() => navigate("/chatbot")}
                    className="p-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-sm transition-colors"
                    title="Edit Bot"
                  >
                    <Edit3 size={16} />
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {bot.description && (
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {bot.description}
                  </p>
                )}

                <div className="flex flex-wrap gap-2 items-center">
                  <Tag
                    color={bot.status === "active" ? "green" : "orange"}
                    className="rounded-full"
                  >
                    {bot.status || "draft"}
                  </Tag>

                  {bot.trigger_type && (
                    <Tag className="rounded-full bg-purple-50 text-purple-700 border-purple-200">
                      {bot.trigger_type}
                    </Tag>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "text":
        return renderTextTab();
      case "document":
        return renderDocumentTab();
      case "image":
        return renderImageTab();
      case "stickers":
        return renderStickersTab();
      case "flows":
        return renderFlowsTab();
      case "templates":
        return renderTemplatesTab();
      case "operator":
        return renderOperatorTab();
      case "team":
        return renderTeamTab();
      case "bot":
        return renderBotTab();
      default:
        return null;
    }
  };

  return (
    <div className=" p-0 rounded-2xl">
      <div className="max-w-7xl mx-auto">
        {!mapping && (
          <div className="mb-3">
            <div className="flex items-center gap-2">
              <div className="p-3 bg-gradient-to-r from-green-800 to-green-900 rounded-xl shadow-lg">
                <FaReplyAll className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-green-800">
                  Reply Materials
                </h3>
                <p className="text-gray-600 text-sm">
                  {" "}
                  Manage your conversation responses and automation tools
                </p>
              </div>
            </div>

            {selectedItems.length > 0 && (
              <div className="mt-2 bg-emerald-50 border border-emerald-200 rounded-lg p-2">
                <div className="flex items-center gap-2 text-emerald-700">
                  <Check size={18} />
                  <span className="font-medium">
                    {selectedItems.length} item
                    {selectedItems.length !== 1 ? "s" : ""} selected
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
        <div className="flex flex-wrap gap-2 p-1 bg-white rounded-xl border border-gray-200 shadow-sm">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`
                  flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-all duration-200
                  ${
                    activeTab === tab.key
                      ? "bg-emerald-500 text-white shadow-md"
                      : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                  }
                `}
              >
                <Icon size={18} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-8">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}

export default ReplyMaterial;
