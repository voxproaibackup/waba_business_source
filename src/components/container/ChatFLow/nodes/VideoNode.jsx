import React, { useState, useRef } from "react";
import { Handle, Position } from "reactflow";
import { Card, Typography } from "antd";
import { FileVideo, Play, Pause } from "lucide-react";
import ConditionsAndHandles from "./OptionsWithHandle/OptionsHanlder";
const { Text, Paragraph } = Typography;
import NodeMenu from "./NodeMenu";

const VideoNode = ({ data, id }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const videoRef = useRef(null);

  const videoUrl = data.videoUrl || "";
  const title = data.title || "Video Title";

  const handlePlayPause = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <Card
      className="w-[250px] shadow-md border border-red-300 rounded-md p-1"
      title={
        <div className="flex justify-between items-center rounded-t text-white ">
          <div className="flex items-center">
            <FileVideo className="mr-2 text-red-500" size={16} />
            <Text strong>{data.label}</Text>
          </div>
          <NodeMenu
            onEdit={() => {
              data.onEdit(id);
            }}
            onDelete={() => console.log("Delete clicked")}
            onCopy={() => console.log("Copy clicked")}
          />
        </div>
      }
      size="small"
      cover={
        <div
          className="overflow-hidden bg-black relative"
          style={{ maxHeight: "150px" }}
          onMouseEnter={() => setShowControls(true)}
          onMouseLeave={() => setShowControls(false)}
        >
          {videoUrl ? (
            <>
              <video
                ref={videoRef}
                src={videoUrl}
                className="object-contain w-full max-h-[150px]"
                poster={data.videoUrl ? undefined : ""}
                onClick={handlePlayPause}
              />
              <div
                className={`absolute inset-0 flex items-center justify-center ${
                  showControls || !isPlaying ? "opacity-100" : "opacity-0"
                } transition-opacity duration-300`}
              >
                <button
                  onClick={handlePlayPause}
                  className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center"
                >
                  {isPlaying ? (
                    <Pause className="text-white" size={20} />
                  ) : (
                    <Play className="text-white ml-1" size={20} />
                  )}
                </button>
              </div>
            </>
          ) : (
            <div className="h-[150px] w-full flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Play className="text-white ml-1" size={20} />
              </div>
            </div>
          )}
        </div>
      }
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-2 h-2 bg-red-500"
      />

      <Paragraph ellipsis={{ rows: 2 }} className="mt-1">
        {data.content || "Video description"}
      </Paragraph>
      <ConditionsAndHandles
        optionsType={data.optionsType}
        options={data.options}
      />
    </Card>
  );
};

export default VideoNode;
