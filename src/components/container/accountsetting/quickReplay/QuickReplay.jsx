import React from "react";
import { useState, useEffect } from "react";
import { useColumnSearch } from "../../../common/customTable/CustomPaginationTable";
import { pagination } from "../../../common/customTable/helper";
import UniversalTable from "../../../common/customTable/GlobalTable";
import {
  DeleteFilled,
  EllipsisOutlined,
  FileAddTwoTone,
  LockFilled,
  PlayCircleTwoTone,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import {
  Row,
  Col,
  Typography,
  Button,
  Space,
  Dropdown,
  Menu,
  Modal as AntdModal,
  Form,
  Popconfirm,
  Input,
  Card,
  Divider,
} from "antd";
import { TbMessageCircleShare } from "react-icons/tb";
import {
  StyledInput,
  StyledButton,
  StyledSelect,
  StyledLoginButton,
} from "../../../common/styles/GlobalStyles";
import { FaPlus } from "react-icons/fa";
import {
  startAddReplay,
  startGetReplayList,
  startDeleteReplay,
} from "../../../../actions/QuickReplay/QuickReplay";
import { useDispatch } from "react-redux";
import showNotification from "../../../common/SuccessSnac/Notification";
import { useSelector } from "react-redux";
const QuickReplay = () => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const { getColumnSearchProps } = useColumnSearch();
  const [tableParams, setTableParams] = useState({
    pagination,
  });
  const [total, setTotal] = useState("0");
  const getReplayList = useSelector(
    (state) => state.QuickReplay?.getReplayList
  );
  console.log(getReplayList, "lirrrrst");
  const getReplayListLoad = useSelector(
    (state) => state.QuickReplay?.getReplayListLoad
  );
  const loading = useSelector((state) => state.QuickReplay?.AddLoad);
  const deleteLoading = useSelector((state) => state.QuickReplay?.deleteLoad);

  const notificationMenu = (
    <Menu style={{ width: 200, padding: 10, backgroundColor: "#f5f5f5" }}>
      <Menu.Item
        style={{
          display: "flex",
          alignItems: "center",
          fontWeight: "bold",
          justifyContent: "start",
        }}
      >
        <DeleteFilled style={{ marginRight: 8 }} />
        <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
          Delete
        </Typography.Text>
      </Menu.Item>
    </Menu>
  );
  const handleDeleteConfirm = (data) => {
    dispatch(startDeleteReplay({ id: data?.id })).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: "Message Deleted Successfully",
        });
      }
    });
  };
  const replyColumns = [
    {
      title: "SLNO",
      dataIndex: "SLNO",
      width: 100,
      sorter: true,
      key: "1",
    },
    {
      title: "Message",
      dataIndex: "reply",
      sorter: true,
      width: 100,
      ...getColumnSearchProps("reply"),
      key: "2",
    },

    {
      title: "Action",
      dataIndex: "",
      key: "x",
      width: 100,
      fixed: "right",
      render: (row) => (
        <>
          <Popconfirm
            title="Delete the Message"
            description={
              <>
                Are you sure to delete this,
                <span style={{ color: "red" }}> *{row.reply}* </span>?
              </>
            }
            onConfirm={() => {
              handleDeleteConfirm(row);
            }}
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
  useEffect(() => {
    // if (!loading || !deleteLoading) {
    dispatch(
      startGetReplayList({
        ...tableParams,
      })
    );
    // }
  }, [
    tableParams?.pagination,
    tableParams?.sortOrder,
    tableParams?.sortField,
    JSON.stringify(tableParams.filters),
    loading,
    deleteLoading,
  ]);
  const handleSubmit = (values) => {
    dispatch(startAddReplay(values)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: "Replay Added Successfully",
        });
        form.resetFields();
      }
    });
  };
  const replyRows = getReplayList?.quickReplyList?.map((data, i) => {
    const currentPage = tableParams.pagination?.current;
    const pageSize = tableParams.pagination.pageSize;
    return {
      key: i,
      SLNO: (currentPage - 1) * pageSize + i + 1,
      ...data,
    };
  });
  console.log(replyRows, "replyRows");
  useEffect(() => {
    if (getReplayList?.quickReplyCount) {
      setTotal(getReplayList?.quickReplyCount);
    }
  }, [getReplayList]);
  return (
    <>
      <Row gutter={[16, 16]}>
        <Col
          span={9}
          style={{
            // display: "flex",
            // alignItems: "center",
            justifyContent: "left",
          }}
        >
          <Card>
            <Col style={{ textAlign: "center", marginBottom: "16px" }}>
              <Typography.Title level={4}>
                Enter Text to Add Reply Below
              </Typography.Title>
            </Col>
            <Form form={form} onFinish={handleSubmit} layout="vertical">
              <Form.Item
                label="Reply"
                name="reply"
                rules={[{ required: true, message: "Please enter a reply" }]}
              >
                <Input.TextArea
                  placeholder="Enter your reply"
                  rows={4}
                  style={{ borderRadius: "8px", padding: "8px 12px" }}
                />
              </Form.Item>
              <Form.Item style={{ textAlign: "center" }}>
                <StyledLoginButton
                  htmlType="submit"
                  type="primary"
                  icon={<FileAddTwoTone />}
                  style={{ height: "30px", width: "50%" }}
                >
                  Add Reply
                </StyledLoginButton>
              </Form.Item>
            </Form>
          </Card>
        </Col>
        <Col>
          <Divider
            variant="dashed"
            style={{ height: "15vh", borderLeft: "1px solid " }}
          ></Divider>
          <TbMessageCircleShare style={{ color: "#000" }} />
          <Divider
            variant="dotted"
            style={{ height: "15vh", borderLeft: "1px solid " }}
          ></Divider>
        </Col>
        <Col span={14}>
          <UniversalTable
            loading={getReplayListLoad}
            columns={replyColumns}
            dataSource={replyRows || []}
            pagination={{
              ...tableParams?.pagination,
              total: total,
            }}
            onTableChange={handleTableChange}
            name={""}
            excel={false}
          />
        </Col>
      </Row>
    </>
  );
};

export default QuickReplay;
