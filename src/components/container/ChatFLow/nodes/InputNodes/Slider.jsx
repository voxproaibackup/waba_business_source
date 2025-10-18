import React from "react";
import { Handle, Position } from "reactflow";
import { Card, Typography } from "antd";
import { SlidersHorizontal } from "lucide-react";
import NodeMenu from "../NodeMenu";
const { Text, Paragraph } = Typography;

const SliderNode = ({ data, id }) => {
  console.log(data, "data in slider node");
  const min = data.min || 0;
  const max = data.max || 100;
  const value = data.step || 50;
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <Card
      className="w-[250px] shadow-md border border-violet-300 rounded-md"
      title={
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <SlidersHorizontal className="mr-2 text-violet-600" size={16} />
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
        className="w-2 h-2 bg-violet-600"
      />
      <div className="flex flex-col gap-2 my-2">
        <Paragraph ellipsis={{ rows: 2 }} className="mb-2">
          {data.content}
        </Paragraph>

        <div className="px-1">
          <div className="relative h-8">
            <div className="absolute inset-0 flex items-center">
              <div className="h-1 w-full bg-gray-200 rounded"></div>
            </div>
            <div className="absolute inset-0 flex items-center">
              <div
                className="h-1 bg-violet-600 rounded"
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
            <div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-violet-600 rounded-full"
              style={{ left: `calc(${percentage}% - 8px)` }}
            ></div>
          </div>

          <div className="flex justify-between text-xs text-gray-600 mt-1">
            <div>{min}</div>
            <div>{value}</div>
            <div>{max}</div>
          </div>
        </div>
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-2 h-2 bg-violet-600"
      />
    </Card>
  );
};

export default SliderNode;
