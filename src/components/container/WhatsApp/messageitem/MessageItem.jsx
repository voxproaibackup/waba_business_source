import React, { useState } from "react";
import {
  Row,
  Col,
  Typography,
  Tooltip,
  Space,
  Dropdown,
  Menu,
  Avatar,
  Modal as AntdModal,
  Drawer,
} from "antd";
import { LuLayoutTemplate } from "react-icons/lu";
import dayjs from "dayjs";
import { MdError } from "react-icons/md";
import { BiCheckDouble } from "react-icons/bi";
import { FaAngleDown, FaEye } from "react-icons/fa";
import { MdInfoOutline, MdReply, MdForward } from "react-icons/md";
import { BiCheck } from "react-icons/bi";
import ChildMessage from "../childmessage/ChildMessage";
import getIcon from "../geticon/getIcon";
import { GreenCheckbox } from "../../../common/styles/GlobalStyles";
import MediaComponent from "../../Template/mediaComp";
import { useDispatch, useSelector } from "react-redux";
import {
  startGetMediaById,
  resetGetMedia,
  startGetMessageAsRead,
} from "../../../../actions/whatsApp/chat";
import { startAgentMarkAsRead } from "../../../../actions/whatsApp/agentChat";
import View from "../../Template/list/View";
import MessageInfo from "../messageInfo/MessageInfo";
import { isJsonString } from "../../../common/isjsonstring/isJsonString";

