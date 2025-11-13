import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Card,
  Switch,
  TimePicker,
  Select,
  InputNumber,
  Button,
  Alert,
  Row,
  Col,
  Space,
  Typography,
  Divider,
  message,
  Cascader,
} from "antd";
import {
  ClockCircleOutlined,
  MessageOutlined,
  UserOutlined,
  SettingOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined,
  SaveOutlined,
  CloseOutlined,
  RobotOutlined,
  FileTextOutlined,
  PictureOutlined,
  SmileOutlined,
  BranchesOutlined,
  BulbOutlined,
  CustomerServiceOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import { CustomCascader } from "../../../../common/styles/GlobalStyles";

const { Title, Text } = Typography;
const { Option } = Select;

export default function CustomerServiceAutomation() {
  // FIXED: Issue #35 - Added API integration
  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem('token');
  const [loading, setLoading] = useState(false);

  // Working hours state using dayjs for Ant Design TimePicker
  const [workingHours, setWorkingHours] = useState({
    start: dayjs("09:00", "HH:mm"),
    end: dayjs("18:00", "HH:mm"),
  });

  // Settings state for toggles
  const [settings, setSettings] = useState({
    nonWorkingHoursReply: true,
    noCustomerServiceReply: true,
    welcomeMessage: true,
    waitTimeReply: true,
    outOfOfficeAlways: false,
  });

  // Materials state for cascading selections
  const [materials, setMaterials] = useState({
    nonWorkingHours: [],
    noCustomerService: [],
    welcomeMessage: [],
    waitTime: [],
    fallbackMessage: [],
    unsolvedTicket: [],
  });

  const [waitTime, setWaitTime] = useState(1);

  // Hierarchical material options with icons and emojis
  const materialOptions = [
    {
      value: "text",
      label: "📝 Text",
      icon: <FileTextOutlined />,
      children: [
        { value: "simple_message", label: "💬 Simple Message" },
        { value: "formatted_message", label: "✨ Formatted Message" },
        { value: "html_message", label: "🌐 HTML Message" },

        { value: "greeting_template", label: "👋 Greeting Template" },
        { value: "info_template", label: "ℹ️ Information Template" },
        { value: "closing_template", label: "🔚 Closing Template" },
      ],
    },
    {
      value: "documents",
      label: "📁 Documents",
      icon: <FileTextOutlined />,
      children: [
        { value: "user_manual", label: "📖 User Manual" },
        { value: "faq_document", label: "❓ FAQ Document" },
        { value: "policy_document", label: "📜 Policy Document" },

        { value: "instruction_doc", label: "📋 Instruction Document" },
        { value: "template_doc", label: "📄 Template Document" },
      ],
    },
    {
      value: "images",
      label: "🖼️ Images",
      icon: <PictureOutlined />,
      children: [
        { value: "info_graphics", label: "📊 Infographics" },
        { value: "screenshots", label: "📸 Screenshots" },
        { value: "diagrams", label: "📈 Diagrams" },

        { value: "generated_charts", label: "📊 Generated Charts" },
        { value: "personalized_images", label: "🎭 Personalized Images" },
      ],
    },
    {
      value: "stickers",
      label: "😊 Stickers",
      icon: <SmileOutlined />,
      children: [
        { value: "happy_emojis", label: "😊 Happy Emojis" },
        { value: "thinking_emojis", label: "🤔 Thinking Emojis" },
        { value: "thumbs_up", label: "👍 Approval Emojis" },

        { value: "brand_stickers", label: "🏷️ Brand Stickers" },
        { value: "seasonal_stickers", label: "🌟 Seasonal Stickers" },
      ],
    },
    {
      value: "flows",
      label: "🔄 Flows",
      icon: <BranchesOutlined />,
      children: [
        { value: "support_flow", label: "🆘 Support Flow" },
        { value: "sales_flow", label: "💰 Sales Flow" },
        { value: "feedback_flow", label: "📋 Feedback Flow" },

        { value: "ticket_routing", label: "🎫 Ticket Routing" },
        { value: "escalation_flow", label: "⬆️ Escalation Flow" },
      ],
    },
    {
      value: "bot",
      label: "🤖 Bot",
      icon: <RobotOutlined />,
      children: [
        { value: "smart_replies", label: "💡 Smart Replies" },
        { value: "contextual_responses", label: "🎯 Contextual Responses" },
        { value: "learning_responses", label: "📚 Learning Responses" },

        { value: "script_based", label: "📜 Script Based" },
        { value: "rule_based", label: "⚖️ Rule Based" },
      ],
    },
    {
      value: "templates",
      label: "📄 Templates",
      icon: <BulbOutlined />,
      children: [
        { value: "welcome_templates", label: "👋 Welcome Templates" },
        { value: "goodbye_templates", label: "👋 Goodbye Templates" },
        { value: "error_templates", label: "❌ Error Templates" },
        { value: "contact_forms", label: "📞 Contact Forms" },
        { value: "feedback_forms", label: "📋 Feedback Forms" },
      ],
    },
  ];

  // Handle setting changes
  const handleSettingChange = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  // Handle material changes with cascading selection
  const handleMaterialChange = (key, value) => {
    setMaterials((prev) => ({ ...prev, [key]: value }));
  };

  // FIXED: Issue #35 - Fetch configuration on mount
  useEffect(() => {
    fetchConfiguration();
  }, []);

  const fetchConfiguration = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API_URL}/communication/whatsapp/automation/default-action`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success && response.data.data) {
        const config = response.data.data;

        // Set working hours if available
        if (config.working_hours) {
          setWorkingHours({
            start: dayjs(config.working_hours.start, "HH:mm"),
            end: dayjs(config.working_hours.end, "HH:mm"),
          });
        }

        // Set settings if available
        if (config.settings) {
          setSettings(config.settings);
        }

        // Set materials if available
        if (config.materials) {
          setMaterials(config.materials);
        }

        // Set wait time if available
        if (config.wait_time) {
          setWaitTime(config.wait_time);
        }
      }
    } catch (error) {
      console.error('Error fetching configuration:', error);
      // Don't show error message - just use defaults
    } finally {
      setLoading(false);
    }
  };

  // Handle working hours change
  const handleWorkingHoursChange = (field, time) => {
    setWorkingHours((prev) => ({ ...prev, [field]: time }));
  };

  // FIXED: Issue #35 - Save configuration to API
  const handleSave = async () => {
    const configurationData = {
      working_hours: {
        start: workingHours.start?.format("HH:mm"),
        end: workingHours.end?.format("HH:mm"),
      },
      settings,
      materials,
      wait_time: waitTime,
    };

    console.log("Saving Configuration:", configurationData);
    setLoading(true);

    try {
      const response = await axios.post(
        `${API_URL}/communication/whatsapp/automation/default-action`,
        configurationData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.success) {
        message.success("Configuration saved successfully! 🎉");
      } else {
        message.error(response.data.message || "Failed to save configuration");
      }
    } catch (error) {
      console.error('Error saving configuration:', error);
      message.error("Failed to save configuration. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Custom filter for cascader
  const filter = (inputValue, path) =>
    path.some(
      (option) =>
        option.label.toLowerCase().indexOf(inputValue.toLowerCase()) > -1
    );

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
      <style>
        {`
          .custom-cascader-dropdown .ant-cascader-menu::-webkit-scrollbar {
            width: 8px;
          }
          .custom-cascader-dropdown .ant-cascader-menu::-webkit-scrollbar-track {
            background: #e5e7eb; /* Tailwind's bg-gray-200 */
            border-radius: 4px;
          }
          .custom-cascader-dropdown .ant-cascader-menu::-webkit-scrollbar-thumb {
            background: #6b7280; /* Tailwind's bg-gray-500 */
            border-radius: 4px;
          }
          .custom-cascader-dropdown .ant-cascader-menu::-webkit-scrollbar-thumb:hover {
            background: #4b5563; /* Tailwind's bg-gray-600 */
          }
          /* Firefox */
          .custom-cascader-dropdown .ant-cascader-menu {
            scrollbar-width: thin;
            scrollbar-color: #6b7280 #e5e7eb; /* Tailwind's gray-500 and gray-200 */
          }
        `}
      </style>

      <div className="flex items-center gap-2 mb-5">
        <div className="p-3 bg-gradient-to-r from-gray-600 to-gray-800 rounded-xl shadow-lg">
          <SettingOutlined className="text-gray-100" />
        </div>
        <div>
          <h1 className="text-gray-900 mb-1 text-lg">
            {" "}
            Customer Service Automation
          </h1>
          <Text className="text-gray-600 text-lg">
            Configure automated responses and working hours for your customer
            service
          </Text>
        </div>
      </div>

      {/* Working Hours and Automation Rules Row */}
      <Row gutter={[24, 24]} className="mb-6">
        {/* Working Hours Card */}
        <Col xs={24} xl={12}>
          <Card
            title={<Space>⏰ Working Hours Configuration</Space>}
            className="h-full shadow-lg hover:shadow-xl transition-shadow duration-300"
            style={{
              background: "linear-gradient(135deg, #f0fdff 0%, #e6fffa 100%)",
            }}
          >
            <div className="space-y-6">
              <Alert
                message="📅 Current Working Hours"
                description="Configure your business operating hours for automated responses"
                showIcon={false}
              />

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <Row gutter={16} align="middle">
                  <Col span={10}>
                    <Text strong>🌅 Start Time</Text>
                    <TimePicker
                      value={workingHours.start}
                      onChange={(time) =>
                        handleWorkingHoursChange("start", time)
                      }
                      format="HH:mm"
                      className="w-full mt-2"
                      size="large"
                    />
                  </Col>
                  <Col span={4} className="text-center">
                    <Title level={4} className="text-gray-500 mt-6">
                      to
                    </Title>
                  </Col>
                  <Col span={10}>
                    <Text strong>🌇 End Time</Text>
                    <TimePicker
                      value={workingHours.end}
                      onChange={(time) => handleWorkingHoursChange("end", time)}
                      format="HH:mm"
                      className="w-full mt-2"
                      size="large"
                    />
                  </Col>
                </Row>
              </div>

              <Alert
                message="💡 Working Hours Info"
                description="When keyword replies don't match during set working hours, the system will use default responses"
                type="warning"
                showIcon
              />
              <Cascader
                options={materialOptions}
                onChange={(value) =>
                  handleMaterialChange("currentTimings", value)
                }
                placeholder="Select material type and content 📝"
                showSearch={{ filter }}
                className="w-full"
                dropdownClassName="custom-cascader-dropdown max-h-48 overflow-y-auto"
                displayRender={(labels) => labels.join(" → ")}
              />
            </div>
          </Card>
        </Col>

        {/* Automation Rules Card */}
        <Col xs={24} xl={12}>
          <Card
            title={
              <Space>
                <MessageOutlined className="text-purple-600" />
                Automation Rules
              </Space>
            }
            className="h-full shadow-lg hover:shadow-xl transition-shadow duration-300"
            style={{
              background: "linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)",
            }}
          >
            <div className="space-y-6">
              {/* Out of Office Always */}
              <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <Text strong>🏖️ Out of Office Mode</Text>
                    <div className="text-sm text-gray-600 mt-1">
                      Send out of office message always (even if keyword match
                      is found)
                    </div>
                  </div>
                  <Switch
                    checked={settings.outOfOfficeAlways}
                    onChange={(checked) =>
                      handleSettingChange("outOfOfficeAlways", checked)
                    }
                    checkedChildren="ON"
                    unCheckedChildren="OFF"
                  />
                </div>
              </div>

              {/* Wait Time Configuration */}
              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-center justify-between mb-3">
                  <Text strong>⏱️ Response Wait Time</Text>
                  <span className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                    {waitTime} min ⏰
                  </span>
                </div>
                <Text className="text-sm text-gray-600 block mb-3">
                  During working hours, if users wait more than X minutes
                  without any reply and no keyword matched, send automated
                  response
                </Text>
                <Space>
                  <InputNumber
                    min={1}
                    max={60}
                    value={waitTime}
                    onChange={(value) => setWaitTime(value || 1)}
                    addonAfter="minutes"
                    size="large"
                  />
                  <Text>⏳</Text>
                </Space>
                <Cascader
                  options={materialOptions}
                  onChange={(value) =>
                    handleMaterialChange("currentTimings", value)
                  }
                  placeholder="Select material type and content 📝"
                  showSearch={{ filter }}
                  className="w-full mt-4"
                  dropdownClassName="custom-cascader-dropdown max-h-48 overflow-y-auto"
                  displayRender={(labels) => labels.join(" → ")}
                />
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Response Configuration Cards */}
      <Row gutter={[24, 24]} className="mb-6">
        {/* Non-Working Hours Response */}
        <Col xs={24} lg={12}>
          <Card
            title={
              <div className="flex items-center justify-between w-full">
                <Space>🌙 Non-Working Hours Response</Space>
                <Switch
                  checked={settings.nonWorkingHoursReply}
                  onChange={(checked) =>
                    handleSettingChange("nonWorkingHoursReply", checked)
                  }
                  checkedChildren="ON"
                  unCheckedChildren="OFF"
                />
              </div>
            }
            className="shadow-lg hover:shadow-xl transition-shadow duration-300"
            style={{
              background: "linear-gradient(135deg, #fef2f2 0%, #fce7e6 100%)",
            }}
          >
            <div className="space-y-4">
              <Alert
                message="🌃 After Hours Response"
                description="When it's outside working hours, send the following response"
                type="warning"
                showIcon
                icon={<ExclamationCircleOutlined />}
              />
              <Cascader
                options={materialOptions}
                onChange={(value) =>
                  handleMaterialChange("nonWorkingHours", value)
                }
                placeholder="Select material type and content 📝"
                showSearch={{ filter }}
                disabled={!settings.nonWorkingHoursReply}
                className="w-full"
                displayRender={(labels) => labels.join(" → ")}
                dropdownClassName="custom-cascader-dropdown max-h-48 overflow-y-auto"
              />
            </div>
          </Card>
        </Col>

        {/* No Customer Service Response */}
        <Col xs={24} lg={12}>
          <Card
            title={
              <div className="flex items-center justify-between w-full">
                <Space>👤 No Customer Service Response</Space>
                <Switch
                  checked={settings.noCustomerServiceReply}
                  onChange={(checked) =>
                    handleSettingChange("noCustomerServiceReply", checked)
                  }
                  checkedChildren="ON"
                  unCheckedChildren="OFF"
                />
              </div>
            }
            className="shadow-lg hover:shadow-xl transition-shadow duration-300"
            style={{
              background: "linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)",
            }}
          >
            <div className="space-y-4">
              <Alert
                message=" No Agent Available"
                description="When no customer service representative is online during working hours, send this response"
                type="info"
                showIcon
                icon={<InfoCircleOutlined />}
              />
              <Cascader
                options={materialOptions}
                onChange={(value) =>
                  handleMaterialChange("noCustomerService", value)
                }
                placeholder="Select material type and content 📝"
                showSearch={{ filter }}
                disabled={!settings.noCustomerServiceReply}
                className="w-full "
                dropdownClassName="custom-cascader-dropdown max-h-48 overflow-y-auto"
                displayRender={(labels) => labels.join(" → ")}
              />
            </div>
          </Card>
        </Col>

        {/* Welcome Message */}
        <Col xs={24} lg={12}>
          <Card
            title={
              <div className="flex items-center justify-between w-full">
                <Space>👋 Welcome Message</Space>
                <Switch
                  checked={settings.welcomeMessage}
                  onChange={(checked) =>
                    handleSettingChange("welcomeMessage", checked)
                  }
                  checkedChildren="ON"
                  unCheckedChildren="OFF"
                />
              </div>
            }
            className="shadow-lg hover:shadow-xl transition-shadow duration-300"
            style={{
              background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
            }}
          >
            <div className="space-y-4">
              <Alert
                message="🎉 New Chat Welcome"
                description="Send this welcome message when a new chat starts and no keyword criteria is met"
                type="success"
                showIcon={false}
              />
              <Cascader
                options={materialOptions}
                onChange={(value) =>
                  handleMaterialChange("welcomeMessage", value)
                }
                placeholder="Select material type and content 📝"
                showSearch={{ filter }}
                disabled={!settings.welcomeMessage}
                className="w-full"
                dropdownClassName="custom-cascader-dropdown max-h-48 overflow-y-auto"
                displayRender={(labels) => labels.join(" → ")}
              />
            </div>
          </Card>
        </Col>

        {/* Wait Time Response */}
        <Col xs={24} lg={12}>
          <Card
            title={
              <div className="flex items-center justify-between w-full">
                <Space>⏳ Wait Time Response</Space>
                <Switch
                  checked={settings.waitTimeReply}
                  onChange={(checked) =>
                    handleSettingChange("waitTimeReply", checked)
                  }
                  checkedChildren="ON"
                  unCheckedChildren="OFF"
                />
              </div>
            }
            className="shadow-lg hover:shadow-xl transition-shadow duration-300"
            style={{
              background: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",
            }}
          >
            <div className="space-y-4">
              <Alert
                message={`⏰ ${waitTime} Minute Wait Response`}
                description={`During working hours, when users wait more than ${waitTime} minutes without reply and no keyword matched, send this response`}
                type="info"
                showIcon={false}
              />
              <Cascader
                options={materialOptions}
                onChange={(value) => handleMaterialChange("waitTime", value)}
                placeholder="Select material type and content 📝"
                showSearch={{ filter }}
                disabled={!settings.waitTimeReply}
                className="w-full"
                dropdownClassName="custom-cascader-dropdown max-h-48 overflow-y-auto"
                displayRender={(labels) => labels.join(" → ")}
              />
            </div>
          </Card>
        </Col>
      </Row>

      {/* Additional Configuration */}
      <Row gutter={[24, 24]} className="mb-6">
        {/* Fallback Message */}
        <Col xs={24} lg={12}>
          <Card
            title={<Space>🔄 Fallback Message</Space>}
            className="shadow-lg hover:shadow-xl transition-shadow duration-300"
            style={{
              background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
            }}
          >
            <div className="space-y-4">
              <Alert
                message=" Last Resort Response"
                description="Send this fallback message if no keyword search criteria is met and no default action criteria is met"
                type="default"
                showIcon
                icon={<InfoCircleOutlined />}
              />
              <Cascader
                options={materialOptions}
                onChange={(value) =>
                  handleMaterialChange("fallbackMessage", value)
                }
                placeholder="Select material type and content 📝"
                showSearch={{ filter }}
                className="w-full"
                dropdownClassName="custom-cascader-dropdown max-h-48 overflow-y-auto"
                displayRender={(labels) => labels.join(" → ")}
              />
            </div>
          </Card>
        </Col>

        {/* Unsolved Ticket Response */}
        <Col xs={24} lg={12}>
          <Card
            title={<Space>🎫 Unsolved Ticket Response</Space>}
            className="shadow-lg hover:shadow-xl transition-shadow duration-300"
            style={{
              background: "linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)",
            }}
          >
            <div className="space-y-4">
              <Alert
                message="⏰ 24-Hour Follow-up"
                description="If customer doesn't respond and ticket isn't SOLVED, when it almost reaches 24 hours since last message, use this response"
                type="error"
                showIcon={false}
              />
              <Cascader
                options={materialOptions}
                onChange={(value) =>
                  handleMaterialChange("unsolvedTicket", value)
                }
                placeholder="Select material type and content 📝"
                showSearch={{ filter }}
                className="w-full"
                dropdownClassName="custom-cascader-dropdown max-h-48 overflow-y-auto"
                displayRender={(labels) => labels.join(" → ")}
              />
            </div>
          </Card>
        </Col>
      </Row>

      {/* Action Buttons */}
      <div className="flex justify-end gap-4">
        <Button
          size="large"
          icon={<CloseOutlined />}
          className=" font-medium rounded-full"
        >
          Cancel
        </Button>
        <Button
          type="primary"
          size="large"
          icon={<SaveOutlined />}
          onClick={handleSave}
          loading={loading}
          className=" font-medium shadow-lg hover:shadow-xl rounded-full"
        >
          Save
        </Button>
      </div>
    </div>
  );
}
