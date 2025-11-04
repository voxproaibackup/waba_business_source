import React, { useState, useEffect } from "react";
import {
  Card,
  Row,
  Col,
  Typography,
  DatePicker,
  Select,
  Button,
  Table,
  Statistic,
  Space,
  Tabs,
  Input,
  Tag,
  Spin,
  message,
  Empty,
  Divider,
} from "antd";
import {
  DownloadOutlined,
  ReloadOutlined,
  SearchOutlined,
  BarChartOutlined,
  UserOutlined,
  MessageOutlined,
  RobotOutlined,
} from "@ant-design/icons";
import { Line, Column, Pie } from "@ant-design/plots";
import axios from "axios";
import dayjs from "dayjs";

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;

const FlowReports = () => {
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState([
    dayjs().startOf("month"),
    dayjs(),
  ]);
  const [selectedFlow, setSelectedFlow] = useState(null);
  const [selectedSource, setSelectedSource] = useState(null);
  const [searchText, setSearchText] = useState("");

  // Data states
  const [analytics, setAnalytics] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [recipients, setRecipients] = useState([]);
  const [botActions, setBotActions] = useState([]);
  const [flowsList, setFlowsList] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, perPage: 20 });

  const API_BASE_URL = import.meta.env.VITE_API_URL || "https://apiconnect.voxprosolutions.com:8095/api/v1";

  // Fetch flows list
  useEffect(() => {
    fetchFlowsList();
  }, []);

  // Fetch analytics when filters change
  useEffect(() => {
    if (dateRange) {
      fetchAnalytics();
    }
  }, [dateRange, selectedFlow, selectedSource]);

  const fetchFlowsList = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/reports/flows/list`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (response.data.success) {
        setFlowsList(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching flows list:", error);
    }
  };

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const params = {
        start_date: dateRange[0].format("YYYY-MM-DD"),
        end_date: dateRange[1].format("YYYY-MM-DD 23:59:59"),
        ...(selectedFlow && { flow_id: selectedFlow }),
        ...(selectedSource && { source: selectedSource }),
      };

      const response = await axios.get(`${API_BASE_URL}/reports/flows/analytics`, {
        params,
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      if (response.data.success) {
        setAnalytics(response.data.data);
      }
    } catch (error) {
      message.error("Failed to fetch analytics");
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSubmissions = async (page = 1) => {
    setLoading(true);
    try {
      const params = {
        page,
        per_page: pagination.perPage,
        start_date: dateRange[0].format("YYYY-MM-DD"),
        end_date: dateRange[1].format("YYYY-MM-DD 23:59:59"),
        ...(selectedFlow && { flow_id: selectedFlow }),
        ...(selectedSource && { source: selectedSource }),
        ...(searchText && { search: searchText }),
      };

      const response = await axios.get(`${API_BASE_URL}/reports/flows/submissions`, {
        params,
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      if (response.data.success) {
        setSubmissions(response.data.data);
        setPagination(response.data.pagination);
      }
    } catch (error) {
      message.error("Failed to fetch submissions");
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecipients = async () => {
    setLoading(true);
    try {
      const params = {
        start_date: dateRange[0].format("YYYY-MM-DD"),
        end_date: dateRange[1].format("YYYY-MM-DD 23:59:59"),
      };

      const response = await axios.get(`${API_BASE_URL}/reports/flows/recipients`, {
        params,
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      if (response.data.success) {
        setRecipients(response.data.data);
      }
    } catch (error) {
      message.error("Failed to fetch recipients");
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBotActions = async () => {
    setLoading(true);
    try {
      const params = {
        start_date: dateRange[0].format("YYYY-MM-DD"),
        end_date: dateRange[1].format("YYYY-MM-DD 23:59:59"),
        ...(selectedFlow && { flow_id: selectedFlow }),
      };

      const response = await axios.get(`${API_BASE_URL}/reports/flows/bot-actions`, {
        params,
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      if (response.data.success) {
        setBotActions(response.data.data);
      }
    } catch (error) {
      message.error("Failed to fetch bot actions");
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      const params = {
        start_date: dateRange[0].format("YYYY-MM-DD"),
        end_date: dateRange[1].format("YYYY-MM-DD 23:59:59"),
        ...(selectedFlow && { flow_id: selectedFlow }),
      };

      const response = await axios.get(`${API_BASE_URL}/reports/flows/export`, {
        params,
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `flow_report_${dayjs().format("YYYY-MM-DD")}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();

      message.success("Report exported successfully");
    } catch (error) {
      message.error("Failed to export report");
      console.error("Error:", error);
    }
  };

  const submissionsColumns = [
    {
      title: "Date & Time",
      dataIndex: "submitted_at",
      key: "submitted_at",
      render: (text) => dayjs(text).format("MMM DD, YYYY HH:mm"),
      width: 150,
    },
    {
      title: "Flow Name",
      dataIndex: "flow_name",
      key: "flow_name",
    },
    {
      title: "Source",
      dataIndex: "source",
      key: "source",
      render: (source) => (
        <Tag color={source === "flow" ? "blue" : "green"}>
          {source === "flow" ? "Flow" : "Routing Hub"}
        </Tag>
      ),
    },
    {
      title: "Recipient Phone",
      dataIndex: "recipient_phone",
      key: "recipient_phone",
    },
    {
      title: "Recipient Name",
      dataIndex: "recipient_name",
      key: "recipient_name",
      render: (text) => text || "N/A",
    },
    {
      title: "Screen",
      dataIndex: "screen_name",
      key: "screen_name",
      render: (text) => text || "N/A",
    },
    {
      title: "Action",
      dataIndex: "action_taken",
      key: "action_taken",
      render: (text) => text || "N/A",
    },
    {
      title: "Form Data",
      dataIndex: "form_data",
      key: "form_data",
      render: (data) => (
        <Button
          size="small"
          type="link"
          onClick={() => {
            message.info({
              content: <pre>{JSON.stringify(data, null, 2)}</pre>,
              duration: 5,
            });
          }}
        >
          View Data
        </Button>
      ),
    },
  ];

  const recipientsColumns = [
    {
      title: "Phone Number",
      dataIndex: "recipient_phone",
      key: "recipient_phone",
    },
    {
      title: "Name",
      dataIndex: "recipient_name",
      key: "recipient_name",
    },
    {
      title: "Total Submissions",
      dataIndex: "total_submissions",
      key: "total_submissions",
      sorter: (a, b) => a.total_submissions - b.total_submissions,
    },
    {
      title: "Flows Completed",
      dataIndex: "flows_completed",
      key: "flows_completed",
    },
    {
      title: "From Flow",
      dataIndex: "flow_submissions",
      key: "flow_submissions",
    },
    {
      title: "From Routing",
      dataIndex: "routing_submissions",
      key: "routing_submissions",
    },
    {
      title: "First Submission",
      dataIndex: "first_submission",
      key: "first_submission",
      render: (text) => dayjs(text).format("MMM DD, YYYY"),
    },
    {
      title: "Last Submission",
      dataIndex: "last_submission",
      key: "last_submission",
      render: (text) => dayjs(text).format("MMM DD, YYYY"),
    },
  ];

  const botActionsColumns = [
    {
      title: "Date & Time",
      dataIndex: "submitted_at",
      key: "submitted_at",
      render: (text) => dayjs(text).format("MMM DD, YYYY HH:mm"),
    },
    {
      title: "Flow Name",
      dataIndex: "flow_name",
      key: "flow_name",
    },
    {
      title: "Bot Name",
      dataIndex: "bot_name",
      key: "bot_name",
      render: (text) => text || "N/A",
    },
    {
      title: "Recipient",
      dataIndex: "recipient_phone",
      key: "recipient_phone",
    },
    {
      title: "Action",
      dataIndex: "action_taken",
      key: "action_taken",
    },
    {
      title: "Source",
      dataIndex: "source",
      key: "source",
      render: (source) => (
        <Tag color={source === "flow" ? "blue" : "green"}>
          {source === "flow" ? "Flow" : "Routing Hub"}
        </Tag>
      ),
    },
    {
      title: "Context",
      dataIndex: "routing_context",
      key: "routing_context",
      render: (context) => (
        context ? (
          <Button
            size="small"
            type="link"
            onClick={() => {
              message.info({
                content: <pre>{JSON.stringify(context, null, 2)}</pre>,
                duration: 5,
              });
            }}
          >
            View
          </Button>
        ) : "N/A"
      ),
    },
  ];

  const dailyTrendsConfig = analytics?.daily_trends ? {
    data: analytics.daily_trends,
    xField: "date",
    yField: "total",
    seriesField: "type",
    isStack: true,
    smooth: true,
    color: ["#1890ff", "#52c41a"],
    legend: { position: "top" },
  } : null;

  const sourceDistributionConfig = analytics?.source_distribution ? {
    data: analytics.source_distribution,
    angleField: "count",
    colorField: "source",
    radius: 0.8,
    label: {
      type: "outer",
      content: "{name} {percentage}",
    },
    interactions: [{ type: "element-active" }],
  } : null;

  return (
    <div style={{ padding: "24px", backgroundColor: "#f0f2f5", minHeight: "100vh" }}>
      {/* Header */}
      <Card className="mb-4" bordered={false}>
        <Row justify="space-between" align="middle">
          <Col>
            <Title level={3} style={{ margin: 0 }}>
              <BarChartOutlined className="mr-2" />
              WhatsApp Flow Reports
            </Title>
            <Text type="secondary">
              Comprehensive analytics for Flows and Routing Hub
            </Text>
          </Col>
          <Col>
            <Space>
              <Button
                icon={<ReloadOutlined />}
                onClick={() => {
                  fetchAnalytics();
                  message.success("Data refreshed");
                }}
              >
                Refresh
              </Button>
              <Button
                type="primary"
                icon={<DownloadOutlined />}
                onClick={handleExport}
              >
                Export CSV
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* Filters */}
      <Card className="mb-4" bordered={false}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={8}>
            <div>
              <Text strong>Date Range</Text>
              <RangePicker
                value={dateRange}
                onChange={setDateRange}
                style={{ width: "100%", marginTop: 8 }}
                format="YYYY-MM-DD"
              />
            </div>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <div>
              <Text strong>Select Flow</Text>
              <Select
                placeholder="All Flows"
                allowClear
                value={selectedFlow}
                onChange={setSelectedFlow}
                style={{ width: "100%", marginTop: 8 }}
              >
                {flowsList.map((flow) => (
                  <Option key={flow.id} value={flow.id}>
                    {flow.flow_name}
                  </Option>
                ))}
              </Select>
            </div>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <div>
              <Text strong>Source</Text>
              <Select
                placeholder="All Sources"
                allowClear
                value={selectedSource}
                onChange={setSelectedSource}
                style={{ width: "100%", marginTop: 8 }}
              >
                <Option value="flow">Flow</Option>
                <Option value="routing_hub">Routing Hub</Option>
              </Select>
            </div>
          </Col>
        </Row>
      </Card>

      {/* Summary Statistics */}
      {analytics && (
        <Row gutter={[16, 16]} className="mb-4">
          <Col xs={24} sm={12} md={6}>
            <Card bordered={false}>
              <Statistic
                title="Total Submissions"
                value={analytics.summary.total_submissions}
                prefix={<MessageOutlined />}
                valueStyle={{ color: "#3f8600" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card bordered={false}>
              <Statistic
                title="Unique Recipients"
                value={analytics.summary.unique_recipients}
                prefix={<UserOutlined />}
                valueStyle={{ color: "#1890ff" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card bordered={false}>
              <Statistic
                title="From Flows"
                value={analytics.summary.flow_submissions}
                prefix={<RobotOutlined />}
                valueStyle={{ color: "#722ed1" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card bordered={false}>
              <Statistic
                title="From Routing Hub"
                value={analytics.summary.routing_submissions}
                prefix={<RobotOutlined />}
                valueStyle={{ color: "#52c41a" }}
              />
            </Card>
          </Col>
        </Row>
      )}

      {/* Charts */}
      {analytics && (
        <Row gutter={[16, 16]} className="mb-4">
          <Col xs={24} lg={16}>
            <Card title="Daily Trends" bordered={false}>
              {dailyTrendsConfig ? (
                <Line {...dailyTrendsConfig} height={300} />
              ) : (
                <Empty description="No data available" />
              )}
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card title="Source Distribution" bordered={false}>
              {sourceDistributionConfig ? (
                <Pie {...sourceDistributionConfig} height={300} />
              ) : (
                <Empty description="No data available" />
              )}
            </Card>
          </Col>
        </Row>
      )}

      {/* Detailed Tables */}
      <Tabs
        defaultActiveKey="1"
        items={[
          {
            key: "1",
            label: (
              <span>
                <MessageOutlined /> Submissions
              </span>
            ),
            children: (
              <Card bordered={false}>
                <Space className="mb-3">
                  <Input
                    placeholder="Search by phone or name"
                    prefix={<SearchOutlined />}
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    onPressEnter={() => fetchSubmissions()}
                    style={{ width: 250 }}
                  />
                  <Button type="primary" onClick={() => fetchSubmissions()}>
                    Search
                  </Button>
                </Space>
                <Table
                  columns={submissionsColumns}
                  dataSource={submissions}
                  loading={loading}
                  rowKey="id"
                  pagination={{
                    current: pagination.page,
                    pageSize: pagination.per_page,
                    total: pagination.total,
                    onChange: (page) => fetchSubmissions(page),
                  }}
                  scroll={{ x: 1200 }}
                />
              </Card>
            ),
          },
          {
            key: "2",
            label: (
              <span>
                <UserOutlined /> Recipients
              </span>
            ),
            children: (
              <Card bordered={false}>
                <Button
                  type="primary"
                  onClick={fetchRecipients}
                  className="mb-3"
                >
                  Load Recipients
                </Button>
                <Table
                  columns={recipientsColumns}
                  dataSource={recipients}
                  loading={loading}
                  rowKey="recipient_phone"
                  scroll={{ x: 1000 }}
                />
              </Card>
            ),
          },
          {
            key: "3",
            label: (
              <span>
                <RobotOutlined /> Bot & Template Actions
              </span>
            ),
            children: (
              <Card bordered={false}>
                <Button
                  type="primary"
                  onClick={fetchBotActions}
                  className="mb-3"
                >
                  Load Actions
                </Button>
                <Table
                  columns={botActionsColumns}
                  dataSource={botActions}
                  loading={loading}
                  rowKey="id"
                  scroll={{ x: 1200 }}
                />
              </Card>
            ),
          },
          {
            key: "4",
            label: "Flow Breakdown",
            children: (
              <Card bordered={false}>
                {analytics?.flow_breakdown ? (
                  <Table
                    columns={[
                      { title: "Flow Name", dataIndex: "flow_name", key: "flow_name" },
                      {
                        title: "Total Submissions",
                        dataIndex: "submissions",
                        key: "submissions",
                        sorter: (a, b) => a.submissions - b.submissions,
                      },
                      {
                        title: "Unique Recipients",
                        dataIndex: "unique_recipients",
                        key: "unique_recipients",
                      },
                      {
                        title: "From Flow",
                        dataIndex: "from_flow",
                        key: "from_flow",
                      },
                      {
                        title: "From Routing",
                        dataIndex: "from_routing",
                        key: "from_routing",
                      },
                    ]}
                    dataSource={analytics.flow_breakdown}
                    rowKey="flow_id"
                    pagination={false}
                  />
                ) : (
                  <Empty description="No data available" />
                )}
              </Card>
            ),
          },
        ]}
      />
    </div>
  );
};

export default FlowReports;