const MessageItem = ({
  index,
  msg,
  contact,
  getTemplates,
  updateReplyMessage,
  updateForwardState,
  updateSelectedMsg,
}) => {
  const dispatch = useDispatch();
  const [selectedMsg, setSelectedMsg] = useState([]);
  const [isForward, setIsForWard] = useState(false);
  const [hoveredMsgId, setHoveredMsgId] = useState(false);
  const [message, setMessage] = useState({});
  const [messageInfoOpen, setMessagesInfoOpen] = useState(false);
  const [viewMedia, setViewMedia] = useState(false);
  const [previewMediaType, setPreviewMediaType] = useState("");
  const [viewModal, setViewModal] = useState(false);
  const [viewTemplate, setViewTemplate] = useState(null);

  const filterTemplate = (name) =>
    getTemplates?.data?.filter((template) => template?.name === name) || [];

  const handleMessageRead = (msg) => {
    console.log(msg);
    if (contact?.unreadCount !== "0") {
      // Use agent endpoint for agents, admin endpoint for admins
      const userRole = localStorage.getItem("role") || localStorage.getItem("user_type");
      const isAgent = userRole?.toLowerCase() === "agent";

      const markAsReadAction = isAgent ? startAgentMarkAsRead : startGetMessageAsRead;

      dispatch(markAsReadAction({ phoneNum: contact?.phone_number })).then(
        (result) => {
          if (result?.meta?.requestStatus === "fulfilled") {
            console.log(result?.payload);
          }
        }
      );
    }
  };

  const handleMessageInfoDrawerOpen = (msg) => {
    setMessage(msg);
    setMessagesInfoOpen(true);
  };

  const handleForward = (msg) => {
    updateForwardState(true);
    setIsForWard(true);
    updateSelectedMsg([msg]);
    setSelectedMsg([msg]);
    console.log(msg, "selected msg");
  };

  const handleReplyClick = (msg) => {
    updateReplyMessage(msg);
  };

  const messageOptionsList = [
    {
      key: "markas_read",
      label: "Mark as Read",
      icon: <FaEye />,
      condition: (msg) => contact?.phone_number !== msg?.msgTo,
      onClick: handleMessageRead,
    },
    {
      key: "message_info",
      label: "Message Info",
      icon: <MdInfoOutline />,
      condition: (msg) => contact?.phone_number === msg?.msgTo,
      onClick: handleMessageInfoDrawerOpen,
    },
    {
      key: "reply",
      label: "Reply",
      icon: <MdReply />,
      onClick: (msg) => handleReplyClick(msg),
    },
    // { key: "copy", label: "Copy", icon: <MdContentCopy /> },
    // { key: "react", label: "React", icon: <MdTagFaces /> },
    {
      key: "forward",
      label: "Forward",
      icon: <MdForward />,
      onClick: handleForward,
    },
    // { key: "pin", label: "Pin", icon: <MdPushPin /> },
    // { key: "star", label: "Star", icon: <MdStarBorder /> },
    // { key: "delete", label: "Delete", icon: <MdDelete /> },
  ];

  const messageOptions = (index, msg) => (
    <Menu
      style={{
        padding: 10,
        width: 180,
        borderRadius: 0,
        maxHeight: 250,
        overflowY: "auto",
      }}
      className="thin-scrollbar"
    >
      {messageOptionsList.map(({ key, label, icon, onClick, condition }) => {
        if (condition && !condition(msg)) return null;
        return (
          <Menu.Item
            key={key}
            onClick={onClick ? () => onClick(msg) : undefined}
            style={{ padding: 10 }}
          >
            {icon} <span style={{ marginLeft: 5 }}>{label}</span>
          </Menu.Item>
        );
      })}
    </Menu>
  );

  const handleSelectedMsg = (e, msg) => {
    updateForwardState(false);
    e.stopPropagation();
    setSelectedMsg((prevMsgs) =>
      prevMsgs.includes(msg)
        ? prevMsgs?.filter((m) => m !== msg)
        : [...prevMsgs, msg]
    );
  };

  const mediaData = useSelector((state) => {
    return state.chatSlice?.getMedia || {};
  });

  let msgBody = "";
  let imageId = "";
  let msgContext = {};
  let finalContext = {};
  try {
    const parsedContext = msg?.msgContext ? JSON.parse(msg.msgContext) : {};

    if (Object.keys(parsedContext).length > 0) {
      finalContext = parsedContext;
    }

    if (!("id" in parsedContext)) {
      msgContext = {
        id: parsedContext?.message_id || "",
      };
    } else {
      msgContext = parsedContext;
    }

    if (msg?.msgType === "reaction") {
      const parsedTypeData = msg?.msgTypeData
        ? JSON.parse(msg.msgTypeData)
        : {};
      msgContext = {
        id: parsedTypeData?.message_id || "",
      };
    }
  } catch (error) {
    console.error("Error parsing msgContext:", error);
  }
  try {
    if (msg?.msgTo === contact?.phone_number) {
      if (msg?.msgType === "text") {
        msgBody = isJsonString(msg?.msgTypeData)
          ? JSON.parse(msg?.msgTypeData)?.body
          : msg?.msgTypeData;
      } else if (msg?.msgType === "template") {
        msgBody = isJsonString(msg?.msgTypeData)
          ? JSON.parse(msg?.msgTypeData)?.name
          : msg?.msgTypeData;
      } else if (msg?.msgType === "image") {
        imageId = isJsonString(msg?.msgTypeData)
          ? JSON.parse(msg?.msgTypeData)?.id
          : msg?.msgTypeData?.id;
      } else if (msg?.msgType === "button") {
        msgBody = isJsonString(msg?.msgTypeData)
          ? JSON.parse(msg?.msgTypeData)?.text
          : msg?.msgTypeData?.text;
      } else {
        msgBody = "Invalid Format";
      }
    } else if (msg?.msgFrom === contact?.phone_number) {
      if (msg?.msgType === "button") {
        msgBody = isJsonString(msg?.msgTypeData)
          ? JSON.parse(msg?.msgTypeData)?.text
          : msg?.msgTypeData?.text;
      } else if (msg?.msgType === "reaction") {
        msgBody = isJsonString(msg?.msgTypeData)
          ? JSON.parse(msg?.msgTypeData)?.emoji
          : msg?.msgTypeData?.emoji;
      } else {
        msgBody = isJsonString(msg?.msgTypeData)
          ? JSON.parse(msg?.msgTypeData)?.body
          : msg?.msgTypeData?.body;
      }
    }
  } catch (error) {
    console.error("Error parsing msgTypeData:", error);
  }

  const containsEmojiCode = (text) => {
    const emojiRegex = /[\p{Emoji_Presentation}\p{Extended_Pictographic}]/u;
    return emojiRegex.test(text);
  };

  const handlePreviewMedia = (msg) => {
    const parseData = JSON.parse(msg?.msgTypeData);
    setPreviewMediaType(msg?.msgType);
    dispatch(startGetMediaById({ mediaId: parseData?.id }));
    setViewMedia(true);
    //lert(parseData?.id);
  };

  const viewMediaOnClose = () => {
    setViewMedia(false);
    dispatch(resetGetMedia());
  };

  const handleViewTemplate = (template) => {
    setViewTemplate(template);
    setViewModal(true);
  };

  const viewOnClose = () => {
    setViewModal(false);
  };

  const drawerMessageInfoClose = () => {
    setMessagesInfoOpen(false);
  };

  return (
    <>
      <Row
        justify={msg?.from_number === contact?.phone_number ? "start" : "end"}
        style={{
          marginBottom: "10px",
          padding: 5,
          backgroundColor: selectedMsg.includes(msg) && "#e6fcf5",
        }}
      >
        {isForward && selectedMsg.includes(msg) && (
          <GreenCheckbox
            style={{
              marginRight: "10px",
              transform: "scale(1.2)",
              transformOrigin: "center",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
            //checked={selectedMsg.includes(msg)}
            checked={true}
            onClick={(e) => handleSelectedMsg(e, msg)}
          />
        )}
        <Col
          style={{
            maxWidth: "300px",
            width: "100%",
          }}
        >
          <div
            style={{
              maxWidth: "90vw",
              padding: "10px 15px",
              borderRadius: "10px",
              backgroundColor:
                msg?.from_number === contact?.phone_number ? "#fff" : "#d9fdd3",
              color: "#000",
              position: "relative",
              boxShadow: "0px 1px 3px rgba(0,0,0,0.2)",
              fontSize: "0.9rem",
              wordWrap: "break-word",
              margin:
                msg?.from_number?.toString() !==
                contact?.phone_number?.toString()
                  ? "0 0 0 50px"
                  : "0 50px 0 0",
              textAlign: "start",
            }}
            onMouseEnter={() => setHoveredMsgId(msg?.id)}
            onMouseLeave={() => setHoveredMsgId(null)}
          >
            <span>
              {msgContext?.id && (
                <ChildMessage context={msgContext} contact={contact} />
              )}
            </span>
            {msg?.msgType === "text" ? (
              <>
                {containsEmojiCode(msgBody) ? (
                  <span style={{ fontSize: "35px" }}>{msgBody}</span>
                ) : (
                  msgBody
                )}
              </>
            ) : msg?.msgType === "template" ? (
              <Tooltip title="click to view Template">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    backgroundColor: "#f0f4ff",
                    padding: "12px",
                    borderRadius: "8px",
                    boxShadow: "0px 1px 3px rgba(0,0,0,0.2)",
                    cursor: "pointer",
                  }}
                  onClick={() =>
                    handleViewTemplate(JSON.parse(msg?.msgTypeData))
                  }
                >
                  <LuLayoutTemplate size={18} color="#1890ff" />
                  <span
                    style={{
                      fontWeight: 600,
                      color: "#1890ff",
                    }}
                  >
                    {msgBody}
                  </span>
                </div>
              </Tooltip>
            ) : ["image", "audio", "video", "document", "sticker"].includes(
                msg?.msgType
              ) ? (
              msg?.mediaDownload === "Yes" ? (
                <Tooltip title={`Click to view ${msg?.msgType}`}>
                  <Avatar
                    size={50}
                    shape="square"
                    style={{
                      width: "100%",
                      backgroundColor: "#fff",
                      cursor: "pointer",
                    }}
                    icon={<>{getIcon(msg?.msgType, msg, contact)}</>}
                    onClick={() => handlePreviewMedia(msg)}
                  ></Avatar>
                </Tooltip>
              ) : (
                <>
                  <Tooltip title={`click to Download to view ${msg?.msgType}`}>
                    <Avatar
                      size={50}
                      shape="square"
                      style={{
                        width: "100%",
                        backgroundColor: "#fff",
                        cursor: "pointer",
                      }}
                      icon={<>{getIcon(msg?.msgType, msg, contact)}</>}
                      // onClick={() =>
                      //   handlePreviewMedia(msg)
                      // }
                    ></Avatar>
                  </Tooltip>
                </>
              )
            ) : msg?.msgType === "button" ? (
              msgBody
            ) : msg?.msgType === "reaction" ? (
              <span style={{ fontSize: "35px" }}>{msgBody}</span>
            ) : msg?.msgType === "location" ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "8px",
                  backgroundColor: "#f0f4ff",
                  padding: "12px",
                  borderRadius: "8px",
                  boxShadow: "0px 1px 3px rgba(0,0,0,0.2)",
                }}
              >
                <iframe
                  width="100%"
                  height="150"
                  style={{ borderRadius: "8px" }}
                  src={`https://www.google.com/maps?q=${
                    JSON.parse(msg?.msgTypeData)?.latitude
                  },${JSON.parse(msg?.msgTypeData)?.longitude}&output=embed`}
                  title="Location"
                  frameBorder="0"
                ></iframe>
                <a
                  href={`https://www.google.com/maps?q=${
                    JSON.parse(msg?.msgTypeData)?.latitude
                  },${JSON.parse(msg?.msgTypeData)?.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#1890ff", fontWeight: 600 }}
                >
                  View on Google Maps
                </a>
              </div>
            ) : null}
            {hoveredMsgId === msg.id && (
              <Dropdown
                overlay={messageOptions(index, msg)}
                trigger={["click"]}
                //arrow={{ pointAtCenter: true }}
              >
                <FaAngleDown
                  style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    transform: "translateY(-50%)",
                    fontSize: "1.5rem",
                    cursor: "pointer",
                    color: "#868e96",
                  }}
                />
              </Dropdown>
            )}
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
                  msg?.from_number !== contact?.phone_number
                    ? "#fff transparent transparent transparent"
                    : "#d9fdd3 transparent transparent transparent",
                right:
                  msg?.from_number === contact?.phone_number
                    ? "unset"
                    : "-10px",
                left:
                  msg?.from_number === contact?.phone_number
                    ? "-10px"
                    : "unset",
              }}
            ></div>
            <Row justify="end" style={{ marginTop: "2px" }}>
              <Space size="small">
                <Typography.Text
                  style={{
                    fontSize: "0.7rem",
                    color: "#343a40",
                  }}
                >
                  {dayjs.unix(msg?.timestamp).format("hh:mm A")}
                </Typography.Text>
                {msg?.msg_from !== contact?.phone_number && (
                  <>
                    {msg?.msg_status?.toLowerCase() === "read" ? (
                      <BiCheckDouble
                        style={{
                          fontSize: "1.2rem",
                          color: "#4dabf7",
                        }}
                      />
                    ) : msg?.msg_status?.toLowerCase() === "delivered" ? (
                      <BiCheckDouble
                        style={{
                          fontSize: "1.2rem",
                          color: "gray",
                        }}
                      />
                    ) : msg?.msg_status?.toLowerCase() === "sent" ? (
                      <BiCheck
                        style={{
                          fontSize: "1.2rem",
                          color: "gray",
                        }}
                      />
                    ) : msg?.msg_status?.toLowerCase() === "failed" ? (
                      <MdError
                        style={{
                          fontSize: "1.2rem",
                          color: "red",
                        }}
                      />
                    ) : null}
                  </>
                )}
              </Space>
            </Row>
          </div>
        </Col>
      </Row>
      <AntdModal
        open={viewMedia}
        onCancel={viewMediaOnClose}
        footer={null}
        centered
        width={500}
        bodyStyle={{
          padding: "50px",
          borderRadius: "8px",
          maxHight: "200px",
          overflow: "auto",
        }}
      >
        {mediaData?.mediaUrl && (
          <MediaComponent
            type={previewMediaType}
            source={mediaData?.mediaUrl}
          />
        )}
      </AntdModal>
      <AntdModal
        open={viewModal}
        onCancel={viewOnClose}
        footer={null}
        centered
        width={500}
        bodyStyle={{
          padding: "50px",
          borderRadius: "8px",
          maxHight: "200px",
          overflow: "auto",
        }}
      >
        <View data={filterTemplate(viewTemplate?.name)[0]} />
      </AntdModal>
      <Drawer
        title="Message Info"
        onClose={drawerMessageInfoClose}
        open={messageInfoOpen}
        width="600"
      >
        <MessageInfo
          message={message && message}
          contact={contact && contact}
        />
      </Drawer>
    </>
  );
};

export default MessageItem;
