import React, { useEffect } from "react";
import { notification } from "antd";
import { CloseOutlined } from "@ant-design/icons";

export default function CustomSnackBar({ open, handleClose, error }) {
  useEffect(() => {
    if (open) {
      notification.error({
        message: "Error",
        description: error && error.length > 0 ? error[0] : "An error occurred",
        placement: "top",
        duration: 2,
        onClose: handleClose,
        closeIcon: <CloseOutlined />,
        style: {
          backgroundColor: "#FCD0D0",
          color: "#D32F2F",
          fontWeight: "bold",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
          fontSize: "15px",
        },
      });
    }
  }, [open, error, handleClose]);

  // Return null since notification is handled by Ant Design's global notification system
  return null;
}
