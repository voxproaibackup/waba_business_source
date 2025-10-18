import React from "react";
import { useState, useEffect } from "react";
import { useColumnSearch } from "../../../common/customTable/CustomPaginationTable";
import { pagination } from "../../../common/customTable/helper";
import UniversalTable from "../../../common/customTable/GlobalTable";
import { Row, Col, Space, Card, Dropdown } from "antd";
import { EllipsisOutlined } from "@ant-design/icons";

const UsersList = ({ notificationMenu }) => {
  const { getColumnSearchProps } = useColumnSearch();
  const [tableParams, setTableParams] = useState({
    pagination,
  });
  const [total, setTotal] = useState("0");
  const contactsColumns = [
    {
      title: "Contact List Name",
      dataIndex: "botName",
      width: 200,
      sorter: true,
    },
    {
      title: "Uploaded On",
      dataIndex: "status",
      sorter: true,
      width: 100,
      ...getColumnSearchProps("status"),
    },
    {
      title: "Contacts",
      dataIndex: "users",
      sorter: true,
      width: 100,
      ...getColumnSearchProps("users"),
    },
    // {
    //   title: "Interactions",
    //   dataIndex: "interactions",
    //   sorter: true,
    //   width: 100,
    //   ...getColumnSearchProps("interactions"),
    // },
    // {
    //   title: "Templates",
    //   dataIndex: "templates",
    //   sorter: true,
    //   width: 100,
    //   ...getColumnSearchProps("templates"),
    // },
    // {
    //   title: "Action",
    //   dataIndex: "",
    //   key: "x",
    //   width: 100,
    //   fixed: "right",
    //   render: (row) => (
    //     <>
    //       <Space>
    //         <Dropdown overlay={notificationMenu} trigger={["click"]}>
    //           <span>
    //             <EllipsisOutlined
    //               style={{ fontSize: "20px", cursor: "pointer" }}
    //             />
    //           </span>
    //         </Dropdown>
    //       </Space>
    //     </>
    //   ),
    // },
  ];
  const usersColumns = [
    {
      title: "Image",
      dataIndex: "botName",
      width: 200,
      sorter: true,
      fixed: "left",
      key: "1",
    },
    {
      title: "Name",
      dataIndex: "status",
      sorter: true,
      width: 150,
      ...getColumnSearchProps("status"),
      key: "2",
    },
    {
      title: "Email",
      dataIndex: "users",
      sorter: true,
      width: 150,
      ...getColumnSearchProps("users"),
      key: "3",
    },
    {
      title: "Joined On",
      dataIndex: "interactions",
      sorter: true,
      width: 150,
      ...getColumnSearchProps("interactions"),
      key: "4",
    },
    {
      title: "Last Active",
      dataIndex: "templates",
      sorter: true,
      width: 150,
      ...getColumnSearchProps("templates"),
      key: "5",
    },
    {
      title: "Channels",
      dataIndex: "templates",
      sorter: true,
      width: 150,
      ...getColumnSearchProps("templates"),
      key: "6",
    },
    {
      title: "Account",
      dataIndex: "templates",
      sorter: true,
      width: 150,
      ...getColumnSearchProps("templates"),
      key: "7",
    },
    {
      title: "Web URL",
      dataIndex: "templates",
      sorter: true,
      width: 150,
      ...getColumnSearchProps("templates"),
      key: "8",
    },
    {
      title: "Action",
      dataIndex: "",
      key: "9",
      width: 100,
      fixed: "right",
      render: (row) => (
        <>
          <Space>
            <Dropdown overlay={notificationMenu} trigger={["click"]}>
              <span>
                <EllipsisOutlined
                  style={{ fontSize: "20px", cursor: "pointer" }}
                />
              </span>
            </Dropdown>
          </Space>
        </>
      ),
    },
  ];

  const botRows = [
    {
      key: 1,
      botName: "Bot1",
      status: "deployed",
      users: "80",
      interactions: "157",
      templates: "0",
    },
    {
      key: 2,
      botName: "Bot2",
      status: "deployed",
      users: "60",
      interactions: "120",
      templates: "10",
    },
    {
      key: 3,
      botName: "Bot3",
      status: "deployed",
      users: "100",
      interactions: "160",
      templates: "5",
    },
    {
      key: 4,
      botName: "Bot4",
      status: "deployed",
      users: "50",
      interactions: "100",
      templates: "10",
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
    <Row>
      <Col span={24}>
        <Card>
          <UniversalTable
            loading={false}
            columns={usersColumns}
            dataSource={botRows || []}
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

export default UsersList;
