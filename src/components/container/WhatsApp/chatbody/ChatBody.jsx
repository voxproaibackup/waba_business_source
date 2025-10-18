import React, { useEffect, useMemo } from "react";
import {
  startGetWhatsAppMsgList,
  startGetWhatsAppTemplates,
  startGetMessageAsRead,
} from "../../../../actions/whatsApp/chat";
import { useDispatch, useSelector } from "react-redux";
import MessageList from "../messagelist/MessageList";
import { Spin } from "antd";
import ChatInfoBanner from "../chatinfobanner/ChatInfoBanner";

const ChatBody = ({
  contact,
  updateReplyMessage,
  updateForwardState,
  updateSelectedMsg,
}) => {
  const dispatch = useDispatch();
  const phoneNumber = useMemo(() => contact?.phone_number, [contact]);

  useEffect(() => {
    dispatch(startGetWhatsAppTemplates());
  }, []);

  const getTemplates = useSelector((state) => {
    return state.chatSlice?.whatsAppTemplates || [];
  });

  useEffect(() => {
    if (phoneNumber) {
      dispatch(startGetWhatsAppMsgList({ msgFrom: phoneNumber }));
    }
  }, [phoneNumber, dispatch]);

  useEffect(() => {
    if (phoneNumber && contact?.unreadCount) {
      dispatch(startGetWhatsAppMsgList({ msgFrom: phoneNumber }));
    }
  }, [contact?.unreadCount]);

  const getMsgList = useSelector((state) => {
    return state.chatSlice?.getMessagesList || [];
  });

  const getLoading = useSelector((state) => {
    return state.chatSlice?.getMsgLoad || false;
  });

  useEffect(() => {
    if (contact?.unreadCount !== "0") {
      dispatch(startGetMessageAsRead({ phoneNum: contact?.phone_number })).then(
        (result) => {
          if (result?.meta?.requestStatus === "fulfilled") {
            console.log(result?.payload);
          }
        }
      );
    }
  }, [getMsgList]);

  return (
    <Spin spinning={getLoading} tip="please wait...">
      <ChatInfoBanner />
      <MessageList
        messageList={getMsgList}
        contact={contact}
        getTemplates={getTemplates}
        updateReplyMessage={updateReplyMessage}
        updateForwardState={updateForwardState}
        updateSelectedMsg={updateSelectedMsg}
      />
    </Spin>
  );
};

export default ChatBody;
