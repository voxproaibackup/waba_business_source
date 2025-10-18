// // src/components/container/ChatFLow/nodes/NodeConfig/NodeConfig.jsx
// import React from "react";
// import {
//   MessageSquare,
//   HelpCircle,
//   GitBranch,
//   SquareMousePointer,
// } from "lucide-react";
// import MessageNode from "../MessageNode";
// import QuestionNode from "../QuestionNode";
// import ConditionNode from "../ConditionNode";
// import ButtonNode from "../ButtonNode";
// import StartButtonNode from "../StartButtonNode";
// import ImageNode from "../ImageNode";
// import AudioNode from "../AudioNode";
// import VideoNode from "../VideoNode";
// import DocumentNode from "../DocumentNode";
// import SendCarouselNode from "../CarouselNode";
// import FeedbackNode from "../InputNodes/FeedBackNode";
// import UploadFileNode from "../InputNodes/UploadFileNode";
// import UserDataNode from "../InputNodes/ReqUserData";
// import SliderNode from "../InputNodes/Slider";
// import IdentityNode from "../InputNodes/Identity";
// import FormNode from "../InputNodes/Form";
// import { Avatar } from "antd";
// import {
//   MessageOutlined,
//   AppstoreOutlined,
//   FileImageOutlined,
//   FileTextOutlined,
//   AudioOutlined,
//   VideoCameraOutlined,
//   SmileOutlined,
//   UploadOutlined,
//   FormOutlined,
//   UserOutlined,
//   PlayCircleOutlined,
//   BranchesOutlined,
//   QuestionCircleOutlined,
//   InteractionOutlined,
//   SlidersOutlined,
// } from "@ant-design/icons";
// // Define nodeTypes for mapping node types to React components
// export const nodeTypes = {
//   messageNode: MessageNode,
//   questionNode: QuestionNode,
//   conditionNode: ConditionNode,
//   buttonNode: ButtonNode,
//   startButtonNode: StartButtonNode,
//   imageNode: ImageNode,
//   audioNode: AudioNode,
//   videoNode: VideoNode,
//   documentNode: DocumentNode,
//   sendCarouselNode: SendCarouselNode,
//   feedbackNode: FeedbackNode,
//   uploadFileNode: UploadFileNode,
//   userDataNode: UserDataNode,
//   sliderNode: SliderNode,
//   identityNode: IdentityNode,
//   FormNode: FormNode,
// };

// // Define nodeConfig for node metadata (icons and titles)
// export const nodeConfig = {
//   messageNode: {
//     icon: <MessageSquare className="w-5 h-5 text-blue-500" />,
//     title: " Message Node",
//   },
//   questionNode: {
//     icon: <HelpCircle className="w-5 h-5 text-green-500" />,
//     title: " Question Node",
//   },
//   conditionNode: {
//     icon: <GitBranch className="w-5 h-5 text-purple-500" />,
//     title: " Condition Node",
//   },
//   buttonNode: {
//     icon: <SquareMousePointer className="w-5 h-5 text-orange-500" />,
//     title: " Button Node",
//   },
//   audioNode: {
//     icon: <SquareMousePointer className="w-5 h-5 text-orange-500" />,
//     title: " Audio Node",
//   },
//   videoNode: {
//     icon: <SquareMousePointer className="w-5 h-5 text-orange-500" />,
//     title: " Video Node",
//   },
//   documentNode: {
//     icon: <SquareMousePointer className="w-5 h-5 text-orange-500" />,
//     title: " Document Node",
//   },
//   feedbackNode: {
//     icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
//     title: " feedbackNode Node",
//   },
//   sendCarouselNode: {
//     icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
//     title: " Carousel Node",
//   },
//   imageNode: {
//     icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
//     title: " Image Node",
//   },
//   startButtonNode: {
//     icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
//     title: " Start Button Node",
//   },
//   uploadFileNode: {
//     icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
//     title: " Upload File Node",
//   },
//   userDataNode: {
//     icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
//     title: " User Data Node",
//   },
//   sliderNode: {
//     icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
//     title: " Slider Node",
//   },
//   identityNode: {
//     icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
//     title: " Identity Node",
//   },
//   formNode: {
//     icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
//     title: " Form Node",
//   },
// };
// export const nodesCategorized = {
//   "DISPLAY INFO": [
//     "messageNode",
//     "conditionNode",
//     "questionNode",
//     "sendCarouselNode",
//     "imageNode",
//     "documentNode",
//     "audioNode",
//     "videoNode",
//   ],
//   "DATA INPUT": [
//     "feedbackNode",
//     "uploadFileNode",
//     "formNode",
//     "identityNode",
//     "sliderNode",
//   ],
//   "PROCESS AND FLOW": [],
//   INTEGRATIONS: [
//     // Add integration nodes here
//   ],
// };

