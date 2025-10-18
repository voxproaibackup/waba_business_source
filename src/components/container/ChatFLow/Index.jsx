import React, { useState, useCallback, useRef, useEffect } from "react";
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  Panel,
  applyNodeChanges,
} from "reactflow";
import "reactflow/dist/style.css";
import {
  Button,
  Drawer,
  message,
  Avatar,
  Row,
  Col,
  Flex,
  Space,
  Typography,
  Input,
  Card,
  Tooltip,
  Tag,
} from "antd";
import {
  SaveOutlined,
  CloseOutlined,
  NodeIndexOutlined,
  SearchOutlined,
  ShareAltOutlined,
} from "@ant-design/icons";
import NodeEditor from "./NodeEditor";
import NodeModal from "./nodemodal/NodeModal";
import {
  nodeTypes,
  nodeConfig,
  nodesCategorized,
  getNodeIcon,
} from "./nodes/NodeConfig/NodeConfig";
import { useNavigate } from "react-router-dom";
import { BiSolidShare } from "react-icons/bi";
import FlowToolbar from "./FlowToolBar";
import EditDrawer from "./EditDrwer/EditDrawer";
const { Title, Text } = Typography;
const { Search } = Input;
const FlowBuilder = ({ selectedBot, setBots, mapping }) => {
  const nav = useNavigate();
  const [nodes, setNodes, onNodesChange] = useNodesState(
    selectedBot?.nodes || []
  );
  const [edges, setEdges, onEdgesChange] = useEdgesState(
    selectedBot?.edges || []
  );
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedNodeType, setSelectedNodeType] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdgeDrag, setIsEdgeDrag] = useState(false);
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [selectedEdge, setSelectedEdge] = useState(null);
  const [initialFitDone, setInitialFitDone] = useState(false);
  const [dragSource, setDragSource] = useState(null);
  const [dragPosition, setDragPosition] = useState(null);
  const [lastCreatedNodeId, setLastCreatedNodeId] = useState(null);
  const onConnect = useCallback(
    (params) => {
      // Check for existing outgoing edge from source
      const hasOutgoingEdgetarget = edges.some(
        (edge) => edge.target === params.target
      );
      const hasOutgoingEdge = edges.some(
        (edge) => edge.source === params.source
      );
      if (hasOutgoingEdgetarget) {
        message.error("Target node can only have one incomming connection!");
        return;
      }
      if (hasOutgoingEdge) {
        message.error("Source node can only have one outgoing connection!");
        return;
      }

      // Check for self-loops
      if (params.source === params.target) {
        message.error("Cannot connect a node to itself!");
        return;
      }

      // Check for duplicate edges
      const isDuplicateEdge = edges.some(
        (edge) => edge.source === params.source && edge.target === params.target
      );

      if (isDuplicateEdge) {
        message.error("This connection already exists!");
        return;
      }

      const newEdge = {
        ...params,
        animated: true,
        style: { stroke: "#1f2937", strokeWidth: 2 },
      };
      setEdges((eds) => addEdge(newEdge, eds));
      setBots((prevBots) =>
        prevBots.map((bot) =>
          bot.key === selectedBot.key
            ? { ...bot, edges: addEdge(newEdge, bot.edges || []) }
            : bot
        )
      );
      message.success("Nodes connected successfully!");
    },
    [edges, setEdges, setBots, selectedBot]
  );
  const handleNodesChange = useCallback(
    (changes) => {
      onNodesChange(changes);
      const updatedNodes = applyNodeChanges(changes, nodes);
      setBots((prevBots) =>
        prevBots.map((bot) =>
          bot.key === selectedBot.key ? { ...bot, nodes: updatedNodes } : bot
        )
      );
    },
    [nodes, onNodesChange, setBots, selectedBot]
  );

  useEffect(() => {
    setNodes(selectedBot?.nodes || []);
    setEdges(selectedBot?.edges || []);
    setInitialFitDone(false);
    setLastCreatedNodeId(null);
  }, [selectedBot, setNodes, setEdges]);

  useEffect(() => {
    if (reactFlowInstance && nodes.length > 0 && !initialFitDone) {
      reactFlowInstance.fitView({ duration: 500 });
      setInitialFitDone(true);
    }
  }, [reactFlowInstance, nodes, initialFitDone]);

  // const onNodeClick = (event, node) => {
  //   console.log(node, "node");
  //   if (node.id !== "start") {
  //     setSelectedNode(node);
  //     setIsEditorOpen(true);
  //   }
  // };

  const onSave = useCallback(() => {
    if (reactFlowInstance) {
      const flow = reactFlowInstance.toObject();
      setBots((prevBots) =>
        prevBots.map((bot) =>
          bot.key === selectedBot.key
            ? { ...bot, nodes: flow.nodes, edges: flow.edges }
            : bot
        )
      );
      localStorage.setItem("savedFlow", JSON.stringify(flow));
      message.success("Flow saved successfully!");
      console.log("Flow saved:", flow);
    }
  }, [reactFlowInstance, setBots, selectedBot]);

  const updateNodeData = (nodeId, newData) => {
    console.log(newData, "data");
    const updatedNodes = nodes.map((node) =>
      node.id === nodeId
        ? {
            ...node,
            type: newData?.nodeType,
            data: { ...node.data, ...newData },
          }
        : node
    );
    setNodes(updatedNodes);
    setBots((prevBots) =>
      prevBots.map((bot) =>
        bot.key === selectedBot.key ? { ...bot, nodes: updatedNodes } : bot
      )
    );
    setIsEditorOpen(false);
  };

  const onNodeDelete = useCallback(
    (nodeId) => {
      const updatedNodes = nodes.filter((node) => node.id !== nodeId);
      const updatedEdges = edges.filter(
        (edge) => edge.source !== nodeId && edge.target !== nodeId
      );
      setNodes(updatedNodes);
      setEdges(updatedEdges);
      setBots((prevBots) =>
        prevBots.map((bot) =>
          bot.key === selectedBot.key
            ? { ...bot, nodes: updatedNodes, edges: updatedEdges }
            : bot
        )
      );
      if (lastCreatedNodeId === nodeId) {
        setLastCreatedNodeId(null);
      }
      message.success("Node deleted successfully!");
    },
    [nodes, edges, setNodes, setEdges, setBots, selectedBot, lastCreatedNodeId]
  );
  const onConnectStart = useCallback(
    (event, { nodeId, handleId, handleType }) => {
      if (handleType === "target") {
        setIsEdgeDrag(false);
        return;
      }
      const hasOutgoingEdge = edges.some(
        (edge) => edge.source === nodeId && edge.sourceHandle === handleId
      );
      if (hasOutgoingEdge) {
        message.error("This handle already has a connection!");
        setIsEdgeDrag(false);
        return;
      }

      setDragSource({ nodeId, handleId });
      setIsEdgeDrag(true);
    },
    [edges]
  );

  const onConnectEnd = useCallback(
    (event) => {
      if (!dragSource || !reactFlowWrapper.current || !reactFlowInstance)
        return;
      const targetIsNode = event.target.closest(".react-flow__node");
      if (!targetIsNode) {
        const reactFlowBounds =
          reactFlowWrapper.current.getBoundingClientRect();
        const position = reactFlowInstance.project({
          x: event.clientX - reactFlowBounds.left,
          y: event.clientY - reactFlowBounds.top,
        });
        setDragPosition(position);
        setIsModalOpen(true);
      }
    },
    [dragSource, reactFlowInstance]
  );
  const createNewNode = useCallback((type, position) => {
    const newNodeId = `node_${Date.now()}`;
    const newNode = {
      id: newNodeId,
      type,
      position: position || { x: 100, y: 100 },
      data: {
        label: `New ${type.replace("Node", "")}`,
        content:
          type === "messageNode"
            ? "Enter your message here"
            : type === "questionNode"
            ? "Enter your question here"
            : type === "conditionNode"
            ? "Enter your condition"
            : type === "startButtonNode"
            ? "Click to start the flow"
            : type === "imageNode"
            ? "Image description"
            : type === "audioNode"
            ? "Audio description"
            : type === "videoNode"
            ? "Video description"
            : type === "documentNode"
            ? "Document description"
            : "Click here",
        options: type === "conditionNode" ? ["Option 1", "Option 2"] : [],
        imageUrl:
          type === "imageNode"
            ? "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=250"
            : "",
        audioUrl: "",
        videoUrl: "",
        docUrl: type === "documentNode" ? "" : "",
        altText:
          type === "imageNode"
            ? "Image"
            : type === "audioNode"
            ? "Audio"
            : type === "videoNode"
            ? "Video"
            : type === "documentNode"
            ? "Document"
            : "",
      },
    };
    return newNode;
  }, []);

  const handleNodeTypeSelect = useCallback(
    (nodeType) => {
      if (!reactFlowInstance) {
        setIsModalOpen(false);
        setIsEdgeDrag(false);
        setDragSource(null);
        setDragPosition(null);
        return;
      }

      if (isEdgeDrag && dragSource && dragPosition) {
        if (nodeType && nodeType !== "lastNode") {
          const newNode = createNewNode(nodeType, dragPosition);
          const newEdge = {
            id: `edge_${Date.now()}`,
            source: dragSource.nodeId,
            target: newNode.id,
            sourceHandle: dragSource.handleId,
            animated: true,
          };

          setNodes((nds) => [...nds, newNode]);
          setEdges((eds) => addEdge(newEdge, eds));
          setBots((prevBots) =>
            prevBots.map((bot) =>
              bot.key === selectedBot.key
                ? {
                    ...bot,
                    nodes: [...(bot.nodes || []), newNode],
                    edges: addEdge(newEdge, bot.edges || []),
                  }
                : bot
            )
          );
          setLastCreatedNodeId(newNode.id);
        } else if (
          lastCreatedNodeId &&
          (nodeType === "lastNode" || !nodeType)
        ) {
          const newEdge = {
            id: `edge_${Date.now()}`,
            source: dragSource.nodeId,
            target: lastCreatedNodeId,
            sourceHandle: dragSource.handleId,
            animated: true,
          };

          setEdges((eds) => addEdge(newEdge, eds));
          setBots((prevBots) =>
            prevBots.map((bot) =>
              bot.key === selectedBot.key
                ? { ...bot, edges: addEdge(newEdge, bot.edges || []) }
                : bot
            )
          );
          message.success("Connected to last created node!");
        } else {
          message.warning("No last node available to connect!");
        }
      } else if (nodeType) {
        const newNode = createNewNode(nodeType, { x: 100, y: 100 });
        setNodes((nds) => [...nds, newNode]);
        setBots((prevBots) =>
          prevBots.map((bot) =>
            bot.key === selectedBot.key
              ? { ...bot, nodes: [...(bot.nodes || []), newNode] }
              : bot
          )
        );
        setLastCreatedNodeId(newNode.id);
      }

      setIsModalOpen(false);
      setIsEdgeDrag(false);
      setDragSource(null);
      setDragPosition(null);
      setSelectedNodeType(null);
    },
    [
      isEdgeDrag,
      dragSource,
      dragPosition,
      lastCreatedNodeId,
      reactFlowInstance,
      setNodes,
      setEdges,
      setBots,
      selectedBot,
      createNewNode,
    ]
  );
  const onEdgeClick = useCallback((event, edge) => {
    setSelectedEdge(edge);
  }, []);
  const onEdgeDoubleClick = useCallback(
    (event, edge) => {
      const updatedEdges = edges.filter((e) => e.id !== edge.id);
      setEdges(updatedEdges);
      setBots((prevBots) =>
        prevBots.map((bot) =>
          bot.key === selectedBot.key ? { ...bot, edges: updatedEdges } : bot
        )
      );
      message.success("Connection removed!");
    },
    [edges, setEdges, setBots, selectedBot]
  );
  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const type = event.dataTransfer.getData("application/reactflow");

      if (typeof type === "undefined" || !type) {
        return;
      }

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const newNode = createNewNode(type, position);

      setNodes((nds) => [...nds, newNode]);
      setBots((prevBots) =>
        prevBots.map((bot) =>
          bot.key === selectedBot.key
            ? { ...bot, nodes: [...(bot.nodes || []), newNode] }
            : bot
        )
      );
      setLastCreatedNodeId(newNode.id);
    },
    [reactFlowInstance, setNodes, setBots, selectedBot, createNewNode]
  );
  const [searchTerm, setSearchTerm] = useState("");
  const allNodeTypes = Object.values(nodesCategorized).flat();
  const filteredDisplayNodes = allNodeTypes.filter((nodeType) => {
    const config = nodeConfig[nodeType];
    if (!config) return false;
    const nodeText = config.label || config.title || "";
    return nodeText.toLowerCase().includes(searchTerm.toLowerCase());
  });
  const handleNodeEdit = useCallback(
    (nodeId) => {
      const node = nodes.find((n) => n.id === nodeId);
      if (node) {
        setSelectedNode(node);
        setIsEditorOpen(true);
      }
    },
    [nodes]
  );
  const updatedNodes = nodes.map((node) => ({
    ...node,
    data: {
      ...node.data,
      onEdit: handleNodeEdit,
    },
  }));
  const getConnectionStats = () => {
    const totalNodes = nodes.length;
    const totalConnections = edges.length;
    const nodesWithIncoming = new Set(edges.map((edge) => edge.target)).size;
    const nodesWithOutgoing = new Set(edges.map((edge) => edge.source)).size;

    return {
      totalNodes,
      totalConnections,
      nodesWithIncoming,
      nodesWithOutgoing,
      isolatedNodes:
        totalNodes -
        new Set([...edges.map((e) => e.source), ...edges.map((e) => e.target)])
          .size,
    };
  };

  const stats = getConnectionStats();
  return (
    <>
      {mapping ? (
        <>
          <div className="h-[calc(100vh-125px)] w-full bg-[#f5f5f5]">
            <style>
              {`
          .react-flow__attribution {
            display: none !important;
          }
          .react-flow__edge-path {
            stroke: black !important;
            stroke-width: 2;
          }
          .react-flow__connection-path {
            stroke: gray !important;
            stroke-width: 2;
          }
        `}
            </style>

            <div className="h-full w-full p-2 sha" ref={reactFlowWrapper}>
              <ReactFlow
                nodes={updatedNodes}
                edges={edges}
                onNodesChange={handleNodesChange}
                onEdgesChange={onEdgesChange}
                onEdgeClick={onEdgeClick}
                onEdgeDoubleClick={onEdgeDoubleClick}
                onConnect={onConnect}
                onConnectStart={onConnectStart}
                onConnectEnd={onConnectEnd}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                onDrop={onDrop}
                onDragOver={onDragOver}
              >
                <Background
                  variant="dots"
                  gap={12}
                  size={1}
                  color=" rgba(12, 72, 40, 0.6);"
                />
              </ReactFlow>
            </div>
          </div>
        </>
      ) : (
        <Row gutter={[5, 0]}>
          <Col span={5} className="h-full ">
            <Card
              className="h-full shadow-xl border-0 bg-gradient-to-b from-green-900 to-green-800 min-h-[560px]"
              bodyStyle={{ padding: 0 }}
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-center gap-2 mb-3">
                    <NodeIndexOutlined className="text-white text-lg" />
                    <Title level={5} className="!text-white !mb-0">
                      Node Palette
                    </Title>
                  </div>

                  <Search
                    placeholder="Search nodes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="!text-white"
                    style={{
                      borderRadius: "8px",
                    }}
                  />

                  <div className="mt-3 p-2 bg-orange-100 rounded-lg">
                    <Text className="text-orange-700 text-xs font-medium block text-center">
                      💡 Drag nodes to canvas or connect existing nodes
                    </Text>
                  </div>
                </div>

                {/* Node List */}
                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                  {filteredDisplayNodes.map((nodeType) => {
                    const config = nodeConfig[nodeType];
                    if (!config) return null;

                    return (
                      <Tooltip
                        key={nodeType}
                        title={`Drag to add ${config.label || config.title}`}
                        placement="right"
                      >
                        <Button
                          draggable="true"
                          onDragStart={(event) => {
                            event.dataTransfer.setData(
                              "application/reactflow",
                              nodeType
                            );
                            event.dataTransfer.effectAllowed = "move";
                          }}
                          className="w-full flex items-center justify-start gap-3 p-3 h-auto text-left hover:scale-105 transition-all duration-200 border-0 shadow-md hover:shadow-lg"
                          style={{
                            color: "#000",
                            borderRadius: "12px",
                          }}
                          icon={getNodeIcon(nodeType)}
                        >
                          <div className="flex flex-col items-start">
                            <span className="font-semibold text-sm">
                              {config.label || config.title}
                            </span>
                            <span className="text-xs opacity-90">
                              {config.description || "Drag to add"}
                            </span>
                          </div>
                        </Button>
                      </Tooltip>
                    );
                  })}

                  {filteredDisplayNodes.length === 0 && searchTerm && (
                    <div className="text-center text-white/70 p-6">
                      <SearchOutlined className="text-2xl mb-2" />
                      <Text className="text-white/70">
                        No nodes match your search
                      </Text>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </Col>
          <Col span={19} className="bg-white shadow-md rounded-lg">
            <Flex className="flex items-center justify-between p-0  m-2">
              <Space>
                <Avatar
                  icon={<BiSolidShare />}
                  size={30}
                  className="cursor-pointer bg-gray-500 hover:bg-gray-400 transition-all duration-200"
                  onClick={() => nav(-1)}
                ></Avatar>
                <div>
                  <Title level={3} className="!mb-1 text-gray-800">
                    {selectedBot && (selectedBot.name || selectedBot.key)}
                  </Title>
                  <div className="flex gap-2">
                    <Tag color="blue" className="flex items-center gap-1">
                      <NodeIndexOutlined />
                      {stats.totalNodes} Nodes
                    </Tag>
                    <Tag color="green" className="flex items-center gap-1">
                      <ShareAltOutlined />
                      {stats.totalConnections} Connections
                    </Tag>
                    {stats.isolatedNodes > 0 && (
                      <Tag color="orange" className="flex items-center gap-1">
                        ⚠️ {stats.isolatedNodes} Isolated
                      </Tag>
                    )}
                  </div>
                </div>
              </Space>
              <Space>
                <FlowToolbar
                  edges={edges}
                  nodes={nodes}
                  name={selectedBot && (selectedBot.name || selectedBot.key)}
                />
                <Button
                  type="primary"
                  icon={<SaveOutlined />}
                  onClick={onSave}
                  className="!bg-teal-900 hover:!bg-teal-700 !text-white px-5 py-2 rounded-xl shadow-md transition-all duration-200 flex items-center gap-2"
                >
                  Save Flow
                </Button>
              </Space>
            </Flex>
            <div className="h-[calc(100vh-125px)] w-full bg-[#f5f5f5]">
              <style>
                {`
          .react-flow__attribution {
            display: none !important;
          }
          .react-flow__edge-path {
            stroke: black !important;
            stroke-width: 2;
          }
          .react-flow__connection-path {
            stroke: gray !important;
            stroke-width: 2;
          }
        `}
              </style>

              <div className="h-full w-full p-2 sha" ref={reactFlowWrapper}>
                <ReactFlow
                  nodes={updatedNodes}
                  edges={edges}
                  onNodesChange={handleNodesChange}
                  onEdgesChange={onEdgesChange}
                  onEdgeClick={onEdgeClick}
                  onEdgeDoubleClick={onEdgeDoubleClick}
                  onConnect={onConnect}
                  onConnectStart={onConnectStart}
                  onConnectEnd={onConnectEnd}
                  onInit={setReactFlowInstance}
                  // onNodeClick={onNodeClick}
                  nodeTypes={nodeTypes}
                  onDrop={onDrop}
                  onDragOver={onDragOver}
                >
                  <Controls
                    showZoom={true}
                    showFitView={true}
                    showInteractive={true}
                    position="bottom-left"
                    onZoomIn={() => {}}
                    onZoomOut={() => {}}
                    onFitView={() => {}}
                    onInteractiveChange={(isInteractive) => {}}
                    className="my-horizontal-controls"
                  />
                  <Background
                    variant="dots"
                    gap={12}
                    size={1}
                    color=" rgba(12, 72, 40, 0.6);"
                  />

                  <Panel position="top-left" className="p-2">
                    <NodeModal
                      visible={isModalOpen}
                      onClose={() => {
                        setIsModalOpen(false);
                        setIsEdgeDrag(false);
                        setDragSource(null);
                        setDragPosition(null);
                      }}
                      setSelectedNodeType={handleNodeTypeSelect}
                    />
                  </Panel>
                </ReactFlow>
              </div>
              <EditDrawer
                selectedNode={selectedNode}
                setIsEditorOpen={setIsEditorOpen}
                nodeConfig={nodeConfig}
                isEditorOpen={isEditorOpen}
                onNodeDelete={onNodeDelete}
                updateNodeData={updateNodeData}
              />
            </div>
          </Col>
        </Row>
      )}
    </>
  );
};

export default FlowBuilder;
