import React, { useEffect } from "react";
import { Row, Col, Typography, Avatar, Space, Spin } from "antd";
import dayjs from "dayjs";
import { BiCheck, BiCheckDouble } from "react-icons/bi";
import { MdError } from "react-icons/md";
import { LuLayoutTemplate } from "react-icons/lu";
import getIcon from "../geticon/getIcon";
import { startGetMessageInfo } from "../../../../actions/whatsApp/chat";
import { useDispatch, useSelector } from "react-redux";
import { capitalizeFirstLetter } from "../../../common/caps/Caps";

const MessageInfo = ({ message, contact }) => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(startGetMessageInfo({ msgId: message?.msgId }));
  }, [message?.msgId]);

  let msgBody = "";
  let imageId = "";

  if (message?.msgTo === contact?.phone_number) {
    if (message?.msgType === "text") {
      msgBody = JSON.parse(message?.msgTypeData)?.body || "";
    } else if (message?.msgType === "template") {
      msgBody = JSON.parse(message?.msgTypeData)?.name || "Template";
    } else if (message?.msgType === "image") {
      imageId = JSON.parse(message?.msgTypeData)?.id;
    } else if (message?.msgType === "button") {
      msgBody = message?.msgTypeData;
    } else {
      msgBody = "Invalid Format";
    }
  }

  const messageData = useSelector((state) => {
    return state?.chatSlice?.getMessageInfo || [];
  });

  const getLoading = useSelector((state) => {
    return state?.chatSlice?.getInfoLoad || false;
  });

  const getStatusIcon = {
    sent: (
      <BiCheck
        style={{
          fontSize: "1.2rem",
          color: "gray",
        }}
      />
    ),
    read: (
      <BiCheckDouble
        style={{
          fontSize: "1.2rem",
          color: "#4dabf7",
        }}
      />
    ),
    delivered: (
      <BiCheckDouble
        style={{
          fontSize: "1.2rem",
          color: "gray",
        }}
      />
    ),
    failed: (
      <MdError
        style={{
          fontSize: "1.2rem",
          color: "red",
        }}
      />
    ),
  };

  const renderErrorObject = (error) => {
    return Object.entries(error).map(([key, value]) => (
      <p
        key={key}
        style={{ marginLeft: typeof value === "object" ? "15px" : "0" }}
      >
        <strong>{key}:</strong>{" "}
        {typeof value === "object" && value !== null
          ? renderErrorObject(value)
          : value}
      </p>
    ));
  };

  return (
    <>
      <Spin spinning={getLoading}>
        <Row
          justify={message?.msgFrom === contact?.phone_number ? "start" : "end"}
          style={{
            marginBottom: "10px",
            background: `#e5ddd5 url("https://static.whatsapp.net/rsrc.php/v4/yl/r/gi_DckOUM5a.png") repeat`,
            padding: 10,
          }}
        >
          <Col>
            <div
              style={{
                maxWidth: "40ch",
                padding: "10px 15px",
                borderRadius: "10px",
                backgroundColor:
                  message?.msgFrom === contact?.phone_number
                    ? "#fff"
                    : "#d9fdd3",
                color: "#000",
                position: "relative",
                boxShadow: "0px 1px 3px rgba(0,0,0,0.2)",
                fontSize: "0.9rem",
                wordWrap: "break-word",
                margin:
                  message?.msgFrom?.toString() ===
                  contact?.phone_number?.toString()
                    ? "0 0 0 50px"
                    : "0 50px 0 0",
                textAlign: "start",
              }}
            >
              {message?.msgType === "text" ? (
                msgBody
              ) : message?.msgType === "template" ? (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    backgroundColor: "#f0f4ff",
                    padding: "12px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  <LuLayoutTemplate size={18} color="#1890ff" />
                  <span style={{ fontWeight: 600, color: "#1890ff" }}>
                    {msgBody}
                  </span>
                </div>
              ) : ["image", "audio", "video", "document", "sticker"].includes(
                  message?.msgType
                ) ? (
                <Avatar
                  size={50}
                  shape="square"
                  style={{
                    width: "100%",
                    backgroundColor: "#fff",
                    cursor: "pointer",
                  }}
                  icon={<>{getIcon(message?.msgType)}</>}
                />
              ) : message?.msgType === "button" ? (
                msgBody
              ) : null}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  width: 0,
                  height: 0,
                  top: 0,
                  borderStyle: "solid",
                  borderWidth: "10px",
                  borderColor:
                    message?.msgFrom === contact?.phone_number
                      ? "#fff transparent transparent transparent"
                      : "#d9fdd3 transparent transparent transparent",
                  right:
                    message?.msgFrom === contact?.phone_number
                      ? "unset"
                      : "-10px",
                  left:
                    message?.msgFrom === contact?.phone_number
                      ? "-10px"
                      : "unset",
                }}
              ></div>
              <Row justify="end" style={{ marginTop: "2px" }}>
                <Space size="small">
                  <Typography.Text
                    style={{ fontSize: "0.7rem", color: "#343a40" }}
                  >
                    {dayjs.unix(message?.msgTimestamp).format("hh:mm A")}
                  </Typography.Text>
                  {message?.msgFrom !== contact?.phone_number &&
                    (message?.msgStatus === "read" ? (
                      <BiCheckDouble
                        style={{ fontSize: "1.2rem", color: "#4dabf7" }}
                      />
                    ) : message?.msgStatus === "delivered" ? (
                      <BiCheckDouble
                        style={{ fontSize: "1.2rem", color: "gray" }}
                      />
                    ) : message?.msgStatus === "sent" ? (
                      <BiCheck style={{ fontSize: "1.2rem", color: "gray" }} />
                    ) : message?.msgStatus === "failed" ? (
                      <MdError style={{ fontSize: "1.2rem", color: "red" }} />
                    ) : null)}
                </Space>
              </Row>
            </div>
          </Col>
        </Row>
        <Row>
          {messageData?.length > 1 ? (
            <>
              {messageData?.map((message) => (
                <Col
                  span={24}
                  style={{ borderBottom: "1px solid lightgray", padding: 10 }}
                >
                  <Space direction="vertical" size={2}>
                    <Space size="small">
                      {getStatusIcon[message?.status]}
                      <Typography.Text strong style={{ color: "#495057" }}>
                        {capitalizeFirstLetter(message?.status)}
                      </Typography.Text>
                    </Space>
                    <Typography.Text
                      type="secondary"
                      style={{ fontSize: "0.8rem" }}
                    >
                      Today at{" "}
                      {dayjs.unix(message?.statusTimestamp).format("hh:mm A")}
                    </Typography.Text>
                  </Space>
                </Col>
              ))}
            </>
          ) : (
            <>
              {messageData?.map((message) => (
                <Col
                  span={24}
                  style={{ borderBottom: "1px solid lightgray", padding: 10 }}
                >
                  <Space direction="vertical" size={2}>
                    <Space size="small">
                      {getStatusIcon[message?.status]}
                      <Typography.Text strong style={{ color: "#495057" }}>
                        {capitalizeFirstLetter(message?.status)}
                      </Typography.Text>
                    </Space>
                    <Typography.Text
                      type="secondary"
                      style={{ fontSize: "0.8rem" }}
                    >
                      Today at{" "}
                      {dayjs.unix(message?.statusTimestamp).format("hh:mm A")}
                    </Typography.Text>
                    {message?.errors && (
                      <div>
                        {JSON.parse(message?.errors).map((error, index) => (
                          <React.Fragment key={index}>
                            {renderErrorObject(error)}
                          </React.Fragment>
                        ))}
                      </div>
                    )}
                  </Space>
                </Col>
              ))}
            </>
          )}
        </Row>
      </Spin>
    </>
  );
};

export default MessageInfo;
