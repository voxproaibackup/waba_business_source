import React from "react";
import { Button, Result } from "antd";
import {
  UserOutlined,
  MailOutlined,
  LockOutlined,
  LoginOutlined,
  SendOutlined,
  AlertOutlined,
  BackwardFilled,
} from "@ant-design/icons";
const Status = ({
  icon,
  status,
  title,
  subTitle,
  handleUpdate,
  text,
  back,
  page,
}) => (
  <Result
    icon={icon}
    status={status}
    title={title}
    subTitle={subTitle}
    extra={[
      <>
        {back && (
          <Button
            icon={<BackwardFilled />}
            onClick={() => {
              back();
            }}
            type="primary"
            key="console"
            style={{ cursor: "pointer", color: "#000" }}
          >
            BAck
          </Button>
        )}
        {!page && (
          <Button
            icon={
              <LoginOutlined
                style={{
                  fontSize: "16px",
                  color: "#000",
                  cursor: "pointer",
                  transition: "transform 0.3s ease, z-index 0s ease 0.3s",
                }}
              />
            }
            onClick={handleUpdate}
            type="primary"
            key="console"
            style={{ cursor: "pointer", color: "#000" }}
          >
            {text}
          </Button>
        )}
      </>,
    ]}
  />
);
export default Status;
