import { notification } from "antd";
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  InfoCircleOutlined,
} from "@ant-design/icons";
const showNotification = ({
  type = "success",
  message = "Notification Title",
  description = "This is the content of the notification.",
  placement = "top",
  actionText = null,
  onActionClick = null,
}) => {
  const validTypes = ["success", "error", "info"];
  const notificationType = validTypes.includes(type) ? type : "info";
  const styleMap = {
    success: {
      background: "linear-gradient(to right, #2ecc71, #27ae60)",
      animation: "shake-success 0.8s ease",
    },
    error: {
      background: "linear-gradient(to right, #e74c3c, #c0392b)",
      animation: "shake-error 0.8s ease",
    },
    info: {
      background: "linear-gradient(to right, #3498db, #2980b9)",
      animation: "shake-info 0.8s ease",
    },
  };

  const iconMap = {
    success: <CheckCircleOutlined />,
    error: <CloseCircleOutlined />,
    info: <InfoCircleOutlined />,
  };

  // Convert description to string to prevent React rendering errors
  const safeDescription = typeof description === 'object' && description !== null
    ? (description.message || description.Message || JSON.stringify(description))
    : String(description || '');

  notification.open({
    message: (
      <span style={{ fontWeight: "bold", fontSize: "16px", color: "#fff" }}>
        {String(message)}
      </span>
    ),
    description: (
      <span style={{ fontSize: "14px", color: "#e0e0e0" }}>{safeDescription}</span>
    ),
    icon: iconMap[notificationType],
    placement: placement,
    duration: 3, // Display for 3 seconds
    style: {
      borderRadius: "12px",
      boxShadow: "0 8px 20px rgba(0, 0, 0, 0.25)",
      padding: "16px",
      border: "1px solid #e6e6e6",
      color: "#fff",
      width: "400px",
      textAlign: "left",
      ...styleMap[notificationType],
    },
    btn: actionText ? (
      <button
        style={{
          backgroundColor: "#fff",
          color: "#3498db",
          border: "none",
          padding: "6px 12px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
        onClick={onActionClick}
      >
        {actionText}
      </button>
    ) : null,
    onClick: () => console.log("Notification Clicked!"),
  });
};

export default showNotification;
