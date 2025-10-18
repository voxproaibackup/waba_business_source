import React from "react";
import { Tooltip, Avatar, Button } from "antd";
import { FaCheck } from "react-icons/fa";
import { AiOutlineFileWord, AiOutlineFileText } from "react-icons/ai";
import { StyledLoginButton } from "../../../common/styles/GlobalStyles";

const RenderMediaItem = ({
  media,
  index,
  selectedMedia,
  setSelectedMedia,
  playingVideo,
  setPlayingVideo,
  playingAudio,
  setPlayingAudio,
}) => {
  const handleClick = () => {
    setSelectedMedia(selectedMedia?.id === media?.id ? null : media);

    if (media.type === "video") {
      setPlayingVideo(playingVideo?.id === media?.id ? null : media);
    }

    if (media.type === "audio") {
      setPlayingAudio(playingAudio === media?.link ? null : media?.link);
    }
  };
  switch (media?.type) {
    case "image":
      return (
        <Tooltip title={media?.actualImagePath}>
          <div
            key={index}
            style={{
              position: "relative",
              cursor: "pointer",
              borderRadius: "8px",
              overflow: "hidden",
              boxShadow:
                selectedMedia?.id === media?.id
                  ? "0 0 6px 2px #1890ff"
                  : "0 2px 4px rgba(0,0,0,0.2)",
              width: "100px",
              height: "100px",
            }}
            onClick={handleClick}
          >
            <Avatar
              shape="square"
              size={100}
              src={media?.link}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            {selectedMedia?.id === media?.id && (
              <FaCheck
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  fontSize: "20px",
                  color: "#1890ff",
                  background: "white",
                  borderRadius: "50%",
                  padding: "5px",
                }}
              />
            )}
          </div>
        </Tooltip>
      );

    case "video":
      return (
        <Tooltip title={media?.actualImagePath}>
          <div
            key={index}
            style={{
              position: "relative",
              cursor: "pointer",
              borderRadius: "8px",
              overflow: "hidden",
              boxShadow:
                selectedMedia?.id === media?.id
                  ? "0 0 6px 2px #1890ff"
                  : "0 2px 4px rgba(0,0,0,0.2)",
              width: "100%",
              height: "100px",
            }}
            onClick={handleClick}
          >
            {playingVideo?.link === media?.link ? (
              <video
                width="150"
                height="100"
                controls
                autoPlay
                style={{ width: "100%" }}
              >
                <source src={media?.link} type="video/mp4" />
              </video>
            ) : (
              <img
                src={media?.thumbnail || "default-thumbnail.jpg"}
                alt="video"
                width="150"
                height="100"
                style={{ filter: "brightness(0.8)" }}
              />
            )}
            {selectedMedia?.id === media?.id && (
              <FaCheck
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  fontSize: "20px",
                  color: "#1890ff",
                  background: "white",
                  borderRadius: "50%",
                  padding: "5px",
                }}
              />
            )}
          </div>
        </Tooltip>
      );

    case "audio":
      return (
        <Tooltip title={media?.actualImagePath}>
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              cursor: "pointer",
              borderRadius: "8px",
              overflow: "hidden",
              width: "100%",
            }}
          >
            <Button type="primary" onClick={handleClick}>
              {playingAudio === media?.link ? "Pause" : `Play ${index + 1}`}
            </Button>
            <span>{media?.name}</span>
            {playingAudio === media?.link && (
              <audio src={media?.link} controls autoPlay />
            )}
            {selectedMedia?.id === media?.id && (
              <FaCheck
                style={{
                  fontSize: "20px",
                  color: "#1890ff",
                  background: "white",
                  borderRadius: "50%",
                  padding: "5px",
                }}
              />
            )}
          </div>
        </Tooltip>
      );

    case "document":
      return (
        <Tooltip title={media?.actualImagePath}>
          <div
            key={index}
            style={{
              textAlign: "center",
              border: "1px solid #ddd",
              padding: "10px",
              cursor: "pointer",
              position: "relative",
              borderRadius: "8px",
              overflow: "hidden",
              boxShadow:
                selectedMedia?.id === media?.id
                  ? "0 0 6px 2px #1890ff"
                  : "0 2px 4px rgba(0,0,0,0.2)",
              width: "100px",
              height: "100px",
            }}
            onClick={handleClick}
          >
            {media?.type.includes("pdf") ? (
              <iframe
                src={`https://docs.google.com/gview?url=${media?.link}&embedded=true`}
                style={{ width: "100px", height: "140px" }}
                title="PDF Preview"
              />
            ) : media?.type.includes("word") ? (
              <AiOutlineFileWord size={40} color="blue" />
            ) : (
              <AiOutlineFileText size={40} color="gray" />
            )}
            <StyledLoginButton
              onClick={() => window.open(media?.link, "_blank")}
            >
              Preview
            </StyledLoginButton>
            <span
              style={{
                fontSize: "12px",
                overflow: "hidden",
                textOverflow: "ellipsis",
                width: "100px",
              }}
            >
              {media?.name}
            </span>
            {selectedMedia?.id === media?.id && (
              <FaCheck
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  fontSize: "20px",
                  color: "#1890ff",
                  background: "white",
                  borderRadius: "50%",
                  padding: "5px",
                }}
              />
            )}
          </div>
        </Tooltip>
      );

    case "sticker":
      return (
        <Tooltip title={media?.actualImagePath}>
          <div
            key={index}
            style={{
              position: "relative",
              cursor: "pointer",
              borderRadius: "8px",
              overflow: "hidden",
              boxShadow:
                selectedMedia?.id === media?.id
                  ? "0 0 6px 2px #1890ff"
                  : "0 2px 4px rgba(0,0,0,0.2)",
              width: "100px",
              height: "100px",
            }}
            onClick={handleClick}
          >
            <Avatar
              shape="square"
              size={100}
              src={media?.link}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            {selectedMedia?.id === media?.id && (
              <FaCheck
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  fontSize: "20px",
                  color: "#1890ff",
                  background: "white",
                  borderRadius: "50%",
                  padding: "5px",
                }}
              />
            )}
          </div>
        </Tooltip>
      );

    default:
      return null;
  }
};

export default RenderMediaItem;
