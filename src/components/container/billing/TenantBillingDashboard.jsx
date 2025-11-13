import React, { useState, useEffect } from "react";
import { Tabs, Card, Statistic, Table, Tag, Button, Spin, Alert, DatePicker } from "antd";
import {
  DollarOutlined,
  CreditCardOutlined,
  RiseOutlined,
  FileTextOutlined,
  ReloadOutlined,
  DownloadOutlined,
} from "@ant-design/icons";
import axios from "axios";
import dayjs from "dayjs";

const { TabPane } = Tabs;
const { RangePicker } = DatePicker;

const API_BASE_URL = "https://apiconnect.voxprosolutions.com:8095/api/v1";

const TenantBillingDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [billingSummary, setBillingSummary] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [messageLogs, setMessageLogs] = useState([]);
  const [tenant, setTenant] = useState(null);

  useEffect(() => {
    // Get tenant info from localStorage (stored as separate keys, not JSON object)
    console.log("🔍 Billing Dashboard: Checking localStorage...");

    const userId = localStorage.getItem("userId");
    const tenantId = localStorage.getItem("tenant_id");
    const tenantName = localStorage.getItem("tenant_name");
    const tenantCode = localStorage.getItem("tenant_code");

    console.log("👤 User ID:", userId);
    console.log("🏢 Tenant ID:", tenantId);
    console.log("🏢 Tenant Name:", tenantName);
    console.log("🏢 Tenant Code:", tenantCode);

    if (tenantId) {
      const tenantInfo = {
        id: tenantId,
        company_name: tenantName,
        tenant_code: tenantCode,
        userId: userId
      };
      setTenant(tenantInfo);
      console.log("✅ Tenant ID found:", tenantId);
      fetchBillingData(tenantId);
    } else {
      console.error("❌ No tenant ID found in localStorage!");
      setLoading(false);
    }
  }, []);

  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "X-Super-Admin": "true", // Required for super admin access
      "X-User-Role": "super_admin", // Required for accessing billing APIs
      "X-User-ID": userId, // Required for user context
    };
  };

  const fetchBillingData = async (tenantId) => {
    try {
      setLoading(true);
      console.log("📡 Fetching billing data for tenant:", tenantId);

      const headers = getAuthHeaders();
      console.log("🔑 Auth Headers:", headers);

      // Fetch billing summary
      console.log("📊 Fetching billing summary...");
      const summaryResponse = await axios.get(
        `${API_BASE_URL}/management/tenants/${tenantId}/billing-summary`,
        { headers }
      );
      console.log("✅ Billing summary response:", summaryResponse.data);

      if (summaryResponse.data.success) {
        setBillingSummary(summaryResponse.data.data);
      }

      // Fetch transactions
      console.log("💳 Fetching transactions...");
      const transactionsResponse = await axios.get(
        `${API_BASE_URL}/management/tenants/${tenantId}/transactions?limit=50`,
        { headers }
      );
      console.log("✅ Transactions response:", transactionsResponse.data);

      if (transactionsResponse.data.success) {
        setTransactions(transactionsResponse.data.data);
      }

      // Fetch message logs
      console.log("📝 Fetching message logs...");
      const logsResponse = await axios.get(
        `${API_BASE_URL}/management/tenants/${tenantId}/message-logs?limit=50`,
        { headers }
      );
      console.log("✅ Message logs response:", logsResponse.data);

      if (logsResponse.data.success) {
        setMessageLogs(logsResponse.data.data);
      }

      console.log("🎉 All billing data loaded successfully!");
      console.log("📊 Summary data received:", summaryResponse.data);
      console.log("💳 Transactions received:", transactionsResponse.data.data?.length || 0);
      console.log("📝 Messages received:", logsResponse.data.data?.length || 0);
    } catch (error) {
      console.error("❌ Failed to fetch billing data:", error);
      console.error("Error details:", error.response?.data || error.message);
      console.error("API URL:", `${API_BASE_URL}/management/tenants/${tenantId}/billing-summary`);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    if (tenant?.id) {
      fetchBillingData(tenant.id);
    }
  };

  // Transaction columns
  const transactionColumns = [
    {
      title: "Date",
      dataIndex: "created_at",
      key: "created_at",
      render: (date) => dayjs(date).format("DD MMM YYYY HH:mm"),
      width: 150,
    },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      render: (type) => (
        <Tag color={type === "credit" ? "green" : "red"}>
          {type.toUpperCase()}
        </Tag>
      ),
      width: 100,
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount, record) => (
        <span style={{ color: record.type === "credit" ? "#52c41a" : "#ff4d4f", fontWeight: "bold" }}>
          {record.type === "credit" ? "+" : "-"}₹{amount.toFixed(2)}
        </span>
      ),
      width: 120,
    },
    {
      title: "Balance After",
      dataIndex: "balance_after",
      key: "balance_after",
      render: (balance) => `₹${balance.toFixed(2)}`,
      width: 120,
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "Conversation Type",
      dataIndex: "conversation_type",
      key: "conversation_type",
      render: (type) => type ? <Tag color="purple">{type}</Tag> : "-",
      width: 150,
    },
  ];

  // Message logs columns
  const messageLogColumns = [
    {
      title: "Date",
      dataIndex: "created_at",
      key: "created_at",
      render: (date) => dayjs(date).format("DD MMM YYYY HH:mm"),
      width: 150,
    },
    {
      title: "From",
      dataIndex: "msg_from",
      key: "msg_from",
      width: 150,
    },
    {
      title: "To",
      dataIndex: "msg_to",
      key: "msg_to",
      width: 150,
    },
    {
      title: "Direction",
      dataIndex: "msg_direction",
      key: "msg_direction",
      render: (direction) => (
        <Tag color={direction === "outbound" ? "blue" : "green"}>
          {direction}
        </Tag>
      ),
      width: 100,
    },
    {
      title: "Status",
      dataIndex: "msg_status",
      key: "msg_status",
      render: (status) => (
        <Tag color={status === "sent" ? "success" : "default"}>
          {status || "sent"}
        </Tag>
      ),
      width: 100,
    },
    {
      title: "Cost",
      dataIndex: "cost",
      key: "cost",
      render: (cost, record) =>
        record.is_free ? (
          <Tag color="green">FREE</Tag>
        ) : (
          <span>₹{cost.toFixed(3)}</span>
        ),
      width: 100,
    },
    {
      title: "Conversation Type",
      dataIndex: "conversation_type",
      key: "conversation_type",
      render: (type) => type ? <Tag color="purple">{type}</Tag> : "-",
      width: 150,
    },
  ];

  // Check if tenant exists first
  if (!loading && !tenant?.id) {
    return (
      <div style={{ padding: "24px" }}>
        <Alert
          message="Tenant Information Not Found"
          description={
            <div>
              <p>Please log in to access the billing dashboard.</p>
              <p style={{ marginTop: 8, fontSize: 12, color: "#666" }}>
                If you just logged in, please refresh the page or navigate back to dashboard first.
              </p>
            </div>
          }
          type="warning"
          showIcon
          action={
            <Button
              type="primary"
              onClick={() => window.location.href = "/dashboard"}
            >
              Go to Dashboard
            </Button>
          }
        />
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "100px 0" }}>
        <Spin size="large" />
        <p style={{ marginTop: 16, color: "#666" }}>Loading billing dashboard...</p>
      </div>
    );
  }

  if (!billingSummary) {
    return (
      <div style={{ padding: "24px" }}>
        <Alert
          message="Failed to load billing data"
          description="Please try refreshing the page or check your connection"
          type="error"
          showIcon
          action={
            <Button size="small" type="primary" onClick={handleRefresh}>
              Retry
            </Button>
          }
        />
      </div>
    );
  }

  const { summary, period } = billingSummary;

  return (
    <div style={{ padding: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Billing & Usage</h1>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Tag color="blue">Tenant: {tenant?.company_name || tenant?.id}</Tag>
          <Tag color="green">Transactions: {transactions.length}</Tag>
          <Tag color="purple">Messages: {messageLogs.length}</Tag>
          <Button type="primary" icon={<ReloadOutlined />} onClick={handleRefresh}>
            Refresh
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16, marginBottom: 24 }}>
        <Card>
          <Statistic
            title="Current Balance"
            value={summary.current_balance}
            precision={2}
            prefix="₹"
            valueStyle={{ color: "#52c41a" }}
            suffix={<DollarOutlined />}
          />
        </Card>
        <Card>
          <Statistic
            title="Total Recharges"
            value={summary.total_recharges}
            precision={2}
            prefix="₹"
            valueStyle={{ color: "#1890ff" }}
            suffix={<CreditCardOutlined />}
          />
        </Card>
        <Card>
          <Statistic
            title="Total Usage"
            value={summary.total_deductions}
            precision={2}
            prefix="₹"
            valueStyle={{ color: "#ff4d4f" }}
            suffix={<RiseOutlined />}
          />
        </Card>
        <Card>
          <Statistic
            title="WhatsApp Charges"
            value={summary.whatsapp_charges}
            precision={2}
            prefix="₹"
            valueStyle={{ color: "#722ed1" }}
            suffix={<FileTextOutlined />}
          />
        </Card>
      </div>

      {/* Conversation Breakdown */}
      {summary.conversation_breakdown && (
        <Card title="WhatsApp Conversation Breakdown" style={{ marginBottom: 24 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
            <Statistic
              title="Marketing"
              value={summary.conversation_breakdown.marketing}
              precision={2}
              prefix="₹"
              valueStyle={{ color: "#fa8c16" }}
            />
            <Statistic
              title="Utility"
              value={summary.conversation_breakdown.utility}
              precision={2}
              prefix="₹"
              valueStyle={{ color: "#1890ff" }}
            />
            <Statistic
              title="Authentication"
              value={summary.conversation_breakdown.authentication}
              precision={2}
              prefix="₹"
              valueStyle={{ color: "#52c41a" }}
            />
            <Statistic
              title="Service"
              value={summary.conversation_breakdown.service}
              precision={2}
              prefix="₹"
              valueStyle={{ color: "#722ed1" }}
            />
          </div>
          <div style={{ marginTop: 16, color: "#666", fontSize: 12 }}>
            Period: {period.start_date} to {period.end_date} ({period.days} days)
          </div>
        </Card>
      )}

      {/* Tabs */}
      <Card>
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          <TabPane tab="Overview" key="overview">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div>
                <h3>Billing Summary</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {[
                    { label: "Current Balance", value: summary.current_balance, color: "#52c41a" },
                    { label: "Total Recharges", value: summary.total_recharges },
                    { label: "Total Deductions", value: summary.total_deductions, color: "#ff4d4f" },
                    { label: "WhatsApp Charges", value: summary.whatsapp_charges },
                  ].map((item) => (
                    <div key={item.label} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #f0f0f0" }}>
                      <span style={{ color: "#666" }}>{item.label}:</span>
                      <span style={{ fontWeight: "bold", color: item.color || "#000" }}>
                        ₹{item.value.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ backgroundColor: "#f5f5f5", padding: 16, borderRadius: 8 }}>
                <h3>Usage Period</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#666" }}>Period:</span>
                    <span style={{ fontWeight: 500 }}>{period.days} days</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#666" }}>Start Date:</span>
                    <span style={{ fontWeight: 500 }}>{period.start_date}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#666" }}>End Date:</span>
                    <span style={{ fontWeight: 500 }}>{period.end_date}</span>
                  </div>
                </div>
              </div>
            </div>
          </TabPane>

          <TabPane tab={`Transaction History (${transactions.length})`} key="transactions">
            <div style={{ marginBottom: 16 }}>
              <Button icon={<DownloadOutlined />}>Export</Button>
            </div>
            <Table
              columns={transactionColumns}
              dataSource={transactions}
              rowKey="id"
              pagination={{ pageSize: 20 }}
              scroll={{ x: 1000 }}
            />
          </TabPane>

          <TabPane tab={`Message Logs (${messageLogs.length})`} key="messages">
            <div style={{ marginBottom: 16 }}>
              <Button icon={<DownloadOutlined />}>Export</Button>
            </div>
            <Table
              columns={messageLogColumns}
              dataSource={messageLogs}
              rowKey="id"
              pagination={{ pageSize: 20 }}
              scroll={{ x: 1200 }}
            />
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default TenantBillingDashboard;
