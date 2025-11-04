/**
 * ============================================================================
 * CONTACT LIST REPORTS COMPONENT
 * ============================================================================
 *
 * PURPOSE:
 * Displays comprehensive reports for contacts uploaded to broadcast campaigns.
 * Shows upload history, broadcast statistics, Excel file information, and status tracking.
 *
 * KEY FEATURES:
 * 1. Upload History - Shows date/time when contacts were uploaded
 * 2. Broadcast Count - Number of times campaign was broadcasted
 * 3. Excel File Info - File name, size, and upload details
 * 4. Status Tracking - Sent, Delivered, Read, Failed counts
 * 5. Visual Reports - Pie chart visualization of message status
 * 6. Excel Download - Download contact reports as Excel/CSV
 *
 * DATA COLUMNS:
 * - File Name: Uploaded Excel/CSV file name
 * - Upload Date/Time: When contacts were uploaded
 * - Broadcast Count: How many times campaign was sent
 * - Total Contacts: Total number of contacts in file
 * - Pending: Contacts waiting to be sent
 * - Sent: Messages sent successfully
 * - Delivered: Messages delivered to recipients
 * - Read: Messages read by recipients
 * - Failed: Messages that failed to send
 *
 * ACTIONS:
 * - View Reports: Visual pie chart of status distribution
 * - Download Excel: Download full contact report as Excel file
 *
 * COMPONENT PROPS:
 * @param {number} broadCastId - Broadcast campaign ID to fetch reports for
 *
 * INTEGRATION:
 * - Redux Actions: startGetBroadCastHistoryFileList, startGetExcel
 * - Backend API: GET /api/v1/analytics/contacts/count, GET /api/v1/analytics/files/excel
 *
 * ============================================================================
 */

import React, { useState, useEffect } from "react";
import { Row, Col, Card, Space, Modal, Tooltip, Spin, Tag, Badge } from "antd";
import { DownCircleTwoTone, EyeFilled, CalendarOutlined, FileExcelOutlined, SendOutlined } from "@ant-design/icons";
import { useColumnSearch } from "../../../common/customTable/CustomPaginationTable";
import { pagination } from "../../../common/customTable/helper";
import UniversalTable from "../../../common/customTable/GlobalTable";
import { FaDownload } from "react-icons/fa";
import { startGetBroadCastHistoryFileList } from "../../../../actions/BroadCastHistory/BroadCastHistory";
import TicketsPieChart from "../../../common/charts/pi";
import { useDispatch, useSelector } from "react-redux";
import { startGetExcel } from "../../../../actions/Excel/Excel";
import showNotification from "../../../common/SuccessSnac/Notification";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

/**
 * CONTACT LIST REPORTS TABLE
 * Comprehensive report table for broadcast contact uploads
 */
