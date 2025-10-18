import React, { useState } from "react";
import { Modal, Space, Avatar, Typography } from "antd";
import { FaShareNodes } from "react-icons/fa6";
import { CloseOutlined } from "@ant-design/icons";
import { StyledGlobalFormInput } from "../../../common/styles/GlobalStyles";
import { FaCommentDots, FaQuestion, FaCodeBranch } from "react-icons/fa";
import {
  StyledContainer,
  NodeCard,
  IconWrapper,
  Title,
} from "../chatBotStyles";

const NodeModal = ({ visible, onClose, selectedNodeFunc }) => {
  const [search, setSearch] = useState("");

  const nodeTypes = [
    {
      key: "message",
      type: "Message",
      icon: FaCommentDots,
      color: "#ff7f50",
      size: "24",
    },
    {
      key: "condition",
      type: "Condition",
      icon: FaCodeBranch,
      color: "#7b68ee",
      size: "24",
    },
    {
      key: "question",
      type: "Question",
      icon: FaQuestion,
      color: "#20b2aa",
      size: "24",
    },
  ];

  const filteredNodes = nodeTypes?.filter((node) =>
    node?.type?.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelectedNodeClick = (node) => {
    selectedNodeFunc(node);
    onClose();
  };

  return (
    <Modal
      className="custom-modal"
      open={visible}
      onCancel={onClose}
      footer={null}
      width={600}
      closable={false}
      title={
        <>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "linear-gradient(135deg, #862e9c)",
              padding: "10px",
              borderTopLeftRadius: "12px",
              borderTopRightRadius: "12px",
            }}
          >
            <Space size="middle">
              <Avatar
                size={45}
                shape="circle"
                style={{
                  backgroundColor: "#a61e4d",
                }}
                onClick={() => setOpen(false)}
                icon={
                  <FaShareNodes
                    style={{
                      fontSize: "20px",
                      color: "#fff",
                      cursor: "pointer",
                    }}
                  />
                }
              ></Avatar>
              <Typography.Text
                strong
                style={{
                  fontSize: 14,
                  color: "#fff",
                  letterSpacing: 0.5,
                  textTransform: "uppercase",
                }}
              >
                Create A New Node
              </Typography.Text>
            </Space>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                flex: 1,
                marginLeft: "20px",
              }}
            >
              <Avatar
                size={45}
                style={{ backgroundColor: "#fafafa", cursor: "pointer" }}
                icon={
                  <CloseOutlined
                    style={{ color: "#f06595", fontSize: "18px" }}
                  />
                }
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#d3d3d3")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "#fafafa")
                }
                onClick={onClose}
              />
            </div>
          </div>
        </>
      }
    >
      <div style={{ width: "100%", padding: "5px 20px" }}>
        <StyledGlobalFormInput
          placeholder="Search Nodes..."
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: "100%" }}
        />
      </div>
      <StyledContainer>
        {filteredNodes?.map((node) => (
          <NodeCard
            key={node.key}
            onClick={() => handleSelectedNodeClick(node)}
          >
            <IconWrapper>
              {<node.icon size={node?.size} color={node?.color} />}
            </IconWrapper>
            <Title>{node?.type}</Title>
          </NodeCard>
        ))}
      </StyledContainer>
    </Modal>
  );
};

export default NodeModal;
