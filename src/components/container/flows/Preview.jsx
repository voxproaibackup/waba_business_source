// import React, { useState, useEffect } from "react";
// import pic from "../../../../public/whatsApp.png";
// import {
//   Card,
//   Row,
//   Col,
//   Avatar,
//   Input,
//   Space,
//   Typography,
//   Flex,
//   Skeleton,
//   Drawer,
//   Button,
//   Select,
// } from "antd";
// import { HiOutlineDocumentText } from "react-icons/hi";
// import styled from "styled-components";
// import { IoMdMore } from "react-icons/io";
// import RenderContent from "./RenderContent";
// import { useLocation } from "react-router-dom";
// const { Title, Link } = Typography;
// const { Option } = Select;

// const StyledDrawer = styled(Drawer)`
//   .ant-drawer-content {
//     background: #ffffff;
//     border-radius: 20px;
//   }
//   .ant-drawer-body {
//     margin-top: 10px;
//     height: 100vh;
//     overflow-y: auto;
//     &::-webkit-scrollbar {
//       width: 4px;
//     }
//     &::-webkit-scrollbar-track {
//       background: #f1f1f1;
//     }
//     &::-webkit-scrollbar-thumb {
//       background: #888;
//       border-radius: 3px;
//     }
//     &::-webkit-scrollbar-thumb:hover {
//       background: #555;
//     }
//     scrollbar-width: thin;
//     scrollbar-color: #888 #f1f1f1;
//   }
// `;
// export default function Preview({ selectedFlow, previewData }) {
//   const location = useLocation();
//   const [isDrawerOpen, setIsDrawerOpen] = useState(false);
//   const [buttonLabel, setButtonLabel] = useState("");
//   const [formData, setFormData] = useState({
//     selectedScreen: null,
//     previewScreen: {},
//     screens: [],
//   });

//   console.log(location.pathname, "location.pathname");
//   useEffect(() => {
//     if (previewData?.screens?.length > 0) {
//       const selected =
//         previewData.screens.find((screen) => screen.id === selectedFlow?.id) ||
//         previewData.screens[0];

//       setFormData({
//         screens: previewData.screens,
//         selectedScreen: selected?.id || previewData.screens[0]?.id,
//         previewScreen: selected || previewData.screens[0],
//       });
//       setIsDrawerOpen(true);
//     } else {
//       setFormData({
//         screens: [],
//         selectedScreen: null,
//         previewScreen: {},
//       });
//       setIsDrawerOpen(false);
//     }
//   }, [previewData, selectedFlow?.id]);

//   const handleScreenChange = (value) => {
//     const selected = formData.screens.find((screen) => screen.id === value);
//     setFormData((prev) => ({
//       ...prev,
//       selectedScreen: value,
//       previewScreen: selected || {},
//     }));
//   };

