import React from "react";
import { Popover, Button } from "antd";
import { EditOutlined } from "@ant-design/icons";

const NodeWithPopover = ({
  nodeComponent: NodeComponent,
  setSelectedNode,
  setIsEditorOpen,
  setHoveredNode,
  hoveredNode,
  ...props
}) => {
  const { id } = props;
  const isHovered = hoveredNode && hoveredNode.id === id && id !== "start";

  return (
    <Popover
      content={
        <Button
          type="text"
          icon={<EditOutlined />}
          onClick={() => {
            setSelectedNode(props);
            setIsEditorOpen(true);
            setHoveredNode(null); // Close popover after click
          }}
        >
          Edit Node
        </Button>
      }
      trigger="hover"
      open={isHovered}
      placement="top"
    >
      <div>
        <NodeComponent {...props} />
      </div>
    </Popover>
  );
};

export default NodeWithPopover;
