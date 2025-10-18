import React, { useState } from "react";
import { Handle, Position } from "reactflow";
import { Card, Typography } from "antd";
import { ClipboardList, Plus, Edit } from "lucide-react";
const { Text, Paragraph } = Typography;
const FormNode = ({ data, id }) => {
  const fields = data.fields || [
    { type: "text", label: "Name" },
    { type: "email", label: "Email" },
  ];

  return (
    <div className="relative">
      <Card
        className="w-[250px] shadow-md"
        title={
          <div className="flex items-center">
            <ClipboardList className="mr-2 text-emerald-600" size={16} />
            <Text strong>{data.label}</Text>
          </div>
        }
        size="small"
      >
        <Handle
          type="target"
          position={Position.Top}
          className="w-2 h-2 bg-emerald-600"
        />
        <div className="flex flex-col gap-2 my-2">
          <Paragraph ellipsis={{ rows: 1 }} className="mb-0">
            {data.content}
          </Paragraph>

          <div className="bg-white border border-gray-200 rounded p-2 text-xs">
            <div className="space-y-2">
              {fields.map((field, index) => (
                <div key={index} className="flex flex-col">
                  <span className="text-gray-600 mb-1">{field.label}</span>
                  <div className="h-4 bg-gray-100 rounded w-full"></div>
                </div>
              ))}
              <div className="bg-emerald-500 text-white text-center py-1 rounded text-xs mt-2">
                Submit
              </div>
            </div>
          </div>
        </div>
        <Handle
          type="source"
          position={Position.Bottom}
          className="w-2 h-2 bg-emerald-600"
        />
      </Card>
    </div>
  );
};

export default FormNode;