// export const getNodeIcon = (nodeType) => {
//   const iconStyle = { fontSize: "16px", color: "#fff" }; // White icon color for contrast

//   const nodeMap = {
//     messageNode: {
//       icon: <MessageOutlined style={iconStyle} />,
//       backgroundColor: "#1890ff",
//     },
//     questionNode: {
//       icon: <QuestionCircleOutlined style={iconStyle} />,
//       backgroundColor: "#52c41a",
//     },
//     conditionNode: {
//       icon: <BranchesOutlined style={iconStyle} />,
//       backgroundColor: "#faad14",
//     },
//     buttonNode: {
//       icon: <InteractionOutlined style={iconStyle} />,
//       backgroundColor: "#ff8c00",
//     },
//     startButtonNode: {
//       icon: <PlayCircleOutlined style={iconStyle} />,
//       backgroundColor: "#22c55e",
//     },
//     imageNode: {
//       icon: <FileImageOutlined style={iconStyle} />,
//       backgroundColor: "#818cf8",
//     },
//     audioNode: {
//       icon: <AudioOutlined style={iconStyle} />,
//       backgroundColor: "#8b5cf6",
//     },
//     videoNode: {
//       icon: <VideoCameraOutlined style={iconStyle} />,
//       backgroundColor: "#ef4444",
//     },
//     documentNode: {
//       icon: <FileTextOutlined style={iconStyle} />,
//       backgroundColor: "#d97706",
//     },
//     sendCarouselNode: {
//       icon: <AppstoreOutlined style={iconStyle} />,
//       backgroundColor: "#14b8a6",
//     },
//     feedbackNode: {
//       icon: <SmileOutlined style={iconStyle} />,
//       backgroundColor: "#eab308",
//     },
//     uploadFileNode: {
//       icon: <UploadOutlined style={iconStyle} />,
//       backgroundColor: "#2563eb",
//     },
//     userDataNode: {
//       icon: <UserOutlined style={iconStyle} />,
//       backgroundColor: "#4f46e5",
//     },
//     sliderNode: {
//       icon: <SlidersOutlined style={iconStyle} />,
//       backgroundColor: "#8b5cf6",
//     },
//     identityNode: {
//       icon: <UserOutlined style={iconStyle} />,
//       backgroundColor: "#525252",
//     },
//     formNode: {
//       icon: <FormOutlined style={iconStyle} />,
//       backgroundColor: "#10b981",
//     },
//   };

//   const node = nodeMap[nodeType];

//   return node ? (
//     <Avatar
//       size={30}
//       style={{
//         backgroundColor: node.backgroundColor,
//         verticalAlign: "middle",
//       }}
//     >
//       {node.icon}
//     </Avatar>
//   ) : null;
// };
// src/components/container/ChatFLow/nodes/NodeConfig/NodeConfig.jsx
import React from "react";
import {
  MessageSquare,
  HelpCircle,
  GitBranch,
  SquareMousePointer,
} from "lucide-react";

import {
  MessageFilled,
  AppstoreFilled,
  FileImageFilled,
  FileTextFilled,
  AudioFilled,
  VideoCameraFilled,
  SmileFilled,
  UploadOutlined,
  FormOutlined,
  UserOutlined,
  PlayCircleFilled,
  BranchesOutlined,
  QuestionCircleFilled,
  InteractionFilled,
  SlidersFilled,
} from "@ant-design/icons";

import { Avatar } from "antd";

// Node components
import MessageNode from "../MessageNode";
import QuestionNode from "../QuestionNode";
import ConditionNode from "../ConditionNode";
import ButtonNode from "../ButtonNode";
import StartButtonNode from "../StartButtonNode";
import ImageNode from "../ImageNode";
import AudioNode from "../AudioNode";
import VideoNode from "../VideoNode";
import DocumentNode from "../DocumentNode";
import SendCarouselNode from "../CarouselNode";
import FeedbackNode from "../InputNodes/FeedBackNode";
import UploadFileNode from "../InputNodes/UploadFileNode";
import UserDataNode from "../InputNodes/ReqUserData";
import SliderNode from "../InputNodes/Slider";
import IdentityNode from "../InputNodes/Identity";
import FormNode from "../InputNodes/Form";

// Node type to component mapping
export const nodeTypes = {
  messageNode: MessageNode,
  questionNode: QuestionNode,
  conditionNode: ConditionNode,
  buttonNode: ButtonNode,
  startButtonNode: StartButtonNode,
  imageNode: ImageNode,
  audioNode: AudioNode,
  videoNode: VideoNode,
  documentNode: DocumentNode,
  sendCarouselNode: SendCarouselNode,
  feedbackNode: FeedbackNode,
  uploadFileNode: UploadFileNode,
  userDataNode: UserDataNode,
  sliderNode: SliderNode,
  identityNode: IdentityNode,
  formNode: FormNode,
};

