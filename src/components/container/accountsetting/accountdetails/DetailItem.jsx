import React from "react";
import { Typography } from "antd";
const { Text } = Typography;

const DetailItem = ({ label, value }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "10px 0",
      borderBottom:
        label !== "Company Website URL" ? "1px solid lightgray" : "none",
    }}
  >
    <Text strong>{label}</Text>
    <Text>{value}</Text>
  </div>
);

export default DetailItem;
