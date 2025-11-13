// import  { useState, useEffect } from "react";
// import AddFlows from "./AddFlows";
// import List from "./List";
// import Preview from "../Preview";
// import { Row, Col, Card, Radio, Flex } from "antd";
// import { startGetFlowDetails } from "../../../../actions/whatsApp/Flows";
// import { useDispatch } from "react-redux";
// export default function FlowIndex() {
//   const dispatch = useDispatch();
//   const [selectedFlow, setSlectedFlow] = useState(null);
//   const [previewData, setPreviewData] = useState({});
//   useEffect(() => {
//     if (selectedFlow) {
//       dispatch(
//         startGetFlowDetails({
//           flowId: selectedFlow,
//           fields:
//             "id,name,categories,preview,status,validation_errors,json_version,data_api_version,data_channel_uri",
//         })
//       )
//         .then((res) => {
//           if (res.meta.requestStatus === "fulfilled") {
//             const apiFlows = res.payload.jsonData;
//             setPreviewData(apiFlows);
//           }
//         })
//         .catch((error) => {
//           console.error("Error fetching flows:", error);
//         });
//     }
//   }, [dispatch, selectedFlow]);
//   return (
//     <>
//       <Row style={{ marginTop: "15px" }} gutter={[10, 0]}>
//         <Col
//           span={7}
//           style={{
//             borderRight: "1px solid #23523d",
//             paddingRight: "5px",
//             backgroundColor: "#fff",
//           }}
//         >
//           <AddFlows />
//         </Col>
//         <Col
//           span={10}
//           style={{
//             borderRight: "1px solid #23523d",
//             paddingRight: "2px",
//             paddingLeft: "2px",
//             backgroundColor: "#fff",
//           }}
//         >
//           <List setSlectedFlow={setSlectedFlow} />
//         </Col>
//         <Col span={7} style={{ paddingLeft: "2px", backgroundColor: "#fff" }}>
//           <Preview previewData={previewData} />
//         </Col>
//       </Row>
//     </>
//   );
// }
import React, { useState, useEffect } from "react";
import { Row, Col, Typography, Card, Button, Space, Tabs } from "antd";
import { useDispatch } from "react-redux";
import { startGetFlowDetails, startGetFlowList } from "../../../../actions/whatsApp/Flows";
import AddFlows from "./AddFlows";
import EnhancedFlowsList from "../EnhancedFlowsList";
import EnhancedFlowPreview from "../EnhancedFlowPreview";
import { PlusCircleOutlined, RocketOutlined, AppstoreOutlined, EyeOutlined } from "@ant-design/icons";
const { Title } = Typography;

const FlowIndex = () => {
  const dispatch = useDispatch();
  const [selectedFlow, setSlectedFlow] = useState(null);
  const [previewData, setPreviewData] = useState({});
  const [activeTab, setActiveTab] = useState("flows");

  // Load flows on initial mount
  useEffect(() => {
    console.log('🚀 FlowIndex: Component mounted, loading initial flows');
    dispatch(startGetFlowList({}));
  }, [dispatch]);

  useEffect(() => {
    if (selectedFlow) {
      dispatch(
        startGetFlowDetails({
          flowId: selectedFlow,
          fields:
            "id,name,categories,preview,status,validation_errors,json_version,data_api_version,data_channel_uri",
        })
      )
        .then((res) => {
          if (res.meta.requestStatus === "fulfilled") {
            const apiFlows = res.payload.data || res.payload.jsonData;
            setPreviewData(apiFlows);
          }
        })
        .catch((error) => {
          console.error("Error fetching flows:", error);
        });
    }
  }, [dispatch, selectedFlow]);

  // Reload flows when switching to "flows" tab
  useEffect(() => {
    if (activeTab === "flows") {
      console.log('🔄 FlowIndex: Reloading flows for "flows" tab');
      dispatch(startGetFlowList({}));
    }
  }, [activeTab, dispatch]);

  const handleFlowSelect = (flowId) => {
    setSlectedFlow(flowId);
    // Find the selected flow data for preview
    // This would come from the flows list state
    const flowData = { id: flowId }; // Placeholder - actual data would come from state

    // Switch to preview tab when a flow is selected
    if (flowId) {
      setActiveTab("preview");
    }
  };

  const handleFlowCreated = () => {
    // Switch to All Flows tab after successful creation
    setActiveTab("flows");
    // Force reload flows list
    dispatch(startGetFlowList({}));
  };

  return (
    <div className="p-4">
      {/* Header */}
      <Card className="mb-4">
        <Row justify="space-between" align="middle">
          <Col>
            <Title level={2} className="!m-0 flex items-center">
              🌊 WhatsApp Flows Management
            </Title>
            <Typography.Text type="secondary">
              Create, manage, and test your WhatsApp Business flows
            </Typography.Text>
          </Col>
          <Col>
            <Space>
              <Button
                type="primary"
                icon={<PlusCircleOutlined />}
                size="large"
                onClick={() => setActiveTab("create")}
              >
                Create New Flow
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* Tabs */}
      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        size="large"
        type="card"
        items={[
          {
            label: (
              <span>
                <AppstoreOutlined />
                {' '}All Flows
              </span>
            ),
            key: "flows",
            children: <EnhancedFlowsList setSlectedFlow={handleFlowSelect} />
          },
          {
            label: (
              <span>
                <PlusCircleOutlined />
                {' '}Create Flow
              </span>
            ),
            key: "create",
            children: (
              <Row gutter={[24, 24]}>
                <Col span={24}>
                  <Card
                    title={
                      <Space>
                        <RocketOutlined style={{ color: '#52c41a' }} />
                        <span>Create New WhatsApp Flow</span>
                      </Space>
                    }
                    className="shadow-lg"
                  >
                    <AddFlows onFlowCreated={handleFlowCreated} />
                  </Card>
                </Col>
              </Row>
            )
          },
          {
            label: (
              <span>
                <EyeOutlined />
                {' '}Preview & Test
              </span>
            ),
            key: "preview",
            disabled: !selectedFlow,
            children: (
              <EnhancedFlowPreview
                previewData={previewData}
                selectedFlow={selectedFlow}
              />
            )
          }
        ]}
      />
    </div>
  );
};

