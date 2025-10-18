// import React from "react";
// import { Handle, Position } from "reactflow";
// import { Card, Typography } from "antd";
// import { FileAudio, FileText, Video } from "lucide-react";

// const { Text, Paragraph } = Typography;

// // Audio Node Component
// const AudioNode = ({ data }) => {
//   const audioUrl = data.audioUrl || "";
//   const title = data.label || "Audio Node";
//   return (
//     <Card
//       className="w-[250px] shadow-md"
//       title={
//         <div className="flex items-center">
//           <FileAudio className="mr-2 text-indigo-500" />
//           <Text strong>{title}</Text>
//         </div>
//       }
//       size="small"
//     >
//       <Handle
//         type="target"
//         position={Position.Top}
//         className="w-2 h-2 bg-indigo-500"
//       />

//       <div className="my-2">
//         <audio controls className="w-full">
//           <source src={audioUrl} type="audio/mpeg" />
//           Your browser does not support the audio element.
//         </audio>
//       </div>

//       <Paragraph ellipsis={{ rows: 2 }} className="mt-2">
//         {data.content || "Audio content description"}
//       </Paragraph>

//       <Handle
//         type="source"
//         position={Position.Bottom}
//         className="w-2 h-2 bg-indigo-500"
//       />
//     </Card>
//   );
// };

// export default AudioNode;
import React, { useState, useRef, useEffect } from "react";
import { Handle, Position } from "reactflow";
import { Card, Typography } from "antd";
import {
  FileAudio,
  Play,
  Pause,
  Volume2,
  Volume1,
  VolumeX,
} from "lucide-react";
import NodeMenu from "./NodeMenu";
const { Text, Paragraph } = Typography;

const AudioNode = ({ data, id }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.5);

  const audioRef = useRef(null);

  const audioUrl = data.audioUrl || "";

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [audioRef.current]);

  const handlePlayPause = (e) => {
    e.stopPropagation();
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const handleProgressClick = (e) => {
    if (!audioRef.current || !duration) return;

    const progressBar = e.currentTarget;
    const clickPosition = e.clientX - progressBar.getBoundingClientRect().left;
    const progressBarWidth = progressBar.clientWidth;
    const percentage = clickPosition / progressBarWidth;

    const newTime = percentage * duration;
    audioRef.current.currentTime = newTime;
    setProgress(percentage * 100);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const getVolumeIcon = () => {
    if (volume === 0) return <VolumeX size={14} />;
    if (volume < 0.5) return <Volume1 size={14} />;
    return <Volume2 size={14} />;
  };

  return (
    <Card
      className="w-[250px] shadow-md border border-purple-300 "
      title={
        <div className="justify-between flex items-center">
          <div className="flex items-center">
            <FileAudio className="mr-2 text-purple-600" size={16} />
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
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-2 h-2 bg-purple-600"
      />

      <Paragraph ellipsis={{ rows: 2 }} className="mb-2">
        {data.content || "Audio description"}
      </Paragraph>

      <div className="bg-purple-50 border border-purple-200 rounded p-2">
        <audio ref={audioRef} src={audioUrl} style={{ display: "none" }} />

        <div className="flex items-center justify-between mb-1">
          <button
            onClick={handlePlayPause}
            className="w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center"
          >
            {isPlaying ? (
              <Pause className="text-white" size={12} />
            ) : (
              <Play className="text-white ml-0.5" size={12} />
            )}
          </button>
          <div className="text-xs ml-2 text-gray-500">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>
        </div>

        <div
          className="h-2 w-full bg-purple-200 rounded-full cursor-pointer my-2"
          onClick={handleProgressClick}
        >
          <div
            className="h-full bg-purple-600 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="flex items-center mt-2">
          <div className="mr-1">{getVolumeIcon()}</div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            className="w-16 h-1 bg-purple-200 rounded-lg appearance-none cursor-pointer"
            style={{
              WebkitAppearance: "none",
              background: `linear-gradient(to right, #9333ea ${
                volume * 100
              }%, #e9d5ff ${volume * 100}%)`,
            }}
          />
          <div className="ml-2 text-xs text-gray-500">
            {data.filename || "audio.mp3"}
          </div>
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="w-2 h-2 bg-purple-600"
      />
    </Card>
  );
};

export default AudioNode;
