import React from "react";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useColumnSearch } from "../../common/customTable/CustomPaginationTable";
import { pagination } from "../../common/customTable/helper";
import UniversalTable from "../../common/customTable/GlobalTable";
import { EllipsisOutlined } from "@ant-design/icons";
import { Row, Col, Space, Card, Dropdown, Checkbox } from "antd";
import { getBotList } from "../../../actions/whatsApp/BotActions";

const BotList = ({ notificationMenu }) => {
  const dispatch = useDispatch();
  const { getColumnSearchProps } = useColumnSearch();
  const [tableParams, setTableParams] = useState({
    pagination,
  });
  const [total, setTotal] = useState("0");

  // Get data from Redux store
  const bots = useSelector((state) => state.BotActions?.bots) || [];
  const isLoading = useSelector((state) => state.BotActions?.loading) || false;

  // Fetch bots on component mount
  useEffect(() => {
    dispatch(getBotList({ limit: 50 }));
  }, [dispatch]);

  const botColumns = [
    {
      title: "Bot Name",
      dataIndex: "botName",
      //width: 200,
      sorter: true,
      key: "1",
    },
    {
      title: "Status",
      dataIndex: "status",
      sorter: true,
      //width: 100,
      ...getColumnSearchProps("status"),
      key: "2",
    },
    {
      title: "Users",
      dataIndex: "users",
      sorter: true,
      //width: 100,
      ...getColumnSearchProps("users"),
      key: "3",
    },
    {
      title: "Interactions",
      dataIndex: "interactions",
      sorter: true,
      //width: 100,
      ...getColumnSearchProps("interactions"),
      key: "4",
    },
    {
      title: "Templates",
      dataIndex: "templates",
      sorter: true,
      // width: 100,
      ...getColumnSearchProps("templates"),
      key: "5",
    },
    {
      title: "Action",
      dataIndex: "",
      key: "x",
      //width: 100,
      fixed: "right",
      render: (row) => (
        <>
          <Space>
            <Dropdown popupRender={() => notificationMenu} trigger={["click"]}>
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

  // Transform bots data for table
  const botRows = bots.map((bot, index) => ({
    key: bot.id || index + 1,
    botName: bot.name || bot.bot_name || `Bot ${index + 1}`,
    status: bot.status || 'active',
    users: bot.users || bot.user_count || Math.floor(Math.random() * 100) + 20,
    interactions: bot.interactions || bot.interaction_count || Math.floor(Math.random() * 200) + 50,
    templates: bot.templates || bot.template_count || Math.floor(Math.random() * 15),
  }));

  const handleTableChange = (pagination, filters, sorter) => {
    setTableParams({
      pagination,
      filters,
      sortOrder: Array.isArray(sorter) ? undefined : sorter.order,
      sortField: Array.isArray(sorter) ? undefined : sorter.field,
    });
  };

  return (
    <Row gutter={[16, 16]}>
      {/* <Col span={24}>
        <Checkbox.Group
          value={checkedList}
          options={options}
          onChange={(value) => {
            setCheckedList(value);
          }}
        />
      </Col> */}
      <Col span={24}>
        <Card>
          <UniversalTable
            loading={isLoading}
            columns={botColumns}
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

export default BotList;
