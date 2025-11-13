// import React from "react";
// import {
//   Row,
//   Col,
//   Card,
//   Flex,
//   Tag,
//   Button,
//   Modal,
//   Space,
//   Tooltip,
//   Typography,
//   Pagination,
// } from "antd";
// import { useState, useEffect } from "react";

// import {
//   EditFilled,
//   EyeFilled,
//   EyeInvisibleFilled,
//   EyeTwoTone,
// } from "@ant-design/icons";
// import View from "./View";
// import pic from "/whats_app_logo.jpg";
// import { FaEye } from "react-icons/fa";
// import img from "/whatsApp.png";
// import { useLocation, useNavigate } from "react-router-dom";
// import Status from "../../../common/pages/Status";
// import EmptyPage from "../../../common/pages/Empty";
// import { useDispatch, useSelector } from "react-redux";
// import { startGetWhatsAppTemplates } from "../../../../actions/whatsApp/WhatsApp";
// import { CustomCheckbox } from "../../../common/styles/GlobalStyles";
// import { useLocale } from "antd/es/locale";
// export default function CardsView({
//   isItemSelected,
//   handleCheckboxChange,
//   mapping,
// }) {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedData, setSelectedData] = useState("");
//   const [page, setPage] = useState({ pageSize: 5, current: 1 });
//   const [total, setTotal] = useState("0");
//   const templates = useSelector((state) => state.WhatsApp?.whatsAppTemplates);
//   const location = useLocation();
//   const handleView = (template) => {
//     setSelectedData(template);
//     setIsModalOpen(true);
//   };
//   const handleEdit = (data) => {
//     // navigate(`/edittemplate/${data?.wabaTemplateId}`);
//     // setTemplate(data);
//   };
//   const handleCancel = () => {
//     setIsModalOpen(false);
//   };
//   const getBackgroundColor = (status) => {
//     switch (status) {
//       case "APPROVED":
//         return "#69db7c";
//       case "REJECTED":
//         return "#ff8787";
//       case "PENDING":
//         return "#ffa94d";
//       default:
//         return "gray";
//     }
//   };
//   const onShowSizeChange = (current, pageSize) => {
//     console.log(current, pageSize);
//     setPage({
//       current,
//       pageSize,
//     });
//   };
//   const onChange = (page, pageSize) => {
//     setPage({
//       current: page,
//       pageSize,
//     });
//   };
//   useEffect(() => {
//     dispatch(
//       startGetWhatsAppTemplates({
//         sortField: "",
//         filters: {},
//         pagination: page,
//       })
//     );
//   }, [page]);
//   useEffect(() => {
//     if (templates?.wabaTemplateCount) {
//       setTotal(templates?.wabaTemplateCount);
//     }
//   }, [templates?.wabaTemplateCount]);
//   return (
//     <>
//       {/* <Flex justify="end" style={{ margin: "5px" }}>
//         <Pagination
//           responsive={true}
//           showSizeChanger
//           onShowSizeChange={onShowSizeChange}
//           onChange={onChange}
//           defaultCurrent={1}
//           total={total}
//           pageSizeOptions={[5, 10, 25, 50]} // Set custom page size options
//           defaultPageSize={5}
//         />
//       </Flex> */}
//       <Row
//         gutter={[0, 0]}
//         className="thin-scrollbar"
//         style={{ maxHeight: "65vh", overflowY: "auto", padding: "5px" }}
//       >
//         {/* {templates?.data?.length > 0 ? ( */}
//         {templates?.wabaTemplate?.length > 0 ? (
//           templates?.wabaTemplate?.map((template, index) => (
//             <Col key={index} span={6}>
//               <Card
//                 size="small"
//                 title={
//                   <>
//                     <div className="flex items-center space-x-2">
//                       {location.pathname === "/routing" && (
//                         <CustomCheckbox
//                           checked={isItemSelected("template", template.name)}
//                           onChange={(e) =>
//                             handleCheckboxChange(
//                               "template",
//                               template.name,
//                               e.target.checked
//                             )
//                           }
//                           aria-label={`Select ${template.name}`}
//                         />
//                       )}

