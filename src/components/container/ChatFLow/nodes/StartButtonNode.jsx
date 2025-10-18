import React from "react";
import { Handle, Position, useReactFlow } from "reactflow";
import { Card, Typography, Button as AntButton, Avatar } from "antd";
import { PlayCircleFilled } from "@ant-design/icons";

const { Text, Paragraph } = Typography;

const StartButtonNode = ({ id }) => {
  const { getEdges, setEdges } = useReactFlow();

  const removeEdgesFromThisNode = () => {
    const allEdges = getEdges();
    const remainingEdges = allEdges.filter((edge) => edge.source !== id);
    setEdges(remainingEdges);
  };

  return (
    <Card className="shadow-md rounded-full bg-gray-400" size="small" hoverable>
      <div className="flex justify-between items-center gap-4 px-0 py-0">
        <span
          className="font-bold text-center w-full"
          style={{ color: "black" }}
        >
          Start
        </span>
        <Avatar className="w-10 h-5 rounded-full border-2 border-gray-500 flex items-center justify-center">
          <Handle type="source" position={Position.Right} />
        </Avatar>
      </div>
    </Card>
  );
};
export default StartButtonNode;
