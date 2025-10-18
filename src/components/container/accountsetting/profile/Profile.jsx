import React from "react";
import { Form, Upload, Avatar, Row, Col, Tooltip } from "antd";
import { UploadOutlined, DeleteOutlined } from "@ant-design/icons";
import { StyledButton, StyledInput } from "../../../common/styles/GlobalStyles";

const Profile = () => {
  const handleUpload = ({ file }) => {
    console.log("Uploaded file:", file);
  };

  const handleDeleteImage = () => {
    console.log("this is for deleting image ");
  };

  const handleSaveProfileInfo = (values) => {
    console.log(values, "this is for profile");
  };

  const initialFormData = {
    fullName: `${localStorage.getItem("fname")} ${localStorage.getItem(
      "lname"
    )}`,
    email: `${localStorage.getItem("email_id")}`,
    role: `${localStorage.getItem("role")}`,
  };

  return (
    <Form layout="vertical">
      <Row gutter={[16]} style={{ width: "100%" }}>
        <Col span={24}>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              gap: 10,
              alignItems: "center",
            }}
          >
            <Form.Item>
              <Avatar
                size={200}
                src={"https://www.w3schools.com/w3images/avatar2.png"}
                style={{ backgroundColor: "#f1f4f5" }}
              />
            </Form.Item>
            <Form.Item>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Upload showUploadList={false} onChange={handleUpload}>
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: "50%",
                      backgroundColor: "#f0f0f0",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      cursor: "pointer",
                    }}
                  >
                    <Tooltip title="Replace Image">
                      <UploadOutlined style={{ fontSize: 20 }} />
                    </Tooltip>
                  </div>
                </Upload>

                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: "50%",
                    backgroundColor: "#f0f0f0",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    cursor: "pointer",
                  }}
                  onClick={handleDeleteImage}
                >
                  <Tooltip title="Delete Image">
                    <DeleteOutlined style={{ fontSize: 20, color: "red" }} />
                  </Tooltip>
                </div>
              </div>
            </Form.Item>
          </div>
        </Col>
        <Form onFinish={handleSaveProfileInfo} initialValues={initialFormData}>
          <Row gutter={[16, 24]}>
            <Col span={8}>
              <Form.Item label="Full Name" name="fullName">
                <StyledInput placeholder="Enter your full name" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Email" name="email">
                <StyledInput placeholder="Enter your email" disabled />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Phone" name="phone">
                <StyledInput placeholder="Enter your phone number" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Role" name="role">
                <StyledInput disabled />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Bio" name="bio">
                <StyledInput placeholder="Enter your bio" />
              </Form.Item>
            </Col>
            <Col
              span={24}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Form.Item>
                <StyledButton style={{ width: "100%" }} html="submit">
                  Save Changes
                </StyledButton>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Row>
    </Form>
  );
};

export default Profile;
