import React, { useEffect, useState } from "react";
import {
  Modal,
  Form,
  Input,
  Button,
  notification,
  Avatar,
  Row,
  Col,
} from "antd";
import FlowBuilder from "./Index";
import { useParams } from "react-router-dom";
const initialBots = [
  {
    key: "1",
    name: "📬 On Template Sent",
    nodes: [
      {
        id: "start",
        type: "startButtonNode",
        position: { x: 60, y: 0 },
        data: {
          label: "Start",
          content: "How can I assist you today?",
        },
        options: ["Start"],
      },
      {
        id: "msg1",
        type: "messageNode",
        position: { x: 150, y: 150 },
        data: {
          label: "Greeting",
          content: "Let Start The Flow Operatiom.",
        },
      },
      {
        id: "decision1",
        type: "questionNode",
        position: { x: 150, y: 300 },
        data: {
          label: "User Response",
          optionsType: true,
          content: "Choose any one  Operation.",
          options: ["Confirm Receipt", "Request Resend", "Ask Question"],
          nodeId: "decision1",
          onConnectionChange:
            "(index, connected) => console.log(`Option ${index} ${connected ? 'connected' : 'disconnected'}`)",
        },
      },
      {
        id: "msg2",
        type: "messageNode",
        position: { x: 0, y: 450 },
        data: {
          label: "Confirmation",
          content: "Thank you for confirming receipt!",
        },
      },
      {
        id: "msg3",
        type: "messageNode",
        position: { x: 150, y: 450 },
        data: {
          label: "Resend Template",
          content: "Template has been resent.",
        },
      },
      {
        id: "decision2",
        type: "conditionNode",
        position: { x: 300, y: 450 },
        data: {
          label: "Question Type",
          optionsType: true,
          options: ["Technical Issue", "Content Clarification"],
          nodeId: "decision2",
          onConnectionChange:
            "(index, connected) => console.log(`Option ${index} ${connected ? 'connected' : 'disconnected'}`)",
        },
      },
      {
        id: "msg4",
        type: "messageNode",
        position: { x: 250, y: 600 },
        data: {
          label: "Technical Support",
          content: "Please describe the technical issue.",
        },
      },
      {
        id: "msg5",
        type: "messageNode",
        position: { x: 400, y: 600 },
        data: {
          label: "Content Clarification",
          content: "Can you specify which part needs clarification?",
        },
      },
      {
        id: "end",
        type: "messageNode",
        position: { x: 150, y: 750 },
        data: {
          label: "End",
          content: "Workflow completed.",
        },
      },
    ],
    edges: [
      {
        id: "e1",
        source: "start",
        target: "msg1",
        animated: true,
      },
      {
        id: "e2",
        source: "msg1",
        target: "decision1",
        animated: true,
      },
      {
        id: "e3",
        source: "decision1",
        sourceHandle: "option-0",
        target: "msg2",
        animated: true,
      },
      {
        id: "e4",
        source: "decision1",
        sourceHandle: "option-1",
        target: "msg3",
        animated: true,
      },
      {
        id: "e5",
        source: "decision1",
        sourceHandle: "option-2",
        target: "decision2",
        animated: true,
      },
      {
        id: "e6",
        source: "decision2",
        sourceHandle: "option-0",
        target: "msg4",
        animated: true,
      },
      {
        id: "e7",
        source: "decision2",
        sourceHandle: "option-1",
        target: "msg5",
        animated: true,
      },
      {
        id: "e8",
        source: "msg2",
        target: "end",
        animated: true,
      },
      {
        id: "e9",
        source: "msg3",
        target: "end",
        animated: true,
      },
      {
        id: "e10",
        source: "msg4",
        target: "end",
        animated: true,
      },
      {
        id: "e11",
        source: "msg5",
        target: "end",
        animated: true,
      },
    ],
  },
  {
    key: "2",
    name: "💬 On Message Received",
    nodes: [
      {
        id: "start",
        type: "startButtonNode",
        position: { x: 150, y: 0 },
        data: { label: "Start", content: "How can I assist you today?" },
      },
      {
        id: "q1",
        type: "questionNode",
        position: { x: 150, y: 0 },
        data: { label: "Question", content: "How can I assist you?" },
      },
    ],
    edges: [{ id: "e1", source: "start", target: "q1", animated: true }],
  },
  {
    key: "3",
    name: "🌐 Webhook",
    nodes: [
      {
        id: "start",
        type: "startButtonNode",
        position: { x: 150, y: 0 },
        data: { label: "Start", content: "Webhook triggered!" },
      },
    ],
    edges: [],
  },
];

const FlowEditor = () => {
  const { id } = useParams();
  const [selectedBot, setSelectedBot] = useState("");
  const [bots, setBots] = useState(initialBots);
  const handleFlowUpdate = (botKey, updatedNodes, updatedEdges) => {};
  const handleFlowSave = (botKey, flowData) => {
    localStorage.setItem(`flow_${botKey}`, JSON.stringify(flowData));
    notification.success({
      message: "Flow Saved",
      description: "The bot flow has been saved successfully!",
      placement: "topRight",
    });
  };

  useEffect(() => {
    const selectedBot = bots.find((bot) => bot.key === id);
    setSelectedBot(selectedBot);
  }, [id]);

  return (
    <div className="  rounded-1xl shadow-lg animate-fade-in">
      <FlowBuilder
        selectedBot={selectedBot}
        onFlowUpdate={handleFlowUpdate}
        onFlowSave={handleFlowSave}
        setBots={setBots}
      />
    </div>
  );
};

export default FlowEditor;