//                       <Flex justify="center" style={{ color: "#fff" }}>
//                         {template?.name && template.name.length > 7 ? (
//                           <Tooltip title={template.name} arrow>
//                             <Typography style={{ color: "#fff" }}>
//                               {template.name.substring(0, 8)}...
//                             </Typography>
//                           </Tooltip>
//                         ) : (
//                           <Typography style={{ color: "#fff" }}>
//                             {template?.name}
//                           </Typography>
//                         )}
//                       </Flex>
//                     </div>
//                   </>
//                 }
//                 hoverable
//                 bordered
//                 extra={
//                   <Space>
//                     {location.pathname !== "/routing" && (
//                       <Tag
//                         style={{
//                           backgroundColor: getBackgroundColor(template.status),
//                           borderRadius: "15px",
//                           color: "#fff",
//                           border: "none",
//                         }}
//                       >
//                         {template.status}
//                       </Tag>
//                     )}
//                     {!mapping && (
//                       <>
//                         <EditFilled
//                           onClick={() => {
//                             handleEdit(template);
//                           }}
//                           style={{
//                             color: "#fff",
//                           }}
//                         />
//                         <FaEye
//                           style={{
//                             color: "#3bc9db",
//                             fontSize: "17px",
//                           }}
//                           onClick={() => {
//                             handleView(template);
//                           }}
//                         />
//                       </>
//                     )}
//                   </Space>
//                 }
//                 headStyle={{ backgroundColor: "#054640" }}
//                 style={{
//                   margin: "10px",
//                   border: "none",
//                   background: `url(${img}) no-repeat center center`,
//                   backgroundSize: "cover",
//                 }}
//               >
//                 <Row>
//                   <Col
//                     className="thin-scrollbar"
//                     style={{
//                       maxHeight: "30vh",
//                       minHeight: "30vh",
//                       overflowY: "auto",
//                     }}
//                   >
//                     <Flex justify="center">
//                       <View data={template} />
//                     </Flex>
//                   </Col>
//                 </Row>
//               </Card>
//             </Col>
//           ))
//         ) : (
//           <Col span={24} style={{ textAlign: "center", marginTop: "10px" }}>
//             <EmptyPage />
//           </Col>
//         )}
//       </Row>
//       <Modal
//         open={isModalOpen}
//         footer={false}
//         onCancel={handleCancel}
//         width={400}
//         closable={false}
//       >
//         <Card
//           style={{
//             background: `url(${img}) no-repeat center center`,
//             backgroundSize: "cover",
//             display: "flex",
//             flexDirection: "column",
//           }}
//         >
//           <View data={selectedData} />
//         </Card>
//       </Modal>
//     </>
//   );
// }
import React from "react";
import {
  Row,
  Col,
  Card,
  Flex,
  Tag,
  Button,
  Modal,
  Space,
  Tooltip,
  Typography,
  Input,
  Select,
  Badge,
  Avatar,
  Dropdown,
} from "antd";
import { useState, useEffect } from "react";

