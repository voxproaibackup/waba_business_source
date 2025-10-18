import React from "react";
import getIcon from "../geticon/getIcon";
import { Tooltip, Avatar } from "antd";

const ReplyMessage = ({ msgData, contact }) => {
  const containsEmojiCode = (text) => {
    const emojiRegex = /[\p{Emoji_Presentation}\p{Extended_Pictographic}]/u;
    return emojiRegex.test(text);
  };

  let msgBody = "";
  let imageId = "";
  try {
    if (msgData?.msgType === "text") {
      if (msgData?.msgTo !== contact?.phone_number) {
        msgBody = JSON.parse(msgData?.msgTypeData)?.body;
      } else if (msgData?.msgType === "reaction") {
        msgBody = JSON.parse(msgData?.msgTypeData)?.emoji || "emoji";
      } else {
        if (msgData?.msgType === "reaction") {
          msgBody = JSON.parse(msgData?.msgTypeData)?.emoji || "emoji";
        } else {
          msgBody = JSON.parse(msgData?.msgTypeData)?.body || "";
        }
      }
    } else if (msgData?.msgType === "template") {
      msgBody = JSON.parse(msgData?.msgTypeData)?.name || "Template";
    } else if (msgData?.msgType === "image") {
      imageId = JSON.parse(msgData?.msgTypeData)?.id;
    } else if (msgData?.msgType === "button") {
      msgBody = msgData?.msgTypeData;
    } else {
      if (msgData?.msgType === "reaction") {
        msgBody = JSON.parse(msgData?.msgTypeData)?.emoji || "emoji";
      } else {
        msgBody = "Invalid Format";
      }
    }
  } catch (error) {
    console.error("Error parsing msgTypeData:", error);
  }

  return (
    <div
      style={{
        position: "relative",
        backgroundColor: "#ced4da",
        padding: "10px",
        borderRadius: "8px",
        boxShadow: "0px 1px 3px rgba(0,0,0,0.2)",
        fontWeight: "400",
        fontSize: 14,
        opacity: 0.8,
        borderLeft: "5px solid green",
        width: "100%",
        display: "flex",
        alignItems: "flex-start",
        flexDirection: "column",
        justifyContent: "flex-start",
        textAlign: "left",
        maxHeight: "150%",
        maxWidth: "100%",
        wordBreak: "break-word",
        overflowWrap: "break-word",
        whiteSpace: "normal",
        overflowY: "auto",
      }}
      className="thin-scrollbar"
    >
      {msgData?.msgFrom !== contact?.phone_number ? (
        <span style={{ color: "#1098ad", fontWeight: "500" }}>You</span>
      ) : (
        <span
          style={{
            color: "#1098ad",
            fontWeight: "500",
            fontSize: "16px",
          }}
        >
          {contact?.displayName
            ? contact?.displayName
            : contact?.name
            ? contact?.name
            : contact?.phone_number}
        </span>
      )}
      {msgData?.msgType === "text" ? (
        containsEmojiCode(msgBody) ? (
          <>
            <span style={{ fontSize: "25px" }}>{msgBody}</span>
          </>
        ) : (
          <>{msgBody}</>
        )
      ) : msgData?.msgType === "template" ? (
        <Tooltip title="Template Message">
          <div
            style={{
              backgroundColor: "#f0f4ff",
              padding: "10px",
              borderRadius: "8px",
              boxShadow: "0px 1px 3px rgba(0,0,0,0.2)",
              fontWeight: "bold",
            }}
          >
            {msgBody}
          </div>
        </Tooltip>
      ) : ["image", "audio", "video", "document", "sticker"].includes(
          msgData?.msgType
        ) ? (
        <Avatar
          size={50}
          shape="square"
          style={{
            backgroundColor: "#fff",
            cursor: "pointer",
          }}
          icon={getIcon(msgData?.msgType)}
        />
      ) : msgData?.msgType === "button" ? (
        <p>{msgBody}</p>
      ) : msgData?.msgType === "reaction" ? (
        <>
          <span style={{ fontSize: "25px" }}>{msgBody}</span>
        </>
      ) : msgData?.msgType === "location" ? (
        <>
          <Avatar
            size={50}
            shape="square"
            style={{
              backgroundColor: "#fff",
              cursor: "pointer",
            }}
            icon={getIcon(msgData?.msgType)}
          />
        </>
      ) : (
        <>
          <p>Invalid Format</p>
        </>
      )}
    </div>
  );
};

export default ReplyMessage;
