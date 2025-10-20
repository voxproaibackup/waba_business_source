import React from "react";
import {
  Row,
  Col,
  Avatar,
  Typography,
  Card,
  Space,
  DatePicker,
  Flex,
  Form,
  Button,
  Select,
  Input,
  Descriptions,
  Menu,
  Dropdown,
  Modal,
  Divider,
  Radio,
  Popconfirm,
} from "antd";
import styled from "styled-components";
import {
  SearchOutlined,
  UnorderedListOutlined,
  PlayCircleOutlined,
  FieldTimeOutlined,
  CaretUpOutlined,
  CaretDownOutlined,
  PlusOutlined,
  SettingOutlined,
  ExperimentOutlined,
  CopyOutlined,
  DeleteOutlined,
  EllipsisOutlined,
  EyeFilled,
  ExclamationCircleOutlined,
  DeleteFilled,
} from "@ant-design/icons";
import {
  StyledSelect,
  StyledLoginButton,
  GreenCheckbox,
} from "../../common/styles/GlobalStyles";
const { RangePicker } = DatePicker;
import { IoFilterSharp } from "react-icons/io5";
import dayjs from "dayjs";
import { useState, useEffect } from "react";
import { useColumnSearch } from "../../common/customTable/CustomPaginationTable";
import { pagination } from "../../common/customTable/helper";
import UniversalTable from "../../common/customTable/GlobalTable";
import { EditFilled } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  startGetBroadCastList,
  startGetDeleteBroadCaste,
  startGetTotalCount,
  startGetBroadCastTotalCount,
  startDuplicateBroadCast,
  startBroadCastCampaign,
  startPauseBroadCast,
} from "../../../actions/BroadCastHistory/BroadCastHistory";
import ViewReports from "./ViewReports";
import TicketsPieChart from "../../common/charts/pi";
import { FaChartPie } from "react-icons/fa";
import showNotification from "../../common/SuccessSnac/Notification";
import { FaCheckDouble } from "react-icons/fa";
import { FcDeleteDatabase } from "react-icons/fc";