//   return (
//     <>
//       <Flex
//         style={{
//           // backgroundColor: "#23523d",
//           padding: "0px",
//           borderRadius: "5px",
//         }}
//         justify="space-between"
//       >
//         <Title style={{ color: "#fff", fontSize: "18px" }}>Preview</Title>
//         {location.pathname === "/flowIndex" && (
//           <Select
//             disabled={!formData.screens.length || !isDrawerOpen}
//             style={{ minWidth: 200 }}
//             value={formData.selectedScreen}
//             onChange={handleScreenChange}
//             placeholder="Select a screen"
//           >
//             {formData.screens.map((screen) => (
//               <Option key={screen.id} value={screen.id}>
//                 {screen.title}
//               </Option>
//             ))}
//           </Select>
//         )}
//       </Flex>
//       <Card
//         style={{
//           background: `url(${pic}) no-repeat center center`,
//           backgroundSize: "cover",
//           minHeight: "70vh",
//           maxHeight: "70vh",
//           boxShadow: "0 6px 8px rgba(10, 208, 66, 0.1)",
//           display: "flex",
//           flexDirection: "column",
//           alignItems: "flex-start",
//           position: "relative",
//           width: "100%",
//           maxWidth: 270,
//           margin: "auto",
//           marginTop: "0px",
//           marginBottom: "20px",
//           border: "6px solid #ced4da",
//         }}
//       >
//         <Row
//           style={{
//             position: "absolute",
//             top: 0,
//             left: 0,
//             width: "100%",
//             borderTopLeftRadius: "5px",
//             borderTopRightRadius: "5px",
//             backgroundColor: "#fff",
//             color: "white",
//             fontSize: "0.7rem",
//             padding: "8px",
//             zIndex: 1,
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <Col span={24}>
//             <Space size={10}>
//               <Avatar
//                 icon={<HiOutlineDocumentText />}
//                 style={{ backgroundColor: "#075E54" }}
//               />
//               <Skeleton.Input
//                 style={{
//                   backgroundColor: "#075E54",
//                   color: "#fff",
//                   height: "10px",
//                   marginTop: "7px",
//                 }}
//                 active
//               />
//             </Space>
//           </Col>
//         </Row>
//         <Row
//           style={{
//             position: "absolute",
//             top: "50px",
//             left: 0,
//             width: "100%",
//             padding: "10px",
//             alignItems: "center",
//             maxHeight: "53vh",
//             overflowY: "auto",
//           }}
//           gutter={[16, 16]}
//         >
//           <Col
//             span={24}
//             style={{ display: "flex", justifyContent: "flex-end" }}
//           >
//             <Card
//               size="small"
//               style={{ backgroundColor: "#d3f9d8", position: "relative" }}
//             >
//               <div
//                 style={{
//                   position: "absolute",
//                   bottom: 0,
//                   width: 0,
//                   height: 0,
//                   top: 0,
//                   borderStyle: "solid",
//                   borderWidth: "10px",
//                   borderColor: "#d3f9d8 transparent transparent transparent",
//                   right: "-10px",
//                 }}
//               />
//               <Skeleton.Input
//                 size="small"
//                 style={{
//                   backgroundColor: "lightgray",
//                   color: "#fff",
//                   height: "10px",
//                   width: "50%",
//                 }}
//                 active
//               />
//             </Card>
//           </Col>
//           <Col span={24} style={{ display: "flex" }}>
//             <Card size="small" style={{ minWidth: 170 }}>
//               <div
//                 style={{
//                   position: "absolute",
//                   bottom: 0,
//                   width: 0,
//                   height: 0,
//                   top: 0,
//                   borderStyle: "solid",
//                   borderWidth: "10px",
//                   borderColor: "#fff transparent transparent transparent",
//                   left: "-10px",
//                 }}
//               />
//               <Skeleton.Input
//                 size="small"
//                 style={{
//                   backgroundColor: "lightgray",
//                   color: "#fff",
//                   height: "10px",
//                 }}
//                 active
//                 width={300}
//               />
//               <Skeleton.Input
//                 size="small"
//                 style={{
//                   backgroundColor: "lightgray",
//                   color: "#fff",
//                   height: "10px",
//                   width: "30%",
//                 }}
//                 active
//               />
//               <br />
//               <Flex justify="center">
//                 <Link onClick={() => setIsDrawerOpen(true)}>Preview Flow</Link>
//               </Flex>
//             </Card>
//           </Col>
//         </Row>
//         <Row
//           style={{
//             background: "lightgray",
//             justifyContent: "center",
//             alignItems: "center",
//             height吕布: "45px",
//             color: "white",
//             fontSize: "0.5rem",
//             position: "absolute",
//             padding: "0px",
//             bottom: 0,
//             left: 0,
//             width: "100%",
//           }}
//         >
//           <Col span={24} style={{ textAlign: "center" }}>
//             <Input
//               disabled
//               style={{
//                 backgroundColor: "#fff",
//                 borderRadius: "20px",
//                 width: "80%",
//                 height: "5vh",
//               }}
//             />
//           </Col>
//         </Row>
// <StyledDrawer
//   title={
//     <Flex justify="space-between" align="center">
//       <Typography style={{ textAlign: "center" }}>
//         {formData.previewScreen?.title || "Preview"}
//       </Typography>
//       <IoMdMore style={{ cursor: "pointer" }} />
//     </Flex>
//   }
//   placement="bottom"
//   closable
//   onClose={() => setIsDrawerOpen(false)}
//   open={isDrawerOpen}
//   getContainer={false}
//   headerStyle={{ padding: "5px 16px", fontSize: "16px" }}
//   style={{
//     padding: "10px",
//     borderTopLeftRadius: "20px",
//     borderTopRightRadius: "20px",
//   }}
//   footer={
//     <>
//       <Flex justify="center" align="center">
//         <Button
//           disabled
//           size="small"
//           type="primary"
//           style={{ width: "100%", borderRadius: "50px" }}
//         >
//           <Typography style={{ fontSize: "10px" }}>
//             {buttonLabel}
//           </Typography>
//         </Button>
//       </Flex>
//       <Flex justify="center" align="center">
//         <Typography.Text
//           style={{ fontSize: "10px", textAlign: "center" }}
//         >
//           Managed by the business.{" "}
//           <span style={{ color: "green" }}>Learn more</span>
//         </Typography.Text>
//       </Flex>
//     </>
//   }
// >
//   <RenderContent
//     previewData={formData.previewScreen}
//     setButtonLabel={setButtonLabel}
//   />
// </StyledDrawer>
//       </Card>
//     </>
//   );
// }
import React, { useState, useEffect } from "react";
import pic from "/whatsApp.png";
import {
  Card,
  Row,
  Col,
  Avatar,
  Input,
  Space,
  Typography,
  Flex,
  Skeleton,
  Button,
  Select,
  Spin,
} from "antd";
import { HiOutlineDocumentText } from "react-icons/hi";
import { EyeOutlined } from "@ant-design/icons";
import styled from "styled-components";
import { useLocation } from "react-router-dom";
import { IoMdMore, IoMdClose } from "react-icons/io";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FiMaximize2, FiMinimize2 } from "react-icons/fi";
import RenderContent from "./RenderContent";
const { Title, Link } = Typography;
const { Option } = Select;

