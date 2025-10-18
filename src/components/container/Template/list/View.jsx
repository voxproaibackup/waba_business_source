import React from "react";
import { Row, Col, Card, Typography, Button, Divider } from "antd";
import { RiReplyLine } from "react-icons/ri";
import MediaComponent from "../mediaComp";
import { FaExternalLinkAlt } from "react-icons/fa";
import { MdPhoneMissed } from "react-icons/md";
import TemplateMediaComponent from "./TemplateMedia";
const { Text } = Typography;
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
    <>
      <Card>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            width: 0,
            height: 0,
            top: 0,
            borderStyle: "solid",
            borderWidth: "10px",
            borderColor: "#fff transparent transparent transparent",
            left: "-10px",
          }}
        ></div>
        <Row
          gutter={[16, 0]}
          className="thin-scrollbar"
          style={{ maxHeight: "65vh", overflowY: "auto", overflowX: "hidden" }}
        >
          <Col span={24} style={{ textAlign: "center" }}>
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
                source={
                  header?.format === "DOCUMENT"
                    ? header?.example?.header_handle[0]
                    : ""
                }
              />
            )}
          </Col>

          <Col span={24} style={{ fontSize: "15px" }}>
            {data?.components?.map((e, index) => (
              <Col span={24} key={index} style={{ textAlign: "left" }}>
                {e.type === "HEADER" && (
                  <Typography.Title
                    style={{
                      fontSize: "0.8rem",
                      // maxWidth: "45ch",
                      whiteSpace: "normal",
                      width: "100%",
                      color: "#000",
                    }}
                  >
                    {e.text}
                  </Typography.Title>
                )}
                {e.type === "BODY" && (
                  <Typography
                    style={{
                      fontSize: "0.8rem",
                      // maxWidth: "45ch",
                      whiteSpace: "normal",
                      width: "100%",
                      color: "#000",
                    }}
                  >
                    {e.text}
                  </Typography>
                )}
                {e.type === "FOOTER" && (
                  <Typography
                    style={{
                      fontSize: "0.7rem",

                      whiteSpace: "normal",
                      width: "100%",
                      color: "#000",
                    }}
                  >
                    {e.text}
                  </Typography>
                )}
              </Col>
            ))}
          </Col>
          <Col
            span={24}
            style={{ position: "absolute", bottom: "0", right: "0" }}
          >
            <Text>{formattedTime}</Text>
          </Col>

          {Buttons?.buttons?.length > 0 && (
            <Divider style={{ margin: "5px" }} />
          )}
          {Buttons?.buttons?.map((e, index) => (
            <Col span={24} key={index} style={{ textAlign: "center" }}>
              <Button
                icon={getIcon(e)}
                style={{ width: "100%", color: "#4dabf7", margin: "2px" }}
              >
                {e?.text || ""}
              </Button>
            </Col>
          ))}
        </Row>
      </Card>
    </>
  );
};

export default View;
