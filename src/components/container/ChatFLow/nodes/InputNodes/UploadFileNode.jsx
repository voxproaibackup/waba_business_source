import React from "react";
import { Handle, Position } from "reactflow";
import { Card, Typography } from "antd";
import { Upload } from "lucide-react";
import NodeMenu from "../NodeMenu";
const { Text, Paragraph } = Typography;

const UploadFileNode = ({ data, id }) => {
  return (
    <Card
      className="w-[250px] shadow-md border border-blue-300 rounded-md"
      title={
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Upload className="mr-2 text-blue-600" size={16} />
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
        className="w-2 h-2 bg-blue-600"
      />
      <div className="flex flex-col gap-2 my-2">
        <Paragraph ellipsis={{ rows: 2 }} className="mb-2">
          {data.content}
        </Paragraph>

        <div className="border border-dashed border-blue-300 bg-blue-50 rounded-md p-3 flex flex-col items-center justify-center">
          <Upload className="text-blue-500 mb-1" size={20} />
          <div className="text-xs text-center text-blue-600">
            {data.uploadText || "Upload file"}
          </div>
          <div className="text-xs text-gray-400 mt-1">
            {data.allowedTypes || "All file types allowed"}
          </div>
        </div>
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-2 h-2 bg-blue-600"
      />
    </Card>
  );
};

export default UploadFileNode;
