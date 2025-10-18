// import React, { useState } from "react";
// import { Row, Col, Divider, Card, Typography, Space } from "antd";
// import { useColumnSearch } from "../../common/customTable/CustomPaginationTable";
// import { pagination } from "../../common/customTable/helper";
// import UniversalTable from "../../common/customTable/GlobalTable";
// import { FaEye } from "react-icons/fa";
// import { FaArrowDown, FaArrowUp } from "react-icons/fa";

// const { Title, Text } = Typography;

// const MessageView = () => {
// const { getColumnSearchProps } = useColumnSearch();
// const [tableParams, setTableParams] = useState({
//   pagination,
// });
// const [total, setTotal] = useState("0");

//   const botColumns = [
//     {
//       title: "Message ID",
//       dataIndex: "messageId",
//       sorter: true,
//       ...getColumnSearchProps("messageId"),
//       key: "1",
//     },
//     {
//       title: "Recepient Number",
//       dataIndex: "recepientNumber",
//       sorter: true,
//       ...getColumnSearchProps("recepientNumber"),
//       key: "2",
//     },
//     {
//       title: "View",
//       dataIndex: "",
//       key: "x",
//       fixed: "right",
//       render: (row) => (
//         <>
//           <Space>
//             <FaEye
//               style={{ fontSize: "20px", cursor: "pointer", color: "#1890ff" }}
//             />
//           </Space>
//         </>
//       ),
//       key: "3",
//     },
//   ];

//   const botRows = [
//     {
//       key: 1,
//       messageId: "msgid405",
//       recepientNumber: "8987654590",
//     },
//     {
//       key: 2,
//       messageId: "msgid411",
//       recepientNumber: "9900654590",
//     },
//     {
//       key: 3,
//       messageId: "msgid111",
//       recepientNumber: "9999654590",
//     },
//     {
//       key: 4,
//       messageId: "msgid999",
//       recepientNumber: "8987659878",
//     },
//   ];

// const handleTableChange = (pagination, filters, sorter) => {
//   setTableParams({
//     pagination,
//     filters,
//     sortOrder: Array.isArray(sorter) ? undefined : sorter.order,
//     sortField: Array.isArray(sorter) ? undefined : sorter.field,
//   });
// };

//   return (
//     <div className="mt-5">
//       <Row gutter={[16, 16]}>
//         <Col span={12}>
//           <Card
//             onClick={() => handleBotClick(botId)}
//             style={{
//               cursor: "pointer",
//               backgroundColor: "#fafafa",
//               textAlign: "center",
//               borderRadius: "10px",
//               boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
//             }}
//           >
//             <Row gutter={16} align="middle">
//               <Col
//                 span={12}
//                 style={{
//                   display: "flex",
//                   flexDirection: "column",
//                   alignItems: "center",
//                   justifyContent: "center",
//                 }}
//               >
//                 <Title level={4} style={{ color: "#333" }}>
//                   Total Messages
//                 </Title>
//                 <Title level={2} style={{ color: "#1890ff" }}>
//                   500
//                 </Title>
//               </Col>
//               <Col
//                 span={12}
//                 style={{
//                   display: "flex",
//                   flexDirection: "column",
//                   justifyContent: "center",
//                 }}
//               >
//                 <div
//                   style={{
//                     textAlign: "center",
//                     padding: "10px",
//                     backgroundColor: "#e6f7ff",
//                     borderRadius: "8px",
//                     marginBottom: "10px",
//                   }}
//                 >
//                   <FaArrowDown style={{ color: "#52c41a", fontSize: "20px" }} />
//                   <Text strong style={{ marginLeft: "8px", color: "#52c41a" }}>
//                     User Initiated
//                   </Text>
//                   <br />
//                   <Text strong style={{ marginLeft: "12px", color: "#52c41a" }}>
//                     300
//                   </Text>
//                 </div>

//                 <Divider style={{ margin: "10px 0" }} />

