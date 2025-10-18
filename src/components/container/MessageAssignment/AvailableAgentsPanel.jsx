import React, { useState, useEffect } from 'react';
import {
  Card,
  Row,
  Col,
  Badge,
  Avatar,
  Tag,
  Tooltip,
  Statistic,
  Space,
  Empty,
  Spin,
  Button,
  message as antMessage
} from 'antd';
import {
  UserOutlined,
  ReloadOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  MinusCircleOutlined,
  WarningOutlined
} from '@ant-design/icons';
import { WhatsAppAPI } from '../../../services/api/whatsappAPI';
import './MessageAssignment.css';

const AvailableAgentsPanel = ({ onAgentSelect, selectedAgent }) => {
  const [agents, setAgents] = useState({
    online: [],
    away: [],
    busy: [],
    offline: []
  });
  const [summary, setSummary] = useState({
    total_agents: 0,
    online_count: 0,
    away_count: 0,
    busy_count: 0,
    offline_count: 0
  });
  const [loading, setLoading] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Fetch available agents
  const fetchAvailableAgents = async () => {
    setLoading(true);
    try {
      const response = await WhatsAppAPI.users.getAvailableAgents();

      if (response.success && response.data) {
        setAgents({
          online: response.data.online || [],
          away: response.data.away || [],
          busy: response.data.busy || [],
          offline: response.data.offline || []
        });
        setSummary(response.data.summary || {
          total_agents: 0,
          online_count: 0,
          away_count: 0,
          busy_count: 0,
          offline_count: 0
        });
      }
    } catch (error) {
      console.error('Error fetching available agents:', error);
      antMessage.error('Failed to load available agents');
    } finally {
      setLoading(false);
    }
  };

  // Auto-refresh every 10 seconds
  useEffect(() => {
    fetchAvailableAgents();

    if (autoRefresh) {
      const interval = setInterval(fetchAvailableAgents, 10000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  // Status color mapping
  const getStatusColor = (status) => {
    switch (status) {
      case 'online':
        return '#52c41a';
      case 'away':
        return '#faad14';
      case 'busy':
        return '#ff7a45';
      case 'offline':
        return '#8c8c8c';
      default:
        return '#8c8c8c';
    }
  };

  // Status icon mapping
  const getStatusIcon = (status) => {
    switch (status) {
      case 'online':
        return <CheckCircleOutlined />;
      case 'away':
        return <ClockCircleOutlined />;
      case 'busy':
        return <WarningOutlined />;
      case 'offline':
        return <MinusCircleOutlined />;
      default:
        return <MinusCircleOutlined />;
    }
  };

  // Render agent card
  const renderAgentCard = (agent, status) => (
    <Card
      key={agent.id}
      size="small"
      hoverable
      onClick={() => onAgentSelect && onAgentSelect(agent)}
      style={{
        marginBottom: 12,
        cursor: 'pointer',
        border: selectedAgent?.id === agent.id ? '2px solid #1890ff' : '1px solid #f0f0f0',
        background: selectedAgent?.id === agent.id ? '#e6f7ff' : 'white'
      }}
    >
      <Space>
        <Badge
          dot
          color={getStatusColor(status)}
          offset={[-5, 35]}
        >
          <Avatar icon={<UserOutlined />} />
        </Badge>
        <div>
          <div style={{ fontWeight: 500 }}>{agent.name}</div>
          <div style={{ fontSize: '12px', color: '#8c8c8c' }}>{agent.email}</div>
        </div>
        <Tag
          icon={getStatusIcon(status)}
          color={getStatusColor(status)}
        >
          {status.toUpperCase()}
        </Tag>
      </Space>
    </Card>
  );

  return (
    <Card
      title={
        <Space>
          <UserOutlined />
          <span>Available Agents</span>
          <Badge count={summary.online_count} style={{ backgroundColor: '#52c41a' }} />
        </Space>
      }
      extra={
        <Tooltip title={autoRefresh ? 'Auto-refresh ON' : 'Auto-refresh OFF'}>
          <Button
            type="text"
            icon={<ReloadOutlined spin={loading} />}
            onClick={fetchAvailableAgents}
          />
        </Tooltip>
      }
      style={{ height: '100%' }}
    >
      {/* Summary Statistics */}
      <Row gutter={8} style={{ marginBottom: 16 }}>
        <Col span={12}>
          <Statistic
            title="Online"
            value={summary.online_count}
            valueStyle={{ color: '#52c41a', fontSize: '20px' }}
            prefix={<CheckCircleOutlined />}
          />
        </Col>
        <Col span={12}>
          <Statistic
            title="Total Agents"
            value={summary.total_agents}
            valueStyle={{ fontSize: '20px' }}
            prefix={<UserOutlined />}
          />
        </Col>
      </Row>

      <Spin spinning={loading}>
        <div style={{ maxHeight: 'calc(100vh - 400px)', overflowY: 'auto' }}>
          {/* Online Agents */}
          {agents.online.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontWeight: 600, marginBottom: 8, color: '#52c41a' }}>
                Online ({agents.online.length})
              </div>
              {agents.online.map(agent => renderAgentCard(agent, 'online'))}
            </div>
          )}

          {/* Away Agents */}
          {agents.away.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontWeight: 600, marginBottom: 8, color: '#faad14' }}>
                Away ({agents.away.length})
              </div>
              {agents.away.map(agent => renderAgentCard(agent, 'away'))}
            </div>
          )}

          {/* Busy Agents */}
          {agents.busy.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontWeight: 600, marginBottom: 8, color: '#ff7a45' }}>
                Busy ({agents.busy.length})
              </div>
              {agents.busy.map(agent => renderAgentCard(agent, 'busy'))}
            </div>
          )}

          {/* Offline Agents */}
          {agents.offline.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontWeight: 600, marginBottom: 8, color: '#8c8c8c' }}>
                Offline ({agents.offline.length})
              </div>
              {agents.offline.map(agent => renderAgentCard(agent, 'offline'))}
            </div>
          )}

          {/* Empty State */}
          {summary.total_agents === 0 && (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="No agents found"
            />
          )}
        </div>
      </Spin>
    </Card>
  );
};

export default AvailableAgentsPanel;
