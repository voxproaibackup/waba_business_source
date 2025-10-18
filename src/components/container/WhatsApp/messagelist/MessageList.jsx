import React, { useState } from "react";
import { Row, Typography } from "antd";
import MessageItem from "../messageitem/MessageItem";
import dayjs from "dayjs";
import MessageDate from "../messagedate/MessageDate";

const MessageList = ({
  messageList,
  contact,
  getTemplates,
  updateReplyMessage,
  updateForwardState,
  updateSelectedMsg,
}) => {
  const [hoveredMsgId, setHoveredMsgId] = useState(null);

  return (
    <>
      {messageList?.messages?.map((msg, index) => {
        const currentDate = dayjs.unix(msg?.timestamp).format("DD MMM YYYY");
        const prevMsg = messageList[index - 1];
        const prevDate = prevMsg
          ? dayjs.unix(prevMsg?.timestamp).format("DD MMM YYYY")
          : null;

        return (
          <React.Fragment key={msg.id}>
            {currentDate !== prevDate && (
              <Row
                justify="center"
                style={{
                  marginBottom: "10px",
                  position: "sticky",
                }}
              >
                <Typography.Text>
                  <MessageDate timestamp={msg?.timestamp} />
                </Typography.Text>
              </Row>
            )}
            <MessageItem
              index={index}
              msg={msg}
              contact={contact}
              hoveredMsgId={hoveredMsgId}
              setHoveredMsgId={setHoveredMsgId}
              getTemplates={getTemplates}
              updateReplyMessage={updateReplyMessage}
              updateForwardState={updateForwardState}
              updateSelectedMsg={updateSelectedMsg}
            />
          </React.Fragment>
        );
      })}
    </>
  );
};

export default MessageList;
