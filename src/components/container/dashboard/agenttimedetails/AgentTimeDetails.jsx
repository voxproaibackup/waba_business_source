import React from "react";
import { useState, useEffect } from "react";
import { useColumnSearch } from "../../../common/customTable/CustomPaginationTable";
import { pagination } from "../../../common/customTable/helper";
import UniversalTable from "../../../common/customTable/GlobalTable";
import { Row, Col, Space, Card, Dropdown } from "antd";
import { EllipsisOutlined } from "@ant-design/icons";

const AgentTimeDetails = ({ notificationMenu }) => {
  const { getColumnSearchProps } = useColumnSearch();
  const [tableParams, setTableParams] = useState({
    pagination,
  });
  const [total, setTotal] = useState("0");
  const agentColumns = [
    {
      title: "AgentName",
      dataIndex: "agent_name",
      width: 200,
      sorter: true,
      fixed: "left",
      key: "1",
    },
    {
      title: "Status",
      dataIndex: "status",
      sorter: true,
      width: 150,
      ...getColumnSearchProps("status"),
      key: "2",
    },
    {
      title: "Login Hours",
      dataIndex: "login_hrs",
      sorter: true,
      width: 150,
      ...getColumnSearchProps("login_hrs"),
      key: "3",
    },
  ];

  const agentRows = [
    {
      key: 1,
      agent_name: "agent1@gmail.com",
      status: "online",
      login_hrs: "03-03-2025 10:20:33",
    },
    {
      key: 2,
      agent_name: "agent2@gmail.com",
      status: "online",
      login_hrs: "03-03-2025 10:20:33",
    },
    {
      key: 3,
      agent_name: "agent3@gmail.com",
      status: "offline",
      login_hrs: "03-03-2025 10:20:33",
    },
    {
      key: 4,
      agent_name: "agent4@gmail.com",
      status: "online",
      login_hrs: "03-03-2025 10:20:33",
    },
    {
      key: 5,
      agent_name: "agent5@gmail.com",
      status: "online",
      login_hrs: "03-03-2025 10:20:33",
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
            columns={agentColumns}
            dataSource={agentRows || []}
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

export default AgentTimeDetails;
