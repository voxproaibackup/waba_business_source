import React from "react";
import { Handle, Position } from "reactflow";
import { Card, Typography, Space, Avatar } from "antd";
import { MessageOutlined } from "@ant-design/icons";
import { IoMdMore } from "react-icons/io";
import { AiFillMessage } from "react-icons/ai";
import NodeMenu from "./NodeMenu";
import ConditionsAndHandles from "./OptionsWithHandle/OptionsHanlder";

const { Text, Paragraph } = Typography;

const MessageNode = ({ data, id }) => {
  return (
    <Card
      className="w-[300px] shadow-md border border-green-300 rounded-md"
      size="small"
      title={
        <div className="flex justify-between items-center rounded-t text-white ">
          <Space>
            <AiFillMessage className="mr-2 text-green-600" size={18} />
            <Text strong>{data.label}</Text>
          </Space>
          <NodeMenu
            nodeId={id}
            onEdit={() => {
              data.onEdit(id);
            }}
            onDelete={() => console.log("Delete clicked")}
            onCopy={() => console.log("Copy clicked")}
          />
        </div>
      }
      hoverable
    >
      <Handle
        type="target"
        position={Position.Top}
        style={{
          background: "green",
          width: "8px",
          height: "8px",
        }}
      />
      <Paragraph ellipsis={{ rows: 3 }}>{data.content}</Paragraph>
      <ConditionsAndHandles
        optionsType={data.optionsType}
        options={data.options}
      />
    </Card>
  );
};
export default MessageNode;
