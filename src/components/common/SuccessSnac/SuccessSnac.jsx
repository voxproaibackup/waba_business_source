import * as React from "react";
import { notification } from "antd";
import { CloseOutlined } from "@ant-design/icons";

const SuccessSnac = ({ open, successHandleClose, msg, severity }) => {
  React.useEffect(() => {
    if (open) {
      const notificationType = severity === "success" ? "success" :
                              severity === "error" ? "error" :
                              severity === "warning" ? "warning" : "info";

      notification[notificationType]({
        message: severity.charAt(0).toUpperCase() + severity.slice(1),
        description: msg,
        placement: "top",
        duration: 2,
        onClose: successHandleClose,
        closeIcon: <CloseOutlined />,
        style: {
          fontWeight: "bold",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
          fontSize: "15px",
        },
      });
    }
  }, [open, msg, severity, successHandleClose]);

  // Return null since notification is handled by Ant Design's global notification system
  return null;
};

export default SuccessSnac;
