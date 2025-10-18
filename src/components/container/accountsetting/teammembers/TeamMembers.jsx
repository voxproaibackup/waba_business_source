import React from "react";
import { useState, useEffect } from "react";
import { useColumnSearch } from "../../../common/customTable/CustomPaginationTable";
import { pagination } from "../../../common/customTable/helper";
import UniversalTable from "../../../common/customTable/GlobalTable";
import { EllipsisOutlined, LockFilled } from "@ant-design/icons";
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
} from "antd";
import {
  StyledInput,
  StyledButton,
  StyledSelect,
} from "../../../common/styles/GlobalStyles";
import { FaPlus } from "react-icons/fa";

const TeamMembers = () => {
  const { getColumnSearchProps } = useColumnSearch();
  const [tableParams, setTableParams] = useState({
    pagination,
  });
  const [total, setTotal] = useState("0");
  const [open, setOpen] = useState(false);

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
        <LockFilled style={{ marginRight: 8 }} />
        <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
          Reset Password
        </Typography.Text>
      </Menu.Item>
    </Menu>
  );

  const teamColumns = [
    {
      title: "Name",
      dataIndex: "name",
      width: 100,
      sorter: true,
      key: "1",
    },
    {
      title: "Email",
      dataIndex: "email",
      sorter: true,
      width: 100,
      ...getColumnSearchProps("email"),
      key: "2",
    },
    {
      title: "Role",
      dataIndex: "role",
      sorter: true,
      width: 100,
      ...getColumnSearchProps("role"),
      key: "3",
    },
    {
      title: "Bot Name",
      dataIndex: "bot_name",
      sorter: true,
      width: 100,
      ...getColumnSearchProps("bot_name"),
      key: "4",
    },
    {
      title: "Created at",
      dataIndex: "created_at",
      sorter: true,
      width: 100,
      ...getColumnSearchProps("created_at"),
      key: "5",
    },
    {
      title: "Last login",
      dataIndex: "last_login",
      sorter: true,
      width: 100,
      ...getColumnSearchProps("last_login"),
      key: "6",
    },
    {
      title: "Action",
      dataIndex: "",
      key: "x",
      width: 100,
      fixed: "right",
      render: (row) => (
        <>
          <Space>
            <Dropdown overlay={notificationMenu} trigger={["click"]}>
              <EllipsisOutlined
                onClick={() => {
                  navigate(`/edittemplate/${row?.id}`);
                }}
                style={{
                  fontSize: "20px",
                  color: "#1864ab",
                  cursor: "pointer",
                }}
              />
            </Dropdown>
          </Space>
        </>
      ),
    },
  ];

  const teamRows = [
    {
      key: 1,
      name: "Ananta Yoga",
      email: "ananthayoga@gmail.com",
      role: "Owner",
      bot_name: "Bot1",
      created_at: "04/01/2025",
      last_login: "04/01/2025",
    },
    {
      key: 2,
      name: "Sneha",
      email: "sneha@gmail.com",
      role: "Agent",
      bot_name: "Bot2",
      created_at: "04/01/2025",
      last_login: "04/01/2025",
    },
    {
      key: 3,
      name: "Kalpana",
      email: "kalpana@gmail.com",
      role: "Agent",
      bot_name: "Bot3",
      created_at: "04/01/2025",
      last_login: "04/01/2025",
    },
    {
      key: 4,
      name: "Yashoda",
      email: "yashoda@gmail.com",
      role: "Agent",
      bot_name: "Bot4",
      created_at: "04/01/2025",
      last_login: "04/01/2025",
    },
    {
      key: 4,
      name: "Shashank",
      email: "shashank@gmail.com",
      role: "Owner",
      bot_name: "Shashank",
      created_at: "04/01/2025",
      last_login: "04/01/2025",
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

  const onClose = () => {
    setOpen(false);
  };

  const onTeamCreate = (values) => {
    console.log(values, "this is for adding team member");
  };

  return (
    <>
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <div>
            <Typography.Title level={4}>Manage Teams</Typography.Title>
            <Typography.Paragraph>
              Manage your teams across the bots in one place. Below are the key
              points to remember:
            </Typography.Paragraph>
            <ul>
              <li>
                <strong>Removing Team Members:</strong> You can remove team
                members from here to manage licenses.
              </li>
              <li>
                <strong>Adding Team Members:</strong> Adding new team members
                can only be done in the <strong>Teams</strong> section within
                the bot.
              </li>
            </ul>

            <Typography.Title level={5}>
              Role-Based License Information:
            </Typography.Title>
            <ul>
              <li>
                <strong>Executive & Bot Builders:</strong> These roles{" "}
                <strong>do not</strong> consume any licenses.
              </li>
              <li>
                <strong>Supervisors:</strong> Can be added to multiple bots.
              </li>
              <li>
                <strong>Agents:</strong> Can only be assigned to one bot at a
                time.
              </li>
            </ul>

            <Typography.Title level={5}>License Usage:</Typography.Title>
            <p>
              <strong>Total Licenses Available:</strong> 5
            </p>
            <p>
              <strong>Licenses Used:</strong> 4
            </p>
            <p>
              <strong>Licenses Remaining:</strong> 1
            </p>
            <Button type="link">Add More Licenses</Button>
          </div>
        </Col>
        <Col
          span={24}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <StyledButton
            icon={<FaPlus />}
            style={{
              width: "30%",
              borderRadius: "10px",
            }}
            onClick={() => setOpen(true)}
          >
            Add a Team Member
          </StyledButton>
        </Col>
        <Col span={24}>
          <UniversalTable
            loading={false}
            columns={teamColumns}
            dataSource={teamRows || []}
            pagination={{
              ...tableParams?.pagination,
              total: total,
            }}
            onTableChange={handleTableChange}
            name={""}
          />
        </Col>
      </Row>
      <AntdModal
        open={open}
        onCancel={onClose}
        footer={null}
        width={400}
        styles={{ body: { padding: "20px", borderRadius: "8px" } }}
      >
        <Row justify="space-between" align="middle" gutter={[16, 16]}>
          <Col>
            <Typography.Title level={4} style={{ fontWeight: "bold" }}>
              Choose the Bot
            </Typography.Title>
          </Col>
          <Col>
            <Typography.Text>
              Please Select the Bot name to add team member to that bot
            </Typography.Text>
          </Col>
          <Col>
            <Typography.Text>
              <span style={{ fontWeight: "bold" }}>Note:</span> Upon choosing
              the bot you will be taken to the team section of the respective
              bot to add team member.
            </Typography.Text>
          </Col>
        </Row>
        <Form onFinish={onTeamCreate} style={{ marginTop: 20 }}>
          <Form.Item name="bot_name">
            <StyledSelect placeholder="Select...*"></StyledSelect>
          </Form.Item>
          <div
            style={{
              marginTop: 5,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-evenly",
            }}
          >
            <Form.Item>
              <StyledButton
                style={{
                  backgroundColor: "#f1f3f5",
                  color: "#000",
                  width: "100%",
                }}
                onClick={onClose}
              >
                Cancel
              </StyledButton>
            </Form.Item>
            <Form.Item>
              <StyledButton
                style={{ width: "100%" }}
                icon={<FaPlus />}
                htmlType="submit"
              >
                Confirm
              </StyledButton>
            </Form.Item>
          </div>
        </Form>
      </AntdModal>
    </>
  );
};

export default TeamMembers;
