import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { startGetMessageByid } from "../../../../actions/whatsApp/chat";
import { Tooltip, Avatar } from "antd";
import getIcon from "../geticon/getIcon";

const ChildMessage = ({ context, contact }) => {
  const dispatch = useDispatch();
  const [prevMsgId, setPrevMsgId] = useState(null);
  const [msgData, setMsgData] = useState({});

  useEffect(() => {
    dispatch(startGetMessageByid({ msgId: context?.id }));
  }, [context?.id, dispatch]);

  const messageData = useSelector((state) => state.chatSlice?.getMessage || {});
  const msgLoad = useSelector((state) => state.chatSlice?.getMsgLoad || false);

  useEffect(() => {
    if (messageData?.msgId === context?.id) {
      setMsgData(messageData);
    }
  }, [messageData, context?.id]);

  if (msgLoad) return <p>Loading...</p>;
  if (!msgData?.msgType) return null;

  let msgBody = "";
  let imageId = "";

  try {
    if (msgData?.msgType === "text") {
      if (msgData?.msgTo !== contact?.phone_number) {
        msgBody = JSON.parse(msgData?.msgTypeData)?.body;
      } else {
        msgBody = JSON.parse(msgData?.msgTypeData)?.body || "";
      }
    } else if (msgData?.msgType === "template") {
      msgBody = JSON.parse(msgData?.msgTypeData)?.name || "Template";
    } else if (msgData?.msgType === "image") {
      imageId = JSON.parse(msgData?.msgTypeData)?.id;
    } else if (msgData?.msgType === "button") {
      msgBody = msgData?.msgTypeData;
    } else {
      msgBody = "Invalid Format";
    }
  } catch (error) {
    console.error("Error parsing msgTypeData:", error);
  }

  return (
    <div
      style={{
        position: "relative",
        backgroundColor: "#e9ecef",
        padding: "10px",
        borderRadius: "8px",
        boxShadow: "0px 1px 3px rgba(0,0,0,0.2)",
        fontWeight: "500",
        opacity: 0.8,
        borderLeft: context?.from ? "5px solid #0ca678" : "5px solid #0ca678",
        marginBottom: "5px",
        maxHeight: "150%",
        width: "100%",
        maxWidth: "100%",
        wordBreak: "break-word",
        overflowWrap: "break-word",
        whiteSpace: "normal",
        overflowY: "auto",
        display: "flex",
        alignItems: "flex-start",
        flexDirection: "column",
        justifyContent: "flex-start",
        textAlign: "left",
      }}
    >
      {msgData?.msgFrom !== contact?.phone_number ? (
        <span style={{ color: "#1098ad", fontWeight: "500" }}>You</span>
      ) : (
        <span style={{ color: "#1098ad", fontWeight: "500", fontSize: 16 }}>
          {contact?.displayName
            ? contact?.displayName
            : contact?.name
            ? contact?.name
            : contact?.phone_number}
        </span>
      )}
      {msgData?.msgType === "text" ? (
        <p>{msgBody}</p>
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
      ) : (
        <p>Invalid Format</p>
      )}
      {console.log(context, "this is msg data")}
    </div>
  );
};

export default ChildMessage;
