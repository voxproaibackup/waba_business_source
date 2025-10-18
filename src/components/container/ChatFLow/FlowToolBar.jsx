import { useState } from "react";
import { Tooltip, Avatar, Dropdown } from "antd";
import {
  FaEdit,
  FaInfoCircle,
  FaCopy,
  FaUser,
  FaPlayCircle,
  FaSearchPlus,
  FaRedo,
  FaSearchMinus,
  FaArrowRight,
} from "react-icons/fa";
import { BsFillSendFill } from "react-icons/bs";
import { IoMdAdd, IoMdResize, IoMdSettings } from "react-icons/io";
import TestPath from "./TestPath/TestPath";

const DropdownItem = ({ item }) => (
  <div
    onClick={() => {
      console.log(`Clicked: ${item.name}`);
      item?.click && item.click();
    }}
    className="flex items-center gap-3 p-2 rounded-md cursor-pointer hover:bg-gray-100 transition-all"
  >
    <Avatar
      size={32}
      style={{
        backgroundColor: item.backColor,
        border: "1px solid #e5e7eb",
      }}
      icon={item.icon}
    />
    <span className="text-sm font-medium text-gray-800">
      {item.emoji} {item.name}
    </span>
    <FaArrowRight className="ml-auto text-blue-500" />
  </div>
);

const FlowToolbar = ({
  addNode,
  zoomIn,
  zoomOut,
  resetView,
  edges,
  nodes,
  name,
}) => {
  const [viewSetting, setViewSetting] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const handleTestPath = () => {
    setChatOpen(true);
    setViewSetting(false);
  };

  const settingList = [
    {
      name: "Update path name",
      icon: <FaEdit size={18} className="text-white" />,
      click: () => {},
      backColor: "#087f5b",
    },
    {
      name: "Path Info",
      icon: <FaInfoCircle size={18} className="text-white" />,
      click: () => {},
      backColor: "#862e9c",
    },
    {
      name: "Copy Path",
      icon: <FaCopy size={18} className="text-white" />,
      click: () => {},
      backColor: "#364fc7",
    },
    {
      name: "Available for Agent",
      icon: <FaUser size={18} className="text-white" />,
      click: () => {},
      backColor: "#d9480f",
    },
    {
      name: "Test Path",
      icon: <FaPlayCircle size={18} className="text-white" />,
      click: handleTestPath,
      backColor: "#d9480f",
    },
  ];

  const resizeList = [
    {
      name: "Zoom In",
      emoji: "➕",
      icon: <FaSearchPlus size={18} className="text-white" />,
      click: zoomIn,
      backColor: "#0b7285",
    },
    {
      name: "Reset Zoom",
      emoji: "🔄",
      icon: <FaRedo size={18} className="text-white" />,
      click: resetView,
      backColor: "#e67700",
    },
    {
      name: "Zoom Out",
      emoji: "➖",
      icon: <FaSearchMinus size={18} className="text-white" />,
      click: zoomOut,
      backColor: "#0b7285",
    },
  ];

  const settingMenu = (
    <div className="bg-white rounded-lg shadow-xl p-3 w-64 space-y-2">
      {settingList.map((item) => (
        <DropdownItem key={item.name} item={item} />
      ))}
    </div>
  );

  const resizeMenu = (
    <div className="bg-white rounded-lg shadow-xl p-3 w-64 space-y-2">
      {resizeList.map((item) => (
        <DropdownItem key={item.name} item={item} />
      ))}
    </div>
  );

  return (
    <>
      <div className="relative flex items-center space-x-4 p-2 bg-white rounded-lg shadow-sm">
        <Tooltip
          title="Test Path"
          color="rgba(12, 72, 40, 0.6)"
          popupVisible={"bottom"}
        >
          <Avatar
            onClick={handleTestPath}
            shape="square"
            size={30}
            className="bg-orange-700 hover:bg-oraneg-700 cursor-pointer transition-all"
            icon={<FaPlayCircle className="text-white size-5" />}
          />
        </Tooltip>
        {/* Settings */}
        {/* <Dropdown
          overlay={settingMenu}
          trigger={["click"]}
          open={viewSetting}
          onOpenChange={setViewSetting}
          arrow={{ pointAtCenter: true }}
        >
          <Tooltip
            title="Test Path"
            color="rgba(12, 72, 40, 0.6)"
            popupVisible={"bottom"}
          >
            <Avatar
              shape="square"
              size={36}
              className="bg-orange-700 hover:bg-oraneg-700 cursor-pointer transition-all"
              icon={<FaPlayCircle className="text-white size-5" />}
            />
          </Tooltip>
        </Dropdown> */}
      </div>
      {chatOpen && (
        <div className="fixed right-0 top-5 md:top-12  pr-2 flex flex-col z-[3000] thin-chat-scrollbar ">
          <TestPath
            edges={edges}
            nodes={nodes}
            onClose={() => {
              setChatOpen(false);
            }}
            name={name}
          />
        </div>
      )}
    </>
  );
};

export default FlowToolbar;
