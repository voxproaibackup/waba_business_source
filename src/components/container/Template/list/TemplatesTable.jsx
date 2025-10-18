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
  Popconfirm,
} from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  EllipsisOutlined,
  SearchOutlined,
  ExclamationCircleOutlined,
  DeleteFilled,
  UpCircleFilled,
} from "@ant-design/icons";
import dayjs from "dayjs";
import { useState, useEffect } from "react";
import { useColumnSearch } from "../../../common/customTable/CustomPaginationTable";
import { pagination } from "../../../common/customTable/helper";
import UniversalTable from "../../../common/customTable/GlobalTable";
import { EditFilled } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { startGetWhatsAppTemplates } from "../../../../actions/whatsApp/WhatsApp";
import { useDispatch, useSelector } from "react-redux";
import { startDeleteTemplate } from "../../../../actions/whatsApp/WhatsApp";
import showNotification from "../../../common/SuccessSnac/Notification";
export default function TemaplatesTable({ whatsApptemplates }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { getColumnSearchProps } = useColumnSearch();
  const [tableParams, setTableParams] = useState({
    pagination,
  });
  const [total, setTotal] = useState("0");
  const handleSearch = (values) => {};
  const templates = useSelector((state) => state.WhatsApp?.whatsAppTemplates);
  const deleteLoad = useSelector((state) => state.WhatsApp?.deleteLoad);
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
    dispatch(startDeleteTemplate({ id: data?.id })).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: "Template Deleted Successfully",
        });
        // Refresh the template list after successful deletion
        dispatch(startGetWhatsAppTemplates(tableParams));
      }
    });
  };
  const templateColumns = [
    {
      title: "SlNO",
      dataIndex: "SLNO",
      width: 50,
      sorter: true,
      key: "1",
    },
    {
      title: "Name",
      dataIndex: "name",
      sorter: true,
      width: 200,
      key: "2",
      ...getColumnSearchProps("name"),
    },
    {
      title: "Category",
      dataIndex: "category",
      sorter: true,
      width: 150,
      key: "3",
      ...getColumnSearchProps("category"),
    },
    {
      title: "Language",
      dataIndex: "language",
      sorter: true,
      width: 130,
      key: "4",
      ...getColumnSearchProps("language"),
    },
    {
      title: "status",
      dataIndex: "status",
      sorter: true,
      width: 150,
      key: "5",
      ...getColumnSearchProps("status"),
    },
    {
      title: "Action",
      dataIndex: "",
      key: "6",
      width: 100,
      fixed: "right",
      render: (row) => (
        <>
          <Space>
            <Avatar
              style={{
                // fontSize: "20px",
                color: "#1864ab",
                cursor: "pointer",
              }}
            >
              <EditFilled
                onClick={() => {
                  navigate(`/edittemplate/${row?.id}`);
                }}
                style={{
                  fontSize: "20px",
                }}
              />
            </Avatar>
            <Popconfirm
              title="Delete the Template"
              description={
                <>
                  Are you sure to delete this,
                  <span style={{ color: "red" }}> *{row?.name}* </span>?
                </>
              }
              onConfirm={() => {
                handleDeleteConfirm(row);
              }}
              okText="Yes, Delete"
              cancelText="Cancel"
              icon={<ExclamationCircleOutlined />}
            >
              <Avatar
                style={{
                  fontSize: "20px",
                  color: "#c92a2a",
                  cursor: "pointer",
                }}
              >
                <DeleteFilled />
              </Avatar>
            </Popconfirm>
            {/* <Avatar
              style={{
                fontSize: "20px",
                color: "#c92a2a",
                cursor: "pointer",
              }}
            >
              <AiFillDelete />
            </Avatar> */}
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
  useEffect(() => {
    if (!deleteLoad) {
      dispatch(startGetWhatsAppTemplates(tableParams));
    }
  }, [
    tableParams?.pagination,
    tableParams?.sortOrder,
    tableParams?.sortField,
    JSON.stringify(tableParams.filters),
    deleteLoad,
  ]);
  // const templateRows = templates?.data?.map((data, i) => {
  //   return {
  //     key: i,
  //     SLNO: (currentPage - 1) * pageSize + i + 1,
  //     ...data,
  //   };
  // });
  const templateRows = templates?.wabaTemplate?.map((data, i) => {
    return {
      key: i,
      SLNO: (currentPage - 1) * pageSize + i + 1,
      ...data,
    };
  });
  useEffect(() => {
    if (templates?.wabaTemplateCount) {
      setTotal(templates?.wabaTemplateCount);
    }
  }, [templates?.wabaTemplateCount]);
  return (
    <Card
      className="thin-scrollbar"
      style={{
        textAlign: "center",
        justifyContent: "center",
        justify: "center",
        width: "100%",
        marginTop: "10px",
        maxHeight: "72vh",
        overflowY: "auto",
        padding: "5px",
      }}
      size="small"
    >
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <UniversalTable
            loading={false}
            columns={templateColumns}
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
    </Card>
  );
}
