import React from "react";
import { Handle, Position } from "reactflow";
import { Card, Typography, Divider, Space, Avatar } from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";
import { IoMdMore } from "react-icons/io";
const { Text, Paragraph } = Typography;
import ConditionsAndHandles from "./OptionsWithHandle/OptionsHanlder";
import NodeMenu from "./NodeMenu";

const QuestionNode = ({ data, id }) => {
  return (
    <Card
      className="w-[300px] shadow-md border border-red-300 "
      hoverable
      size="small"
      title={
        <div className="flex justify-between items-center rounded-t text-white ">
          <Space>
            <QuestionCircleOutlined className="mr-2 text-red-900" />
            <Text strong>{data.label}</Text>
          </Space>
          <NodeMenu
            onEdit={() => {
              data.onEdit(id);
            }}
            onDelete={() => console.log("Delete clicked")}
            onCopy={() => console.log("Copy clicked")}
          />
        </div>
      }
    >
      <Handle
        type="target"
        position={Position.Top}
        style={{
          background: "red",
          width: "8px",
          height: "8px",
        }}
      />
      <Paragraph ellipsis={{ rows: 2 }}>{data.content}</Paragraph>
      <ConditionsAndHandles
        optionsType={data.optionsType}
        options={data.options}
      />
    </Card>
  );
};

export default QuestionNode;
