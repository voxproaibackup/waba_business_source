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
import { SiRemark } from "react-icons/si";
import { FaPlus } from "react-icons/fa";
import {
  startAddRemark,
  startGetRemarkList,
  startDeleteRemark,
} from "../../../../actions/Remarks/Remarks";
import { useDispatch } from "react-redux";
import showNotification from "../../../common/SuccessSnac/Notification";
import { useSelector } from "react-redux";
import { StyledLoginButton } from "../../../common/styles/GlobalStyles";
const Remarks = () => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const { getColumnSearchProps } = useColumnSearch();
  const [tableParams, setTableParams] = useState({
    pagination,
  });
  const [total, setTotal] = useState("0");
  const getList = useSelector((state) => state.Remark?.getList);
  const getListLoad = useSelector((state) => state.Remark?.getListLoad);
  const loading = useSelector((state) => state.Remark?.AddLoad);
  const deleteLoading = useSelector((state) => state.Remark?.deleteLoad);
  const handleDeleteConfirm = (data) => {
    dispatch(startDeleteRemark({ id: data?.id })).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: "Message Deleted Successfully",
        });
      }
    });
  };
  const remarkColumns = [
    {
      title: "SLNO",
      dataIndex: "SLNO",
      width: 100,
      sorter: true,
      key: "1",
    },
    {
      title: "Remarks",
      dataIndex: "remark",
      sorter: true,
      width: 100,
      ...getColumnSearchProps("remark"),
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
                <span style={{ color: "red" }}> *{row.remark}* </span>?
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
      startGetRemarkList({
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
    dispatch(startAddRemark(values)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: "Remark Added Successfully",
        });
        form.resetFields();
      }
    });
  };
  const remarkRows = getList?.remarksModelList?.map((data, i) => {
    const currentPage = tableParams.pagination?.current;
    const pageSize = tableParams.pagination.pageSize;
    return {
      key: i,
      SLNO: (currentPage - 1) * pageSize + i + 1,
      ...data,
    };
  });
  console.log(remarkRows, "remarkRows");
  useEffect(() => {
    if (getList?.remarksModel) {
      setTotal(getList?.remarksModel);
    }
  }, [getList]);
  return (
    <>
      <Row gutter={[16, 16]}>
        <Col
          span={9}
          style={{
            justifyContent: "left",
          }}
        >
          <Card>
            <Col style={{ textAlign: "center", marginBottom: "16px" }}>
              <Typography.Title level={4}>
                Enter Text to Add Remarks Below
              </Typography.Title>
            </Col>
            <Form form={form} onFinish={handleSubmit} layout="vertical">
              <Form.Item
                label="Remarks"
                name="remark"
                rules={[{ required: true, message: "Please enter Remark" }]}
              >
                <Input.TextArea
                  placeholder="Enter your Remark"
                  rows={4}
                  style={{ borderRadius: "8px", padding: "8px 12px" }}
                />
              </Form.Item>
              <Form.Item style={{ textAlign: "center" }}>
                <StyledLoginButton
                  htmlType="submit"
                  type="primary"
                  icon={<FaPlus />}
                  style={{
                    width: "50%",
                    height: "30px",
                  }}
                >
                  Add Remark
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
          <SiRemark style={{ color: "#000" }} />
          <Divider
            variant="dotted"
            style={{ height: "15vh", borderLeft: "1px solid " }}
          ></Divider>
        </Col>
        <Col span={14}>
          <UniversalTable
            loading={getListLoad}
            columns={remarkColumns}
            dataSource={remarkRows || []}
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

export default Remarks;
