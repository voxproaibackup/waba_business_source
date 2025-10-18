import React from "react";
import { Modal, Button, Space, Typography } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import { BarLoader } from "react-spinners";
import { StyledTypography } from "../styles/GlobalStyles";

const { Text } = Typography;

const ConfirmationModal = ({
  open,
  handleClose,
  handleConfirm,
  deletedata,
  loading,
}) => {
  return (
    <Modal
      title={
        <div
          style={{
            fontWeight: "bold",
            background: "linear-gradient(45deg, #ff5e4a 82%, #ffe3e3 18%)",
            padding: "10px",
            lineHeight: "1.2",
            color: "#fff",
            fontSize: "18px",
            borderRadius: "6px 6px 0 0",
            margin: "-20px -24px 20px -24px",
          }}
        >
          Confirm Deletion
        </div>
      }
      open={open}
      onCancel={!loading ? handleClose : undefined}
      closable={!loading}
      closeIcon={<CloseOutlined style={{ color: "#ff8773" }} />}
      width={400}
      footer={null}
      maskClosable={!loading}
    >
      <div style={{ textAlign: "center", padding: "16px 0" }}>
        <Space direction="vertical" align="center" size="middle">
          <Text strong style={{ fontSize: "15px" }}>
            Are you sure you want to delete -
          </Text>
          <Space align="center">
            <Text strong style={{ color: "#000", fontSize: "18px" }}>
              {deletedata}
            </Text>
            <Text strong>?</Text>
          </Space>

          {loading && (
            <div style={{ margin: "16px 0" }}>
              <BarLoader color="#000" size={12} />
            </div>
          )}
        </Space>
      </div>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <Space>
          <Button
            type="primary"
            onClick={handleConfirm}
            size="small"
            disabled={loading}
            style={{
              background: "#1890ff",
              borderColor: "#1890ff",
            }}
          >
            Yes
          </Button>
          <Button
            onClick={handleClose}
            size="small"
            disabled={loading}
            danger
          >
            Cancel
          </Button>
        </Space>
      </div>
    </Modal>
  );
};

export default ConfirmationModal;
