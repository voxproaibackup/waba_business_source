import React from "react";
import { Handle, Position } from "reactflow";
import { Card, Typography, Space, Avatar, Dropdown, Menu } from "antd";
import { MessageOutlined } from "@ant-design/icons";
import { IoPencil, IoTrash, IoCopy } from "react-icons/io5";
import { IoMdMore } from "react-icons/io";
import { BiSolidMessageSquareEdit, BiSolidEditAlt } from "react-icons/bi";

const { Text, Paragraph } = Typography;

const NodeMenu = ({ onEdit, onDelete, onCopy }) => {
  const menu = (
    <Menu
      items={[
        {
          key: "edit",
          label: (
            <div className="flex items-center text-blue-600 hover:text-blue-800">
              <BiSolidEditAlt />
            </div>
          ),
          onClick: () => onEdit(),
        },
        {
          key: "delete",
          label: (
            <div className="flex items-center text-red-600 hover:text-red-800">
              <IoTrash />
            </div>
          ),
          onClick: () => onDelete(),
        },
        {
          key: "copy",
          label: (
            <div className="flex items-center text-green-600 hover:text-green-800">
              <IoCopy />
            </div>
          ),
          onClick: () => onCopy(),
        },
      ]}
      className="bg-white shadow-lg rounded-md"
    />
  );

  return (
    <div className="relative">
      <Dropdown overlay={menu} trigger={["click"]} arrow placement="topRight">
        <a
          onClick={(e) => e.preventDefault()}
          className="flex items-center justify-center text-gray-700 hover:text-gray-900 rounded-full transition duration-200 ease-in-out cursor-pointer"
        >
          <Avatar
            size="small"
            style={{ backgroundColor: "#f0f0f0", color: "#595959" }}
            icon={<IoMdMore className="text-lg" />}
          />
        </a>
      </Dropdown>
    </div>
  );
};

export default NodeMenu;