//                 <div
//                   style={{
//                     textAlign: "center",
//                     padding: "10px",
//                     backgroundColor: "#fff1f0",
//                     borderRadius: "8px",
//                   }}
//                 >
//                   <FaArrowUp style={{ color: "#f5222d", fontSize: "20px" }} />
//                   <Text strong style={{ marginLeft: "8px", color: "#f5222d" }}>
//                     Business Initiated
//                   </Text>
//                   <br />
//                   <Text strong style={{ marginLeft: "12px", color: "#f5222d" }}>
//                     200
//                   </Text>
//                 </div>
//               </Col>
//             </Row>
//           </Card>
//         </Col>
//         <Col span={12}>
//           <Card
//             onClick={() => handleBotClick(botId)}
//             style={{
//               cursor: "pointer",
//               backgroundColor: "#fafafa",
//               textAlign: "center",
//               borderRadius: "10px",
//               boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
//             }}
//           >
//             <Row gutter={16} align="middle">
//               <Col
//                 span={12}
//                 style={{
//                   display: "flex",
//                   flexDirection: "column",
//                   alignItems: "center",
//                   justifyContent: "center",
//                 }}
//               >
//                 <Title level={4} style={{ color: "#333" }}>
//                   Total Count
//                 </Title>
//                 <Title level={2} style={{ color: "#1890ff" }}>
//                   1000
//                 </Title>
//               </Col>
//               <Col
//                 span={12}
//                 style={{
//                   display: "flex",
//                   flexDirection: "column",
//                   justifyContent: "center",
//                 }}
//               >
//                 <div
//                   style={{
//                     textAlign: "center",
//                     padding: "10px",
//                     backgroundColor: "#e6f7ff",
//                     borderRadius: "8px",
//                     marginBottom: "10px",
//                   }}
//                 >
//                   <FaArrowDown style={{ color: "#52c41a", fontSize: "20px" }} />
//                   <Text strong style={{ marginLeft: "8px", color: "#52c41a" }}>
//                     Recieved
//                   </Text>
//                   <br />
//                   <Text strong style={{ marginLeft: "12px", color: "#52c41a" }}>
//                     500
//                   </Text>
//                 </div>

//                 <Divider style={{ margin: "10px 0" }} />

//                 <div
//                   style={{
//                     textAlign: "center",
//                     padding: "10px",
//                     backgroundColor: "#fff1f0",
//                     borderRadius: "8px",
//                   }}
//                 >
//                   <FaArrowUp style={{ color: "#f5222d", fontSize: "20px" }} />
//                   <Text strong style={{ marginLeft: "8px", color: "#f5222d" }}>
//                     Replied
//                   </Text>
//                   <br />
//                   <Text strong style={{ marginLeft: "12px", color: "#f5222d" }}>
//                     500
//                   </Text>
//                 </div>
//               </Col>
//             </Row>
//           </Card>
//         </Col>
//       </Row>
//       <Row gutter={[16, 16]} style={{ marginTop: "16px" }}>
//         <Col span={24}>
//           <Card title="Messages Reports">
//             <UniversalTable
//               loading={false}
//               columns={botColumns}
//               dataSource={botRows || []}
// pagination={{
//   ...tableParams?.pagination,
//   total: total,
// }}
// onTableChange={handleTableChange}
// name={""}
//             />
//           </Card>
//         </Col>
//       </Row>
//     </div>
//   );
// };

// export default MessageView;
import React, { useState, useEffect } from "react";
import { Table, Input, Button, Space, Spin, notification } from "antd";
import {
  Eye,
  ArrowDown,
  ArrowUp,
  Search,
  Filter,
  MoreVertical,
  MessageCircle,
  BarChart3,
  Activity,
  CheckCheck,
  Check,
  Clock,
  Phone,
} from "lucide-react";
import { useColumnSearch } from "../../common/customTable/CustomPaginationTable";
import { pagination } from "../../common/customTable/helper";
import UniversalTable from "../../common/customTable/GlobalTable";
import { WhatsAppAPI } from "../../../services/api/whatsappAPI";

