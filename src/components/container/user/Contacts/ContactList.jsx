import React from "react";
import { useState, useEffect } from "react";
import { useColumnSearch } from "../../../common/customTable/CustomPaginationTable";
import { pagination } from "../../../common/customTable/helper";
import UniversalTable from "../../../common/customTable/GlobalTable";
import { Row, Col, Space, Card, Dropdown, Popconfirm } from "antd";
import {
  EllipsisOutlined,
  ExclamationCircleOutlined,
  DeleteFilled,
} from "@ant-design/icons";
import {
  startGetContatcsUploadedList,
  startGetContactsListNames,
} from "../../../../actions/Contacts/Contacts";
import { useDispatch, useSelector } from "react-redux";
import { startGetDelete } from "../../../../actions/Contacts/Contacts";
import showNotification from "../../../common/SuccessSnac/Notification";

const ContactList = ({ notificationMenu }) => {
  const dispatch = useDispatch();
  const { getColumnSearchProps } = useColumnSearch();
  const [tableParams, setTableParams] = useState({
    pagination,
  });
  const list = useSelector((state) => state.Contacts?.uploadedList);
  const listLoad = useSelector((state) => state.Contacts?.uploadedListLOad);
  const deleteLoad = useSelector((state) => state.Contacts?.deleteLoad);
  const listnames = useSelector((state) => state.Contacts?.listnames);
  const addLoad = useSelector((state) => state.Contacts?.addload);
  const [total, setTotal] = useState("0");
  const handleDeleteConfirm = (data) => {
    dispatch(startGetDelete({ id: data?.id })).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: "Contact Deleted Successfully",
        });
      }
    });
  };
  const Columns = [
    {
      title: "SLNO",
      dataIndex: "SLNO",
      //width: 200,
      sorter: true,
      key: "1",
    },
    {
      title: "Name",
      dataIndex: "name",
      //width: 200,
      sorter: true,
      key: "4",
    },
    {
      title: "description",
      dataIndex: "description",
      sorter: true,
      //width: 100,
      ...getColumnSearchProps("description"),
      key: "2",
    },
    {
      title: "Excel Header List",
      dataIndex: "excelHeaderList",
      sorter: true,
      width: 200,
      ...getColumnSearchProps("excelHeaderList"),
      key: "3",
    },
    // {
    //   title: "Interactions",
    //   dataIndex: "interactions",
    //   sorter: true,
    //   //width: 100,
    //   ...getColumnSearchProps("interactions"),
    //   key: "4",
    // },
    // {
    //   title: "Templates",
    //   dataIndex: "templates",
    //   sorter: true,
    //   // width: 100,
    //   ...getColumnSearchProps("templates"),
    //   key: "5",
    // },
    {
      title: "Action",
      dataIndex: "",
      key: "5",
      width: 150,
      fixed: "right",
      render: (row) => (
        <>
          <Space size={"large"}>
            {/* <Dropdown overlay={notificationMenu} trigger={["click"]}>
              <span>
                <EllipsisOutlined
                  style={{ fontSize: "20px", cursor: "pointer" }}
                />
              </span>
            </Dropdown> */}
            <Popconfirm
              title="Delete the Contact"
              description={
                <>
                  Are you sure to delete this,
                  <span style={{ color: "red" }}> *{row?.name}* </span>?
                </>
              }
              // disabled
              onConfirm={() => {
                handleDeleteConfirm(row);
              }}
              okText="Yes, Delete"
              cancelText="Cancel"
              icon={<ExclamationCircleOutlined />}
            >
              <DeleteFilled
                style={{
                  fontSize: "15px",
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
  useEffect(() => {
    if (!deleteLoad && !addLoad) {
      dispatch(
        startGetContactsListNames({
          // type: formData?.type || "All",
          sortField: "broadCastContacts.updated_at",
          ...tableParams,
        })
      );
    }
  }, [
    tableParams?.pagination,
    tableParams?.sortOrder,
    tableParams?.sortField,
    JSON.stringify(tableParams.filters),
    deleteLoad,
    addLoad,
  ]);
  useEffect(() => {
    if (list?.count) {
      setTotal(list?.count);
    }
  }, [list]);
  const currentPage = tableParams.pagination?.current;
  const pageSize = tableParams.pagination.pageSize;
  const listRows = listnames?.contactResponse?.map((data, i) => {
    return {
      key: i,
      SLNO: (currentPage - 1) * pageSize + i + 1,
      ...data,
    };
  });
  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Card>
          <UniversalTable
            loading={listLoad}
            columns={Columns}
            dataSource={listRows || []}
            pagination={{
              ...tableParams?.pagination,
              total: total,
            }}
            onTableChange={handleTableChange}
            name={""}
          />
        </Card>
      </Col>
    </Row>
  );
};

export default ContactList;
