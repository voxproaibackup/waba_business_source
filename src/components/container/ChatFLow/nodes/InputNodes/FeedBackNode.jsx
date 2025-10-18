import React, { useState } from "react";
import { Handle, Position } from "reactflow";
import { Card, Typography, Rate } from "antd";
import { MessageSquare, Plus, Edit } from "lucide-react";
const { Text, Paragraph } = Typography;
import NodeMenu from "../NodeMenu";
const FeedbackNode = ({ data, id }) => {
  return (
    <div className="relative">
      <Card
        className="w-[250px] shadow-md border border-yellow-300 rounded-md"
        title={
          <div className="flex justify-between">
            <div className="flex items-center">
              <MessageSquare className="mr-2 text-yellow-500" size={16} />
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
          className="w-2 h-2 bg-yellow-500"
        />
        <div className="flex flex-col gap-2 my-2">
          <Paragraph ellipsis={{ rows: 2 }} className="mb-2">
            {data.content}
          </Paragraph>

          <div className="flex justify-center">
            <Rate disabled defaultValue={data.rating || 4} />
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded p-2 mt-1 text-xs">
            {data.feedbackText || "Please provide your feedback"}
          </div>
        </div>
        <Handle
          type="source"
          position={Position.Bottom}
          className="w-2 h-2 bg-yellow-500"
        />
      </Card>
    </div>
  );
};

export default FeedbackNode;
