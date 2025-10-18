import React, { useState } from "react";
import {
  Card,
  Typography,
  Tag,
  Modal as AntdModal,
  Form,
  Row,
  Col,
  Divider,
} from "antd";
import { CheckCircleOutlined } from "@ant-design/icons";
import DetailItem from "./DetailItem";
import { StyledButton, StyledInput } from "../../../common/styles/GlobalStyles";
import { capitalizeFirstLetter } from "../../../common/caps/Caps";
const { Title, Text } = Typography;

const AccountDetails = () => {
  const [open, setOpen] = useState(false);

  const onClose = () => {
    setOpen(false);
  };

  const onWebsiteCreate = (values) => {
    console.log(values, "this is for Add the website url");
  };

  return (
    <Card>
      <Title level={4}>
        Account Details
        <CheckCircleOutlined style={{ color: "green", marginLeft: 8 }} />{" "}
        <Text type="secondary">Account Verified</Text>
      </Title>
      <Divider />

      <div style={{ marginTop: 16 }}>
        <DetailItem
          label="Organization Name"
          value={`${localStorage.getItem("email_id")}`}
        />
        <DetailItem
          label="Registered Email ID"
          value={
            <>
              {localStorage.getItem("email_id")} <Tag color="orange">OWNER</Tag>
            </>
          }
        />
        <DetailItem
          label="Registered Customer Name"
          value={`${capitalizeFirstLetter(localStorage.getItem("fname"))}`}
        />
        <DetailItem label="Account ID" value="100156087" />
        <DetailItem label="Registration Date" value="20/03/2024" />
        <DetailItem
          label="Company Website URL"
          value={
            <StyledButton
              style={{
                backgroundColor: "#f1f3f5",
                color: "#000",
                padding: "10px",
              }}
              onClick={() => setOpen(true)}
            >
              + Add
            </StyledButton>
          }
        />
      </div>
      <AntdModal
        open={open}
        onCancel={onClose}
        footer={null}
        width={400}
        styles={{ body: { padding: "20px", borderRadius: "8px" } }}
      >
        <Row justify="space-between" align="middle">
          <Col>
            <Typography.Title level={4} style={{ fontWeight: "bold" }}>
              Add Website URL
            </Typography.Title>
          </Col>
        </Row>
        <Form onFinish={onWebsiteCreate} style={{ marginTop: 5 }}>
          <Form.Item name="website_url">
            <StyledInput placeholder="Enter Website URL*"></StyledInput>
          </Form.Item>
          <div
            style={{
              marginTop: 5,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-evenly",
            }}
          >
            <Form.Item>
              <StyledButton
                style={{
                  backgroundColor: "#f1f3f5",
                  color: "#000",
                }}
                onClick={onClose}
              >
                Cancel
              </StyledButton>
            </Form.Item>
            <Form.Item>
              <StyledButton htmlType="submit">Save</StyledButton>
            </Form.Item>
          </div>
        </Form>
      </AntdModal>
    </Card>
  );
};

export default AccountDetails;