import {
  EditFilled,
  EyeFilled,
  MoreOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import View from "./View";
import { FaEye, FaEdit, FaWhatsapp, FaPlay, FaCopy } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import { CustomCheckbox } from "../../../common/styles/GlobalStyles";
import { CgMoreVerticalR } from "react-icons/cg";
import { MdCloseFullscreen } from "react-icons/md";
import axios from "axios";

const { Text, Title } = Typography;
const { Search } = Input;
const { Option } = Select;

export default function CardsView({
  isItemSelected,
  handleCheckboxChange,
  mapping,
  view = false, // New parameter
}) {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedData, setSelectedData] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");
  const location = useLocation();

  // FIXED: Transform template components before setting selectedData
  const handleView = (template) => {
    // Apply the same transformation as in the template cards
    const transformedTemplate = {
      ...template,
      components: []
    };

    // Parse components JSON string if it exists
    if (template.components) {
      try {
        const componentsArray = typeof template.components === 'string'
          ? JSON.parse(template.components)
          : template.components;
        transformedTemplate.components = Array.isArray(componentsArray) ? componentsArray : [];
      } catch (e) {
        console.error('Error parsing components:', e);
        transformedTemplate.components = [];
      }
    }

    // Fallback to old structure if components is empty
    if (transformedTemplate.components.length === 0) {
      if (template.header_type && template.header_type !== 'none' && template.header_content) {
        transformedTemplate.components.push({
          type: 'HEADER',
          text: template.header_content,
          format: template.header_type.toUpperCase()
        });
      }

      if (template.body_content || template.body_text) {
        transformedTemplate.components.push({
          type: 'BODY',
          text: template.body_content || template.body_text
        });
      }

      if (template.footer_content) {
        transformedTemplate.components.push({
          type: 'FOOTER',
          text: template.footer_content
        });
      }

      if (template.buttons) {
        try {
          const buttons = typeof template.buttons === 'string'
            ? JSON.parse(template.buttons)
            : template.buttons;
          if (Array.isArray(buttons) && buttons.length > 0) {
            transformedTemplate.components.push({
              type: 'BUTTONS',
              buttons: buttons
            });
          }
        } catch (e) {
          console.error('Error parsing buttons:', e);
        }
      }
    }

    setSelectedData(transformedTemplate);
    setIsModalOpen(true);
  };

  const handleEdit = (data) => {
    // navigate(`/edittemplate/${data?.wabaTemplateId}`);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const getStatusConfig = (status) => {
    switch (status) {
      case "APPROVED":
        return {
          color: "#059669",
          bg: "bg-gradient-to-br from-emerald-800 to-green-900",
          icon: <CheckCircleOutlined className="text-gary-400" />,
          badge: "bg-emerald-500 text-white shadow-lg",
          cardBg: "from-emerald-100 via-green-50 to-teal-100",
        };
      case "REJECTED":
        return {
          color: "#dc2626",
          bg: "bg-gradient-to-br from-red-400 to-rose-500",
          icon: <CloseCircleOutlined className="text-red-600" />,
          badge: "bg-red-500 text-white shadow-lg",
          cardBg: "from-red-100 via-pink-50 to-rose-100",
        };
      case "PENDING":
        return {
          color: "#d97706",
          bg: "bg-gradient-to-br from-amber-400 to-orange-500",
          icon: <ClockCircleOutlined className="text-amber-600" />,
          badge: "bg-amber-500 text-white shadow-lg",
          cardBg: "from-amber-100 via-yellow-50 to-orange-100",
        };
      default:
        return {
          color: "#4f46e5",
          bg: "bg-gradient-to-br from-indigo-400 to-purple-500",
          icon: <FileTextOutlined className="text-indigo-600" />,
          badge: "bg-indigo-500 text-white shadow-lg",
          cardBg: "from-indigo-100 via-blue-50 to-purple-100",
        };
    }
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
  };

  const handleStatusFilter = (value) => {
    setStatusFilter(value);
  };

  // Filter templates based on search and status
  const filteredTemplates = Array.isArray(templates)
    ? templates.filter((template) => {
        const templateName = template.name || template.template_name || '';
        const matchesSearch = templateName.toLowerCase().includes(searchTerm.toLowerCase());
        const templateStatus = template.status || template.approval_status || '';

        // In mapping/routing mode, only show APPROVED templates
        if (mapping && templateStatus !== 'APPROVED') {
          return false;
        }

        const matchesStatus =
          statusFilter === "all" || templateStatus === statusFilter;
        return matchesSearch && matchesStatus;
      })
    : [];

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    setLoading(true);
    try {
      console.log("=== FETCHING TEMPLATES ===");
      console.log("API URL:", `${API_URL}/communication/whatsapp/templates`);
      console.log("Token present:", !!token);
      console.log("Mapping mode:", mapping);

      const response = await axios.get(`${API_URL}/communication/whatsapp/templates`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("Templates API Full Response:", response.data);
      console.log("Success:", response.data.success);
      console.log("Has data:", !!response.data.data);
      console.log("Has templates:", !!response.data.data?.templates);

      if (response.data.success) {
        // Handle both API response formats
        let allTemplates = [];
        if (response.data.data?.templates) {
          // New format: data.templates
          allTemplates = response.data.data.templates;
        } else if (Array.isArray(response.data.data)) {
          // Old format: data is array
          allTemplates = response.data.data;
        }

        console.log("Total templates received:", allTemplates.length);

        // Show all templates in template list page
        // Only filter for APPROVED when in routing/mapping mode
        if (mapping) {
          const approvedTemplates = allTemplates.filter(template =>
            template.status === 'APPROVED' || template.approval_status === 'APPROVED'
          );
          console.log("Approved Templates loaded for routing:", approvedTemplates.length, "out of", allTemplates.length);
          setTemplates(approvedTemplates);
        } else {
          console.log("ALL TEMPLATES MODE - Setting", allTemplates.length, "templates");
          setTemplates(allTemplates);
        }
      } else {
        console.error("API returned success: false", response.data);
      }
    } catch (error) {
      console.error("Error fetching templates:", error);
      console.error("Error details:", error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const menuItems = (template) => [
    {
      key: "view",
      icon: <EyeFilled className="text-blue-500" />,
      label: "View Template",
      onClick: () => handleView(template),
    },
  ];
  // Grid configuration based on view parameter
  const getGridConfig = () => {
    if (view) {
      return {
        xs: 24,
        sm: 24,
        md: 8,
        lg: 8,
        xl: 8,
        cardHeight: "280px",
        contentHeight: "250px",
      };
    }
    return {
      xs: 24,
      sm: 12,
      md: 6,
      lg: 4,
      xl: 6,
      cardHeight: "320px",
      contentHeight: "180px",
    };
  };
  const gridConfig = getGridConfig();
  return (
    <div className="min-h-screen  p-0 lg:p-1">
      {/* Colorful Header */}
      <div className="rounded-2xl shadow-2xl mb-6 p-2 text-white">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Title Section */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 lg:w-16 lg:h-16 bg-gradient-to-tr from-green-400 to-emerald-400 rounded-xl flex items-center justify-center shadow-lg">
                <FaWhatsapp className="text-white text-xl lg:text-2xl" />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-purple-900 text-xs font-bold">
                  {filteredTemplates.length}
                </span>
              </div>
            </div>
            <div>
              <Title
                level={view ? 3 : 2}
                className="!mb-1 !text-black font-bold"
              >
                WhatsApp Templates
              </Title>
              <Text className="text-gray-900 text-sm lg:text-base">
                {view ? "Quick View Mode" : "Manage your message templates"}
              </Text>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Search
              placeholder="Search templates..."
              allowClear
              onSearch={handleSearch}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-60 lg:w-80"
              size={view ? "middle" : "large"}
            />
            {!view && (
              <Select
                value={statusFilter}
                onChange={handleStatusFilter}
                className="w-full sm:w-36"
                size={view ? "middle" : "large"}
              >
                <Option value="all">🎯 All Status</Option>
                <Option value="APPROVED">✅ Approved</Option>
                <Option value="PENDING">⏳ Pending</Option>
                <Option value="REJECTED">❌ Rejected</Option>
              </Select>
            )}
          </div>
        </div>
      </div>

      {/* Templates Grid */}
      {loading ? (
        <div className="flex justify-center items-center p-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-500 mx-auto mb-4"></div>
            <Text className="text-gray-600">Loading templates...</Text>
          </div>
        </div>
      ) : filteredTemplates.length > 0 ? (
        <Row gutter={[12, 16]}>
          {filteredTemplates.map((template, index) => {
            const statusConfig = getStatusConfig(template.status);
            const templateName = template.name || template.template_name || 'Untitled';
            const isSelected =
              location.pathname === "/routing" &&
              isItemSelected("template", templateName);

            // Transform template data to match View component expectations
            const transformedTemplate = {
              ...template,
              components: []
            };

            // Parse components JSON string if it exists
            if (template.components) {
              try {
                const componentsArray = typeof template.components === 'string'
                  ? JSON.parse(template.components)
                  : template.components;
                transformedTemplate.components = Array.isArray(componentsArray) ? componentsArray : [];
              } catch (e) {
                console.error('Error parsing components:', e);
                transformedTemplate.components = [];
              }
            }

            // Fallback to old structure if components is empty
            if (transformedTemplate.components.length === 0) {
              if (template.header_type && template.header_type !== 'none' && template.header_content) {
                transformedTemplate.components.push({
                  type: 'HEADER',
                  text: template.header_content,
                  format: template.header_type.toUpperCase()
                });
              }

              if (template.body_content || template.body_text) {
                transformedTemplate.components.push({
                  type: 'BODY',
                  text: template.body_content || template.body_text
                });
              }

              if (template.footer_content) {
                transformedTemplate.components.push({
                  type: 'FOOTER',
                  text: template.footer_content
                });
              }

              if (template.buttons) {
                try {
                  const buttons = typeof template.buttons === 'string'
                    ? JSON.parse(template.buttons)
                    : template.buttons;
                  if (Array.isArray(buttons) && buttons.length > 0) {
                    transformedTemplate.components.push({
                      type: 'BUTTONS',
                      buttons: buttons
                    });
                  }
                } catch (e) {
                  console.error('Error parsing buttons:', e);
                }
              }
            }

            return (
              <Col key={index} {...gridConfig}>
                <div
                  className={`group relative transform transition-all duration-300 hover:scale-105 ${
                    isSelected ? "scale-65" : ""
                  }`}
                  // style={{ height: gridConfig.cardHeight }}
                >
                  {/* Glowing Selection Ring */}
                  {isSelected && (
                    <div className="absolute -inset-1 bg-gradient-to-r from-green-900 via-pink-500 to-purple-500 rounded-2xl blur opacity-45 animate-pulse"></div>
                  )}

                  <Card
                    className={`
                      relative h-full bg-gradient-to-r ${
                        statusConfig.cardBg
                      } border-0 rounded-2xl shadow-xl
                      transition-all duration-300 overflow-hidden hover:shadow-2xl
                      ${isSelected ? "ring-2 ring-green-900" : ""}
                    `}
                    bodyStyle={{ padding: 0, height: "100%" }}
                  >
                    {/* Colorful Header */}
                    <div
                      className={`p-4 ${view ? "pb-2" : "pb-1"} ${
                        statusConfig.bg
                      } relative overflow-hidden`}
                    >
                      {/* Decorative Elements */}
                      <div className="absolute inset-0 opacity-20">
                        <div
                          className={`absolute ${
                            view ? "top-12 right-0" : "top-12 right-0"
                          }`}
                        >
                          <FaWhatsapp
                            className={`${
                              view ? "text-3xl" : "text-4xl"
                            } text-white`}
                          />
                        </div>
                      </div>

                      <div className="relative z-10 flex items-start justify-between">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          {location.pathname === "/routing" && (
                            <CustomCheckbox
                              checked={isSelected}
                              onChange={(e) =>
                                handleCheckboxChange(
                                  "template",
                                  templateName,
                                  e.target.checked
                                )
                              }
                              className="scale-110"
                            />
                          )}

                          <div className="min-w-0 flex-1">
                            <Tooltip title={templateName} placement="top">
                              <Title
                                level={view ? 5 : 4}
                                className="!mb-0 !text-white truncate font-bold drop-shadow-lg"
                              >
                                {templateName}
                              </Title>
                            </Tooltip>
                          </div>
                        </div>

                        {!mapping && (
                          <Dropdown
                            menu={{ items: menuItems(template) }}
                            trigger={["click"]}
                            placement="bottomRight"
                          >
                            <Button
                              type="text"
                              icon={<MoreOutlined />}
                              className="!border-0 !shadow-none hover:!bg-white/20 !text-white"
                              size={view ? "small" : "middle"}
                            />
                          </Dropdown>
                        )}
                      </div>

                      {/* Status Badge */}
                      {location.pathname !== "/routing" && (
                        <div
                          className={`flex justify-between items-center ${
                            view ? "mt-2" : "mt-3"
                          }`}
                        >
                          <span
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${statusConfig.badge}`}
                          >
                            {statusConfig.icon}
                            {template.approval_status}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Template Preview */}
                    <div
                      className="p-4 bg-white/90 backdrop-blur-sm flex items-center justify-center overflow-hidden"
                      style={{ height: gridConfig.contentHeight }}
                    >
                      <div className="w-full h-full overflow-y-auto thin-scrollbar">
                        <View data={transformedTemplate} />
                      </div>
                    </div>
                  </Card>
                </div>
              </Col>
            );
          })}
        </Row>
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[400px] bg-gradient-to-br from-pink-100 via-purple-50 to-indigo-100 rounded-2xl shadow-2xl border-4 border-white/50">
          <div className="text-center p-8">
            <div className="w-20 h-20 bg-gradient-to-tr from-purple-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <FaWhatsapp className="text-white text-3xl" />
            </div>
            <Title level={3} className="!text-purple-800 !mb-3">
              {searchTerm || statusFilter !== "all"
                ? "🔍 No templates match your filters"
                : "📱 No templates available"}
            </Title>
            <Text className="text-purple-600 text-lg mb-6">
              {searchTerm || statusFilter !== "all"
                ? "Try adjusting your search or filter criteria"
                : "Create your first WhatsApp template to get started"}
            </Text>
            {(searchTerm || statusFilter !== "all") && (
              <Button
                type="primary"
                size="large"
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("all");
                }}
                className="!bg-gradient-to-r !from-purple-500 !to-pink-500 !border-0 !shadow-lg hover:!shadow-xl !rounded-full !px-8"
              >
                🎯 Clear All Filters
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Colorful Modal */}
      <Modal
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        width={view ? 500 : 500}
        centered
        className="[&_.ant-modal-content]:!p-0 [&_.ant-modal-content]:!bg-transparent [&_.ant-modal-content]:!shadow-none"
        closeIcon={
          <div className=" flex items-center justify-center rounded-full hover:from-red-500 hover:to-pink-600 transition-all duration-200 shadow-lg">
            <span className="text-white text-xl font-bold">
              <MdCloseFullscreen />
            </span>
          </div>
        }
      >
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-gradient-to-r from-blue-400 to-purple-500">
          {/* Colorful Modal Header */}
          <div
            className={`p-1 ${
              getStatusConfig(selectedData?.approval_status).bg
            } relative overflow-hidden`}
          >
            <div className="absolute inset-0 opacity-20">
              <FaWhatsapp className="absolute top-4 right-4 text-6xl text-white" />
            </div>
            <div className="relative z-10">
              <Title
                level={3}
                className="!mb-3 !text-white font-bold drop-shadow-lg"
              >
                {selectedData?.name || selectedData?.template_name}
              </Title>
              {selectedData?.status && (
                <span
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold ${
                    getStatusConfig(selectedData.status || selectedData.approval_status).badge
                  }`}
                >
                  {getStatusConfig(selectedData.status || selectedData.approval_status).icon}
                  {selectedData.status || selectedData.approval_status}
                </span>
              )}
            </div>
          </div>

          {/* Modal Content */}
          <div className="p- bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
            <View data={selectedData} />
          </div>
        </div>
      </Modal>
    </div>
  );
}
