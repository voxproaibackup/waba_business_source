import React from "react";
import { Handle, Position } from "reactflow";
import { Card, Typography } from "antd";
import { UserSearch } from "lucide-react";
import NodeMenu from "../NodeMenu";
const { Text, Paragraph } = Typography;

const UserDataNode = ({ data }) => {
  const requestedData = data.requestedData || [
    "Location",
    "Age",
    "Preferences",
  ];

  return (
    <Card
      className="w-[250px] shadow-md border border-indigo-300 rounded-md"
      title={
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <UserSearch className="mr-2 text-indigo-600" size={16} />
            <Text strong>{data.label}</Text>
          </div>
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
        className="w-2 h-2 bg-indigo-600"
      />
      <div className="flex flex-col gap-2 my-2">
        <Paragraph ellipsis={{ rows: 1 }} className="mb-1">
          {data.content}
        </Paragraph>

        <div className="bg-indigo-50 border border-indigo-200 rounded-md p-2">
          <div className="text-xs font-medium text-indigo-600 mb-1">
            Requested data:
          </div>
          <div className="flex flex-wrap gap-1">
            {requestedData.map((item, index) => (
              <span
                key={index}
                className="bg-white border border-indigo-300 px-1.5 py-0.5 rounded text-xs"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500">User consent required</span>
          <span className="bg-indigo-600 text-white px-1.5 py-0.5 rounded">
            Yes
          </span>
        </div>
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-2 h-2 bg-indigo-600"
      />
    </Card>
  );
};

export default UserDataNode;