// Enhanced phone container with modern styling
const PhoneContainer = styled(Card)`
  background: url(${pic}) no-repeat center center;
  background-size: cover;
  min-height: 70vh;
  max-height: 70vh;
  box-shadow: 0 15px 35px rgba(18, 140, 126, 0.15),
    0 5px 15px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  position: relative;
  width: 100%;
  min-width: 260px;
  margin: auto;
  margin-top: 0px;
  margin-bottom: 20px;
  border: 6px solid #e9ecef;
  border-radius: 25px;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(18, 140, 126, 0.2),
      0 10px 20px rgba(0, 0, 0, 0.1);
  }
`;

// Enhanced header with WhatsApp-like styling
const ChatHeader = styled(Row)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  background: linear-gradient(135deg, #128c7e 0%, #075e54 100%);
  color: white;
  font-size: 0.8rem;
  padding: 12px;
  z-index: 2;
  justify-content: center;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

// Enhanced message container
const MessageContainer = styled(Row)`
  position: absolute;
  top: 55px;
  left: 0;
  width: 100%;
  padding: 15px;
  align-items: center;
  max-height: 53vh;
  overflow-y: auto;

  /* Custom scrollbar for message area */
  &::-webkit-scrollbar {
    width: 3px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(128, 128, 128, 0.3);
    border-radius: 3px;
  }
`;

// Enhanced message bubbles
const MessageBubble = styled(Card)`
  border-radius: 18px;
  border: none;
  position: relative;
  transition: all 0.2s ease;

  &.sent-message {
    background: linear-gradient(135deg, #dcf8c6 0%, #d1f2a5 100%);
    margin-left: auto;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  &.received-message {
    background: white;
    margin-right: auto;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  &:hover {
    transform: scale(1.02);
  }
`;

// Enhanced input area
const InputArea = styled(Row)`
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  justify-content: center;
  align-items: center;
  height: 50px;
  position: absolute;
  padding: 8px;
  bottom: 0;
  left: 0;
  width: 100%;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
`;

// Custom drawer content container
const DrawerContent = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  border-radius: 20px;
  box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.1);
  z-index: 3;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease-in-out;
  transform: translateY(${({ isOpen }) => (isOpen ? "0" : "100%")});

  .drawer-header {
    background: linear-gradient(135deg, #128c7e 0%, #075e54 100%);
    padding: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: white;
    font-weight: 600;
    border-radius: 20px 20px 0 0;
  }

  .drawer-body {
    flex: 1;
    padding: 20px;
    overflow-y: auto;
    &::-webkit-scrollbar {
      width: 6px;
    }
    &::-webkit-scrollbar-track {
      background: rgba(0, 0, 0, 0.05);
      border-radius: 10px;
    }
    &::-webkit-scrollbar-thumb {
      background: linear-gradient(135deg, #128c7e, #075e54);
      border-radius: 10px;
    }
    &::-webkit-scrollbar-thumb:hover {
      background: linear-gradient(135deg, #075e54, #128c7e);
    }
    scrollbar-width: thin;
    scrollbar-color: #128c7e rgba(0, 0, 0, 0.05);
  }

  .drawer-footer {
    background: #f8f9fa;
    border-top: 1px solid #e9ecef;
    padding: 16px 20px;
    text-align: center;
  }
`;

export default function Preview({ selectedFlow, previewData }) {
  const location = useLocation();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [buttonLabel, setButtonLabel] = useState("");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    selectedScreen: null,
    previewScreen: {},
    screens: [],
  });

  useEffect(() => {
    if (previewData?.screens?.length > 0) {
      // Match screen by title since screen.id is generated from title (uppercase with underscores)
      // but selectedFlow.id is just a timestamp
      const selected =
        previewData.screens.find((screen) => screen.title === selectedFlow?.name) ||
        previewData.screens[0];

      setFormData({
        screens: previewData.screens,
        selectedScreen: selected?.id || previewData.screens[0]?.id,
        previewScreen: selected || previewData.screens[0],
      });
      setIsDrawerOpen(false); // Initially closed
    } else {
      setFormData({
        screens: [],
        selectedScreen: null,
        previewScreen: {},
      });
      setIsDrawerOpen(false);
    }
  }, [previewData, selectedFlow?.name]);

  const handleScreenChange = (value) => {
    const selected = formData.screens.find((screen) => screen.id === value);
    setFormData((prev) => ({
      ...prev,
      selectedScreen: value,
      previewScreen: selected || {},
    }));
  };

  const handlePreviewClick = () => {
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full">
      {/* Preview Header */}
      <div className="bg-white border-b-2 border-gray-200 p-4">
        <Flex justify="space-between" align="center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-50 p-2.5 rounded-lg border border-blue-200">
              <EyeOutlined className="text-blue-700 text-lg" />
            </div>
            <div>
              <Title level={4} className="!text-gray-800 !mb-0 !text-lg !font-semibold">
                Preview
              </Title>
              <Typography.Text className="text-gray-500 text-xs">
                Live WhatsApp Flow preview
              </Typography.Text>
            </div>
          </div>
        </Flex>

        {formData.screens.length > 0 && (
          <div className="mt-3">
            <Select
              disabled={!formData.screens.length}
              className="w-full"
              size="large"
              value={formData.selectedScreen}
              onChange={handleScreenChange}
              placeholder="Select screen to preview"
            >
              {formData.screens.map((screen) => (
                <Option key={screen.id} value={screen.id}>
                  {screen.title}
                </Option>
              ))}
            </Select>
          </div>
        )}
      </div>

      {/* Preview Content Area */}
      <div className="flex justify-center items-start p-4 bg-gradient-to-b from-gray-50 to-white" style={{ minHeight: "calc(100vh - 200px)" }}>
        <Spin spinning={loading} tip="Loading preview...">
          <PhoneContainer>
            {/* Enhanced Chat Header */}
            <ChatHeader>
              <Col span={24}>
                <Space size={12} className="w-full justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar
                      icon={<HiOutlineDocumentText />}
                      className="bg-white bg-opacity-20"
                      size="small"
                    />
                    <div>
                      <div className="text-white font-medium text-sm">
                        Business Chat
                      </div>
                      <div className="text-white text-opacity-80 text-xs">
                        Online now
                      </div>
                    </div>
                  </div>
                  <BsThreeDotsVertical className="text-white cursor-pointer" />
                </Space>
              </Col>
            </ChatHeader>

            {/* Enhanced Message Area */}
            <MessageContainer
              gutter={[0, 12]}
              style={{ display: isDrawerOpen ? "none" : "flex" }}
            >
              {/* Sent Message */}
              <Col span={24} className="flex justify-end mb-3">
                <MessageBubble size="small" className="sent-message max-w-xs">
                  <div className="space-y-2">
                    <Skeleton.Input
                      size="small"
                      active
                      className="bg-green-200 h-2 w-24"
                    />
                    <div className="text-xs text-gray-500 text-right">
                      12:34 PM ✓✓
                    </div>
                  </div>
                </MessageBubble>
              </Col>

              {/* Received Message */}
              <Col span={24} className="flex justify-start mb-3">
                <MessageBubble
                  size="small"
                  className="received-message max-w-xs"
                >
                  <div className="space-y-2">
                    <Skeleton.Input
                      size="small"
                      active
                      className="bg-gray-200 h-2 w-32"
                    />
                    <Skeleton.Input
                      size="small"
                      active
                      className="bg-gray-200 h-2 w-16"
                    />
                    <div className="text-center pt-2">
                      <Button
                        type="link"
                        onClick={handlePreviewClick}
                        className="text-teal-600 font-medium p-0 h-auto"
                      >
                        🚀 Launch Preview
                      </Button>
                    </div>
                    <div className="text-xs text-gray-500">12:35 PM</div>
                  </div>
                </MessageBubble>
              </Col>
            </MessageContainer>

            {/* Enhanced Input Area */}
            <InputArea style={{ display: isDrawerOpen ? "none" : "flex" }}>
              <Col span={24} className="text-center">
                <Input
                  disabled
                  placeholder="💬 Type a message..."
                  className="rounded-full border-0 shadow-sm bg-white"
                  style={{ width: "85%", height: "36px" }}
                  suffix={
                    <div className="flex space-x-2 text-gray-400">
                      <span>😊</span>
                      <span>📎</span>
                      <span>🎤</span>
                    </div>
                  }
                />
              </Col>
            </InputArea>

            {/* Custom Drawer Content */}
            <DrawerContent isOpen={isDrawerOpen}>
              <div className="drawer-header">
                <Flex
                  justify="space-between"
                  align="center"
                  style={{ width: "100%" }}
                >
                  <Typography style={{ color: "white", fontWeight: 600 }}>
                    {formData.previewScreen?.title || "Preview"}
                  </Typography>
                  <IoMdClose
                    style={{ cursor: "pointer", color: "white" }}
                    onClick={handleCloseDrawer}
                  />
                </Flex>
              </div>
              <div className="drawer-body">
                <RenderContent
                  previewData={formData.previewScreen}
                  setButtonLabel={setButtonLabel}
                />
              </div>
              <div className="drawer-footer">
                <Flex justify="center" align="center">
                  <Button
                    disabled
                    size="small"
                    type="primary"
                    style={{ width: "100%", borderRadius: "50px" }}
                  >
                    <Typography style={{ fontSize: "10px" }}>
                      {buttonLabel}
                    </Typography>
                  </Button>
                </Flex>
                <Flex justify="center" align="center">
                  <Typography.Text
                    style={{ fontSize: "10px", textAlign: "center" }}
                  >
                    Managed by the business.{" "}
                    <span style={{ color: "green" }}>Learn more</span>
                  </Typography.Text>
                </Flex>
              </div>
            </DrawerContent>
          </PhoneContainer>
        </Spin>
      </div>
    </div>
  );
}
