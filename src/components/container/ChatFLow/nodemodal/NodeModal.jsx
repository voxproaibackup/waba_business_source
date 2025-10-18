import React, { useState } from "react";
import { Modal, Space, Avatar, Typography, message } from "antd";
import { FaShareNodes } from "react-icons/fa6";
import { CloseOutlined } from "@ant-design/icons";
import { Layout, Menu, Row, Col, Input } from "antd";
import {
  SearchOutlined,
  InfoCircleOutlined,
  PlusCircleOutlined,
  FileTextOutlined,
  UploadOutlined,
  FormOutlined,
  UserOutlined,
  MessageOutlined,
  FileImageOutlined,
  AudioOutlined,
  VideoCameraOutlined,
  SmileOutlined,
  BarsOutlined,
  AppstoreOutlined,
} from "@ant-design/icons";
import { FaBolt, FaComment, FaCode, FaCog, FaRobot } from "react-icons/fa";
const { Sider, Content } = Layout;

const NodeModal = ({ visible, onClose, setSelectedNodeType }) => {
  const [search, setSearch] = useState("");

  const nodes = {
    "DISPLAY INFO": [
      {
        key: "messageNode",
        title: "Send Message",
        icon: <MessageOutlined />,
        color: "#ff7f50",
      },
      {
        key: "conditionNode",
        title: "Condition Node",
        icon: <MessageOutlined />,
        color: "#ff7f50",
      },
      {
        key: "questionNode",
        title: "Question Node",
        icon: <MessageOutlined />,
        color: "#ff7f50",
      },
      {
        key: "sendCarouselNode",
        title: "Send Carousel",
        icon: <AppstoreOutlined />,
        color: "#ff7f50",
      },
      {
        key: "imageNode",
        title: "Send Image",
        icon: <FileImageOutlined />,
        color: "#ff7f50",
      },
      {
        key: "documentNode",
        title: "Send Document",
        icon: <FileTextOutlined />,
        color: "#ff7f50",
      },
      {
        key: "audioNode",
        title: "Send Audio",
        icon: <AudioOutlined />,
        color: "#ff7f50",
      },
      {
        key: "videoNode",
        title: "Send Video",
        icon: <VideoCameraOutlined />,
        color: "#ff7f50",
      },
    ],
    "DATA INPUT": [
      {
        key: "feedbackNode",
        title: "Feedback",
        icon: <SmileOutlined />,
        color: "#20b2aa",
      },
      {
        key: "uploadFileNode",
        title: "Upload File",
        icon: <UploadOutlined />,
        color: "#20b2aa",
      },
      // {
      //   key: "formNode",
      //   title: "Form",
      //   icon: <FormOutlined />,
      //   color: "#20b2aa",
      // },
      {
        key: "identityNode",
        title: "Identity",
        icon: <UserOutlined />,
        color: "#20b2aa",
      },
      {
        key: "sliderNode",
        title: "Slider",
        icon: <UserOutlined />,
        color: "#20b2aa",
      },
    ],
    "PROCESS AND FLOW": [],
    INTEGRATIONS: [],
  };
  const allNodes = Object.values(nodes)
    .flat()
    .filter((node) =>
      node?.title?.toLowerCase().includes(search.toLowerCase())
    );

  const handleSelectedNodeClick = (node) => {
    setSelectedNodeType(node?.key);
    onClose();
  };

  return (
    <Modal
      open={visible}
      onCancel={onClose}
      footer={null}
      width="30%"
      closable={false}
      className="!rounded-2xl overflow-hidden"
    >
      <div className="bg-[#f5f5f5] p-4 rounded-2xl">
        <div className="flex items-center mb-4 gap-4">
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search Nodes..."
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 p-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <Avatar
            size={30}
            className="bg-gray-300 hover:bg-gray-300 cursor-pointer"
            icon={<CloseOutlined className="text-gray-500 text-lg" />}
            onClick={onClose}
          />
        </div>
        <div className="max-h-[400px] overflow-y-auto thin-chat-scrollbar">
          <div className="grid grid-cols-2 gap-4">
            {allNodes.map((node) => (
              <div
                key={node.key}
                onClick={() => handleSelectedNodeClick(node)}
                className="bg-white rounded-lg shadow-sm border border-gray-200 hover:border-orange-500 hover:shadow-md transition-all cursor-pointer p-4 text-center flex flex-col items-center"
              >
                <div className="text-2xl mb-2" style={{ color: node.color }}>
                  {node.icon}
                </div>
                <span className="text-gray-700 text-sm font-medium">
                  {node.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};
export default NodeModal;
