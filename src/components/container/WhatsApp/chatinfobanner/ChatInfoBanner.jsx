import React from "react";
import { Row, Col, Tag, Typography } from "antd";
import { RiLockFill } from "react-icons/ri";

const ChatInfoBanner = () => {
  return (
    <Row justify="center" align="middle" style={{ marginBottom: "10px" }}>
      <Col
        span={24}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {/* <div
          style={{
            backgroundColor: "#fff",
            padding: "4px 12px",
            borderRadius: "12px",
            fontSize: "14px",
            fontWeight: 500,
            color: "#666",
            marginBottom: "15px",
          }}
        >
          Today
        </div> */}
        <Tag
          color="#fff3cd"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            borderRadius: "8px",
            border: "1px solid #ffeeba",
            padding: "6px 12px",
            color: "#856404",
            fontSize: "14px",
            textOverflow: "ellipsis",
            maxWidth: "65%",
            whiteSpace: "normal",
            wordBreak: "break-word",
          }}
        >
          <Typography.Text
            style={{
              color: "#856404",
              textAlign: "center",
            }}
          >
            <RiLockFill size={14} color="#856404" /> Messages are{" "}
            <span style={{ fontWeight: 600 }}>end-to-end encrypted. </span>
            No one outside of this chat,not even Whatsapp, can read or listen to
            them.Click to learn more
          </Typography.Text>
        </Tag>
      </Col>
    </Row>
  );
};

export default ChatInfoBanner;
