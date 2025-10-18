import React from "react";
import empty_image from "/empty_image.jpg";
const mediaStyle = {
  display: "block",
  margin: "0 auto",
  width: "100%",
  height: "55%",
  maxHeight: 250,
  marginTop: 3,
  aspectRatio: 2 / 5,
  overflow: "hidden",
  objectFit: "contain",
};
const TemplateMediaComponent = ({ type, source }) => {
  switch (type) {
    case "image":
      return source ? (
        <img
          src={source || empty_image}
          title="image"
          alt=""
          style={{
            display: "block",
            margin: "0 auto",
            maxWidth: "70%",
            maxHeight: "130px",
            width: "auto",
            height: "auto",
            objectFit: "contain",
            padding: "10px",
          }}
        />
      ) : (
        <img
          src={empty_image}
          title="image"
          alt=""
          style={{
            display: "block",
            margin: "0 auto",
            width: "100%",
            height: "auto",
            maxHeight: "40%",
            objectFit: "cover",
          }}
        />
      );
    case "video":
      return source ? (
        <video controls style={mediaStyle}>
          <source src={source} type="video/mp4" />
          <track kind="captions" srcLang="en" label="English" />
          Your browser does not support the video tag.
        </video>
      ) : (
        <img
          src={empty_image}
          title="image"
          alt=""
          style={{
            display: "block",
            margin: "0 auto",
            width: "100%",
            height: "auto",
            maxHeight: "40%",
            objectFit: "cover",
          }}
        />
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
          <source src={source} type="audio/mp3" />
          Your browser does not support the audio element.
        </audio>
      );
    case "sticker":
      return <img src={source} alt="Sticker" style={mediaStyle} />;

    case "document" || "sticker":
      return source ? (
        <iframe src={source} title="Document" style={mediaStyle} />
      ) : (
        <img
          src={empty_image}
          title="image"
          alt=""
          style={{
            display: "block",
            margin: "0 auto",
            width: "100%",
            height: "auto",
            maxHeight: "40%",
            objectFit: "cover",
          }}
        />
      );

    default:
      return null;
  }
};

export default TemplateMediaComponent;
