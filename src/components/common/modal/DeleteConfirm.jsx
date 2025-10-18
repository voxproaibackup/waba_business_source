import React from "react";
import { Popconfirm, Avatar } from "antd";
import { DeleteOutlined, ExclamationCircleOutlined } from "@ant-design/icons";

const DeleteConfirmation = ({
  onConfirm,
  onCancel,
  title = "Are you sure you want to delete this?",
  icon = <ExclamationCircleOutlined style={{ color: "#f5222d" }} />,
}) => {
  return (
    <Popconfirm
      title={title}
      onConfirm={onConfirm}
      onCancel={onCancel}
      okText="Yes, Delete"
      cancelText="Cancel"
      icon={icon}
    >
      <Avatar
        style={{
          backgroundColor: "#f5222d",
          cursor: "pointer",
        }}
        icon={<DeleteOutlined />}
      />
    </Popconfirm>
  );
};

export default DeleteConfirmation;
