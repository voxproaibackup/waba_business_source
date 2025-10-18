import React from "react";
import { Handle, Position } from "reactflow";
import { Card, Typography, Divider, Space, Avatar } from "antd";
import { BranchesOutlined } from "@ant-design/icons";
import { IoMdMore } from "react-icons/io";
import ConditionsAndHandles from "./OptionsWithHandle/OptionsHanlder";
import NodeMenu from "./NodeMenu";

const { Text, Paragraph } = Typography;

const ConditionNode = ({ data, id }) => {
  console.log(data, "data");
  return (
    <Card
      className="w-[300px] shadow-md border border-orange-300 p-0"
      size="small"
      hoverable
      title={
        <div className="flex justify-between items-center rounded-t text-white ">
          <Space>
            <BranchesOutlined className="mr-2 text-orange-900" />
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
          background: "orange",
          width: "8px",
          height: "8px",
        }}
      />

      <div className="p-3 relative">
        <Paragraph ellipsis={{ rows: 2 }}>{data.content}</Paragraph>
        <ConditionsAndHandles
          optionsType={data.optionsType}
          options={data.options}
        />
      </div>
    </Card>
  );
};

export default ConditionNode;
