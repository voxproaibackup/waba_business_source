import "@xyflow/react/dist/style.css";
import React, { useCallback, useState } from "react";
import {
  ReactFlow,
  useNodesState,
  useEdgesState,
  addEdge,
  Background,
  Controls,
  useReactFlow,
} from "@xyflow/react";
import styled from "styled-components";
import {
  nodes as initialNodes,
  edges as initialEdges,
} from "./initialElements";
import StartNode from "../startnode/StartNode";
import FlowToolbar from "./FlowToolBar";
import NodeModal from "../nodemodal/NodeModal";
import CustomizeNode from "../customizenode/CustomizeNode";
import { Drawer, Typography, Avatar } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import NodeDrawer from "../nodedrawer/NodeDrawer";

const { Title } = Typography;

const nodeTypes = {
  input: StartNode,
  custom: CustomizeNode,
  // decision: ({ data }) => (
  //   <div className="custom-node">
  //     <strong>{data.label}</strong>
  //   </div>
  // ),
  // message: ({ data }) => (
  //   <div className="custom-node message-node">
  //     <p>{data.label}</p>
  //   </div>
  // ),
};

const ReactFlowStyled = styled(ReactFlow)`
  background-color: ${(props) => props.theme.bg};
`;

const ControlsStyled = styled(Controls)`
  button {
    background-color: ${(props) => props.theme.controlsBg};
    color: ${(props) => props.theme.controlsColor};
    border-bottom: 1px solid ${(props) => props.theme.controlsBorder};

    &:hover {
      background-color: ${(props) => props.theme.controlsBgHover};
    }

    path {
      fill: currentColor;
    }
  }
`;

const Flow = ({ children }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { zoomIn, zoomOut, setViewport } = useReactFlow();
  const [selectedNode, setSelectedNode] = useState(null);
  const IconComponent = selectedNode?.icon;

  const resetView = useCallback(() => {
    setViewport({ x: 0, y: 0, zoom: 1 }, { duration: 300 });
  }, [setViewport]);

  const selectedNodeFunc = (data) => {
    setSelectedNode(data);
  };

  const onConnect = useCallback(
    (params) =>
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            animated: true,
            type: "smoothstep",
            style: { stroke: "lightgray", strokeWidth: 2 },
          },
          eds
        )
      ),
    [setEdges]
  );

  const addNode = () => {
    setIsModalOpen(true);
    // const newNode = {
    //   id: `node-${nodes.length + 1}`,
    //   type: "custom",
    //   data: { label: `Node ${nodes.length + 1}` },
    //   position: { x: Math.random() * 400, y: Math.random() * 400 },
    // };
    // setNodes((nds) => [...nds, newNode]);
  };

  const handleCloseDrawer = () => {
    setSelectedNode(null);
  };

  return (
    <>
      <ReactFlowStyled
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2, maxZoom: 0.8 }}
      >
        <FlowToolbar
          addNode={addNode}
          zoomIn={zoomIn}
          zoomOut={zoomOut}
          resetView={resetView}
        />
        <ControlsStyled />
        <Background color="#ccc" variant="dots" size={3} gap={35} />
        {children}
      </ReactFlowStyled>
      <NodeModal
        visible={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedNodeFunc={selectedNodeFunc}
      />
      {/* <Drawer
        title={
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <Avatar
                size={40}
                icon={
                  IconComponent ? (
                    <IconComponent
                      onClick={handleCloseDrawer}
                      style={{ fontSize: 18, color: "#fff" }}
                    />
                  ) : null
                }
              />
              <Title level={4} style={{ margin: 0, color: "#868e96" }}>
                {selectedNode?.label || "Node Settings"}
              </Title>
            </div>
            <Avatar
              size={40}
              style={{ backgroundColor: "" }}
              icon={
                <CloseOutlined
                  onClick={handleCloseDrawer}
                  style={{ fontSize: 18, color: "#fff" }}
                />
              }
            />
          </div>
        }
        placement="right"
        closable={false}
        onClose={handleCloseDrawer}
        open={selectedNode}
        width={500}
        bodyStyle={{
          padding: 24,
          backgroundColor: "#fff",
          color: "#868e96",
          height: "100%",
        }}
        headerStyle={{
          background: "#f5f5f5",
          borderBottom: "none",
          color: "#ccc",
        }}
      >
        <p style={{ color: "#868e96" }}>Customize your node settings here…</p>
      </Drawer> */}
      <NodeDrawer
        selectedNode={selectedNode}
        onClose={() => setSelectedNode(null)}
        onAddNode={() => console.log("Node added!")}
      />
    </>
  );
};

export default Flow;
