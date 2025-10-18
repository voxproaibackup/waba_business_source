import React from "react";
import {
  FaVideo,
  FaFile,
  FaMusic,
  FaUser,
  FaImage,
  FaRegFileAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { BsEmojiSmileFill } from "react-icons/bs";
import { BsFillChatSquareTextFill } from "react-icons/bs";

const LastMsgPreview = ({ msgType, contact }) => {
  const truncateText = (text, maxLength = 30) => {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

  const containsEmojiCode = (text) => {
    const emojiRegex = /[\p{Emoji_Presentation}\p{Extended_Pictographic}]/u;
    return emojiRegex.test(text);
  };

  let msgBody = "";
  let imageId = "";
  try {
    if (contact?.msgTo === contact?.phone_number) {
      if (contact?.msgType === "text") {
        msgBody = JSON.parse(contact?.msgTypeData)?.body || "";
      } else if (contact?.msgType === "template") {
        msgBody = JSON.parse(contact?.msgTypeData)?.name || "Template";
      } else if (contact?.msgType === "image") {
        imageId = JSON.parse(contact?.msgTypeData)?.id;
      } else if (contact?.msgType === "button") {
        msgBody = JSON.parse(contact?.msgTypeData)?.text;
      } else {
        msgBody = "Invalid Format";
      }
    } else if (contact?.msgFrom === contact?.phone_number) {
      if (contact?.msgType === "button") {
        msgBody = JSON.parse(contact?.msgTypeData)?.text;
      } else if (contact?.msgType === "reaction") {
        msgBody = JSON.parse(contact?.msgTypeData)?.emoji || "";
      } else {
        msgBody = JSON.parse(contact?.msgTypeData)?.body || "";
      }
    }
  } catch (error) {
    console.error("Error parsing msgTypeData:", error);
  }
  switch (msgType) {
    case "text":
      return containsEmojiCode(msgBody) ? (
        <>
          <span style={{ fontSize: "20px" }}>{msgBody}</span>
        </>
      ) : (
        <>{truncateText(msgBody)}</>
      );

    case "button":
      return truncateText(msgBody);
    case "video":
      return (
        <>
          <FaVideo size={14} color="red" /> <span>Video</span>
        </>
      );
    case "audio":
      return (
        <>
          <FaMusic size={14} color="purple" /> <span>Audio</span>
        </>
      );
    case "document":
      return (
        <>
          <FaFile size={14} color="blue" /> <span>Document</span>
        </>
      );
    case "image":
      return (
        <>
          <FaImage size={14} color="green" /> <span>Photo</span>
        </>
      );
    case "contact":
      return (
        <>
          <FaUser size={14} color="#7048e8" /> <span>Contact</span>
        </>
      );
    case "template":
      return (
        <>
          <FaRegFileAlt size={14} color="#0c8599" /> <span>Template</span>
        </>
      );
    case "sticker":
      return (
        <>
          <BsEmojiSmileFill size={14} color="orange" /> <span>Sticker</span>
        </>
      );
    case "reaction":
      return (
        <>
          <span style={{ fontSize: "20px" }}>{msgBody}</span>
          <span>reaction</span>
        </>
      );
    case "location":
      return (
        <>
          <FaMapMarkerAlt size={14} color="#40c057" /> <span>Location</span>
        </>
      );
    case null:
      return "";
    default:
      return <BsFillChatSquareTextFill size={14} color="gray" />;
  }
};

export default LastMsgPreview;
