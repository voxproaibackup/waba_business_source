import React from "react";
import { Drawer, Avatar } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import NodeEditor from "../NodeEditor";
export default function EditDrawer({
  selectedNode,
  setIsEditorOpen,
  isEditorOpen,
  updateNodeData,
  onNodeDelete,
  nodeConfig,
}) {
  return (
    <div>
      <Drawer
        closable={false}
        title={
          selectedNode && (
            <div className="flex items-center justify-between p-1 rounded-lg">
              <Avatar
                style={{
                  backgroundColor: "#f0f0f0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
                size={32}
                icon={<CloseOutlined style={{ color: "#1f2937" }} />}
                onClick={() => setIsEditorOpen(false)}
              />
              <div className="flex items-center gap-2">
                {nodeConfig[selectedNode.type]?.icon}
                <span className="text-lg font-medium text-gray-800">
                  {selectedNode.data.label}
                </span>
              </div>
            </div>
          )
        }
        placement="right"
        onClose={() => setIsEditorOpen(false)}
        open={isEditorOpen}
        width={450}
        className="custom-drawer thin-chat-scrollbar"
        styles={{
          header: {
            background:
              "linear-gradient(to right, #f3e7e9, rgb(171, 178, 195))",
            borderBottom: "1px solid #e5e7eb",
            padding: "0px 16px",
            fontWeight: "600",
            color: "#1f2937",
          },
          body: {
            background: "linear-gradient(to right, #f9f7f8, #e2e8f0)",
            padding: "24px",
            height: "100%",
            color: "#1f2937",
          },
        }}
      >
        {selectedNode && (
          <div className="space-y-6 thin-chat-scrollbar">
            <NodeEditor
              nodedetails={selectedNode}
              onUpdate={(newData) => updateNodeData(selectedNode.id, newData)}
              onDelete={() => {
                onNodeDelete(selectedNode.id);
                setIsEditorOpen(false);
              }}
            />
          </div>
        )}
      </Drawer>
    </div>
  );
}
