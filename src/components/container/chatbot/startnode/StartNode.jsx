import React from "react";
import { Handle } from "@xyflow/react";

const StartNode = ({ data }) => {
  return (
    <div
      style={{
        padding: "10px 15px",
        borderRadius: "50px",
        background: "linear-gradient(135deg, #00f260, #0575e6)",
        color: "#fff",
        fontWeight: "bold",
        fontSize: "16px",
        textAlign: "center",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.3)",
      }}
    >
      {data.label}
      <Handle type="source" position="bottom" />
    </div>
  );
};

export default StartNode;