export default FlowIndex;
// import { Modal, Avatar } from "antd";
// import React, { useState, useEffect } from "react";
// import { Row, Col, Typography, Input, Button, Flex } from "antd";
// import { useDispatch } from "react-redux";
// import { startGetFlowDetails } from "../../../../actions/whatsApp/Flows";
// import AddFlows from "./AddFlows";
// import List from "./List";
// import Preview from "../Preview";
// import { FaPlus } from "react-icons/fa";
// import {
//   PlusCircleOutlined,
//   RocketOutlined,
//   CloseOutlined,
// } from "@ant-design/icons";
// import { PiPathBold } from "react-icons/pi";
// import { forEach } from "lodash";
// const { Title } = Typography;
// import {
//   GlobalGreenRadioGroup,
//   GlobalGreenSwitch,
// } from "../../../common/styles/GlobalStyles";
// import { useSelector } from "react-redux";
// const { Search } = Input;
// const FlowIndex = () => {
//   const data = useSelector((e) => {
//     return e?.Flows?.getList?.data;
//   });
//   const dispatch = useDispatch();
//   const [selectedFlow, setSlectedFlow] = useState(null);
//   const [previewData, setPreviewData] = useState({});
//   const [open, setOpen] = useState(false);
//   const [formData, setFormData] = useState({
//     selectedFlowType: "all",
//     listData: [],
//     searchQuery: "",
//   });
//   const onClose = () => {
//     setOpen(false);
//     form.resetFields();
//   };
//   const radioItems = [
//     { value: "all", label: "ALL" },
//     { value: "PUBLISHED", label: "PUBLISHED" },
//     { value: "DRAFT", label: "DRAFT" },
//     { value: "DEPRECATED", label: "DEPRECATED" },
//   ];
//   useEffect(() => {
//     if (selectedFlow) {
//       dispatch(
//         startGetFlowDetails({
//           flowId: selectedFlow,
//           fields:
//             "id,name,categories,preview,status,validation_errors,json_version,data_api_version,data_channel_uri",
//         })
//       )
//         .then((res) => {
//           if (res.meta.requestStatus === "fulfilled") {
//             const apiFlows = res.payload.jsonData;
//             setPreviewData(apiFlows);
//           }
//         })
//         .catch((error) => {
//           console.error("Error fetching flows:", error);
//         });
//     }
//   }, [dispatch, selectedFlow]);
//   useEffect(() => {
//     const filteredData = data?.filter((e) => {
//       const matchesStatus =
//         formData?.selectedFlowType === "all" ||
//         e.status === formData?.selectedFlowType;
//       const matchesSearch =
//         e.name.toLowerCase().includes(formData.searchQuery.toLowerCase()) ||
//         (Array.isArray(e.categories) &&
//           e.categories.some((category) =>
//             category.toLowerCase().includes(formData.searchQuery.toLowerCase())
//           ));
//       return matchesStatus && matchesSearch;
//     });
//     setFormData((prev) => ({ ...prev, listData: filteredData }));
//   }, [formData?.selectedFlowType, formData?.searchQuery, data]);
//   const handleSearch = (value) => {
//     setFormData((prev) => ({ ...prev, searchQuery: value }));
//   };
//   return (
//     <Row gutter={[1, 1]} className="from-teal-50 to-indigo-100 font-sans">
//       <Col
//         span={24}
//         className="w-80 bg-white shadow-2xl p-2 flex flex-col gap-6 transition-all duration-300 rounded-2xl"
//       >
//         <div className="relative">
//           <Flex className="justify-between items-center ">
//             <h1 className="text-3xl font-bold text-teal-800 animate-slide-in-left">
//               ➿ Flows
//             </h1>
//             <Button
//               type="primay"
//               onClick={() => setOpen(true)}
//               className="!bg-teal-900 hover:!bg-teal-700 !text-white px-5 py-2 rounded-xl shadow-md transition-all duration-200 flex items-center gap-2"
//             >
//               <FaPlus /> Add Flow
//             </Button>
//           </Flex>
//           <div className="h-1 w-16 bg-gradient-to-r from-teal-800 to-teal-500 rounded-full" />
//         </div>
//         <div className="flex justify-between items-center p-1">
//           <Flex
//             justify="center"
//             className="bg-gradient-to-r from-gray-500 to-gray-400 text-white p-2 rounded-r-full flex items-center"
//           >
//             <GlobalGreenRadioGroup
//               value={formData?.selectedFlowType}
//               options={radioItems}
//               onChange={(value) => {
//                 setFormData({
//                   ...formData,
//                   selectedFlowType: value.target.value,
//                 });
//               }}
//             />
//           </Flex>
//           <div className=" text-white p-2 rounded-r-2xl rounded-l-md flex items-center">
//             <Input
//               placeholder="Search Flow... 🔍"
//               value={formData.searchQuery}
//               onChange={(e) => handleSearch(e.target.value)}
//               className="w-80 rounded-lg bg-gray-200 text-gray-900"
//             />
//           </div>
//         </div>
//         <div
//           className={`flex-1 overflow-y-auto custom-scrollbar p-0 ${
//             location.pathname == "/flowIndex"
//               ? "max-h-[389px] min-h-[389px]"
//               : "max-h-[309px] min-h-[309px]"
//           }`}
//         >
//           <p className="text-gray-500 p-0 text-center">
//             {" "}
//             <List setSlectedFlow={setSlectedFlow} formData={formData} />
//           </p>
//         </div>
//       </Col>
//       <Modal
//         open={open}
//         onCancel={onClose}
//         footer={null}
//         closable={false}
//         width={500}
//         className="rounded-2xl animate-modal-pop"
//       >
//         <div className="bg-teal-50 p-1 rounded-t-2xl flex justify-between items-center">
//           <div className="flex items-center gap-4">
//             <Avatar
//               size={44}
//               className="bg-teal-800 cursor-pointer hover:bg-teal-700 transition-colors duration-200"
//               icon={<PiPathBold className="text-white text-xl" />}
//               onClick={onClose}
//             />
//             <span className="text-sm font-semibold text-gray-800 uppercase tracking-wide">
//               Create A New Flow 🚀
//             </span>
//           </div>
//           <Avatar
//             size={44}
//             className="bg-gray-100 cursor-pointer hover:bg-gray-200 transition-colors duration-200"
//             icon={<CloseOutlined className="text-gray-500 text-lg" />}
//             onClick={onClose}
//           />
//         </div>
//         <div className="p-0">
//           <AddFlows />
//         </div>
//       </Modal>
//     </Row>
//     // <Row gutter={[5, 16]} className="">
//     //   <Col
//     //     xs={24}
//     //     md={8}
//     //     className="bg-white rounded-2xl shadow-lg  border-r border-green-600"
//     //   >
//     //     <div className="bg-gradient-to-r from-green-900 to-green-800 text-white p-2 rounded-r-2xl rounded-l-md flex items-center">
//     //       <Title level={3} className="!text-white !m-0">
//     //         Create New Flow 🚀
//     //       </Title>
//     //     </div>
//     //     <AddFlows />
//     //   </Col>
//     //   <Col
//     //     xs={24}
//     //     md={10}
//     //     className="bg-white rounded-2xl shadow-lg  border-r border-green-600"
//     //   >
//     //     <List setSlectedFlow={setSlectedFlow} />
//     //   </Col>
//     //   <Col xs={24} md={6} className="bg-white rounded-2xl shadow-lg ">
//     //     <Preview previewData={previewData} />
//     //   </Col>
//     // </Row>
//   );
// };

// export default FlowIndex;
