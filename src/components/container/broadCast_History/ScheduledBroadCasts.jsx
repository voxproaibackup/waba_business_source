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
  Divider,
  Radio,
  Dropdown,
} from "antd";
import {
  SearchOutlined,
  UnorderedListOutlined,
  PlayCircleOutlined,
  FieldTimeOutlined,
  CaretUpOutlined,
  CaretDownOutlined,
  PlusOutlined,
  EllipsisOutlined,
} from "@ant-design/icons";
const { RangePicker } = DatePicker;
import dayjs from "dayjs";
import { IoFilterSharp } from "react-icons/io5";
import { FaEye } from "react-icons/fa";
import { useState, useEffect } from "react";
import { useColumnSearch } from "../../common/customTable/CustomPaginationTable";
import { pagination } from "../../common/customTable/helper";
import UniversalTable from "../../common/customTable/GlobalTable";
import { EditFilled } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { StyledLoginButton } from "../../common/styles/GlobalStyles";
import { useSelector, useDispatch } from "react-redux";
import {
  startGetBroadCastList,
  startGetDeleteBroadCaste,
} from "../../../actions/BroadCastHistory/BroadCastHistory";
export default function ScheduledBroadCast({ templates }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { getColumnSearchProps } = useColumnSearch();
  const [tableParams, setTableParams] = useState({
    pagination,
  });
  const [formData, setFormData] = useState({
    targetChannel: "All",
  });
  const [total, setTotal] = useState("0");
  const [selectedDates, setSelectedDates] = useState([
    dayjs().startOf("day").format("YYYY-MM-DD HH:mm:ss"),
    dayjs().endOf("day").format("YYYY-MM-DD HH:mm:ss"),
  ]);
  const handleSearch = (values) => {};
  function convertSeconds(seconds) {
    const wholeSeconds = Math.floor(seconds);
    const hours = Math.floor(wholeSeconds / 3600);
    const minutes = Math.floor((wholeSeconds % 3600) / 60);
    const remainingSeconds = wholeSeconds % 60;
    return `${hours}:${minutes.toString().padStart(2, "0")}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`;
  }

  useEffect(() => {
    dispatch(
      startGetBroadCastList({
        fromDate: selectedDates[0],
        toDate: selectedDates[1],
        targetChannel: formData?.targetChannel || "",
        ...tableParams,
      })
    );
  }, [
    tableParams?.pagination,
    tableParams?.sortOrder,
    tableParams?.sortField,
    JSON.stringify(tableParams.filters),
    formData,
  ]);

  const broadCastColumns = [
    {
      title: "SlNO",
      dataIndex: "SLNO",
      width: 50,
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
          <Space>
            <Avatar
              icon={
                <FaEye
                  size={20}
                  style={{ color: "blue", cursor: "pointer" }}
                  onClick={() => {
                    navigate("/ManageBroadCast", { state: { key: row } });
                  }}
                />
              }
            ></Avatar>
          </Space>
        </>
      ),
    },
  ];

  const BroadCastListLoad = useSelector(
    (state) => state.BroadCastHistory.BroadCastListLoad
  );
  const BroadCastList = useSelector(
    (state) => state.BroadCastHistory.BroadCastList
  );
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

  const handleFilter = (values) => {
    setFormData(values);
  };

  const handleChange = (dates, dateStrings) => {
    setSelectedDates(dateStrings);
  };
  // useEffect(() => {
  //   if (agentTimeDetails) {
  //     setTotal(agentTimeDetails?.totalAgentTimeDetailsList);
  //   }
  // }, [agentTimeDetails]);
  const [visible, setVisible] = useState(false);
  const menu = (
    <div
      style={{
        padding: "20px",
        width: 250,
        backgroundColor: "#fff",
        boxShadow: "0 4px 12px rgba(43, 2, 2, 0.1)",
        borderRadius: "8px",
      }}
    >
      <Space>
        <Typography.Title level={5} style={{ margin: 0 }}>
          Filter BroadCaste
        </Typography.Title>
      </Space>

      <Divider style={{ margin: "3px 0" }} />
      <Form
        layout="inline"
        name="basic"
        autoComplete="off"
        onFinish={handleFilter}
        initialValues={{
          targetChannel: "All",
        }}
        style={{ padding: 10 }}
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
        <Divider style={{ margin: "4px 0", marginTop: 10 }} />
        <Form.Item>
          <Space>
            <StyledLoginButton
              size="small"
              style={{ height: 30, padding: 10, fontSize: "14px" }}
              onClick={() => {
                setVisible(false);
                setSelectedFilter(null);
              }}
            >
              Cancel
            </StyledLoginButton>
            <StyledLoginButton
              size="small"
              style={{ height: 30, padding: 10, fontSize: "14px" }}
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
    <>
      <Card>
        <Flex justify="space-between" style={{ margin: "10px" }}>
          <StyledLoginButton
            type="primary"
            onClick={() => {
              navigate("/ManageBroadCast");
            }}
            style={{
              backgroundColor: "#0b7285",
              borderRadius: "50px",
              width: "15%",
              height: "30px",
            }}
            icon={<PlusOutlined />}
          >
            Create BroadCast
          </StyledLoginButton>
          <Dropdown
            overlay={menu}
            trigger={["click"]}
            placement="bottomRight"
            visible={visible}
            onVisibleChange={(flag) => setVisible(flag)}
            style={{ zIndex: 1000 }}
          >
            <div
              style={{
                position: "relative",
                display: "flex",
                padding: "15px",
                backgroundColor: "#fafafa",
                borderRadius: "50%",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid lightgray",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#d3d3d3")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#fafafa")
              }
            >
              <div
                style={{
                  position: "absolute",
                  top: 14,
                  right: 9,
                  width: 10,
                  height: 10,
                  backgroundColor: "green",
                  borderRadius: "50%",
                }}
              ></div>
              <IoFilterSharp
                size={24}
                color="black"
                style={{ cursor: "pointer" }}
              />
            </div>
          </Dropdown>
        </Flex>
      </Card>

      <Card
        style={{
          textAlign: "center",
          justifyContent: "center",
          justify: "center",
          width: "100%",
          marginTop: "10px",
        }}
        size="small"
      >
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
      </Card>
    </>
  );
}
