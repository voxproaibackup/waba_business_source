import React from "react";
import { StyledLoginButton } from "../../../common/styles/GlobalStyles";
import { MessageOutlined } from "@ant-design/icons";
import { Typography, Tag } from "antd";
import { RiLockFill } from "react-icons/ri";
import companyLogo from "../../../../assets/voxpro.ico";

const { Title, Paragraph } = Typography;

const NotChat = () => {
  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "76vh",
        textAlign: "center",
        backgroundColor: "#F0F2F5",
        //borderLeft: "1px solid #D1D7DB",
      }}
    >
      <article style={{ marginBottom: "20px" }}>
        <img
          //src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          src={companyLogo}
          alt="WhatsApp Logo"
          style={{ width: "120px" }}
        />
      </article>
      <Paragraph style={{ color: "#667781", fontSize: "14px" }}>
        Send and receive messages without keeping your phone online.
        <br />
        Use WhatsApp on up to 4 linked devices and 1 phone at the same time.
      </Paragraph>
      <footer
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
          marginTop: "20px",
          color: "#008069",
          fontSize: "14px",
          cursor: "pointer",
        }}
      >
        <StyledLoginButton
          icon={<MessageOutlined style={{ fontSize: "16px", color: "#fff" }} />}
        >
          Start a New Chat By Selecting New Contact
        </StyledLoginButton>
      </footer>
      <Typography.Text style={{ marginTop: "50px", color: "#0ca678" }}>
        <RiLockFill size={14} color="#0ca678" /> Your Personal Messages are{" "}
        <span style={{ fontWeight: 600 }}>end-to-end encrypted. </span>
      </Typography.Text>
    </section>
  );
};

export default NotChat;