// Node display config
export const nodeConfig = {
  messageNode: {
    icon: <MessageSquare className="w-5 h-5 text-blue-500" />,
    title: "Message Node",
  },
  questionNode: {
    icon: <HelpCircle className="w-5 h-5 text-green-500" />,
    title: "Question Node",
  },
  conditionNode: {
    icon: <GitBranch className="w-5 h-5 text-purple-500" />,
    title: "Condition Node",
  },
  buttonNode: {
    icon: <SquareMousePointer className="w-5 h-5 text-orange-500" />,
    title: "Button Node",
  },
  audioNode: {
    icon: <SquareMousePointer className="w-5 h-5 text-orange-500" />,
    title: "Audio Node",
  },
  videoNode: {
    icon: <SquareMousePointer className="w-5 h-5 text-orange-500" />,
    title: "Video Node",
  },
  documentNode: {
    icon: <SquareMousePointer className="w-5 h-5 text-orange-500" />,
    title: "Document Node",
  },
  feedbackNode: {
    icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
    title: "Feedback Node",
  },
  sendCarouselNode: {
    icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
    title: "Carousel Node",
  },
  imageNode: {
    icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
    title: "Image Node",
  },
  startButtonNode: {
    icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
    title: "Start Button Node",
  },
  uploadFileNode: {
    icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
    title: "Upload File Node",
  },
  userDataNode: {
    icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
    title: "User Data Node",
  },
  sliderNode: {
    icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
    title: "Slider Node",
  },
  identityNode: {
    icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
    title: "Identity Node",
  },
  formNode: {
    icon: <MessageSquare className="w-5 h-5 text-orange-500" />,
    title: "Form Node",
  },
};

// Node categories
export const nodesCategorized = {
  "DISPLAY INFO": [
    "messageNode",
    "conditionNode",
    "questionNode",
    // "sendCarouselNode",
    // "imageNode",
    // "documentNode",
    // "audioNode",
    // "videoNode",
  ],
  "DATA INPUT": [
    // "feedbackNode",
    // "uploadFileNode",
    // "formNode",
    // "identityNode",
    // "sliderNode",
  ],
  "PROCESS AND FLOW": ["buttonNode"],
  INTEGRATIONS: [],
};

// Get avatar icon with styling
export const getNodeIcon = (nodeType) => {
  const iconStyle = { fontSize: "16px", color: "#fff" };

  const nodeMap = {
    messageNode: {
      icon: <MessageFilled style={iconStyle} />,
      backgroundColor: "#1890ff",
    },
    questionNode: {
      icon: <QuestionCircleFilled style={iconStyle} />,
      backgroundColor: "#52c41a",
    },
    conditionNode: {
      icon: <BranchesOutlined style={iconStyle} />,
      backgroundColor: "#c084fc",
    },
    buttonNode: {
      icon: <InteractionFilled style={iconStyle} />,
      backgroundColor: "#f97316",
    },
    startButtonNode: {
      icon: <PlayCircleFilled style={iconStyle} />,
      backgroundColor: "#16a34a",
    },
    imageNode: {
      icon: <FileImageFilled style={iconStyle} />,
      backgroundColor: "#4f46e5",
    },
    audioNode: {
      icon: <AudioFilled style={iconStyle} />,
      backgroundColor: "#6366f1",
    },
    videoNode: {
      icon: <VideoCameraFilled style={iconStyle} />,
      backgroundColor: "#dc2626",
    },
    documentNode: {
      icon: <FileTextFilled style={iconStyle} />,
      backgroundColor: "#d97706",
    },
    sendCarouselNode: {
      icon: <AppstoreFilled style={iconStyle} />,
      backgroundColor: "#0d9488",
    },
    feedbackNode: {
      icon: <SmileFilled style={iconStyle} />,
      backgroundColor: "#facc15",
    },
    uploadFileNode: {
      icon: <UploadOutlined style={iconStyle} />,
      backgroundColor: "#2563eb",
    },
    userDataNode: {
      icon: <UserOutlined style={iconStyle} />,
      backgroundColor: "#4f46e5",
    },
    sliderNode: {
      icon: <SlidersFilled style={iconStyle} />,
      backgroundColor: "#7c3aed",
    },
    identityNode: {
      icon: <UserOutlined style={iconStyle} />,
      backgroundColor: "#525252",
    },
    formNode: {
      icon: <FormOutlined style={iconStyle} />,
      backgroundColor: "#10b981",
    },
  };

  const node = nodeMap[nodeType];

  return node ? (
    <Avatar
      size={30}
      style={{
        backgroundColor: node.backgroundColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
      }}
    >
      {node.icon}
    </Avatar>
  ) : (
    <Avatar
      size={32}
      style={{
        backgroundColor: "#a1a1aa",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "16px",
      }}
    >
      ❓
    </Avatar>
  );
};
