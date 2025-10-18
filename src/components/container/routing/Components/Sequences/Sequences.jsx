import React, { useState } from "react";
import {
  Table,
  Button,
  Modal,
  Input,
  Select,
  InputNumber,
  Space,
  Popconfirm,
  message,
  Tag,
  Card,
  Row,
  Col,
  Tooltip,
  Divider,
  Steps,
  Typography,
  Avatar,
  Badge,
  Drawer,
  Empty,
  Timeline,
  Statistic,
  Progress,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  ClockCircleOutlined,
  MessageOutlined,
  SettingOutlined,
  EyeOutlined,
  CopyOutlined,
  ThunderboltOutlined,
  UserOutlined,
  MailOutlined,
  BellOutlined,
  GiftOutlined,
  CustomerServiceOutlined,
  CheckCircleFilled,
  MinusCircleOutlined,
  SendOutlined,
  BarChartOutlined,
} from "@ant-design/icons";

const { Option } = Select;
const { TextArea } = Input;
const { Title, Text, Paragraph } = Typography;
const { Step } = Steps;

const WaitSequencesManager = () => {
  // Initial dummy data with more realistic content
  const [sequences, setSequences] = useState([
    {
      id: 1,
      name: "Welcome Journey",
      description:
        "A comprehensive onboarding experience that guides new users through platform features and builds engagement from day one.",
      type: "onboarding",
      status: "active",
      steps: [
        {
          delay: 2,
          message:
            "🎉 Welcome to our platform! We're excited to have you join our community.",
        },
        {
          delay: 30,
          message:
            "📚 Ready to explore? Let's start with the basics - check out your dashboard!",
        },
        {
          delay: 60,
          message:
            "🚀 You're doing great! Take a moment to complete your profile for a personalized experience.",
        },
        {
          delay: 1440,
          message:
            "💡 Pro tip: Enable notifications to stay updated with the latest features and updates.",
        },
      ],
      totalDuration: 1532,
      createdAt: "2024-01-15",
      lastModified: "2024-01-20",
      performance: { sent: 1250, opened: 890, clicked: 445 },
    },
    {
      id: 2,
      name: "Gentle Nudge Campaign",
      description:
        "Strategic reminder sequence designed to re-engage users who haven't completed key actions without being pushy.",
      type: "reminder",
      status: "active",
      steps: [
        {
          delay: 60,
          message:
            "⏰ Quick reminder: Your profile is 80% complete. Just a few more details to unlock all features!",
        },
        {
          delay: 1440,
          message:
            "🎯 Don't miss out! Complete your setup to start getting personalized recommendations.",
        },
        {
          delay: 4320,
          message:
            "💪 Last chance to complete your profile and join thousands of satisfied users!",
        },
      ],
      totalDuration: 5820,
      createdAt: "2024-01-10",
      lastModified: "2024-01-18",
      performance: { sent: 890, opened: 623, clicked: 234 },
    },
    {
      id: 3,
      name: "Win-Back Series",
      description:
        "Sophisticated re-engagement campaign targeting inactive users with personalized offers and compelling reasons to return.",
      type: "engagement",
      status: "inactive",
      steps: [
        {
          delay: 1440,
          message:
            "😢 We miss you! See what's new since your last visit - exciting updates await!",
        },
        {
          delay: 4320,
          message:
            "🎁 Special comeback offer: 30% off premium features, just for you!",
        },
        {
          delay: 10080,
          message:
            "💝 One last time - we'd love to have you back. Here's what you've been missing...",
        },
      ],
      totalDuration: 15840,
      createdAt: "2024-01-05",
      lastModified: "2024-01-12",
      performance: { sent: 456, opened: 178, clicked: 67 },
    },
    {
      id: 4,
      name: "Product Launch Buzz",
      description:
        "High-energy marketing sequence building excitement around new product launches with strategic timing and compelling copy.",
      type: "marketing",
      status: "draft",
      steps: [
        {
          delay: 5,
          message:
            "🚨 BREAKING: Something amazing is coming your way! Stay tuned...",
        },
        {
          delay: 1440,
          message:
            "🔥 The wait is almost over! Get ready for the biggest update of the year.",
        },
        {
          delay: 2880,
          message:
            "🎊 IT'S HERE! Introducing our game-changing new feature. Be among the first to try it!",
        },
      ],
      totalDuration: 4325,
      createdAt: "2024-01-25",
      lastModified: "2024-01-25",
      performance: { sent: 0, opened: 0, clicked: 0 },
    },
  ]);

  const [isDrawerVisible, setIsDrawerVisible] = useState(false);
  const [editingSequence, setEditingSequence] = useState(null);
  const [currentSteps, setCurrentSteps] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    type: "onboarding",
    status: "active",
  });
  const [activeStep, setActiveStep] = useState(0);

  const sequenceTypes = [
    {
      value: "onboarding",
      label: "Onboarding",
      color: "blue",
      icon: <UserOutlined />,
      gradient: "from-blue-500 to-blue-600",
    },
    {
      value: "reminder",
      label: "Reminder",
      color: "orange",
      icon: <BellOutlined />,
      gradient: "from-orange-500 to-orange-600",
    },
    {
      value: "engagement",
      label: "Engagement",
      color: "green",
      icon: <ThunderboltOutlined />,
      gradient: "from-green-500 to-green-600",
    },
    {
      value: "marketing",
      label: "Marketing",
      color: "purple",
      icon: <GiftOutlined />,
      gradient: "from-purple-500 to-purple-600",
    },
    {
      value: "support",
      label: "Support",
      color: "cyan",
      icon: <CustomerServiceOutlined />,
      gradient: "from-cyan-500 to-cyan-600",
    },
  ];

  const statusOptions = [
    { value: "active", label: "Active", color: "success" },
    { value: "inactive", label: "Inactive", color: "default" },
    { value: "draft", label: "Draft", color: "processing" },
  ];

  const formatDuration = (minutes) => {
    if (minutes < 60) return `${minutes}m`;
    if (minutes < 1440) return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
    return `${Math.floor(minutes / 1440)}d ${Math.floor(
      (minutes % 1440) / 60
    )}h`;
  };

  const calculateTotalDuration = (steps) => {
    return steps.reduce((total, step) => total + (step.delay || 0), 0);
  };

  const handleAdd = () => {
    setEditingSequence(null);
    setCurrentSteps([{ delay: 5, message: "" }]);
    setFormData({
      name: "",
      description: "",
      type: "onboarding",
      status: "active",
    });
    setActiveStep(0);
    setIsDrawerVisible(true);
  };

  const handleEdit = (record) => {
    setEditingSequence(record);
    setCurrentSteps([...record.steps]);
    setFormData({
      name: record.name,
      description: record.description,
      type: record.type,
      status: record.status,
    });
    setActiveStep(0);
    setIsDrawerVisible(true);
  };

  const handleDelete = (id) => {
    setSequences(sequences.filter((seq) => seq.id !== id));
    message.success("Sequence deleted successfully");
  };

  const handleToggleStatus = (record) => {
    const newStatus = record.status === "active" ? "inactive" : "active";
    const updatedSequences = sequences.map((seq) =>
      seq.id === record.id ? { ...seq, status: newStatus } : seq
    );
    setSequences(updatedSequences);
    message.success(
      `Sequence ${newStatus === "active" ? "activated" : "deactivated"}`
    );
  };

  const addStep = () => {
    setCurrentSteps([...currentSteps, { delay: 5, message: "" }]);
  };

  const removeStep = (index) => {
    const newSteps = currentSteps.filter((_, i) => i !== index);
    setCurrentSteps(newSteps);
  };

  const updateStep = (index, field, value) => {
    const newSteps = [...currentSteps];
    newSteps[index] = { ...newSteps[index], [field]: value };
    setCurrentSteps(newSteps);
  };

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    // Validation
    if (!formData.name.trim()) {
      message.error("Please enter sequence name");
      return;
    }

    const validSteps = currentSteps.filter(
      (step) => step.message.trim() && step.delay > 0
    );
    if (validSteps.length === 0) {
      message.error("Please add at least one valid step");
      return;
    }

    const totalDuration = calculateTotalDuration(validSteps);
    const now = new Date().toISOString().split("T")[0];

    if (editingSequence) {
      // Update existing sequence
      const updatedSequences = sequences.map((seq) =>
        seq.id === editingSequence.id
          ? {
              ...seq,
              ...formData,
              steps: validSteps,
              totalDuration,
              lastModified: now,
            }
          : seq
      );
      setSequences(updatedSequences);
      message.success("Sequence updated successfully");
    } else {
      // Add new sequence
      const newSequence = {
        id: Math.max(...sequences.map((s) => s.id), 0) + 1,
        ...formData,
        steps: validSteps,
        totalDuration,
        createdAt: now,
        lastModified: now,
        performance: { sent: 0, opened: 0, clicked: 0 },
      };
      setSequences([...sequences, newSequence]);
      message.success("Sequence created successfully");
    }

    setIsDrawerVisible(false);
    setCurrentSteps([]);
    setFormData({
      name: "",
      description: "",
      type: "onboarding",
      status: "active",
    });
  };

  const getTypeConfig = (type) => sequenceTypes.find((t) => t.value === type);
  const getStatusConfig = (status) =>
    statusOptions.find((s) => s.value === status);

  const columns = [
    {
      title: "Sequence",
      dataIndex: "name",
      key: "name",
      width: 280,
      render: (text, record) => {
        const typeConfig = getTypeConfig(record.type);
        return (
          <div className="flex items-start space-x-3">
            <div
              className={`w-10 h-10 rounded-lg bg-gradient-to-r ${typeConfig.gradient} flex items-center justify-center text-white shadow-lg`}
            >
              {typeConfig.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-gray-900 text-base mb-1">
                {text}
              </div>
              <div className="text-sm text-gray-500 line-clamp-2">
                {record.description}
              </div>
              <div className="flex items-center mt-2 space-x-3">
                <Tag color={typeConfig?.color} className="text-xs">
                  {typeConfig?.label}
                </Tag>
                <span className="text-xs text-gray-400">
                  {record.steps.length} step
                  {record.steps.length !== 1 ? "s" : ""}
                </span>
              </div>
            </div>
          </div>
        );
      },
    },
    {
      title: "Sent",
      key: "performance",
      width: 200,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex justify-start text-sm">
            {/* <span className="text-gray-600">Sent : </span> */}
            <span className="font-medium ml-3">
              {record.performance.sent.toLocaleString()}
            </span>
          </div>
          {/* <div className="flex justify-between text-sm">
            <span className="text-gray-600">Opened:</span>
            <span className="font-medium text-blue-600">
              {record.performance.opened.toLocaleString()}
              {record.performance.sent > 0 && (
                <span className="text-xs text-gray-400 ml-1">
                  (
                  {Math.round(
                    (record.performance.opened / record.performance.sent) * 100
                  )}
                  %)
                </span>
              )}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Clicked:</span>
            <span className="font-medium text-green-600">
              {record.performance.clicked.toLocaleString()}
              {record.performance.opened > 0 && (
                <span className="text-xs text-gray-400 ml-1">
                  (
                  {Math.round(
                    (record.performance.clicked / record.performance.opened) *
                      100
                  )}
                  %)
                </span>
              )}
            </span>
          </div> */}
        </div>
      ),
    },
    {
      title: "Status & Duration",
      key: "status",
      width: 150,
      render: (_, record) => {
        const statusConfig = getStatusConfig(record.status);
        return (
          <div className="space-y-3">
            <Badge
              status={
                record.status === "active"
                  ? "processing"
                  : record.status === "draft"
                  ? "warning"
                  : "default"
              }
              text={
                <span
                  className="cursor-pointer hover:text-blue-600 transition-colors"
                  onClick={() => handleToggleStatus(record)}
                >
                  {statusConfig?.label}
                </span>
              }
            />
            <div className="text-sm text-gray-600 flex items-center">
              <ClockCircleOutlined className="mr-1" />
              {formatDuration(record.totalDuration)}
            </div>
          </div>
        );
      },
    },
    {
      title: "Actions",
      key: "actions",
      width: 120,
      render: (_, record) => (
        <div className="flex flex-col space-y-2">
          <Button
            type="text"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => handleEdit(record)}
            className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 w-full justify-start"
          >
            View
          </Button>
          <Button
            type="text"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            className="text-green-600 hover:text-green-800 hover:bg-green-50 w-full justify-start"
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete Sequence"
            description="This action cannot be undone."
            onConfirm={() => handleDelete(record.id)}
            okText="Delete"
            cancelText="Cancel"
            okButtonProps={{ danger: true }}
          >
            <Button
              type="text"
              size="small"
              icon={<DeleteOutlined />}
              className="text-red-600 hover:text-red-800 hover:bg-red-50 w-full justify-start"
            >
              Delete
            </Button>
          </Popconfirm>
        </div>
      ),
    },
  ];

  const stepperItems = [
    {
      title: "Basic Info",
      icon: <SettingOutlined />,
    },
    {
      title: "Message Steps",
      icon: <MessageOutlined />,
    },
    {
      title: "Review",
      icon: <EyeOutlined />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Enhanced Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <Title
                level={1}
                className="mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
              >
                Wait Sequences
              </Title>
              <Paragraph className="text-lg text-gray-600 max-w-2xl">
                Create intelligent message sequences that engage users at the
                perfect moment. Design personalized journeys that convert and
                retain.
              </Paragraph>
            </div>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleAdd}
              size="large"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-12 px-6 rounded-full"
            >
              Create New Sequence
            </Button>
          </div>

          {/* Enhanced Stats Cards */}
          <Row gutter={[24, 24]} className="mb-8">
            <Col xs={24} sm={12} lg={6}>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                <Statistic
                  title={<span className="text-blue-100">Total Sequences</span>}
                  value={sequences.length}
                  valueStyle={{
                    color: "white",
                    fontSize: "2rem",
                    fontWeight: "bold",
                  }}
                  prefix={<BarChartOutlined />}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-green-500 to-green-600 text-white">
                <Statistic
                  title={<span className="text-green-100">Active</span>}
                  value={sequences.filter((s) => s.status === "active").length}
                  valueStyle={{
                    color: "white",
                    fontSize: "2rem",
                    fontWeight: "bold",
                  }}
                  prefix={<PlayCircleOutlined />}
                />
              </Card>
            </Col>
          </Row>
        </div>

        {/* Enhanced Table */}
        <Card className="border-0 shadow-xl rounded-2xl overflow-hidden">
          <div className="p-6 bg-gradient-to-r from-gray-50 to-blue-50 border-b">
            <Title level={3} className="mb-0">
              Sequence Management
            </Title>
          </div>
          <Table
            columns={columns}
            dataSource={sequences}
            rowKey="id"
            pagination={{
              pageSize: 8,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `Showing ${range[0]}-${range[1]} of ${total} sequences`,
              className: "px-6 py-4",
            }}
            className="border-0"
            rowClassName="hover:bg-blue-50 transition-colors duration-200"
          />
        </Card>
        <Drawer
          title={
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-800 to-green-900 rounded-lg flex items-center justify-center">
                {editingSequence ? (
                  <EditOutlined className="text-white" />
                ) : (
                  <PlusOutlined className="text-white" />
                )}
              </div>
              <div>
                <div className="text-xl font-semibold">
                  {editingSequence ? "Edit Sequence" : "Create New Sequence"}
                </div>
                <div className="text-sm text-gray-500">
                  {editingSequence
                    ? "Modify your existing sequence"
                    : "Build an automated message journey"}
                </div>
              </div>
            </div>
          }
          width={800}
          onClose={() => setIsDrawerVisible(false)}
          open={isDrawerVisible}
          className="custom-drawer"
        >
          <div className="space-y-8">
            {/* Progress Steps */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
              <Steps
                current={activeStep}
                onChange={setActiveStep}
                items={stepperItems}
                className="custom-steps"
              />
            </div>

            {/* Step 0: Basic Information */}
            {activeStep === 0 && (
              <div className="space-y-6">
                <Card className="border-0 shadow-lg">
                  <div className="space-y-6">
                    <div>
                      <Text strong className="text-lg mb-4 block">
                        Sequence Details
                      </Text>
                      <div className="space-y-4">
                        <div>
                          <Text className="block mb-2 font-medium">
                            Sequence Name *
                          </Text>
                          <Input
                            size="large"
                            placeholder="Enter a descriptive name for your sequence"
                            value={formData.name}
                            onChange={(e) =>
                              handleFormChange("name", e.target.value)
                            }
                            className="rounded-lg"
                          />
                        </div>

                        <div>
                          <Text className="block mb-2 font-medium">
                            Description
                          </Text>
                          <TextArea
                            rows={4}
                            placeholder="Describe the purpose and goal of this sequence..."
                            value={formData.description}
                            onChange={(e) =>
                              handleFormChange("description", e.target.value)
                            }
                            className="rounded-lg"
                          />
                        </div>

                        <Row gutter={16}>
                          <Col span={12}>
                            <Text className="block mb-2 font-medium">
                              Sequence Type *
                            </Text>
                            <Select
                              size="large"
                              value={formData.type}
                              onChange={(value) =>
                                handleFormChange("type", value)
                              }
                              className="w-full"
                            >
                              {sequenceTypes.map((type) => (
                                <Option key={type.value} value={type.value}>
                                  <div className="flex items-center space-x-2">
                                    {type.icon}
                                    <span>{type.label}</span>
                                  </div>
                                </Option>
                              ))}
                            </Select>
                          </Col>
                          <Col span={12}>
                            <Text className="block mb-2 font-medium">
                              Status *
                            </Text>
                            <Select
                              size="large"
                              value={formData.status}
                              onChange={(value) =>
                                handleFormChange("status", value)
                              }
                              className="w-full"
                            >
                              {statusOptions.map((status) => (
                                <Option key={status.value} value={status.value}>
                                  {status.label}
                                </Option>
                              ))}
                            </Select>
                          </Col>
                        </Row>
                      </div>
                    </div>
                  </div>
                </Card>

                <div className="flex justify-end">
                  <Button
                    type="primary"
                    onClick={() => setActiveStep(1)}
                    size="large"
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 border-0"
                  >
                    Next: Add Steps
                  </Button>
                </div>
              </div>
            )}

            {/* Step 1: Message Steps */}
            {activeStep === 1 && (
              <div className="space-y-6">
                <Card className="border-0 shadow-lg">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <Text strong className="text-lg block">
                        Message Timeline
                      </Text>
                      <Text className="text-gray-500">
                        Total Duration:{" "}
                        <span className="font-medium text-blue-600">
                          {formatDuration(calculateTotalDuration(currentSteps))}
                        </span>
                      </Text>
                    </div>
                    <Button
                      type="dashed"
                      icon={<PlusOutlined />}
                      onClick={addStep}
                      size="large"
                      className="border-2 border-dashed border-blue-300 text-blue-600 hover:border-blue-500 hover:text-blue-700"
                    >
                      Add Message Step
                    </Button>
                  </div>

                  {currentSteps.length === 0 ? (
                    <Empty
                      description="No message steps added yet"
                      image={Empty.PRESENTED_IMAGE_SIMPLE}
                    />
                  ) : (
                    <Timeline className="mt-6">
                      {currentSteps.map((step, index) => (
                        <Timeline.Item
                          key={index}
                          dot={
                            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                              {index + 1}
                            </div>
                          }
                        >
                          <Card className="ml-4 shadow-md hover:shadow-lg transition-shadow duration-200">
                            <div className="space-y-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <ClockCircleOutlined className="text-blue-500" />
                                  <Text strong>Wait Time</Text>
                                  <InputNumber
                                    min={1}
                                    max={10080}
                                    value={step.delay}
                                    onChange={(value) =>
                                      updateStep(index, "delay", value)
                                    }
                                    className="w-24"
                                    size="large"
                                  />
                                  <Text className="text-gray-500">minutes</Text>
                                </div>
                                <Button
                                  type="text"
                                  icon={<MinusCircleOutlined />}
                                  onClick={() => removeStep(index)}
                                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                  disabled={currentSteps.length === 1}
                                />
                              </div>

                              <div>
                                <Text strong className="block mb-2">
                                  Message Content
                                </Text>
                                <TextArea
                                  rows={3}
                                  value={step.message}
                                  onChange={(e) =>
                                    updateStep(index, "message", e.target.value)
                                  }
                                  placeholder="Enter your message content here..."
                                  className="rounded-lg"
                                />
                              </div>
                            </div>
                          </Card>
                        </Timeline.Item>
                      ))}
                    </Timeline>
                  )}
                </Card>

                <div className="flex justify-between">
                  <Button onClick={() => setActiveStep(0)} size="large">
                    Previous
                  </Button>
                  <Button
                    type="primary"
                    onClick={() => setActiveStep(2)}
                    size="large"
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 border-0"
                    disabled={
                      currentSteps.filter((s) => s.message.trim()).length === 0
                    }
                  >
                    Review & Save
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Review */}
            {activeStep === 2 && (
              <div className="space-y-6">
                <Card className="border-0 shadow-lg">
                  <div className="space-y-6">
                    <div className="text-center pb-4 border-b">
                      <CheckCircleFilled className="text-4xl text-green-500 mb-3" />
                      <Title level={3} className="mb-2">
                        Review Your Sequence
                      </Title>
                      <Text className="text-gray-500">
                        Please review all details before saving your sequence
                      </Text>
                    </div>

                    {/* Sequence Overview */}
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
                      <Row gutter={24}>
                        <Col span={12}>
                          <div className="space-y-3">
                            <div>
                              <Text className="text-gray-600">
                                Sequence Name
                              </Text>
                              <div className="font-semibold text-lg">
                                {formData.name || "Untitled Sequence"}
                              </div>
                            </div>
                            <div>
                              <Text className="text-gray-600">Type</Text>
                              <div>
                                <Tag
                                  color={getTypeConfig(formData.type)?.color}
                                  className="mt-1"
                                >
                                  {getTypeConfig(formData.type)?.icon}{" "}
                                  {getTypeConfig(formData.type)?.label}
                                </Tag>
                              </div>
                            </div>
                          </div>
                        </Col>
                        <Col span={12}>
                          <div className="space-y-3">
                            <div>
                              <Text className="text-gray-600">Status</Text>
                              <div>
                                <Badge
                                  status={
                                    formData.status === "active"
                                      ? "processing"
                                      : formData.status === "draft"
                                      ? "warning"
                                      : "default"
                                  }
                                  text={getStatusConfig(formData.status)?.label}
                                />
                              </div>
                            </div>
                            <div>
                              <Text className="text-gray-600">
                                Total Duration
                              </Text>
                              <div className="font-semibold text-lg text-blue-600">
                                {formatDuration(
                                  calculateTotalDuration(currentSteps)
                                )}
                              </div>
                            </div>
                          </div>
                        </Col>
                      </Row>

                      {formData.description && (
                        <div className="mt-4 pt-4 border-t border-blue-200">
                          <Text className="text-gray-600 block mb-2">
                            Description
                          </Text>
                          <Paragraph className="mb-0 text-gray-700">
                            {formData.description}
                          </Paragraph>
                        </div>
                      )}
                    </div>

                    {/* Steps Preview */}
                    <div>
                      <Title level={4} className="mb-4">
                        Message Timeline Preview
                      </Title>
                      <div className="bg-white border-2 border-dashed border-gray-200 rounded-xl p-6">
                        {currentSteps.filter((step) => step.message.trim())
                          .length === 0 ? (
                          <Empty description="No valid message steps" />
                        ) : (
                          <Timeline>
                            {currentSteps
                              .filter(
                                (step) => step.message.trim() && step.delay > 0
                              )
                              .map((step, index) => (
                                <Timeline.Item
                                  key={index}
                                  dot={
                                    <Avatar
                                      size="small"
                                      className="bg-gradient-to-r from-blue-500 to-indigo-500"
                                    >
                                      {index + 1}
                                    </Avatar>
                                  }
                                >
                                  <div className="ml-2">
                                    <div className="flex items-center space-x-2 mb-2">
                                      <Tag color="blue" className="text-xs">
                                        Wait {formatDuration(step.delay)}
                                      </Tag>
                                      <Text className="text-xs text-gray-500">
                                        {index === 0
                                          ? "Immediately"
                                          : `After ${formatDuration(
                                              currentSteps
                                                .slice(0, index + 1)
                                                .reduce(
                                                  (sum, s) => sum + s.delay,
                                                  0
                                                )
                                            )}`}
                                      </Text>
                                    </div>
                                    <Card
                                      size="small"
                                      className="bg-blue-50 border-blue-200"
                                    >
                                      <Text>{step.message}</Text>
                                    </Card>
                                  </div>
                                </Timeline.Item>
                              ))}
                          </Timeline>
                        )}
                      </div>
                    </div>

                    {/* Statistics */}
                    <Row gutter={16}>
                      <Col span={8}>
                        <Card className="text-center bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
                          <Statistic
                            title={
                              <span className="text-blue-100">Total Steps</span>
                            }
                            value={
                              currentSteps.filter((s) => s.message.trim())
                                .length
                            }
                            valueStyle={{ color: "white" }}
                            prefix={<MessageOutlined />}
                          />
                        </Card>
                      </Col>
                      <Col span={8}>
                        <Card className="text-center bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
                          <Statistic
                            title={
                              <span className="text-green-100">Duration</span>
                            }
                            value={formatDuration(
                              calculateTotalDuration(currentSteps)
                            )}
                            valueStyle={{ color: "white" }}
                            prefix={<ClockCircleOutlined />}
                          />
                        </Card>
                      </Col>
                      <Col span={8}>
                        <Card className="text-center bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
                          <Statistic
                            title={
                              <span className="text-purple-100">Avg. Wait</span>
                            }
                            value={formatDuration(
                              Math.round(
                                calculateTotalDuration(currentSteps) /
                                  Math.max(currentSteps.length, 1)
                              )
                            )}
                            valueStyle={{ color: "white" }}
                            prefix={<ThunderboltOutlined />}
                          />
                        </Card>
                      </Col>
                    </Row>
                  </div>
                </Card>

                <div className="flex justify-between">
                  <Button onClick={() => setActiveStep(1)} size="large">
                    Previous
                  </Button>
                  <Button
                    type="primary"
                    onClick={handleSave}
                    size="large"
                    className="bg-gradient-to-r from-green-600 to-green-700 border-0 shadow-lg"
                    icon={<CheckCircleFilled />}
                  >
                    {editingSequence ? "Update Sequence" : "Create Sequence"}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Drawer>
      </div>
      <style>{`
        .custom-drawer .ant-drawer-header {
          background: linear-gradient(135deg, #f8fafc 0%, #e0f2fe 100%);
          border-bottom: 2px solid #e2e8f0;
          padding: 24px;
        }

        .custom-steps .ant-steps-item-finish .ant-steps-item-icon {
          background: linear-gradient(135deg, #3b82f6, #6366f1);
          border-color: #3b82f6;
        }

        .custom-steps .ant-steps-item-process .ant-steps-item-icon {
          background: linear-gradient(135deg, #3b82f6, #6366f1);
          border-color: #3b82f6;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .ant-table-tbody > tr:hover > td {
          background: #f0f9ff !important;
        }

        .ant-card {
          transition: all 0.3s ease;
        }

        .ant-card:hover {
          transform: translateY(-2px);
        }

        .ant-timeline-item-tail {
          border-left: 2px solid #e5e7eb;
        }

        .ant-timeline-item-content {
          margin-left: 16px;
        }
      `}</style>
    </div>
  );
};

export default WaitSequencesManager;
