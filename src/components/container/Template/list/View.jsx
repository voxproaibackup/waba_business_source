import React from "react";
import { Row, Col, Card, Typography, Button, Divider, Avatar, Space } from "antd";
import { RiReplyLine } from "react-icons/ri";
import { FaExternalLinkAlt, FaWhatsapp } from "react-icons/fa";
import { MdPhoneMissed } from "react-icons/md";
import TemplateMediaComponent from "./TemplateMedia";
import styled from "styled-components";

const { Text, Title } = Typography;

// WhatsApp-style preview container
const PreviewContainer = styled.div`
  background: linear-gradient(to bottom, #075e54 0%, #128c7e 100%);
  padding: 20px;
  border-radius: 12px;
  min-height: 600px;
  position: relative;
`;

const PhoneHeader = styled.div`
  background: #075e54;
  color: white;
  padding: 12px 16px;
  border-radius: 12px 12px 0 0;
  display: flex;
  align-items: center;
  gap: 12px;
  margin: -20px -20px 20px -20px;
`;

const MessageBubble = styled(Card)`
  background: #dcf8c6 !important;
  border-radius: 8px !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1) !important;
  border: none !important;
  position: relative;
  max-width: 100%;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: -8px;
    width: 0;
    height: 0;
    border-style: solid;
    border-width: 0 0 10px 10px;
    border-color: transparent transparent #dcf8c6 transparent;
  }

  .ant-card-body {
    padding: 8px 12px !important;
  }
`;

const PreviewLabel = styled.div`
  text-align: center;
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
  margin-bottom: 16px;
  padding: 8px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 20px;
`;

const ButtonWrapper = styled(Button)`
  background: white !important;
  color: #128c7e !important;
  border: none !important;
  font-weight: 500 !important;

  &:hover {
    background: #f0f0f0 !important;
    color: #075e54 !important;
  }
`;
const View = ({ data }) => {
  console.log(data, "data");
  const currentTimestamp = Date.now();
  const currentDate = new Date(currentTimestamp);
  let hours = currentDate.getHours();
  const minutes = currentDate.getMinutes();
  const amOrPm = hours >= 12 ? "pm" : "am";
  hours = hours % 12;
  hours = hours ? hours : 12;
  const formattedTime = `${hours}:${
    minutes < 10 ? "0" + minutes : minutes
  } ${amOrPm}`;
  // const header = data?.components?.find((e) => e.type === "HEADER");
  // const Buttons = data?.components?.find((e) => e.type === "BUTTONS");
  const header = Array.isArray(data?.components)
    ? data.components.find((e) => e.type === "HEADER")
    : null;
  const Buttons = Array.isArray(data?.components)
    ? data.components.find((e) => e.type === "BUTTONS")
    : null;
  const getIcon = (e) => {
    if (e?.type === "URL") {
      return <FaExternalLinkAlt />;
    } else if (e?.type === "PHONE_NUMBER") {
      return <MdPhoneMissed style={{ fontSize: "18px" }} />;
    } else if (e?.type === "QUICK_REPLY") {
      return <RiReplyLine style={{ fontSize: "18px" }} />;
    }
    return;
  };
  return (
    <PreviewContainer>
      <PhoneHeader>
        <Avatar
          size={40}
          icon={<FaWhatsapp />}
          style={{ background: '#25D366' }}
        />
        <Space direction="vertical" size={0}>
          <Text strong style={{ color: 'white', fontSize: '16px' }}>
            Your Business Name
          </Text>
          <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px' }}>
            WhatsApp Business
          </Text>
        </Space>
      </PhoneHeader>

      <PreviewLabel>
        ⚡ Live Template Preview
      </PreviewLabel>

      <MessageBubble>
        <Row gutter={[0, 8]}>
          {/* Header Media */}
          <Col span={24} style={{ textAlign: "center", marginBottom: 8 }}>
            {header?.format === "VIDEO" && (
              <TemplateMediaComponent
                type={"video"}
                source={header?.example?.header_handle[0]}
              />
            )}
            {header?.format === "IMAGE" && (
              <TemplateMediaComponent
                type={"image"}
                source={header?.example?.header_handle[0]}
              />
            )}
            {header?.format === "DOCUMENT" && (
              <TemplateMediaComponent
                type={"document"}
                source={header?.example?.header_handle[0]}
              />
            )}
          </Col>

          {/* Template Content */}
          <Col span={24}>
            {data?.components?.map((e, index) => (
              <div key={index} style={{ marginBottom: 4 }}>
                {e.type === "HEADER" && e.format === "TEXT" && (
                  <Title
                    level={5}
                    style={{
                      margin: 0,
                      marginBottom: 8,
                      fontSize: "15px",
                      fontWeight: "600",
                      color: "#000",
                    }}
                  >
                    {e.text || <span style={{color: '#999'}}>Header text...</span>}
                  </Title>
                )}
                {e.type === "BODY" && (
                  <Text
                    style={{
                      fontSize: "14px",
                      display: "block",
                      lineHeight: "1.5",
                      color: "#000",
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {e.text || <span style={{color: '#999'}}>Body text...</span>}
                  </Text>
                )}
                {e.type === "FOOTER" && (
                  <Text
                    style={{
                      fontSize: "12px",
                      display: "block",
                      marginTop: 8,
                      color: "#667781",
                      fontStyle: "italic",
                    }}
                  >
                    {e.text || <span style={{color: '#999'}}>Footer text...</span>}
                  </Text>
                )}
              </div>
            ))}
          </Col>

          {/* Timestamp */}
          <Col span={24} style={{ textAlign: "right", marginTop: 4 }}>
            <Text style={{ fontSize: "11px", color: "#667781" }}>
              {formattedTime}
            </Text>
          </Col>

          {/* Buttons */}
          {Buttons?.buttons?.length > 0 && (
            <>
              <Col span={24}>
                <Divider style={{ margin: "12px 0 8px 0" }} />
              </Col>
              {Buttons?.buttons?.map((e, index) => (
                <Col span={24} key={index}>
                  <ButtonWrapper
                    icon={getIcon(e)}
                    block
                    size="large"
                    style={{
                      marginBottom: 4,
                      textAlign: 'center',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px'
                    }}
                  >
                    {e?.text || "Button"}
                  </ButtonWrapper>
                </Col>
              ))}
            </>
          )}
        </Row>
      </MessageBubble>

      <div style={{
        textAlign: 'center',
        marginTop: 16,
        color: 'rgba(255,255,255,0.5)',
        fontSize: '11px'
      }}>
        Preview updates as you type
      </div>
    </PreviewContainer>
  );
};

export default View;
