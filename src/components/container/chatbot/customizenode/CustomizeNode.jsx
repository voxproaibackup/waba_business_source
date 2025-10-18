// import React from "react";
// import { Handle } from "@xyflow/react";

// const CustomNode = ({ data }) => {
//   return (
//     <div
//       style={{
//         padding: "30px 20px",
//         border: "2px solid rgba(255, 255, 255, 0.3)",
//         borderRadius: "25px",
//         background: "linear-gradient(135deg, #ffe5b4, #ffd6e0)",
//         minWidth: 260,
//         textAlign: "center",
//         boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
//         backdropFilter: "blur(10px)",
//         WebkitBackdropFilter: "blur(10px)",
//         color: "#2c2c2c",
//         fontWeight: "600",
//         position: "relative",
//         transition: "all 0.3s ease-in-out",
//       }}
//     >
//       <div
//         style={{
//           fontSize: "18px",
//           marginBottom: 10,
//           letterSpacing: 1,
//         }}
//       >
//         {data.label}
//       </div>

//       <Handle
//         type="target"
//         position="top"
//         style={{
//           background: "#ff6f61",
//           width: 12,
//           height: 12,
//           borderRadius: "50%",
//         }}
//       />
//       <Handle
//         type="source"
//         position="bottom"
//         style={{
//           background: "#6a5acd",
//           width: 12,
//           height: 12,
//           borderRadius: "50%",
//         }}
//       />
//     </div>
//   );
// };

// export default CustomNode;

import React from "react";
import { Handle } from "@xyflow/react";
import { FaPlay, FaCog, FaCheck } from "react-icons/fa"; // or any icon set

const variantStyles = {
  start: {
    background: "linear-gradient(135deg, #a8edea, #fed6e3)",
    icon: <FaPlay size={20} color="#2c2c2c" />,
  },
  process: {
    background: "linear-gradient(135deg, #d4fc79, #96e6a1)",
    icon: <FaCog size={20} color="#2c2c2c" />,
  },
  end: {
    background: "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
    icon: <FaCheck size={20} color="#2c2c2c" />,
  },
};

const CustomNode = ({ data }) => {
  const variant = variantStyles[data.variant] || variantStyles.process;

  return (
    <div
      style={{
        padding: "30px 20px",
        border: "2px solid rgba(255, 255, 255, 0.3)",
        borderRadius: "25px",
        background: variant.background,
        minWidth: 260,
        textAlign: "center",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        color: "#2c2c2c",
        fontWeight: "600",
        position: "relative",
        transition: "all 0.3s ease-in-out",
      }}
    >
      <div style={{ fontSize: "18px", marginBottom: 10, letterSpacing: 1 }}>
        {variant.icon} {data.label}
      </div>

      <Handle
        type="target"
        position="top"
        style={{
          background: "#ff6f61",
          width: 12,
          height: 12,
          borderRadius: "50%",
        }}
      />
      <Handle
        type="source"
        position="bottom"
        style={{
          background: "#6a5acd",
          width: 12,
          height: 12,
          borderRadius: "50%",
        }}
      />
    </div>
  );
};

export default CustomNode;
