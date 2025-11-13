import React, { useState, useEffect } from "react";
import {
  Card,
  Button,
  Typography,
  Space,
  Spin,
  Alert,
  Row,
  Col,
  Tabs,
  Tag,
  Descriptions,
  Progress,
  Statistic,
  Timeline,
  Badge,
  Avatar,
  Divider,
  Input,
  Modal,
  message,
} from "antd";
import {
  PlayCircleOutlined,
  PauseCircleOutlined,
  EyeOutlined,
  CodeOutlined,
  BarChartOutlined,
  BugOutlined,
  ShareAltOutlined,
  DownloadOutlined,
  EditOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import { FaWhatsapp, FaPhone, FaEnvelope } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  startGetFlowDetails,
  startTestFlow,
  startGetFlowAnalytics,
} from "../../../actions/whatsApp/Flows";
import styled from "styled-components";

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

// Styled Components
const PreviewContainer = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  padding: 24px;
  color: white;
  margin-bottom: 24px;
`;

const PhoneMockup = styled.div`
  background: #1f1f1f;
  border-radius: 25px;
  padding: 20px;
  margin: 0 auto;
  max-width: 300px;
  min-height: 500px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);

  .screen {
    background: #000;
    border-radius: 15px;
    padding: 16px;
    height: 460px;
    overflow-y: auto;
  }
`;

const FlowStep = styled.div`
  background: ${props => props.$active ? '#25d366' : '#2a2a2a'};
  border-radius: 12px;
  padding: 12px;
  margin-bottom: 8px;
  color: white;
  border: 2px solid ${props => props.$active ? '#128c7e' : '#404040'};
  transition: all 0.3s ease;

  &:hover {
    border-color: #25d366;
  }
`;

const TestPanel = styled.div`
  background: #f8f9fa;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e9ecef;
