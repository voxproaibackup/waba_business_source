import { Avatar, Typography } from "antd";
import { RiChatUnreadFill } from "react-icons/ri";

const NoUnreadMessages = () => {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <Avatar size={150} style={{ backgroundColor: "#fff9db" }}>
        <RiChatUnreadFill size={60} color="#ffd43b" />
      </Avatar>
      <Typography.Title level={4} style={{ marginTop: 10 }}>
        No Unread Messages
      </Typography.Title>
      <Typography.Text type="secondary">
        You're all caught up! Check back later for new messages.
      </Typography.Text>
    </div>
  );
};

export default NoUnreadMessages;
