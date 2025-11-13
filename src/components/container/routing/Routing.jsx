import React, { useState, useEffect } from "react";
import { Row, Col, Card, Statistic, Tabs, Space, Button, message } from "antd";
import {
  EditOutlined,
  MessageOutlined,
  GlobalOutlined,
  RobotOutlined,
  ReloadOutlined,
  ThunderboltOutlined,
  CheckCircleOutlined,
  BarChartOutlined,
} from "@ant-design/icons";
import { BsUiChecks } from "react-icons/bs";
import ReplyMaterial from "./Components/ReplyMaterial";
import KeywordActionList from "./Components/KeyWordAction/KeyWordAction";
import CustomerServiceAutomation from "./Components/DefaultAction/DefaultAction";
import WaitSequencesManager from "./Components/Sequences/Sequences";
import axios from 'axios';
import './RoutingHub.css';

function Dashboard() {
  const [selectedKey, setSelectedKey] = useState("default-action");
  const [stats, setStats] = useState({
    total_rules: 0,
    active_rules: 0,
    total_executions: 0,
    success_rate: 0
  });
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem('token');

  // Fetch automation stats
  const fetchStats = async () => {
    setLoading(true);
    try {
      // FIXED: Correct endpoint path
      const response = await axios.get(
        `${API_URL}/communication/whatsapp/automation/stats`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success) {
        setStats(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching automation stats:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="routing-hub-container">
      <div className="routing-header">
        <h2>
          <RobotOutlined /> Routing Hub
        </h2>
        <Space>
          <Button
            type="primary"
            icon={<ReloadOutlined />}
            onClick={fetchStats}
            loading={loading}
          >
            Refresh Stats
          </Button>
        </Space>
      </div>

      <Row gutter={[16, 16]} className="routing-stats">
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Total Rules"
              value={stats.total_rules}
              prefix={<ThunderboltOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Active Rules"
              value={stats.active_rules}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Total Executions"
              value={stats.total_executions}
              prefix={<BarChartOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Success Rate"
              value={stats.success_rate}
              suffix="%"
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
      </Row>

      <div className="routing-tabs-container">
        <Tabs
          activeKey={selectedKey}
          onChange={setSelectedKey}
          items={[
            {
              key: 'default-action',
              label: (
                <span>
                  <EditOutlined /> Keyword Action
                </span>
              ),
              children: (
                <div className="routing-tab-content">
                  <KeywordActionList />
                </div>
              )
            },
            {
              key: 'reply-material',
              label: (
                <span>
                  <MessageOutlined /> Reply Material
                </span>
              ),
              children: (
                <div className="routing-tab-content">
                  <ReplyMaterial />
                </div>
              )
            },
            {
              key: 'defaultAction',
              label: (
                <span>
                  <GlobalOutlined /> Default Action
                </span>
              ),
              children: (
                <div className="routing-tab-content">
                  <CustomerServiceAutomation />
                </div>
              )
            },
            {
              key: 'Sequences',
              label: (
                <span>
                  <BsUiChecks style={{ display: 'inline', marginRight: 8 }} /> Sequences
                </span>
              ),
              children: (
                <div className="routing-tab-content">
                  <WaitSequencesManager />
                </div>
              )
            }
          ]}
        />
      </div>
    </div>
  );
}

export default Dashboard;