// Professional Container - Clean White Design
const ModernContainer = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 24px;
`;

export default function BroadCastHistory({ templates }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { getColumnSearchProps } = useColumnSearch();
  const [openReport, setOpenReport] = useState(false);
  const [tableParams, setTableParams] = useState({
    pagination,
  });
  const [total, setTotal] = useState("0");
  const [broadCastId, setBroadCastId] = useState(0);
  const [selectedDates, setSelectedDates] = useState([
    dayjs().startOf("day").format("YYYY-MM-DD HH:mm:ss"),
    dayjs().endOf("day").format("YYYY-MM-DD HH:mm:ss"),
  ]);
  const [selectedRow, setSelectedRow] = useState({
    data: {},
    type: "",
  });
  const [chart, setChart] = useState([]);
  const handleSelectRow = (data, type) => {
    setBroadCastId(data?.id);
    setSelectedRow({
      data,
      type,
    });
    setOpenReport(true);
  };
  const notificationMenu = (row) => (
    <Menu style={{ width: 200, padding: 20, backgroundColor: "#f5f5f5" }}>
      <Menu.Item
        style={{
          display: "flex",
          alignItems: "center",
          fontWeight: "bold",
          justifyContent: "start",
        }}
        onClick={() => handleSelectRow(row, "view")}
      >
        <EyeFilled style={{ marginRight: 8, color: "#4dabf7" }} />
        <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
          View
        </Typography.Text>
      </Menu.Item>
      <Menu.Item
        style={{
          display: "flex",
          alignItems: "center",
          fontWeight: "bold",
          justifyContent: "start",
        }}
        onClick={() => {
          navigate("/ManageBroadCast", { state: { key: row } });
        }}
      >
        <EditFilled style={{ marginRight: 8, color: "#364fc7" }} />
        <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
          Edit
        </Typography.Text>
      </Menu.Item>
      <Menu.Item
        style={{
          display: "flex",
          alignItems: "center",
          fontWeight: "bold",
          color: "orange",
          justifyContent: "start",
        }}
        onClick={() => handleSelectRow(row, "chart")}
      >
        <FaChartPie style={{ marginRight: 8 }} />
        <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
          Chart
        </Typography.Text>
      </Menu.Item>
      <Menu.Item
        style={{
          display: "flex",
          alignItems: "center",
          fontWeight: "bold",
          justifyContent: "start",
        }}
        onClick={() => handleDuplicate(row)}
      >
        <CopyOutlined style={{ marginRight: 8, color: "#5f3dc4" }} />
        <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
          Duplicate
        </Typography.Text>
      </Menu.Item>
      {row.status === 'draft' || row.status === 'scheduled' || row.status === 'paused' ? (
        <Menu.Item
          style={{
            display: "flex",
            alignItems: "center",
            fontWeight: "bold",
            justifyContent: "start",
          }}
          onClick={() => handleStart(row)}
        >
          <PlayCircleOutlined style={{ marginRight: 8, color: "#25D366" }} />
          <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
            Start
          </Typography.Text>
        </Menu.Item>
      ) : null}
      {row.status === 'sending' ? (
        <Menu.Item
          style={{
            display: "flex",
            alignItems: "center",
            fontWeight: "bold",
            justifyContent: "start",
          }}
          onClick={() => handlePause(row)}
        >
          <PauseCircleOutlined style={{ marginRight: 8, color: "#fa8c16" }} />
          <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
            Pause
          </Typography.Text>
        </Menu.Item>
      ) : null}
    </Menu>
  );
  const [formData, setFormData] = useState({
    targetChannel: "All",
  });
  const BroadCastListLoad = useSelector(
    (state) => state.BroadCastHistory.BroadCastListLoad
  );
  const BroadCastList = useSelector(
    (state) => state.BroadCastHistory.BroadCastList
  );
  const TotalCount = useSelector((state) => state.BroadCastHistory.TotalCount);
  const TotalCountLoad = useSelector(
    (state) => state.BroadCastHistory.TotalCountLoad
  );
  const broadCastLoad = useSelector(
    (state) => state.BroadCastHistory.broadCastLoad
  );
  const broadCastTotal = useSelector(
    (state) => state.BroadCastHistory.broadCastTotal
  );
  useEffect(() => {
    const {
      sentCount,
      readCount,
      deliveredCount,
      failedCount,
      pendingCount,
      TOTAL,
    } = broadCastTotal?.[0] || {};
    setChart([
      TOTAL || 0,
      pendingCount || 0,
      sentCount || 0,
      deliveredCount || 0,
      readCount || 0,
      failedCount || 0,
    ]);
  }, [broadCastTotal]);
  const deleteLoad = useSelector((state) => state.BroadCastHistory.deleteLoad);
  useEffect(() => {
    if (!deleteLoad) {
      dispatch(
        startGetBroadCastList({
          targetChannel: formData?.targetChannel || "",
          ...tableParams,
        })
      );
    }
  }, [
    tableParams?.pagination,
    tableParams?.sortOrder,
    tableParams?.sortField,
    JSON.stringify(tableParams.filters),
    formData,
    deleteLoad,
  ]);
  useEffect(() => {
    dispatch(
      startGetTotalCount({
        fromDate: selectedDates[0],
        toDate: selectedDates[1],
      })
    );
  }, [selectedDates]);
  useEffect(() => {
    if (broadCastId) {
      dispatch(startGetBroadCastTotalCount({ broadCastId }));
    }
  }, [broadCastId]);
  function convertSeconds(seconds) {
    const wholeSeconds = Math.floor(seconds);
    const hours = Math.floor(wholeSeconds / 3600);
    const minutes = Math.floor((wholeSeconds % 3600) / 60);
    const remainingSeconds = wholeSeconds % 60;
    return `${hours}:${minutes.toString().padStart(2, "0")}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`;
  }
  const handleDeleteConfirm = (data) => {
    dispatch(startGetDeleteBroadCaste({ id: data?.id })).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: "BroadCast Deleted Successfully",
        });
      }
    });
  };

  const handleDuplicate = (row) => {
    dispatch(startDuplicateBroadCast(row.id)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: "Campaign duplicated successfully",
        });
        // Refresh the list
        dispatch(startGetBroadCastList({
          targetChannel: formData?.targetChannel || "",
          ...tableParams,
        }));
      } else {
        showNotification({
          type: "error",
          message: "Error",
          description: res.payload?.message || "Failed to duplicate campaign",
        });
      }
    });
  };

  const handleStart = (row) => {
    dispatch(startBroadCastCampaign(row.id)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: "Campaign started successfully",
        });
        // Refresh the list
        dispatch(startGetBroadCastList({
          targetChannel: formData?.targetChannel || "",
          ...tableParams,
        }));
      } else {
        showNotification({
          type: "error",
          message: "Error",
          description: res.payload?.message || "Failed to start campaign",
        });
      }
    });
  };

  const handlePause = (row) => {
    dispatch(startPauseBroadCast(row.id)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: "Campaign paused successfully",
        });
        // Refresh the list
        dispatch(startGetBroadCastList({
          targetChannel: formData?.targetChannel || "",
          ...tableParams,
        }));
      } else {
        showNotification({
          type: "error",
          message: "Error",
          description: res.payload?.message || "Failed to pause campaign",
        });
      }
    });
  };
  const broadCastColumns = [
    {
      title: "SlNO",
      dataIndex: "SLNO",
      width: 50,
      sorter: true,
      key: "1",
    },
    {
      title: "BroadCastName",
      dataIndex: "broadCastName",
      sorter: true,
      width: 200,
      key: "2",
      ...getColumnSearchProps("broadCastName"),
    },
    // {
    //   title: "BroadCastType",
    //   dataIndex: "broadCastType",
    //   sorter: true,
    //   width: 150,
    //   key: "3",
    //   ...getColumnSearchProps("broadCastType"),
    // },
    // {
    //   title: "Target Channel",
    //   dataIndex: "targetChannel",
    //   sorter: true,
    //   width: 130,
    //   key: "4",
    //   ...getColumnSearchProps("targetChannel"),
    // },
    // {
    //   title: "Target Segments",
    //   dataIndex: "targetSegments",
    //   sorter: true,
    //   width: 150,
    //   key: "5",
    //   ...getColumnSearchProps("targetSegments"),
    // },
    // {
    //   title: "BroadCast Message",
    //   dataIndex: "broadCastMessage",
    //   sorter: true,
    //   width: 150,
    //   key: "6",
    //   ...getColumnSearchProps("broadCastMessage"),
    // },
    {
      title: "Schedule",
      dataIndex: "schedule",
      sorter: true,
      width: 150,
      key: "3",
      ...getColumnSearchProps("schedule"),
    },
    // {
    //   title: "ScheduleDateTime",
    //   dataIndex: "scheduleDateTime",
    //   sorter: true,
    //   width: 150,
    //   key: "8",
    //   ...getColumnSearchProps("scheduleDateTime"),
    // },
    {
      title: "Actions",
      dataIndex: "",
      key: "4",
      width: 100,
      fixed: "right",
      render: (row) => (
        <>
          <Space size={"large"}>
            <Dropdown overlay={() => notificationMenu(row)} trigger={["click"]}>
              <span>
                <EllipsisOutlined
                  style={{ fontSize: "20px", cursor: "pointer" }}
                />
              </span>
            </Dropdown>
            <Popconfirm
              title="Delete the BroadCast"
              description={
                <>
                  Are you sure to delete this,
                  <span style={{ color: "red" }}> *{row?.broadCastName}* </span>
                  ?
                </>
              }
              disabled
              // onConfirm={() => {
              //   handleDeleteConfirm(row);
              // }}
              okText="Yes, Delete"
              cancelText="Cancel"
              icon={<ExclamationCircleOutlined />}
            >
              <DeleteFilled
                style={{
                  fontSize: "12px",
                  color: "#c92a2a",
                  cursor: "pointer",
                  padding: "3px",
                  borderRadius: "50%",
                  border: "1px solid lightgray",
                }}
              />
            </Popconfirm>
          </Space>
        </>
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
  const broadCasteRows = BroadCastList?.broadCastResponse?.map((data, i) => {
    return {
      key: i,
      SLNO: (currentPage - 1) * pageSize + i + 1,
      ...data,
    };
  });
  const handleChange = (dates, dateStrings) => {
    setSelectedDates(dateStrings);
  };
  useEffect(() => {
    setTotal("0");
    if (BroadCastList?.broadCastResponseCount) {
      setTotal(BroadCastList?.broadCastResponseCount);
    }
  }, [BroadCastList]);
  const handleSearch = (values) => {
    setFormData(values);
  };
  const handleCloseReport = () => {
    setOpenReport(false);
  };
  const [visible, setVisible] = useState(false);
  const menu = (
    <div
      style={{
        padding: "10px",
        width: 250,
        backgroundColor: "#fff",
        boxShadow: "0 4px 12px rgba(43, 2, 2, 0.1)",
        borderRadius: "8px",
      }}
    >
      <Space>
        {/* <MdPermMedia style={{ color: "#0b7285" }} /> */}
        <Typography.Title level={5} style={{ margin: 0 }}>
          Filter BroadCaste
        </Typography.Title>
      </Space>

      <Divider style={{ margin: "3px 0" }} />
      <Form
        layout="inline"
        name="basic"
        autoComplete="off"
        onFinish={handleSearch}
        initialValues={{
          targetChannel: "All",
        }}
      >
        <Form.Item
          name="targetChannel"
          rules={[
            {
              required: true,
              message: "Please select Channel",
            },
          ]}
        >
          <Radio.Group
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              "&:hover": {
                backgroundColor: "rgba(0, 114, 255, 0.1)",
                borderRadius: "10px",
                transition: "background-color 0.3s ease",
              },
            }}
            defaultValue={"All"}
            options={[
              {
                value: "All",
                label: "All",
              },
              {
                value: "website",
                label: "Website",
              },
              {
                value: "whatsapp",
                label: "WhatsApp",
              },
            ]}
          />
        </Form.Item>
        <Form.Item>
          <Divider style={{ margin: "5px 0" }} />

          <Space>
            <StyledLoginButton
              size="small"
              style={{ height: 30, padding: 10 }}
              onClick={() => {
                setVisible(false);
                setSelectedFilter(null);
              }}
            >
              Cancel
            </StyledLoginButton>
            <StyledLoginButton
              size="small"
              style={{ height: 30, padding: 10 }}
              htmlType="submit"
            >
              Apply
            </StyledLoginButton>
          </Space>
        </Form.Item>
      </Form>
    </div>
  );

  return (
    <ModernContainer>
      {/* Professional Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <PlayCircleOutlined className="text-2xl text-green-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-1">
                Broadcast Management
              </h1>
              <p className="text-gray-600">
                Create, schedule, and monitor your WhatsApp broadcast campaigns
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <RangePicker
              allowClear={false}
              size="middle"
              showTime
              onChange={handleChange}
              format="YYYY-MM-DD HH:mm:ss"
              className="border-gray-300 focus:border-green-500"
              defaultValue={[dayjs().startOf("day"), dayjs().endOf("day")]}
            />
            <Button 
              onClick={() => navigate("/broadCastDeletedList")}
              className="border-gray-300 text-gray-700 hover:border-green-500 hover:text-green-600"
              icon={<DeleteOutlined />}
            >
              Deleted List
            </Button>
            <Dropdown
              overlay={menu}
              trigger={["click"]}
              placement="bottomRight"
              visible={visible}
              onVisibleChange={(flag) => setVisible(flag)}
            >
              <Button 
                className="border-gray-300 text-gray-700 hover:border-green-500 hover:text-green-600"
                icon={<IoFilterSharp />}
              >
                Filters
              </Button>
            </Dropdown>
          </div>
        </div>
      </div>
      <ViewReports data={TotalCount} />
      
      {/* Professional Table Container */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Broadcast Campaigns
          </h2>
          <Button 
            type="primary" 
            onClick={() => navigate("/ManageBroadCast")}
            className="bg-green-600 hover:bg-green-700 border-green-600 hover:border-green-700"
            icon={<PlusOutlined />}
          >
            Create New Broadcast
          </Button>
        </div>
        <Row gutter={[16, 16]}>
          <Col span={24}>
            <UniversalTable
              loading={BroadCastListLoad}
              columns={broadCastColumns}
              dataSource={broadCasteRows || []}
              pagination={{
                ...tableParams?.pagination,
                total: total,
              }}
              onTableChange={handleTableChange}
              name={""}
            />
          </Col>
        </Row>
      </div>
      <Modal
        open={openReport}
        onCancel={handleCloseReport}
        width={selectedRow?.type == "view" ? 1000 : 500}
        footer={null}
        closable={false}
        loading={TotalCountLoad || broadCastLoad}
      >
        <Row style={{ padding: "20px" }}>
          <Col span={24}>
            {selectedRow?.type == "view" && (
              <ViewReports data={broadCastTotal} />
            )}
            {selectedRow?.type == "chart" && <TicketsPieChart data={chart} />}
          </Col>
        </Row>
      </Modal>
    </ModernContainer>
  );
}
