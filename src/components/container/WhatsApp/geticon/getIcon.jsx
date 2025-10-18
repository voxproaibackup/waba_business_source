import React, { useState } from "react";
import {
  FaImage,
  FaVideo,
  FaFileAlt,
  FaMusic,
  FaStickyNote,
  FaDownload,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { Progress, Spin } from "antd";
import {
  startGetDownloadMedia,
  startGetWhatsAppMsgList,
} from "../../../../actions/whatsApp/chat";
import { useDispatch, useSelector } from "react-redux";

const DownloadButton = ({ url, filename, msg, contact }) => {
  const dispatch = useDispatch();
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleDownload = () => {
    const formData = {
      msgId: msg?.id,
      mediaId: JSON.parse(msg?.msgTypeData)?.id,
    };
    dispatch(startGetDownloadMedia(formData)).then((result) => {
      if (result?.meta?.requestStatus === "fulfilled") {
        dispatch(startGetWhatsAppMsgList({ msgFrom: contact?.phone_number }));
      }
    });
  };

  const downloadLoad = useSelector((state) => {
    return state?.chatSlice?.getDownloadLoad || false;
  });

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      {downloadLoad ? (
        <Spin size="small" tip="downloading..." />
      ) : (
        <FaDownload
          size={20}
          color="gray"
          onClick={handleDownload}
          style={{ cursor: "pointer" }}
        />
      )}
    </div>
  );
};

const getIcon = (msgType, msg, contact) => {
  const dispatch = useDispatch();
  const mediaIcons = {
    image: <FaImage size={50} color="green" />,
    video: <FaVideo size={50} color="red" />,
    document: <FaFileAlt size={50} color="blue" />,
    audio: <FaMusic size={50} color="purple" />,
    sticker: <FaStickyNote size={50} color="orange" />,
    location: <FaMapMarkerAlt size={50} color="#40c057" />,
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      {mediaIcons[msgType] || null}
      {msg?.msgFrom === contact?.phone_number &&
        msg?.mediaDownload === "No" && (
          <DownloadButton
            url={msg?.fileUrl}
            filename={msg?.fileName}
            msg={msg}
            contact={contact}
          />
        )}
    </div>
  );
};

export default getIcon;
