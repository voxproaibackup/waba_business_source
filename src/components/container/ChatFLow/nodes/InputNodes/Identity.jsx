import React, { useState } from "react";
import { Handle, Position } from "reactflow";
import { Card, Typography } from "antd";
import { User, Plus, Edit } from "lucide-react";
import NodeMenu from "../NodeMenu";
const { Text, Paragraph } = Typography;
const IdentityNode = ({ data, id }) => {
  const identityFields = data.fields || ["Name", "Email", "Phone"];
  return (
    <div className="relative">
      <Card
        hoverable
        className="w-[250px] shadow-md border border-pink-800 rounded-md p-1"
        title={
          <div className="flex justify-between items-center rounded-t text-gray-700">
            <div className="flex items-center">
              <User className="mr-2 text-pink-900" size={18} />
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
          className="w-2 h-2 bg-gray-700"
        />
        <div className="flex flex-col gap-2 my-2">
          <Paragraph ellipsis={{ rows: 2 }} className="mb-1">
            {data.content}
          </Paragraph>

          <div className="bg-gray-50 border border-gray-200 rounded-md p-2">
            <div className="flex justify-center mb-2">
              <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                <User size={20} className="text-gray-500" />
              </div>
            </div>
            <div className="space-y-1">
              {identityFields.map((field, index) => (
                <div key={index} className="flex justify-between text-xs">
                  <span className="text-gray-500">{field}:</span>
                  <span className="font-medium">•••••••</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Handle
          type="source"
          position={Position.Bottom}
          className="w-2 h-2 bg-gray-700"
        />
      </Card>
    </div>
  );
};

export default IdentityNode;
