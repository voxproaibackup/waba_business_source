import React from "react";
import { Handle, Position } from "reactflow";
import { Card, Typography, Button as AntButton, Space } from "antd";
import { IoRadioButtonOnSharp } from "react-icons/io5";
import { GiShirtButton } from "react-icons/gi";
import ConditionsAndHandles from "./OptionsWithHandle/OptionsHanlder";
import NodeMenu from "./NodeMenu";
const { Text, Paragraph } = Typography;
const ButtonNode = ({ data, id }) => {
  return (
    <Card
      className="w-[250px] shadow-md border border-blue-300 "
      title={
        <div className="flex items-center justify-between">
          <Space>
            <GiShirtButton className="mr-2 text-blue-700" />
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
      size="small"
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-2 h-2 bg-blue-700"
      />
      <div className="flex flex-col gap-2 my-2">
        <Paragraph ellipsis={{ rows: 2 }} className="mb-2">
          {data.content}
        </Paragraph>

        <AntButton
          type="primary"
          size="small"
          className="bg-blue-600 hover:bg-blue-700 w-full"
        >
          {data.buttonText || "Click me"}
        </AntButton>
      </div>
      <ConditionsAndHandles
        optionsType={data.optionsType}
        options={data.options}
      />
    </Card>
  );
};

export default ButtonNode;
