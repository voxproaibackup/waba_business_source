import React from "react";
import empty_image from "/empty_image.jpg"; // default image

const mediaStyle = {
  display: "block",
  margin: "0 auto",
  width: "100%",
  height: "100%",
  maxHeight: 300,
  aspectRatio: 3 / 2,
  overflow: "hidden",
  objectFit: "contain",
};

const MediaComponent = ({ type, source }) => {
  const mediaSource = source;
  switch (type) {
    case "image":
      return <img src={mediaSource} title="image" alt="" style={mediaStyle} />;

    case "video":
      return (
        <video controls style={mediaStyle}>
          <source src={mediaSource} type="video/mp4" />
          <track kind="captions" srcLang="en" label="English" />
        </video>
      );

    case "audio":
      return (
        <audio
          controls
          style={{
            display: "block",
            margin: "0 auto",
            width: "100%",
            height: "80%",
            maxHeight: 50,
            marginTop: 3,
            aspectRatio: 3 / 5,
            overflow: "hidden",
            objectFit: "contain",
          }}
        >
          <source src={mediaSource} type="audio/mp3" />
          Your browser does not support the audio element.
        </audio>
      );

    case "sticker":
      return <img src={mediaSource} alt="Sticker" style={mediaStyle} />;

    case "document":
      return <iframe src={mediaSource} title="Document" style={mediaStyle} />;

    case "application":
    case "text":
      return <iframe src={mediaSource} title="Document" style={mediaStyle} />;

    default:
      return null;
  }
};

export default MediaComponent;
