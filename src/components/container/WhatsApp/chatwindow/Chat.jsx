import React, { useState, useRef, useEffect } from "react";
import chatImage from "../../../../assets/chat.jpg";
import { Row, Col } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { startGetWhatsAppMsgList } from "../../../../actions/whatsApp/chat";
import NotChat from "../notchat/NotChat";
import ChatHeader from "../chatheader/ChatHeader";
import ChatBody from "../chatbody/ChatBody";
import ChatFooter from "../chatfooter/ChatFooter";

export default function Chat({ contact, emptyContact, key }) {
  const dispatch = useDispatch();
  const [replyMessage, setReplyMessage] = useState(null);
  const [isForward, setIsForWard] = useState(false);
  const [isExpired, setIsExpired] = useState(false);
  const [selectedMsg, setSelectedMsg] = useState([]);
  const [closeChat, setCloseChat] = useState("No");

  useEffect(() => {
    dispatch(startGetWhatsAppMsgList({ msgFrom: contact?.phone_number }));
  }, [contact?.phone_number]);

  const updateReplyMessage = (data) => {
    setReplyMessage(data);
  };

  const updateForwardState = (state) => {
    setIsForWard(state);
  };

  const updateSelectedMsg = (data) => {
    setSelectedMsg(data);
  };

  const updateChatPage = (data) => {
    setCloseChat(data);
  };

  useEffect(() => {
    setCloseChat(emptyContact);
  }, [emptyContact]);

  const addExpired = (value) => {
    setIsExpired(value);
  };

  const getMsgList = useSelector((state) => {
    return state.chatSlice?.getMessagesList || [];
  });

  const getLoading = useSelector((state) => {
    return state.chatSlice?.getMsgLoad || false;
  });

  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (getMsgList?.length > 0) {
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 200);
    }
  }, [getMsgList]);

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {closeChat === "Yes" ? (
        <div className="flex-1 flex items-center justify-center">
          <NotChat />
        </div>
      ) : (
        <>
          {/* Professional Chat Header */}
          <div className="flex-shrink-0 bg-white border-b border-gray-200">
            <ChatHeader
              contact={contact}
              key={key}
              addExpired={addExpired}
              updateChatPage={updateChatPage}
            />
          </div>

          {/* Professional Chat Body */}
          <div 
            className={`flex-1 overflow-y-auto bg-gray-100 thin-chat-scrollbar ${
              replyMessage ? "max-h-96" : ""
            }`}
            style={{
              backgroundImage: `url(${chatImage})`,
              backgroundSize: "cover",
              backgroundAttachment: "fixed"
            }}
          >
            <div
              ref={messagesEndRef}
              className="p-4 min-h-full"
            >
              <ChatBody
                contact={contact}
                updateReplyMessage={updateReplyMessage}
                updateForwardState={updateForwardState}
                updateSelectedMsg={updateSelectedMsg}
              />
            </div>
            <div ref={messagesEndRef} className="p-1" />
          </div>

          {/* Professional Chat Footer */}
          <div className="flex-shrink-0 bg-white border-t border-gray-200">
            <ChatFooter
              replyMessage={replyMessage && replyMessage}
              isForward={isForward}
              updateForwardState={updateForwardState}
              updateReplyMessage={updateReplyMessage}
              isExpired={isExpired}
              contact={contact}
              selectedMsg={selectedMsg}
            />
          </div>
        </>
      )}
    </div>
  );
}
