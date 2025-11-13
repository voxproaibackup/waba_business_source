import React, { useState, useEffect } from "react";
import {
  Card,
  Row,
  Col,
  Statistic,
  Table,
  DatePicker,
  Select,
  Button,
  Space,
  Input,
  Tag,
  Typography,
  Tabs,
  Modal,
  message,
  Spin,
} from "antd";
import {
  ReloadOutlined,
  DownloadOutlined,
  SearchOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
  RobotOutlined,
  ThunderboltOutlined,
  PhoneOutlined,
  MessageOutlined,
  KeyOutlined,
} from "@ant-design/icons";
import { Line, Pie, Column } from "@ant-design/plots";
import dayjs from "dayjs";
import axios from "axios";

const { RangePicker } = DatePicker;
const { Option } = Select;
const { Title, Text } = Typography;

const RoutingHubReports = () => {
  const [loading, setLoading] = useState(false);
  const [analytics, setAnalytics] = useState(null);
  const [interactions, setInteractions] = useState([]);
  const [keywords, setKeywords] = useState([]);
  const [recipients, setRecipients] = useState([]);
  const [routingActions, setRoutingActions] = useState([]);
  const [officeHours, setOfficeHours] = useState([]);
  const [trends, setTrends] = useState([]);
  const [failures, setFailures] = useState([]);
  const [botFlowPerformance, setBotFlowPerformance] = useState([]);

  // Filters
  const [dateRange, setDateRange] = useState([
    dayjs().startOf("month"),
    dayjs(),
  ]);
  const [interactionType, setInteractionType] = useState(null);
  const [routingAction, setRoutingAction] = useState(null);
  const [status, setStatus] = useState(null);
  const [officeHoursStatus, setOfficeHoursStatus] = useState(null);
  const [searchText, setSearchText] = useState("");

  // Pagination
  const [page, setPage] = useState(1);
  const [perPage] = useState(50);
  const [total, setTotal] = useState(0);

  const API_BASE_URL = "https://apiconnect.voxprosolutions.com:8095/api";

  // Get auth token
  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  };

  // Fetch all data
  const fetchAllData = async () => {
    setLoading(true);
    try {
      const startDate = dateRange[0].format("YYYY-MM-DD 00:00:00");
      const endDate = dateRange[1].format("YYYY-MM-DD 23:59:59");

      const params = {
        start_date: startDate,
        end_date: endDate,
        interaction_type: interactionType,
        routing_action: routingAction,
        status: status,
        office_hours_status: officeHoursStatus,
      };

      // Fetch analytics
      const analyticsRes = await axios.get(
        `${API_BASE_URL}/v1/reports/routing-hub/analytics`,
        { params, headers: getAuthHeaders() }
      );
      setAnalytics(analyticsRes.data.data);

      // Fetch interactions
      const interactionsRes = await axios.get(
        `${API_BASE_URL}/v1/reports/routing-hub/interactions`,
        { params: { ...params, page, per_page: perPage, recipient_phone: searchText }, headers: getAuthHeaders() }
      );
      setInteractions(interactionsRes.data.data);
      setTotal(interactionsRes.data.pagination?.total || 0);

      // Fetch keywords
      const keywordsRes = await axios.get(
        `${API_BASE_URL}/v1/reports/routing-hub/keywords`,
        { params: { start_date: startDate, end_date: endDate }, headers: getAuthHeaders() }
      );
      setKeywords(keywordsRes.data.data);

      // Fetch recipients
      const recipientsRes = await axios.get(
        `${API_BASE_URL}/v1/reports/routing-hub/recipients`,
        { params: { start_date: startDate, end_date: endDate }, headers: getAuthHeaders() }
      );
      setRecipients(recipientsRes.data.data);

      // Fetch routing actions
      const actionsRes = await axios.get(
        `${API_BASE_URL}/v1/reports/routing-hub/routing-actions`,
        { params: { start_date: startDate, end_date: endDate }, headers: getAuthHeaders() }
      );
      setRoutingActions(actionsRes.data.data);

      // Fetch office hours
      const officeHoursRes = await axios.get(
        `${API_BASE_URL}/v1/reports/routing-hub/office-hours`,
        { params: { start_date: startDate, end_date: endDate }, headers: getAuthHeaders() }
      );
      setOfficeHours(officeHoursRes.data.data);

      // Fetch trends
      const trendsRes = await axios.get(
        `${API_BASE_URL}/v1/reports/routing-hub/trends`,
        { params: { start_date: startDate, end_date: endDate }, headers: getAuthHeaders() }
      );
      setTrends(trendsRes.data.data);

      // Fetch failures
      const failuresRes = await axios.get(
        `${API_BASE_URL}/v1/reports/routing-hub/failures`,
        { params: { start_date: startDate, end_date: endDate }, headers: getAuthHeaders() }
      );
      setFailures(failuresRes.data.data);

      // Fetch bot/flow performance
      const performanceRes = await axios.get(
        `${API_BASE_URL}/v1/reports/routing-hub/bot-flow-performance`,
        { params: { start_date: startDate, end_date: endDate }, headers: getAuthHeaders() }
      );
      setBotFlowPerformance(performanceRes.data.data);

      message.success("Data loaded successfully");
    } catch (error) {
      console.error("Error fetching data:", error);
      message.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, [dateRange, interactionType, routingAction, status, officeHoursStatus, page]);

  // Export to CSV
  const handleExport = async () => {
    try {
      const startDate = dateRange[0].format("YYYY-MM-DD 00:00:00");
      const endDate = dateRange[1].format("YYYY-MM-DD 23:59:59");

      const url = `${API_BASE_URL}/v1/reports/routing-hub/export?start_date=${startDate}&end_date=${endDate}&interaction_type=${interactionType || ""}&routing_action=${routingAction || ""}&status=${status || ""}`;

      const response = await axios.get(url, {
        headers: getAuthHeaders(),
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "text/csv" });
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = `routing_hub_interactions_${dayjs().format("YYYY-MM-DD")}.csv`;
      link.click();

      message.success("Exported successfully");
    } catch (error) {
      console.error("Export error:", error);
      message.error("Failed to export data");
    }
  };

  // Status tag color
  const getStatusColor = (status) => {
    switch (status) {
      case "success":
        return "success";
      case "failed":
        return "error";
      case "pending":
        return "warning";
      default:
        return "default";
    }
  };

  // Interaction type color
  const getInteractionTypeColor = (type) => {
    switch (type) {
      case "keyword":
        return "blue";
      case "office_hours":
        return "orange";
      case "bot_response":
        return "purple";
      case "flow_trigger":
        return "cyan";
      case "fallback":
        return "red";
      default:
        return "default";
    }
  };

  // Routing action color
  const getRoutingActionColor = (action) => {
    switch (action) {
      case "route_to_bot":
        return "purple";
      case "route_to_flow":
        return "cyan";
      case "send_template":
        return "green";
      case "send_message":
        return "blue";
      case "no_match":
        return "red";
      default:
        return "default";
    }
  };

  // Interactions table columns
  const interactionsColumns = [
    {
      title: "Date/Time",
      dataIndex: "interaction_timestamp",
      key: "interaction_timestamp",
      width: 180,
      render: (text) => dayjs(text).format("YYYY-MM-DD HH:mm:ss"),
      sorter: (a, b) => dayjs(a.interaction_timestamp).unix() - dayjs(b.interaction_timestamp).unix(),
    },
    {
      title: "Recipient",
      key: "recipient",
      width: 200,
      render: (_, record) => (
        <div>
          <div><PhoneOutlined /> {record.recipient_phone}</div>
          {record.recipient_name && <Text type="secondary">{record.recipient_name}</Text>}
        </div>
      ),
    },
    {
      title: "Type",
      dataIndex: "interaction_type",
      key: "interaction_type",
      width: 130,
      render: (text) => <Tag color={getInteractionTypeColor(text)}>{text}</Tag>,
    },
    {
      title: "Message Received",
      dataIndex: "message_received",
      key: "message_received",
      ellipsis: true,
      width: 200,
    },
    {
      title: "Keyword",
      dataIndex: "keyword_matched",
      key: "keyword_matched",
      width: 120,
      render: (text) => text ? <Tag color="blue"><KeyOutlined /> {text}</Tag> : "-",
    },
    {
      title: "Routing Action",
      dataIndex: "routing_action",
      key: "routing_action",
      width: 150,
      render: (text) => <Tag color={getRoutingActionColor(text)}>{text}</Tag>,
    },
    {
      title: "Target",
      dataIndex: "routing_target",
      key: "routing_target",
      width: 150,
      ellipsis: true,
    },
    {
      title: "Response",
      dataIndex: "response_sent",
      key: "response_sent",
      ellipsis: true,
      width: 200,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 100,
      render: (text) => <Tag color={getStatusColor(text)}>{text}</Tag>,
    },
    {
      title: "Office Hours",
      dataIndex: "office_hours_status",
      key: "office_hours_status",
      width: 130,
      render: (text) => text ? <Tag color={text === "within_hours" ? "green" : "orange"}>{text}</Tag> : "-",
    },
    {
      title: "Time (ms)",
      dataIndex: "processing_time",
      key: "processing_time",
      width: 100,
      render: (text) => `${text}ms`,
    },
  ];

  // Keywords table columns
  const keywordsColumns = [
    {
      title: "Keyword",
      dataIndex: "keyword_matched",
      key: "keyword_matched",
      render: (text) => <Tag color="blue"><KeyOutlined /> {text}</Tag>,
    },
    {
      title: "Total Triggers",
      dataIndex: "total_triggers",
      key: "total_triggers",
      sorter: (a, b) => a.total_triggers - b.total_triggers,
    },
    {
      title: "Unique Users",
      dataIndex: "unique_users",
      key: "unique_users",
    },
    {
      title: "Successful",
      dataIndex: "successful",
      key: "successful",
      render: (text) => <Text type="success">{text}</Text>,
    },
    {
      title: "Failed",
      dataIndex: "failed",
      key: "failed",
      render: (text) => text > 0 ? <Text type="danger">{text}</Text> : text,
    },
    {
      title: "Routing Action",
      dataIndex: "routing_action",
      key: "routing_action",
      render: (text) => <Tag color={getRoutingActionColor(text)}>{text}</Tag>,
    },
    {
      title: "Target",
      dataIndex: "routing_target",
      key: "routing_target",
    },
    {
      title: "Avg Time",
      dataIndex: "avg_processing_time",
      key: "avg_processing_time",
      render: (text) => `${Math.round(text)}ms`,
    },
  ];

  // Recipients table columns
  const recipientsColumns = [
    {
      title: "Phone Number",
      dataIndex: "recipient_phone",
      key: "recipient_phone",
      render: (text) => <Text strong><PhoneOutlined /> {text}</Text>,
    },
    {
      title: "Name",
      dataIndex: "recipient_name",
      key: "recipient_name",
      render: (text) => text || "-",
    },
    {
      title: "Total Interactions",
      dataIndex: "total_interactions",
      key: "total_interactions",
      sorter: (a, b) => a.total_interactions - b.total_interactions,
    },
    {
      title: "Successful",
      dataIndex: "successful",
      key: "successful",
      render: (text) => <Text type="success">{text}</Text>,
    },
    {
      title: "Failed",
      dataIndex: "failed",
      key: "failed",
      render: (text) => text > 0 ? <Text type="danger">{text}</Text> : text,
    },
    {
      title: "Keywords Used",
      dataIndex: "keywords_used",
      key: "keywords_used",
    },
    {
      title: "First Interaction",
      dataIndex: "first_interaction",
      key: "first_interaction",
      render: (text) => dayjs(text).format("YYYY-MM-DD HH:mm"),
    },
    {
      title: "Last Interaction",
      dataIndex: "last_interaction",
      key: "last_interaction",
      render: (text) => dayjs(text).format("YYYY-MM-DD HH:mm"),
    },
    {
      title: "Avg Response Time",
      dataIndex: "avg_response_time",
      key: "avg_response_time",
      render: (text) => `${Math.round(text)}ms`,
    },
  ];

  // Routing actions table columns
  const routingActionsColumns = [
    {
      title: "Routing Action",
      dataIndex: "routing_action",
      key: "routing_action",
      render: (text) => <Tag color={getRoutingActionColor(text)}>{text}</Tag>,
    },
    {
      title: "Target",
      dataIndex: "routing_target",
      key: "routing_target",
    },
    {
      title: "Total Count",
      dataIndex: "total_count",
      key: "total_count",
      sorter: (a, b) => a.total_count - b.total_count,
    },
    {
      title: "Unique Recipients",
      dataIndex: "unique_recipients",
      key: "unique_recipients",
    },
    {
      title: "Successful",
      dataIndex: "successful",
      key: "successful",
      render: (text) => <Text type="success">{text}</Text>,
    },
    {
      title: "Failed",
      dataIndex: "failed",
      key: "failed",
      render: (text) => text > 0 ? <Text type="danger">{text}</Text> : text,
    },
    {
      title: "Avg Processing Time",
      dataIndex: "avg_processing_time",
      key: "avg_processing_time",
      render: (text) => `${Math.round(text)}ms`,
    },
  ];

  // Failures table columns
  const failuresColumns = [
    {
      title: "Failure Reason",
      dataIndex: "failure_reason",
      key: "failure_reason",
      width: 300,
    },
    {
      title: "Interaction Type",
      dataIndex: "interaction_type",
      key: "interaction_type",
      render: (text) => <Tag color={getInteractionTypeColor(text)}>{text}</Tag>,
    },
    {
      title: "Routing Action",
      dataIndex: "routing_action",
      key: "routing_action",
      render: (text) => <Tag color={getRoutingActionColor(text)}>{text}</Tag>,
    },
    {
      title: "Failure Count",
      dataIndex: "failure_count",
      key: "failure_count",
      sorter: (a, b) => a.failure_count - b.failure_count,
      render: (text) => <Text type="danger" strong>{text}</Text>,
    },
    {
      title: "Affected Recipients",
      dataIndex: "affected_recipients",
      key: "affected_recipients",
    },
  ];

  // Bot/Flow performance columns
  const botFlowColumns = [
    {
      title: "Type",
      key: "type",
      render: (_, record) => record.bot_id > 0 ? <Tag color="purple"><RobotOutlined /> Bot</Tag> : <Tag color="cyan"><ThunderboltOutlined /> Flow</Tag>,
    },
    {
      title: "Target",
      dataIndex: "routing_target",
      key: "routing_target",
    },
    {
      title: "Total Triggers",
      dataIndex: "total_triggers",
      key: "total_triggers",
      sorter: (a, b) => a.total_triggers - b.total_triggers,
    },
    {
      title: "Unique Recipients",
      dataIndex: "unique_recipients",
      key: "unique_recipients",
    },
    {
      title: "Successful",
      dataIndex: "successful",
      key: "successful",
      render: (text) => <Text type="success">{text}</Text>,
    },
    {
      title: "Failed",
      dataIndex: "failed",
      key: "failed",
      render: (text) => text > 0 ? <Text type="danger">{text}</Text> : text,
    },
    {
      title: "Success Rate",
      key: "success_rate",
      render: (_, record) => {
        const rate = (record.successful / record.total_triggers * 100).toFixed(1);
        return <Text type={rate > 90 ? "success" : rate > 70 ? "warning" : "danger"}>{rate}%</Text>;
      },
    },
    {
      title: "Avg Time",
      dataIndex: "avg_processing_time",
      key: "avg_processing_time",
      render: (text) => `${Math.round(text)}ms`,
    },
  ];

  // Trends chart config
  const trendsChartConfig = {
    data: trends,
    xField: "date",
    yField: "total_interactions",
    seriesField: "type",
    xAxis: {
      type: "time",
      tickCount: 10,
    },
    yAxis: {
      label: {
        formatter: (v) => `${v}`,
      },
    },
    smooth: true,
    animation: {
      appear: {
        animation: "path-in",
        duration: 1000,
      },
    },
  };

  // Routing actions pie chart
  const routingActionsPieConfig = {
    data: routingActions.map(item => ({
      type: item.routing_action,
      value: item.total_count,
    })),
    angleField: "value",
    colorField: "type",
    radius: 0.8,
    label: {
      type: "outer",
      content: "{name} ({percentage})",
    },
    interactions: [{ type: "element-active" }],
  };

  // Status distribution pie chart
  const statusPieConfig = {
    data: [
      { type: "Success", value: analytics?.successful_interactions || 0 },
      { type: "Failed", value: analytics?.failed_interactions || 0 },
    ],
    angleField: "value",
    colorField: "type",
    radius: 0.8,
    label: {
      type: "outer",
      content: "{name} ({percentage})",
    },
    color: ["#52c41a", "#ff4d4f"],
  };

  return (
    <div style={{ padding: "24px", background: "#f0f2f5", minHeight: "100vh" }}>
      <Card bordered={false} style={{ marginBottom: 24 }}>
        <Row gutter={16} align="middle">
          <Col flex="auto">
            <Title level={3} style={{ margin: 0 }}>
              <RobotOutlined style={{ marginRight: 8, color: "#1890ff" }} />
              Routing Hub Interaction Reports
            </Title>
            <Text type="secondary">
              Track all routing hub interactions - keywords, office hours, bot responses, and more
            </Text>
          </Col>
          <Col>
            <Space>
              <RangePicker
                value={dateRange}
                onChange={setDateRange}
                format="YYYY-MM-DD"
                style={{ width: 280 }}
              />
              <Button
                type="primary"
                icon={<ReloadOutlined />}
                onClick={fetchAllData}
                loading={loading}
              >
                Refresh
              </Button>
              <Button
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
      <Card bordered={false} style={{ marginBottom: 24 }}>
        <Row gutter={16}>
          <Col span={6}>
            <Select
              style={{ width: "100%" }}
              placeholder="Filter by Interaction Type"
              allowClear
              value={interactionType}
              onChange={setInteractionType}
            >
              <Option value="keyword">Keyword</Option>
              <Option value="office_hours">Office Hours</Option>
              <Option value="bot_response">Bot Response</Option>
              <Option value="flow_trigger">Flow Trigger</Option>
              <Option value="fallback">Fallback</Option>
            </Select>
          </Col>
          <Col span={6}>
            <Select
              style={{ width: "100%" }}
              placeholder="Filter by Routing Action"
              allowClear
              value={routingAction}
              onChange={setRoutingAction}
            >
              <Option value="route_to_bot">Route to Bot</Option>
              <Option value="route_to_flow">Route to Flow</Option>
              <Option value="send_template">Send Template</Option>
              <Option value="send_message">Send Message</Option>
              <Option value="no_match">No Match</Option>
            </Select>
          </Col>
          <Col span={6}>
            <Select
              style={{ width: "100%" }}
              placeholder="Filter by Status"
              allowClear
              value={status}
              onChange={setStatus}
            >
              <Option value="success">Success</Option>
              <Option value="failed">Failed</Option>
              <Option value="pending">Pending</Option>
            </Select>
          </Col>
          <Col span={6}>
            <Select
              style={{ width: "100%" }}
              placeholder="Office Hours Status"
              allowClear
              value={officeHoursStatus}
              onChange={setOfficeHoursStatus}
            >
              <Option value="within_hours">Within Hours</Option>
              <Option value="outside_hours">Outside Hours</Option>
              <Option value="holiday">Holiday</Option>
            </Select>
          </Col>
        </Row>
      </Card>

      {/* Summary Statistics */}
      <Spin spinning={loading}>
        <Row gutter={16} style={{ marginBottom: 24 }}>
          <Col span={6}>
            <Card bordered={false}>
              <Statistic
                title="Total Interactions"
                value={analytics?.total_interactions || 0}
                prefix={<MessageOutlined />}
                valueStyle={{ color: "#1890ff" }}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card bordered={false}>
              <Statistic
                title="Unique Recipients"
                value={analytics?.unique_recipients || 0}
                prefix={<PhoneOutlined />}
                valueStyle={{ color: "#52c41a" }}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card bordered={false}>
              <Statistic
                title="Success Rate"
                value={
                  analytics?.total_interactions > 0
                    ? ((analytics.successful_interactions / analytics.total_interactions) * 100).toFixed(1)
                    : 0
                }
                suffix="%"
                prefix={<CheckCircleOutlined />}
                valueStyle={{ color: "#52c41a" }}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card bordered={false}>
              <Statistic
                title="Avg Processing Time"
                value={Math.round(analytics?.avg_processing_time || 0)}
                suffix="ms"
                prefix={<ClockCircleOutlined />}
                valueStyle={{ color: "#fa8c16" }}
              />
            </Card>
          </Col>
        </Row>

        {/* Second Row Statistics */}
        <Row gutter={16} style={{ marginBottom: 24 }}>
          <Col span={6}>
            <Card bordered={false}>
              <Statistic
                title="Keyword Interactions"
                value={analytics?.keyword_interactions || 0}
                prefix={<KeyOutlined />}
                valueStyle={{ color: "#1890ff" }}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card bordered={false}>
              <Statistic
                title="Bot Responses"
                value={analytics?.bot_responses || 0}
                prefix={<RobotOutlined />}
                valueStyle={{ color: "#722ed1" }}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card bordered={false}>
              <Statistic
                title="Flow Triggers"
                value={analytics?.flow_triggers || 0}
                prefix={<ThunderboltOutlined />}
                valueStyle={{ color: "#13c2c2" }}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card bordered={false}>
              <Statistic
                title="Outside Office Hours"
                value={analytics?.outside_office_hours || 0}
                prefix={<ClockCircleOutlined />}
                valueStyle={{ color: "#fa8c16" }}
              />
            </Card>
          </Col>
        </Row>

        {/* Charts */}
        <Row gutter={16} style={{ marginBottom: 24 }}>
          <Col span={16}>
            <Card title="Daily Interaction Trends" bordered={false}>
              <Line {...trendsChartConfig} height={300} />
            </Card>
          </Col>
          <Col span={8}>
            <Card title="Routing Actions Distribution" bordered={false}>
              <Pie {...routingActionsPieConfig} height={300} />
            </Card>
          </Col>
        </Row>

        {/* Detailed Tables */}
        <Card bordered={false}>
          <Tabs defaultActiveKey="1">
            <Tabs.TabPane tab={`All Interactions (${total})`} key="1">
              <Input
                placeholder="Search by recipient phone..."
                prefix={<SearchOutlined />}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                onPressEnter={fetchAllData}
                style={{ width: 300, marginBottom: 16 }}
              />
              <Table
                columns={interactionsColumns}
                dataSource={interactions}
                rowKey="id"
                scroll={{ x: 1800 }}
                pagination={{
                  current: page,
                  pageSize: perPage,
                  total: total,
                  onChange: setPage,
                  showSizeChanger: false,
                  showTotal: (total) => `Total ${total} interactions`,
                }}
              />
            </Tabs.TabPane>

            <Tabs.TabPane tab={`Keywords (${keywords.length})`} key="2">
              <Table
                columns={keywordsColumns}
                dataSource={keywords}
                rowKey={(record, index) => `${record.keyword_matched}-${index}`}
                pagination={{ pageSize: 20 }}
              />
            </Tabs.TabPane>

            <Tabs.TabPane tab={`Recipients (${recipients.length})`} key="3">
              <Table
                columns={recipientsColumns}
                dataSource={recipients}
                rowKey="recipient_phone"
                pagination={{ pageSize: 20 }}
              />
            </Tabs.TabPane>

            <Tabs.TabPane tab={`Routing Actions (${routingActions.length})`} key="4">
              <Table
                columns={routingActionsColumns}
                dataSource={routingActions}
                rowKey={(record, index) => `${record.routing_action}-${index}`}
                pagination={{ pageSize: 20 }}
              />
            </Tabs.TabPane>

            <Tabs.TabPane tab={`Failures (${failures.length})`} key="5">
              <Table
                columns={failuresColumns}
                dataSource={failures}
                rowKey={(record, index) => `failure-${index}`}
                pagination={{ pageSize: 20 }}
              />
            </Tabs.TabPane>

            <Tabs.TabPane tab={`Bot/Flow Performance (${botFlowPerformance.length})`} key="6">
              <Table
                columns={botFlowColumns}
                dataSource={botFlowPerformance}
                rowKey={(record, index) => `perf-${index}`}
                pagination={{ pageSize: 20 }}
              />
            </Tabs.TabPane>
          </Tabs>
        </Card>
      </Spin>
    </div>
  );
};

export default RoutingHubReports;
