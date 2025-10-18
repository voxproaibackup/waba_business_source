import React from "react";
import { Drawer, Avatar, Typography, Button, Input, Select } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import { FaCommentDots, FaCodeBranch, FaQuestion } from "react-icons/fa";
import MessageNodeForm from "./MessageNodeForm";

const { Title } = Typography;
const { Option } = Select;

const NodeDrawer = ({ selectedNode, onClose, onAddNode }) => {
  const renderIcon = (type) => {
    switch (type) {
      case "Message":
        return <FaCommentDots style={{ fontSize: 18, color: "#fff" }} />;
      case "Condition":
        return <FaCodeBranch style={{ fontSize: 18, color: "#fff" }} />;
      case "Question":
        return <FaQuestion style={{ fontSize: 18, color: "#fff" }} />;
      default:
        return null;
    }
  };

  const renderNodeFields = () => {
    switch (selectedNode?.type) {
      case "Message":
        return <MessageNodeForm />;
      case "Condition":
        return (
          <>
            <Input
              placeholder="Enter condition name"
              style={{ marginBottom: 16 }}
            />
            <Select
              placeholder="Select condition logic"
              style={{ width: "100%", marginBottom: 16 }}
            >
              <Option value="equals">Equals</Option>
              <Option value="not_equals">Not Equals</Option>
              <Option value="greater_than">Greater Than</Option>
            </Select>
          </>
        );
      case "Question":
        return (
          <>
            <Input placeholder="Enter question" style={{ marginBottom: 16 }} />
            <Input
              placeholder="Enter options separated by comma"
              style={{ marginBottom: 16 }}
            />
          </>
        );
      default:
        return <p style={{ color: "#868e96" }}>No node selected.</p>;
    }
  };

  return (
    <Drawer
      title={
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Avatar size={40} style={{ backgroundColor: "#6a1b9a" }}>
              {renderIcon(selectedNode?.type)}
            </Avatar>
            <Title level={4} style={{ margin: 0, color: "#868e96" }}>
              {selectedNode?.type || "Node Settings"}
            </Title>
          </div>
          <Avatar
            size={45}
            style={{ backgroundColor: "#fff", cursor: "pointer" }}
            icon={
              <CloseOutlined
                onClick={onClose}
                style={{ fontSize: 18, color: "#adb5bd" }}
              />
            }
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#dee2e6")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#fff")
            }
          />
        </div>
      }
      placement="right"
      closable={false}
      onClose={onClose}
      open={!!selectedNode}
      width={500}
      bodyStyle={{
        padding: 24,
        backgroundColor: "#fafafa",
        color: "#868e96",
        height: "100%",
      }}
      headerStyle={{
        background: "#f5f5f5",
        color: "#ccc",
        borderBottom: "1px solid lightgray",
      }}
    >
      {renderNodeFields()}
    </Drawer>
  );
};

export default NodeDrawer;