export default function ConatactsReportsTable({ broadCastId }) {
  const dispatch = useDispatch();
  const { getColumnSearchProps } = useColumnSearch();
  const [tableParams, setTableParams] = useState({
    pagination,
  });
  const [total, setTotal] = useState("0");
  const [openReport, setOpenReport] = useState(false);
  const [data, setData] = useState([]);
  const dowloadLoad = useSelector((state) => state.Excel?.dowloadLoad);
  const contactsStatusList = useSelector(
    (state) => state.BroadCastHistory?.contactsStatusList
  );
  const contactsStatusListLoad = useSelector(
    (state) => state.BroadCastHistory?.contactsStatusListLoad
  );
  const templates = {
    data: [
      // {
      //   id: 1,
      //   name: "data 1",
      //   category: "12",
      //   status: "sent",
      //   sent: "20",
      //   deliverd: "12",
      //   read: "5",
      //   faild: "2",
      // },
      // {
      //   id: 2,
      //   name: "data 2",
      //   category: "34",
      //   status: "faild",
      // },
      // { id: 3, name: "data 3", category: "54", status: "sent" },
      // { id: 4, name: "data 4", category: "3", status: "faild" },
      // { id: 5, name: "data 5", category: "32", status: "faild" },
    ],
    templateCount: 5,
  };
  const handleOpenReport = (row) => {
    const total = row?.TOTAL || 1; // Avoid division by zero
    const pending = row?.pendingCount || 0;
    const sent = row?.sentCount || 0;
    const delivered = row?.deliveredCount || 0;
    const read = row?.readCount || 0;
    const failed = row?.failedCount || 0;

    // Convert counts to percentages for radial bar chart (0-100)
    const pieChartData = [
      100, // Total is always 100%
      total > 0 ? Math.round((pending / total) * 100) : 0,
      total > 0 ? Math.round((sent / total) * 100) : 0,
      total > 0 ? Math.round((delivered / total) * 100) : 0,
      total > 0 ? Math.round((read / total) * 100) : 0,
      total > 0 ? Math.round((failed / total) * 100) : 0,
    ];

    console.log("👁️ View button clicked! Opening pie chart with data:");
    console.log("   Counts -> Total:", total, "Pending:", pending, "Sent:", sent, "Delivered:", delivered, "Read:", read, "Failed:", failed);
    console.log("   Percentages -> Total:", pieChartData[0] + "%", "Pending:", pieChartData[1] + "%", "Sent:", pieChartData[2] + "%", "Delivered:", pieChartData[3] + "%", "Read:", pieChartData[4] + "%", "Failed:", pieChartData[5] + "%");
    console.log("   Final pieChartData array:", pieChartData);

    setData(pieChartData);
    setOpenReport(true);
  };
  const handleDowload = (data) => {
    dispatch(startGetExcel({ fileName: data?.fileName, broadCastId }))
      .then((res) => {
        const downloadLink = res?.payload?.downloadLink;
        const fileName = res?.meta?.arg?.fileName || "contacts";

        if (downloadLink) {
          const link = document.createElement("a");
          link.href = downloadLink;
          link.setAttribute("download", fileName);
          // Append the link to the document body, trigger the download, and then remove the link
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } else {
          showNotification({
            type: "error",
            message: "Error",
            description: "Download URL not found in response",
          });
        }
      })
      .catch((error) => {
        showNotification({
          type: "error",
          message: "Error",
          description: "An error occurred during the download process:",
        });
      });
  };

  // const handleDowload = (data) => {
  //   dispatch(startGetExcel({ fileName: data?.fileName, broadCastId })).then(
  //     (res) => {
  //       console.log(res?.payload?.downloadLink, " res?.payload?.downloadLink");
  //       if (res && res?.payload?.downloadLink) {
  //         const link = document.createElement("a");
  //         link.href = res.downloadLink;
  //         link.setAttribute("download", res?.meta?.arg?.fileName || "contacts");
  //         document.body.appendChild(link);
  //         link.click();
  //         document.body.removeChild(link);
  //       } else {
  //         console.error("Download URL not found in response");
  //       }
  //     }
  //   );
  // };
  /**
   * ============================================================
   * TABLE COLUMNS DEFINITION
   * ============================================================
   * Defines all columns displayed in the contact reports table
   * ============================================================
   */
  const Columns = [
    {
      title: <Space><FileExcelOutlined /> Excel File Name</Space>,
      dataIndex: "fileName",
      sorter: true,
      width: 220,
      key: "fileName",
      ...getColumnSearchProps("fileName"),
      render: (text, row) => (
        <Space direction="vertical" size={0}>
          <span style={{ fontWeight: "bold", color: "#1890ff" }}>{text || "N/A"}</span>
          <span style={{ fontSize: "11px", color: "#888" }}>
            {row.fileSize ? `${(row.fileSize / 1024).toFixed(2)} KB` : ""}
          </span>
        </Space>
      ),
    },
    {
      title: <Space><CalendarOutlined /> Upload Date & Time</Space>,
      dataIndex: "uploadedAt",
      sorter: true,
      width: 200,
      key: "uploadedAt",
      render: (text, row) => {
        const uploadDate = text || row.created_at || row.createdAt;
        if (!uploadDate) return <Tag color="default">Not uploaded yet</Tag>;

        return (
          <Space direction="vertical" size={0}>
            <span style={{ fontWeight: "bold" }}>
              {dayjs(uploadDate).format("DD MMM YYYY")}
            </span>
            <span style={{ fontSize: "11px", color: "#666" }}>
              {dayjs(uploadDate).format("hh:mm A")}
            </span>
            <span style={{ fontSize: "10px", color: "#999" }}>
              ({dayjs(uploadDate).fromNow()})
            </span>
          </Space>
        );
      },
    },
    {
      title: <Space><SendOutlined /> Broadcast Count</Space>,
      dataIndex: "broadcastCount",
      sorter: true,
      width: 160,
      key: "broadcastCount",
      render: (text, row) => {
        const count = text || row.campaignCount || 1;
        return (
          <Space>
            <Badge
              count={count}
              style={{ backgroundColor: "#52c41a" }}
              showZero
            />
            <span style={{ fontSize: "12px", color: "#666" }}>
              {count === 1 ? "time" : "times"} sent
            </span>
          </Space>
        );
      },
    },
    {
      title: "Total Contacts",
      dataIndex: "TOTAL",
      sorter: true,
      width: 140,
      key: "TOTAL",
      ...getColumnSearchProps("TOTAL"),
      render: (text) => (
        <Tag color="blue" style={{ fontSize: "13px", fontWeight: "bold" }}>
          {text || 0}
        </Tag>
      ),
    },
    {
      title: "⏳ Pending",
      dataIndex: "pendingCount",
      sorter: true,
      width: 120,
      key: "pendingCount",
      ...getColumnSearchProps("pendingCount"),
      render: (text) => (
        <Tag color="default">{text || 0}</Tag>
      ),
    },
    {
      title: "📤 Sent",
      dataIndex: "sentCount",
      sorter: true,
      width: 110,
      key: "sentCount",
      ...getColumnSearchProps("sentCount"),
      render: (text) => (
        <Tag color="processing">{text || 0}</Tag>
      ),
    },
    {
      title: "✅ Delivered",
      dataIndex: "deliveredCount",
      sorter: true,
      width: 130,
      key: "deliveredCount",
      ...getColumnSearchProps("deliveredCount"),
      render: (text) => (
        <Tag color="success">{text || 0}</Tag>
      ),
    },
    {
      title: "👁️ Read",
      dataIndex: "readCount",
      sorter: true,
      width: 110,
      key: "readCount",
      ...getColumnSearchProps("readCount"),
      render: (text) => (
        <Tag color="cyan">{text || 0}</Tag>
      ),
    },
    {
      title: "❌ Failed",
      dataIndex: "failedCount",
      sorter: true,
      width: 110,
      key: "failedCount",
      ...getColumnSearchProps("failedCount"),
      render: (text) => (
        <Tag color="error">{text || 0}</Tag>
      ),
    },
    {
      title: "📊 View",
      dataIndex: "",
      key: "view",
      width: 80,
      fixed: "right",
      render: (row) => (
        <Space>
          <Tooltip title="View Visual Report (Pie Chart)">
            <EyeFilled
              style={{ fontSize: "18px", color: "#087f5b", cursor: "pointer" }}
              onClick={() => {
                handleOpenReport(row);
              }}
            />
          </Tooltip>
        </Space>
      ),
    },
    {
      title: "⬇️ Download",
      dataIndex: "",
      key: "download",
      width: 100,
      fixed: "right",
      render: (row) => (
        <Space>
          <Tooltip title="Download Full Excel Report">
            {dowloadLoad ? (
              <Spin indicator={<FaDownload spin />} />
            ) : (
              <FaDownload
                onClick={() => {
                  handleDowload(row);
                }}
                style={{
                  fontSize: "20px",
                  color: "#1864ab",
                  cursor: "pointer",
                }}
              />
            )}
          </Tooltip>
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
  const currentPage = tableParams.pagination?.current;
  const pageSize = tableParams.pagination.pageSize;

  // ✅ FIXED: Extract Message array from nested data structure
  // API returns: {success: true, data: {Message: [...], count: 1}}
  const templateRows = contactsStatusList?.data?.Message?.map((data, i) => {
    return {
      key: i,
      SLNO: (currentPage - 1) * pageSize + i + 1,
      ...data,
    };
  });

  console.log("✅ Contact reports rows:", templateRows);
  // Fetch contact reports data whenever broadCastId changes or table params update
  useEffect(() => {
    if (broadCastId) {
      console.log("📊 Fetching contact reports for broadcast:", broadCastId);
      dispatch(
        startGetBroadCastHistoryFileList({
          fromDate: "",
          toDate: "",
          broadCastId: broadCastId,
          ...tableParams,
        })
      );
    }
  }, [
    broadCastId, // ✅ FIXED: Added broadCastId to dependencies so it refetches when broadcast is created
    tableParams?.pagination,
    tableParams?.sortOrder,
    tableParams?.sortField,
    JSON.stringify(tableParams.filters),
  ]);
  useEffect(() => {
    // Set total count from API response
    if (contactsStatusList?.data?.count) {
      setTotal(contactsStatusList.data.count);
    }
  }, [contactsStatusList?.data?.count]);
  const handleCloseReport = () => {
    setOpenReport(false);
    setData([]);
  };
  return (
    <div>
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <UniversalTable
            loading={contactsStatusListLoad}
            columns={Columns}
            dataSource={templateRows || []}
            pagination={{
              ...tableParams?.pagination,
              total: total,
            }}
            onTableChange={handleTableChange}
            name={""}
          />
        </Col>
      </Row>
      <Modal
        title="📊 Broadcast Campaign Statistics"
        open={openReport}
        onCancel={handleCloseReport}
        width={600}
        footer={null}
        closable={true}
        centered={true}
      >
        {openReport && console.log("📊 Pie chart modal is OPEN! Data:", data)}
        {data && data.length > 0 ? (
          <div style={{ padding: "20px" }}>
            <TicketsPieChart data={data} />
          </div>
        ) : (
          <div style={{ padding: "40px", textAlign: "center" }}>
            <p>No data available to display chart</p>
          </div>
        )}
      </Modal>
    </div>
  );
}