const MessageView = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const itemsPerPage = 10;
  const { getColumnSearchProps } = useColumnSearch();
  const [tableParams, setTableParams] = useState({
    pagination,
  });
  const [total, setTotal] = useState("0");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [messageStats, setMessageStats] = useState({
    totalMessages: 0,
    userInitiated: 0,
    businessInitiated: 0,
    received: 0,
    sent: 0
  });

  const botRows = [
    {
      key: 1,
      messageId: "MSG001",
      recepientNumber: "+91 89876 54590",
      status: "delivered",
      timestamp: "10:30 AM",
      messageType: "text",
      direction: "outbound",
    },
    {
      key: 2,
      messageId: "MSG002",
      recepientNumber: "+91 99006 54590",
      status: "read",
      timestamp: "10:25 AM",
      messageType: "media",
      direction: "inbound",
    },
    {
      key: 3,
      messageId: "MSG003",
      recepientNumber: "+91 99996 54590",
      status: "sent",
      timestamp: "10:20 AM",
      messageType: "text",
      direction: "outbound",
    },
    {
      key: 4,
      messageId: "MSG004",
      recepientNumber: "+91 89876 59878",
      status: "pending",
      timestamp: "10:15 AM",
      messageType: "template",
      direction: "outbound",
    },
    {
      key: 5,
      messageId: "MSG005",
      recepientNumber: "+91 98765 43210",
      status: "failed",
      timestamp: "10:10 AM",
      messageType: "text",
      direction: "outbound",
    },
    {
      key: 6,
      messageId: "MSG006",
      recepientNumber: "+91 87654 32109",
      status: "read",
      timestamp: "10:05 AM",
      messageType: "media",
      direction: "inbound",
    },
    {
      key: 7,
      messageId: "MSG007",
      recepientNumber: "+91 76543 21098",
      status: "delivered",
      timestamp: "10:00 AM",
      messageType: "template",
      direction: "outbound",
    },
  ];

  // Load real message data from API
  const loadMessageData = async () => {
    try {
      setLoading(true);

      // Fetch messages and stats in parallel
      const [messageResponse, statsResponse] = await Promise.all([
        WhatsAppAPI.messages.getMessages(),
        WhatsAppAPI.messages.getMessageStats()
      ]);

      if (messageResponse?.success) {
        setMessages(messageResponse.data || []);
        setTotal(messageResponse.data?.length || 0);
      }

      if (statsResponse?.success) {
        const stats = statsResponse.data;
        setMessageStats({
          totalMessages: stats.total_messages || 500,
          userInitiated: stats.user_initiated || 300,
          businessInitiated: stats.business_initiated || 200,
          received: stats.received || 500,
          sent: stats.sent || 500
        });
      }
    } catch (error) {
      console.error('Failed to load message data:', error);
      // Use fallback data if API fails
      notification.warning({
        message: 'API Connection Issue',
        description: 'Using sample data. Please check your connection.',
        placement: 'topRight'
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessageData();
  }, []);

  // Use real data if available, fallback to mock data
  const dataSource = messages.length > 0 ? messages : botRows;
  const filteredData = dataSource.filter(
    (item) =>
      item.messageId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.recepientNumber.includes(searchTerm)
  );

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const handleView = (messageId) => {
    console.log("View message:", messageId);
  };

  const MetricCard = ({
    title,
    value,
    subtitle1,
    value1,
    subtitle2,
    value2,
    icon: Icon,
  }) => (
    <div className="group relative overflow-hidden bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/20 hover:border-emerald-200/50">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 via-transparent to-blue-50/30 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

      {/* Animated background particles */}
      <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-emerald-400/20 to-blue-400/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700"></div>
      <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-tr from-blue-400/15 to-emerald-400/15 rounded-full blur-lg group-hover:scale-125 transition-transform duration-500"></div>

      <div className="relative p-6">
        <div className="flex items-center space-x-4 mb-6">
          <div className="relative p-3 rounded-2xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 shadow-lg group-hover:shadow-emerald-200 transition-all duration-300 group-hover:scale-110">
            <Icon className="w-6 h-6 text-white drop-shadow-sm" />
            {/* Icon glow effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-400 opacity-0 group-hover:opacity-30 blur-md transition-all duration-300"></div>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-600 uppercase tracking-wider mb-1 group-hover:text-emerald-700 transition-colors duration-300">
              {title}
            </h3>
            <p className="text-3xl font-black text-gray-900 group-hover:text-emerald-800 transition-colors duration-300 drop-shadow-sm">
              {value}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Inbound metrics */}
          <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-green-50 to-emerald-100/80 backdrop-blur-sm rounded-xl p-4 border border-emerald-200/60 hover:border-emerald-300/80 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-100/50 group-hover:scale-105">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-green-500"></div>
            <div className="flex items-center space-x-2 mb-2">
              <div className="p-1 bg-emerald-500 rounded-lg shadow-sm">
                <ArrowDown className="w-3 h-3 text-white" />
              </div>
              <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wide">
                {subtitle1}
              </span>
            </div>
            <p className="text-xl font-black text-emerald-900">{value1}</p>
            {/* Micro animation dot */}
            <div className="absolute top-2 right-2 w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
          </div>

          {/* Outbound metrics */}
          <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100/80 backdrop-blur-sm rounded-xl p-4 border border-blue-200/60 hover:border-blue-300/80 transition-all duration-300 hover:shadow-lg hover:shadow-blue-100/50 group-hover:scale-105">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500"></div>
            <div className="flex items-center space-x-2 mb-2">
              <div className="p-1 bg-blue-500 rounded-lg shadow-sm">
                <ArrowUp className="w-3 h-3 text-white" />
              </div>
              <span className="text-xs font-semibold text-blue-700 uppercase tracking-wide">
                {subtitle2}
              </span>
            </div>
            <p className="text-xl font-black text-blue-900">{value2}</p>
            {/* Micro animation dot */}
            <div className="absolute top-2 right-2 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );

  const getStatusIcon = (status) => {
    switch (status) {
      case "delivered":
        return <CheckCheck className="w-4 h-4 text-blue-500 drop-shadow-sm" />;
      case "read":
        return (
          <CheckCheck className="w-4 h-4 text-emerald-500 drop-shadow-sm" />
        );
      case "sent":
        return <Check className="w-4 h-4 text-gray-500" />;
      case "pending":
        return <Clock className="w-4 h-4 text-amber-500 animate-pulse" />;
      case "failed":
        return (
          <div className="w-4 h-4 rounded-full bg-red-500 flex items-center justify-center shadow-sm">
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
        );
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusBadge = (status) => {
    const statusStyles = {
      delivered:
        "bg-gradient-to-r from-blue-50 to-blue-100 text-blue-800 border-blue-300/60 shadow-blue-100/50",
      read: "bg-gradient-to-r from-emerald-50 to-green-100 text-emerald-800 border-emerald-300/60 shadow-emerald-100/50",
      sent: "bg-gradient-to-r from-gray-50 to-gray-100 text-gray-700 border-gray-300/60 shadow-gray-100/50",
      pending:
        "bg-gradient-to-r from-amber-50 to-yellow-100 text-amber-800 border-amber-300/60 shadow-amber-100/50 animate-pulse",
      failed:
        "bg-gradient-to-r from-red-50 to-red-100 text-red-800 border-red-300/60 shadow-red-100/50",
    };

    return (
      <span
        className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold border shadow-sm hover:shadow-md transition-all duration-300 ${statusStyles[status]}`}
      >
        <span className="mr-1.5">{getStatusIcon(status)}</span>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getMessageTypeColor = (type) => {
    switch (type) {
      case "text":
        return "bg-gradient-to-r from-emerald-100 to-green-200 text-emerald-900 border-emerald-300/60 shadow-emerald-100/50";
      case "media":
        return "bg-gradient-to-r from-blue-100 to-indigo-200 text-blue-900 border-blue-300/60 shadow-blue-100/50";
      case "template":
        return "bg-gradient-to-r from-purple-100 to-violet-200 text-purple-900 border-purple-300/60 shadow-purple-100/50";
      default:
        return "bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 border-gray-300/60";
    }
  };

  const getDirectionIcon = (direction) => {
    return direction === "inbound" ? (
      <div className="p-1 bg-emerald-500 rounded-lg shadow-sm">
        <ArrowDown className="w-3 h-3 text-white" />
      </div>
    ) : (
      <div className="p-1 bg-blue-500 rounded-lg shadow-sm">
        <ArrowUp className="w-3 h-3 text-white" />
      </div>
    );
  };

  const columns = [
    {
      title: (
        <div
          className="flex items-center space-x-2 cursor-pointer hover:text-emerald-600 transition-colors duration-200 group"
          onClick={() => handleSort("messageId")}
        >
          <span className="font-semibold">Message ID</span>
          {sortField === "messageId" && (
            <ArrowUp
              className={`w-3 h-3 transition-transform duration-300 ${
                sortOrder === "asc" ? "rotate-0" : "rotate-180"
              }`}
            />
          )}
          <div className="w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-emerald-400 to-blue-400 transition-all duration-300"></div>
        </div>
      ),
      dataIndex: "messageId",
      key: "messageId",
      sorter: (a, b) =>
        sortOrder === "asc"
          ? a.messageId.localeCompare(b.messageId)
          : b.messageId.localeCompare(a.messageId),
      render: (text, record) => (
        <div className="flex items-center space-x-3 group">
          {getDirectionIcon(record.direction)}
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors duration-200">
              {text}
            </span>
            <div className="w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-emerald-400 to-transparent transition-all duration-300 mt-1"></div>
          </div>
        </div>
      ),
    },
    {
      title: (
        <div className="flex items-center space-x-2">
          <span className="font-semibold">Contact</span>
        </div>
      ),
      dataIndex: "recepientNumber",
      key: "recepientNumber",
      render: (text) => (
        <div className="flex items-center space-x-3 group">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-emerald-200 transition-all duration-300 group-hover:scale-110">
              <Phone className="w-4 h-4 text-white" />
            </div>
            {/* Online indicator */}
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full animate-pulse"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-900 group-hover:text-emerald-700 transition-colors duration-200">
              {text}
            </span>
            <span className="text-xs text-gray-500">Active now</span>
          </div>
        </div>
      ),
    },
    {
      title: (
        <div className="flex items-center space-x-2">
          <span className="font-semibold">Status</span>
        </div>
      ),
      dataIndex: "status",
      key: "status",
      render: (status) => getStatusBadge(status),
    },
    {
      title: (
        <div className="flex items-center space-x-2">
          <span className="font-semibold">Type</span>
        </div>
      ),
      dataIndex: "messageType",
      key: "messageType",
      render: (type) => (
        <span
          className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold border shadow-sm hover:shadow-md transition-all duration-300 ${getMessageTypeColor(
            type
          )}`}
        >
          {type.charAt(0).toUpperCase() + type.slice(1)}
        </span>
      ),
    },
    {
      title: (
        <div className="flex items-center space-x-2">
          <span className="font-semibold">Time</span>
        </div>
      ),
      dataIndex: "timestamp",
      key: "timestamp",
      render: (text) => (
        <div className="flex flex-col">
          <span className="text-sm font-medium text-gray-700">{text}</span>
          <span className="text-xs text-gray-400">Today</span>
        </div>
      ),
    },
    {
      title: (
        <div className="flex items-center space-x-2">
          <span className="font-semibold">Actions</span>
        </div>
      ),
      key: "actions",
      render: (_, record) => (
        <Space className="flex items-center">
          <Button
            type="text"
            icon={<Eye className="w-4 h-4 text-emerald-600" />}
            onClick={() => handleView(record.messageId)}
            className="hover:bg-emerald-50 rounded-xl border-0 shadow-sm hover:shadow-md hover:scale-110 transition-all duration-300"
          />
          <Button
            type="text"
            icon={<MoreVertical className="w-4 h-4 text-gray-400" />}
            className="hover:bg-gray-50 rounded-xl border-0 shadow-sm hover:shadow-md hover:scale-110 transition-all duration-300"
          />
        </Space>
      ),
    },
  ];

  const handleTableChange = (pagination, filters, sorter) => {
    setTableParams({
      pagination,
      filters,
      sortOrder: Array.isArray(sorter) ? undefined : sorter.order,
      sortField: Array.isArray(sorter) ? undefined : sorter.field,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/20 p-6">
      {/* Floating background elements */}
      <div className="fixed top-10 left-10 w-32 h-32 bg-gradient-to-br from-emerald-200/20 to-blue-200/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="fixed bottom-10 right-10 w-40 h-40 bg-gradient-to-tr from-blue-200/15 to-purple-200/15 rounded-full blur-3xl animate-pulse"></div>
      <div className="fixed top-1/2 left-1/4 w-24 h-24 bg-gradient-to-bl from-purple-200/10 to-emerald-200/10 rounded-full blur-2xl animate-pulse"></div>

      <div className="max-w-7xl mx-auto relative">
        {/* Header Section */}
        {/* <div className="mb-8">
          <div className="flex items-center space-x-4 mb-2">
            <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl shadow-lg">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-gray-900 bg-gradient-to-r from-gray-900 via-emerald-800 to-blue-800 bg-clip-text text-transparent">
                Message Analytics
              </h1>
              <p className="text-gray-600 font-medium">
                Real-time messaging insights and performance metrics
              </p>
            </div>
          </div>
        </div> */}

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
          {/* Left Side - Enhanced Metric Cards */}
          <div className="xl:col-span-2 space-y-6">
            <MetricCard
              title="Message Flow"
              value={messageStats.totalMessages}
              subtitle1="User Initiated"
              value1={messageStats.userInitiated}
              subtitle2="Business Initiated"
              value2={messageStats.businessInitiated}
              icon={BarChart3}
            />
            <MetricCard
              title="Activity"
              value={messageStats.received + messageStats.sent}
              subtitle1="Received"
              value1={messageStats.received}
              subtitle2="Sent"
              value2={messageStats.sent}
              icon={Activity}
            />
          </div>

          {/* Right Side - Enhanced Table */}
          <div className="xl:col-span-3">
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 overflow-hidden">
              {/* Table Header */}
              {/* <div className="bg-gradient-to-r from-emerald-500/10 via-blue-500/5 to-purple-500/10 p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      Recent Messages
                    </h2>
                    <p className="text-gray-600 text-sm">
                      Track all your messaging activity
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Button
                      icon={<Search className="w-4 h-4" />}
                      className="rounded-xl border-emerald-200 hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-300"
                    >
                      Search
                    </Button>
                    <Button
                      icon={<Filter className="w-4 h-4" />}
                      className="rounded-xl border-blue-200 hover:bg-blue-50 hover:border-blue-300 transition-all duration-300"
                    >
                      Filter
                    </Button>
                  </div>
                </div>
              </div> */}

              {/* Table Content */}
              <div className="p-6">
                {loading ? (
                  <div className="flex justify-center items-center py-20">
                    <Spin size="large" tip="Loading messages..." />
                  </div>
                ) : (
                  <UniversalTable
                    loading={loading}
                    columns={columns}
                    dataSource={filteredData}
                    rowClassName="hover:bg-gradient-to-r hover:from-emerald-50/50 hover:to-blue-50/30 transition-all duration-300"
                    className="overflow-x-auto"
                    pagination={{
                      ...tableParams?.pagination,
                      total: total,
                      showSizeChanger: true,
                      showQuickJumper: true,
                      className: "mt-6",
                    }}
                    onTableChange={handleTableChange}
                    name={""}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageView;
