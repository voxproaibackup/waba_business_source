import React from "react";
import { useReactFlow } from "reactflow";
import { Button, Tooltip } from "antd";
import { DeleteOutlined, CopyOutlined } from "@ant-design/icons";

const NodeToolbar = () => {
  const { getNodes, setNodes } = useReactFlow();

  const deleteSelectedNodes = () => {
    const nodesToDelete = getNodes().filter((node) => node.selected);
    setNodes((nodes) =>
      nodes.filter((node) => !nodesToDelete.find((n) => n.id === node.id))
    );
  };

  const duplicateSelectedNodes = () => {
    const nodesToDuplicate = getNodes().filter((node) => node.selected);
    const newNodes = nodesToDuplicate.map((node) => {
      const offsetX = 50;
      const offsetY = 50;
      return {
        ...node,
        id: `${node.id}_copy_${Date.now()}`,
        position: {
          x: node.position.x + offsetX,
          y: node.position.y + offsetY,
        },
        selected: false,
      };
    });

    setNodes((nodes) => [...nodes, ...newNodes]);
  };

  return (
    <div className="absolute top-4 right-4 flex gap-2">
      <Tooltip title="Delete selected nodes">
        <Button
          icon={<DeleteOutlined />}
          onClick={deleteSelectedNodes}
          danger
          shape="circle"
        />
      </Tooltip>
      <Tooltip title="Duplicate selected nodes">
        <Button
          icon={<CopyOutlined />}
          onClick={duplicateSelectedNodes}
          shape="circle"
        />
      </Tooltip>
    </div>
  );
};

export default NodeToolbar;
