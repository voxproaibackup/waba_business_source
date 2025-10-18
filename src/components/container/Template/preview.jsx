import React from "react";
import { Card, Typography, Divider, Button, Space, Flex, Row, Col } from "antd";

const { Title } = Typography;
const isBase64 = (string) => {
  try {
    return string.startsWith("data:");
  } catch (e) {
    return false;
  }
};
const renderMarkdown = (inputText) => {
  return inputText
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>");
};
const backGround = {
  position: "fixed",
  height: "75%",
  width: "28%",
  margin: "0 auto",
  marginTop: "30px",
  marginLeft: 10,
  overFlow: "auto",
  backgroundSize: "cover",
  backgroundAttachment: "fixed",
};
const Preview = ({ data, buttonData, renderTemplate, renderPreview }) => {
  return (
    <Card size="small" style={backGround} cover={<>{renderPreview()}</>}>
      <Title
        level={3}
        style={{ fontSize: "19px", color: "#000", marginBottom: "10px" }}
      >
        {data.headerText}
      </Title>
      <Typography.Paragraph
        style={{
          fontSize: "15px",
          color: "#000",
          lineHeight: 1.5,
          marginBottom: "5px",
        }}
      >
        <div
          dangerouslySetInnerHTML={{
            __html: renderMarkdown(renderTemplate() || ""),
          }}
        />
      </Typography.Paragraph>
      <Typography.Text
        style={{ fontSize: "12px", color: "#000", marginBottom: "5px" }}
      >
        {data.footer}
      </Typography.Text>
      <Divider style={{ marginBottom: "10px" }} />

      <Row gutter={[16, 16]} justify="center">
        {buttonData.map((button, index) => (
          <Col span={12} key={index}>
            <Button
              type="primary"
              style={{
                backgroundColor: "green",
                color: "#fff",
                width: "100%",
              }}
            >
              {button.text}
            </Button>
          </Col>
        ))}
      </Row>
    </Card>
  );
};

export default Preview;
