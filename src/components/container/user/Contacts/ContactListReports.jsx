import React, { useState, useEffect } from "react";
import { Row, Col, Card, Space, Modal, Tooltip, Spin } from "antd";
import { DownCircleTwoTone, EyeFilled } from "@ant-design/icons";
import { useColumnSearch } from "../../../common/customTable/CustomPaginationTable";
import { pagination } from "../../../common/customTable/helper";
import UniversalTable from "../../../common/customTable/GlobalTable";
import { FaDownload } from "react-icons/fa";
import { startGetBroadCastHistoryFileList } from "../../../../actions/BroadCastHistory/BroadCastHistory";
import TicketsPieChart from "../../../common/charts/pi";
import { useDispatch, useSelector } from "react-redux";
import { startGetExcel } from "../../../../actions/Excel/Excel";
import showNotification from "../../../common/SuccessSnac/Notification";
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
    setData([
      row?.TOTAL || 0,
      row?.pendingCount || 0,
      row?.sentCount || 0,
      row?.deliveredCount || 0,
      row?.readCount || 0,
      row?.failedCount || 0,
    ]);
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
  const Columns = [
    {
      title: "File Name",
      dataIndex: "fileName",
      sorter: true,
      width: 200,
      key: "2",
      ...getColumnSearchProps("fileName"),
    },
    {
      title: "TOTAL",
      dataIndex: "TOTAL",
      sorter: true,
      width: 150,
      key: "3",
      ...getColumnSearchProps("TOTAL"),
    },
    {
      title: "Pending Count",
      dataIndex: "pendingCount",
      sorter: true,
      width: 200,
      key: "19",
      ...getColumnSearchProps("pendingCount"),
    },

    {
      title: "Sent",
      dataIndex: "sentCount",
      sorter: true,
      width: 150,
      key: "7",
      ...getColumnSearchProps("sentCount"),
    },
    {
      title: "Deliverd",
      dataIndex: "deliveredCount",
      sorter: true,
      width: 150,
      key: "6",
      ...getColumnSearchProps("deliveredCount"),
    },
    {
      title: "Read",
      dataIndex: "readCount",
      sorter: true,
      width: 150,
      key: "8",
      ...getColumnSearchProps("readCount"),
    },
    {
      title: "Faild",
      dataIndex: "failedCount",
      sorter: true,
      width: 150,
      key: "9",
      ...getColumnSearchProps("failedCount"),
    },

    {
      title: "View",
      dataIndex: "",
      key: "x1",
      width: 80,
      fixed: "right",
      render: (row) => (
        <Space>
          <Tooltip title={"View Reports"}>
            <EyeFilled
              style={{ fontSize: "17px", color: "#087f5b" }}
              onClick={() => {
                handleOpenReport(row);
              }}
            />
          </Tooltip>
        </Space>
      ),
    },
    {
      title: "Action",
      dataIndex: "",
      key: "x",
      width: 100,
      fixed: "right",
      render: (row) => (
        <Space>
          <Tooltip title={"Download Reports"}>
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
  console.log(contactsStatusList, "contactsStatusList");
  const templateRows = contactsStatusList?.Message?.map((data, i) => {
    return {
      key: i,
      SLNO: (currentPage - 1) * pageSize + i + 1,
      ...data,
    };
  });
  useEffect(() => {
    if (broadCastId) {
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
    tableParams?.pagination,
    tableParams?.sortOrder,
    tableParams?.sortField,
    JSON.stringify(tableParams.filters),
  ]);
  useEffect(() => {
    if (templates?.templateCount) {
      setTotal(templates?.templateCount);
    }
  }, [templates?.templateCount]);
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
        open={openReport}
        onCancel={handleCloseReport}
        width={500}
        footer={null}
        closable={false}
        centered={true}
      >
        <TicketsPieChart data={data} />
      </Modal>
    </div>
  );
}
