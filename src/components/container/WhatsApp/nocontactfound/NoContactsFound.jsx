import { Avatar, Typography } from "antd";
import { RiContactsFill } from "react-icons/ri";

const NoContactsFound = () => {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <Avatar size={150} style={{ backgroundColor: "#E6F7FF" }}>
        <RiContactsFill size={70} color="#1890ff" />
      </Avatar>
      <Typography.Title level={4} style={{ marginTop: 10 }}>
        No Contacts Found
      </Typography.Title>
      <Typography.Text type="secondary">
        No matching contacts found. Try searching with a different name or
        number.
      </Typography.Text>
    </div>
  );
};

export default NoContactsFound;
