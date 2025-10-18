import React, { useState } from "react";
import { Card, Typography, Tabs, Row, Col } from "antd";
import {
  RobotOutlined,
  BarChartOutlined,
  BranchesOutlined,
  DashboardOutlined,
} from "@ant-design/icons";
import styled from "styled-components";
import ProfessionalBotDashboard from "./ProfessionalBotDashboard";
import BotConversationFlows from "./BotConversationFlows";
import BotAnalyticsDashboard from "./BotAnalyticsDashboard";

const { Title, Text } = Typography;

// Styled Components
const Container = styled.div`
  padding: 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
`;

const HeaderCard = styled(Card)`
  margin-bottom: 24px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`;

const ModernBotCreate = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const tabItems = [
    {
      key: "dashboard",
      label: (
        <span>
          <DashboardOutlined />
          My Bots
        </span>
      ),
      children: (
        <div style={{ margin: '-24px' }}>
          <ProfessionalBotDashboard />
        </div>
      ),
    },
    {
      key: "flows",
      label: (
        <span>
          <BranchesOutlined />
          Conversation Flows
        </span>
      ),
      children: (
        <div style={{ margin: '-24px' }}>
          <BotConversationFlows />
        </div>
      ),
    },
    {
      key: "analytics",
      label: (
        <span>
          <BarChartOutlined />
          Analytics
        </span>
      ),
      children: (
        <div style={{ margin: '-24px' }}>
          <BotAnalyticsDashboard />
        </div>
      ),
    },
  ];

  return (
    <Container>
      <HeaderCard>
        <Row justify="space-between" align="middle">
          <Col>
            <div>
              <Title level={2} style={{ margin: 0, color: '#1890ff' }}>
                🤖 WhatsApp Bot Management Center
              </Title>
              <Text type="secondary" style={{ fontSize: '16px' }}>
                Professional bot creation, management, and analytics platform
              </Text>
            </div>
          </Col>
        </Row>
      </HeaderCard>

      <Card style={{ borderRadius: '16px', background: 'rgba(255, 255, 255, 0.95)' }}>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          size="large"
          type="card"
          items={tabItems}
          style={{ marginTop: '-24px', marginLeft: '-24px', marginRight: '-24px' }}
        />
      </Card>
    </Container>
  );
};

export default ModernBotCreate;