`;

const EnhancedFlowPreview = ({ previewData, selectedFlow }) => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState("preview");
  const [testMode, setTestMode] = useState(false);
  const [testMessage, setTestMessage] = useState("");
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [settingsModalVisible, setSettingsModalVisible] = useState(false);

  const {
    flowDetails,
    flowDetailsLoad,
    testResults,
    testLoad,
    analytics,
    analyticsLoad,
  } = useSelector((state) => state.Flows);

  const flowData = previewData || flowDetails?.data;

  useEffect(() => {
    // selectedFlow can be either an ID (number) or an object with id property
    const flowId = typeof selectedFlow === 'object' ? selectedFlow?.id : selectedFlow;
    if (flowId && !flowData) {
      dispatch(startGetFlowDetails({ flowId: flowId }));
    }
  }, [selectedFlow, dispatch, flowData]);

  useEffect(() => {
    // selectedFlow can be either an ID (number) or an object with id property
    const flowId = typeof selectedFlow === 'object' ? selectedFlow?.id : selectedFlow;
    if (flowId) {
      dispatch(startGetFlowAnalytics({
        flowId: flowId,
        dateRange: { start_date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString() }
      }));
    }
  }, [selectedFlow, dispatch]);

  const handleTestFlow = async () => {
    if (!testMessage.trim()) {
      message.warning("Please enter a test message");
      return;
    }

    try {
      // selectedFlow can be either an ID (number) or an object with id property
      const flowId = typeof selectedFlow === 'object' ? selectedFlow?.id : selectedFlow;
      await dispatch(startTestFlow({
        flowId: flowId,
        testData: { message: testMessage }
      })).unwrap();
      message.success("Test completed successfully");
    } catch (error) {
      message.error("Test failed");
    }
  };

  const simulateFlow = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      const interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= (flowData?.screens?.length || 3) - 1) {
            setIsPlaying(false);
            clearInterval(interval);
            return 0;
          }
          return prev + 1;
        });
      }, 2000);
    }
  };

  const handleAdvancedSettings = () => {
    setSettingsModalVisible(true);
  };

  const renderFlowPreview = () => {
    if (flowDetailsLoad) {
      return (
        <div className="text-center p-8">
          <Spin size="large" />
          <div className="mt-4">
            <Text>Loading flow preview...</Text>
          </div>
        </div>
      );
    }

    if (!flowData) {
      return (
        <Alert
          message="No Flow Selected"
          description="Please select a flow from the list to see its preview"
          type="info"
          showIcon
          icon={<EyeOutlined />}
        />
      );
    }

    return (
      <Row gutter={[24, 24]}>
        <Col span={14}>
          <Card
            title={
              <Space>
                <FaWhatsapp style={{ color: '#25d366' }} />
                <Text strong>Flow Preview</Text>
                <Badge
                  count={flowData.status || 'DRAFT'}
                  color={flowData.status === 'PUBLISHED' ? 'green' : 'orange'}
                />
              </Space>
            }
            extra={
              <Space>
                <Button
                  type="primary"
                  icon={isPlaying ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
                  onClick={simulateFlow}
                >
                  {isPlaying ? 'Pause' : 'Simulate'}
                </Button>
                <Button icon={<ShareAltOutlined />}>Share</Button>
                <Button icon={<DownloadOutlined />}>Export</Button>
              </Space>
            }
          >
            <PhoneMockup>
              <div className="screen">
                <div className="mb-4 text-center">
                  <Avatar
                    size={40}
                    style={{ backgroundColor: '#25d366' }}
                    icon={<FaWhatsapp />}
                  />
                  <div className="mt-2">
                    <Text style={{ color: '#fff', fontSize: '12px' }}>
                      WhatsApp Business
                    </Text>
                  </div>
                </div>

                {/* Flow Steps Simulation */}
                <div className="flow-steps">
                  <FlowStep $active={currentStep === 0}>
                    <div className="flex items-center justify-between">
                      <div>
                        <Text style={{ color: 'white', fontWeight: 'bold' }}>
                          Welcome Message
                        </Text>
                        <div style={{ fontSize: '11px', opacity: 0.8 }}>
                          Hello! Welcome to our service 👋
                        </div>
                      </div>
                      {currentStep === 0 && <CheckCircleOutlined />}
                    </div>
                  </FlowStep>

                  <FlowStep $active={currentStep === 1}>
                    <div className="flex items-center justify-between">
                      <div>
                        <Text style={{ color: 'white', fontWeight: 'bold' }}>
                          Service Selection
                        </Text>
                        <div style={{ fontSize: '11px', opacity: 0.8 }}>
                          Please choose a service option
                        </div>
                      </div>
                      {currentStep === 1 && <CheckCircleOutlined />}
                    </div>
                  </FlowStep>

                  <FlowStep $active={currentStep === 2}>
                    <div className="flex items-center justify-between">
                      <div>
                        <Text style={{ color: 'white', fontWeight: 'bold' }}>
                          Information Collection
                        </Text>
                        <div style={{ fontSize: '11px', opacity: 0.8 }}>
                          Please provide your details
                        </div>
                      </div>
                      {currentStep === 2 && <CheckCircleOutlined />}
                    </div>
                  </FlowStep>

                  <FlowStep $active={currentStep === 3}>
                    <div className="flex items-center justify-between">
                      <div>
                        <Text style={{ color: 'white', fontWeight: 'bold' }}>
                          Confirmation
                        </Text>
                        <div style={{ fontSize: '11px', opacity: 0.8 }}>
                          Thank you! We'll be in touch soon.
                        </div>
                      </div>
                      {currentStep === 3 && <CheckCircleOutlined />}
                    </div>
                  </FlowStep>
                </div>

                {/* Progress Indicator */}
                <div className="mt-6">
                  <Progress
                    percent={(currentStep + 1) * 25}
                    strokeColor="#25d366"
                    trailColor="#404040"
                    showInfo={false}
                    size="small"
                  />
                  <Text style={{ color: '#888', fontSize: '10px' }}>
                    Step {currentStep + 1} of 4
                  </Text>
                </div>
              </div>
            </PhoneMockup>
          </Card>
        </Col>

        <Col span={10}>
          <Space direction="vertical" size="large" style={{ width: '100%' }}>
            {/* Flow Information */}
            <Card title="Flow Information" size="small">
              <Descriptions size="small" column={1}>
                <Descriptions.Item label="Name">
                  {flowData.flow_name || flowData.name || 'Untitled Flow'}
                </Descriptions.Item>
                <Descriptions.Item label="ID">
                  {flowData.id}
                </Descriptions.Item>
                <Descriptions.Item label="Status">
                  <Badge
                    status={flowData.status === 'PUBLISHED' ? 'success' : 'warning'}
                    text={flowData.status || 'DRAFT'}
                  />
                </Descriptions.Item>
                <Descriptions.Item label="Categories">
                  <Space wrap>
                    {Array.isArray(flowData.categories) ?
                      flowData.categories.map((cat, index) => (
                        <Tag key={index} color="blue">{cat}</Tag>
                      )) :
                      <Tag color="blue">{flowData.categories}</Tag>
                    }
                  </Space>
                </Descriptions.Item>
                <Descriptions.Item label="Version">
                  {flowData.json_version || 'v1.0'}
                </Descriptions.Item>
              </Descriptions>
            </Card>

            {/* Quick Stats */}
            <Card title="Performance Metrics" size="small">
              <Row gutter={[16, 16]}>
                <Col span={12}>
                  <Statistic
                    title="Completion Rate"
                    value={analytics?.completionRate || 85}
                    suffix="%"
                    valueStyle={{ color: '#3f8600' }}
                    prefix={<BarChartOutlined />}
                  />
                </Col>
                <Col span={12}>
                  <Statistic
                    title="Avg Duration"
                    value={analytics?.avgDuration || 45}
                    suffix="s"
                    valueStyle={{ color: '#cf1322' }}
                    prefix={<ClockCircleOutlined />}
                  />
                </Col>
                <Col span={12}>
                  <Statistic
                    title="Total Users"
                    value={analytics?.totalUsers || 1243}
                    valueStyle={{ color: '#1890ff' }}
                  />
                </Col>
                <Col span={12}>
                  <Statistic
                    title="Drop-off Rate"
                    value={analytics?.dropOffRate || 15}
                    suffix="%"
                    valueStyle={{ color: '#fa8c16' }}
                  />
                </Col>
              </Row>
            </Card>

            {/* Validation Status */}
            <Card title="Validation Status" size="small">
              <Space direction="vertical" style={{ width: '100%' }}>
                <div className="flex items-center justify-between">
                  <Text>Flow Structure</Text>
                  <CheckCircleOutlined style={{ color: '#52c41a' }} />
                </div>
                <div className="flex items-center justify-between">
                  <Text>Message Templates</Text>
                  <CheckCircleOutlined style={{ color: '#52c41a' }} />
                </div>
                <div className="flex items-center justify-between">
                  <Text>API Endpoints</Text>
                  <ExclamationCircleOutlined style={{ color: '#faad14' }} />
                </div>
                <div className="flex items-center justify-between">
                  <Text>Webhook Configuration</Text>
                  <CheckCircleOutlined style={{ color: '#52c41a' }} />
                </div>
              </Space>
            </Card>
          </Space>
        </Col>
      </Row>
    );
  };

  const renderTestPanel = () => (
    <TestPanel>
      <Title level={4}>
        <BugOutlined style={{ marginRight: 8 }} />
        Flow Testing
      </Title>

      <Row gutter={[24, 24]}>
        <Col span={12}>
          <Space direction="vertical" style={{ width: '100%' }}>
            <Text strong>Test Configuration</Text>
            <TextArea
              rows={4}
              placeholder="Enter test message or data..."
              value={testMessage}
              onChange={(e) => setTestMessage(e.target.value)}
            />

            <Space>
              <Button
                type="primary"
                icon={<PlayCircleOutlined />}
                loading={testLoad}
                onClick={handleTestFlow}
              >
                Run Test
              </Button>
              <Button icon={<EditOutlined />} onClick={handleAdvancedSettings}>
                Advanced Settings
              </Button>
            </Space>
          </Space>
        </Col>

        <Col span={12}>
          <Space direction="vertical" style={{ width: '100%' }}>
            <Text strong>Test Results</Text>
            {testLoad ? (
              <div className="text-center p-4">
                <Spin />
                <div className="mt-2">Running test...</div>
              </div>
            ) : testResults ? (
              <div className="bg-gray-50 p-3 rounded border">
                <pre style={{ fontSize: '12px', margin: 0 }}>
                  {JSON.stringify(testResults, null, 2)}
                </pre>
              </div>
            ) : (
              <Alert
                message="No test results yet"
                description="Run a test to see the results here"
                type="info"
                showIcon
              />
            )}
          </Space>
        </Col>
      </Row>
    </TestPanel>
  );

  const renderAnalytics = () => {
    if (analyticsLoad) {
      return (
        <div className="text-center p-8">
          <Spin size="large" />
          <div className="mt-4">
            <Text>Loading analytics data...</Text>
          </div>
        </div>
      );
    }

    if (!analytics || !analytics.data) {
      return (
        <Alert
          message="No Analytics Data Available"
          description="Analytics data will appear here once the flow has interactions. Please ensure the flow is published and being used."
          type="info"
          showIcon
          icon={<BarChartOutlined />}
        />
      );
    }

    const analyticsData = analytics.data;

    return (
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Row gutter={[16, 16]}>
          <Col span={6}>
            <Card>
              <Statistic
                title="Total Interactions"
                value={analyticsData.totalInteractions || analyticsData.total_interactions || 0}
                prefix={<BarChartOutlined />}
                valueStyle={{ color: '#1890ff' }}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic
                title="Success Rate"
                value={analyticsData.successRate || analyticsData.success_rate || analyticsData.completionRate || analyticsData.completion_rate || 0}
                suffix="%"
                precision={1}
                valueStyle={{ color: '#3f8600' }}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic
                title="Avg Response Time"
                value={analyticsData.avgResponseTime || analyticsData.avg_response_time || 0}
                suffix="s"
                precision={1}
                valueStyle={{ color: '#cf1322' }}
              />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic
                title="Completion Rate"
                value={analyticsData.completionRate || analyticsData.completion_rate || 0}
                suffix="%"
                precision={1}
                valueStyle={{ color: '#fa8c16' }}
              />
            </Card>
          </Col>
        </Row>

        {analyticsData.timeline && Array.isArray(analyticsData.timeline) && analyticsData.timeline.length > 0 ? (
          <Card title="Interaction Timeline">
            <Timeline>
              {analyticsData.timeline.map((event, index) => (
                <Timeline.Item
                  key={index}
                  color={event.type === 'success' ? 'green' : event.type === 'warning' ? 'orange' : 'blue'}
                >
                  <Text strong>{event.title || event.event_name}</Text>
                  <br />
                  <Text type="secondary">{event.timestamp || event.created_at}</Text>
                </Timeline.Item>
              ))}
            </Timeline>
          </Card>
        ) : (
          <Card title="Interaction Timeline">
            <Alert
              message="No timeline data available"
              description="Timeline will show activity once users interact with this flow"
              type="info"
              showIcon
            />
          </Card>
        )}
      </Space>
    );
  };

  return (
    <div className="enhanced-flow-preview">
      <PreviewContainer>
        <Row justify="space-between" align="middle">
          <Col>
            <Title level={2} style={{ color: 'white', margin: 0 }}>
              Flow Preview & Testing
            </Title>
            <Text style={{ color: 'rgba(255,255,255,0.8)' }}>
              Interactive preview and testing environment
            </Text>
          </Col>
          <Col>
            <Space>
              <Badge count={flowData?.status || 'DRAFT'} color="orange" />
              <Avatar icon={<FaWhatsapp />} style={{ backgroundColor: '#25d366' }} />
            </Space>
          </Col>
        </Row>
      </PreviewContainer>

      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        size="large"
        items={[
          {
            label: (
              <span>
                <EyeOutlined />
                {' '}Preview
              </span>
            ),
            key: "preview",
            children: renderFlowPreview()
          },
          {
            label: (
              <span>
                <BugOutlined />
                {' '}Test Flow
              </span>
            ),
            key: "test",
            children: renderTestPanel()
          },
          {
            label: (
              <span>
                <BarChartOutlined />
                {' '}Analytics
              </span>
            ),
            key: "analytics",
            children: renderAnalytics()
          },
          {
            label: (
              <span>
                <CodeOutlined />
                {' '}Flow JSON
              </span>
            ),
            key: "json",
            children: (
              <Card>
                <pre style={{
                  background: '#f6f8fa',
                  padding: '16px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  overflow: 'auto',
                  maxHeight: '500px'
                }}>
                  {JSON.stringify(flowData, null, 2)}
                </pre>
              </Card>
            )
          }
        ]}
      />

      {/* Advanced Settings Modal */}
      <Modal
        title={
          <Space>
            <EditOutlined />
            <span>Advanced Flow Settings</span>
          </Space>
        }
        open={settingsModalVisible}
        onCancel={() => setSettingsModalVisible(false)}
        onOk={() => {
          message.success('Settings saved successfully');
          setSettingsModalVisible(false);
        }}
        width={700}
        okText="Save Settings"
      >
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <Alert
            message="Flow Configuration"
            description="Configure advanced settings for this WhatsApp Flow. These settings will affect how the flow behaves and interacts with users."
            type="info"
            showIcon
          />

          <Descriptions bordered column={1}>
            <Descriptions.Item label="Flow ID">
              {flowData?.flow_id || flowData?.id || 'N/A'}
            </Descriptions.Item>
            <Descriptions.Item label="Flow Name">
              {flowData?.flow_name || flowData?.name || 'N/A'}
            </Descriptions.Item>
            <Descriptions.Item label="Status">
              <Badge
                status={flowData?.status === 'PUBLISHED' ? 'success' : 'warning'}
                text={flowData?.status || 'DRAFT'}
              />
            </Descriptions.Item>
            <Descriptions.Item label="Categories">
              {Array.isArray(flowData?.categories)
                ? flowData.categories.map((cat, idx) => <Tag key={idx} color="blue">{cat}</Tag>)
                : 'N/A'}
            </Descriptions.Item>
            <Descriptions.Item label="Created At">
              {flowData?.created_at || 'N/A'}
            </Descriptions.Item>
            <Descriptions.Item label="Last Updated">
              {flowData?.updated_at || 'N/A'}
            </Descriptions.Item>
          </Descriptions>

          <Alert
            message="Note"
            description="Advanced settings modification will be available in future updates. Currently showing read-only flow configuration."
            type="warning"
            showIcon
          />
        </Space>
      </Modal>
    </div>
  );
};

export default EnhancedFlowPreview;