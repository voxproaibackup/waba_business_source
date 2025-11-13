import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Select,
  Form,
  Button,
  Input,
  Col,
  Row,
  Card,
  Radio,
  Space,
  DatePicker,
  Typography,
  Divider,
  Alert,
  Spin,
  Upload,
  message,
  Tag,
} from "antd";
import {
  ArrowLeftOutlined,
  SaveOutlined,
  UnorderedListOutlined,
  PlusOutlined,
  CalendarOutlined,
  SendOutlined,
  PhoneOutlined,
  FileTextOutlined,
  TeamOutlined,
  MinusCircleOutlined,
  UploadOutlined,
  EyeFilled,
} from "@ant-design/icons";
import dayjs from "dayjs";
import { startGetCreateBroadCast, startUpdateBroadCast, startGetBroadCastById, resetState } from "../../../actions/BroadCastHistory/BroadCastHistory"; // FIXED: Added startUpdateBroadCast
import showNotification from "../../common/SuccessSnac/Notification";
import { startGetWhatsAppTemplates } from "../../../actions/whatsApp/WhatsApp";
import { getPhoneNumbers } from "../../../actions/whatsApp/WebhookActions";
import { startGetFlowList } from "../../../actions/whatsApp/Flows";
import { startGetContatcsNameList } from "../../../actions/Contacts/Contacts";
import UploadContacts from "./UploadContacts";
import { StyledLoginButton } from "../../common/styles/GlobalStyles";
import ContactListReports from "../user/Contacts/ContactListReports";
import styled from "styled-components";

const { Option } = Select;
const { Title, Text } = Typography;

// Professional styled components
const PageContainer = styled.div`
  background: #f8f9fa;
  min-height: calc(100vh - 64px);
  padding: 24px;
`;

const StyledCard = styled(Card)`
  border-radius: 12px !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06) !important;
  border: 1px solid #e8e8e8 !important;

  .ant-card-head {
    border-bottom: 1px solid #f0f0f0 !important;
    background: #2d654d !important;
    border-radius: 12px 12px 0 0 !important;
  }

  .ant-card-head-title {
    color: #fff !important;
    font-weight: 600 !important;
  }
`;

const HeaderSection = styled.div`
  margin-bottom: 24px;
`;

export default function CreateBroadCast() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [broadCastId, setBroadCastId] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [loading, setLoading] = useState(false);

  const { state } = useLocation();

  // Redux selectors - REAL DATA from APIs
  const whatsApptemplates = useSelector((state) => state.WhatsApp?.whatsAppTemplates);
  const phoneNumbers = useSelector((state) => state.webhookData?.phoneNumbers || []);
  const flows = useSelector((state) => state.Flows?.getList || []);
  const contactLists = useSelector((state) => state.Contacts?.namesList || []);

  const BroadCastAddLoad = useSelector((state) => state.broadCast?.BroadCastAddLoad || false);
  const broadCastById = useSelector((state) => state.BroadCastHistory.broadCastById);
  const whatsAppTemplatesLoad = useSelector((state) => state.WhatsApp?.whatsAppTemplatesLoad);
  const phoneNumbersLoading = useSelector((state) => state.webhookData?.loading?.phoneNumbers?.list);
  const flowsLoading = useSelector((state) => state.Flows?.getLoad);
  const contactsLoading = useSelector((state) => state.Contacts?.namesListLoad);

  // Fetch ALL real data on mount - NO MOCK DATA
  useEffect(() => {
    console.log("Fetching real data from APIs...");
    dispatch(startGetWhatsAppTemplates());
    dispatch(getPhoneNumbers());
    dispatch(startGetFlowList({ status: 'PUBLISHED' }));
    dispatch(startGetContatcsNameList());
  }, [dispatch]);

  // Load broadcast by ID if editing
  useEffect(() => {
    if (state?.key?.id) {
      const id = state?.key?.id;
      setBroadCastId(id);
      dispatch(startGetBroadCastById(id));
    } else {
      dispatch(resetState());
    }
  }, [state, dispatch]);

  // FIXED: Populate form when editing - including manual contacts
  useEffect(() => {
    if (broadCastById && broadCastById.data) {
      const broadcast = broadCastById.data;

      // Prepare manual contacts if they exist
      let manualContacts = [];
      if (broadcast.recipients && broadcast.recipients.length > 0) {
        manualContacts = broadcast.recipients.map(recipient => ({
          name: recipient.name || recipient.contact_name || "",
          phone: recipient.phone || recipient.phone_number || ""
        }));
      }

      const initialData = {
        broadCastName: broadcast?.name || broadcast?.broadCastName || "",
        broadCastType: broadcast?.target_type === 'flow' ? 'flow' : 'template',
        selectTemplate: broadcast?.template_name || broadcast?.selectTemplate || "",
        selectFlow: broadcast?.flow_id || broadcast?.selectFlow || "",
        fromPhoneNumber: broadcast?.phone_number_id || broadcast?.fromPhoneNumber || "",
        schedule: broadcast?.schedule_type === 'scheduled' ? 'scheduled' : 'sendnow',
        scheduleDateTime: broadcast?.scheduled_at ? dayjs(broadcast?.scheduled_at) : dayjs(),
        targetSegments: broadcast?.target_type === 'contact_list' ? 'group' : 'manual',
        contactGroup: broadcast?.contact_list_id || "",
        manualContacts: manualContacts.length > 0 ? manualContacts : [{ name: "", phone: "" }]
      };

      setSelectedTemplate(broadcast?.template_name || broadcast?.selectTemplate);
      form.setFieldsValue(initialData);

      console.log("✅ Form auto-filled with broadcast data:", initialData);
    }
  }, [broadCastById, form]);

  // Handle form submission - SAME endpoint as working version
  const onFinish = async (values) => {
    console.log("Form submitted with values:", values);
    setLoading(true);

    try {
      const formattedDate = values?.scheduleDateTime
        ? dayjs(values?.scheduleDateTime).format("YYYY-MM-DD HH:mm:ss")
        : dayjs().format("YYYY-MM-DD HH:mm:ss");

      const formData = {
        ...values,
        scheduleDateTime: formattedDate,
      };

      // Handle manual phone numbers
      if (values.targetSegments === "manual" && values.manualContacts) {
        const recipients = values.manualContacts
          .filter(contact => contact.phone) // Only include contacts with phone numbers
          .map(contact => {
            // Just clean the phone number - keep user's format (with or without country code)
            const phoneNumber = contact.phone.replace(/\s/g, '').trim();

            return {
              name: contact.name || contact.phone,
              phone: phoneNumber,
              phone_number: phoneNumber
            };
          });

        formData.recipients = recipients;
        delete formData.manualContacts; // Remove form field, use recipients array
        console.log("Manual recipients:", recipients);
      }

      // Handle CSV upload
      if (values.targetSegments === "upload" && values.csvFile && values.csvFile.length > 0) {
        const file = values.csvFile[0].originFileObj;

        // Read file content
        const reader = new FileReader();
        const fileContent = await new Promise((resolve, reject) => {
          reader.onload = (e) => resolve(e.target.result);
          reader.onerror = reject;
          reader.readAsText(file);
        });

        formData.csv_file = btoa(fileContent); // Base64 encode for backend
        delete formData.csvFile; // Remove form field
        console.log("CSV file uploaded, size:", fileContent.length);

        message.success(`CSV file "${file.name}" uploaded successfully`);
      }

      if (!state?.key?.id) {
        // CREATE new broadcast
        dispatch(startGetCreateBroadCast(formData)).then((res) => {
          setLoading(false);
          if (res.meta.requestStatus === "fulfilled") {
            showNotification({
              type: "success",
              message: "Success",
              description: "Broadcast Created Successfully",
            });
            setBroadCastId(res?.payload?.data?.id);
          } else {
            showNotification({
              type: "error",
              message: "Error",
              description: res?.payload?.message || "Failed to create broadcast",
            });
          }
        });
      } else {
        // FIXED: UPDATE existing broadcast
        dispatch(startUpdateBroadCast({ id: state.key.id, formData })).then((res) => {
          setLoading(false);
          if (res.meta.requestStatus === "fulfilled") {
            showNotification({
              type: "success",
              message: "Success",
              description: "Broadcast Updated Successfully",
            });
            // Navigate back to broadcast history after successful update
            navigate('/broadCastHistory');
          } else {
            showNotification({
              type: "error",
              message: "Error",
              description: res?.payload?.message || "Failed to update broadcast",
            });
          }
        });
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setLoading(false);
      showNotification({
        type: "error",
        message: "Error",
        description: "Failed to process form data: " + error.message,
      });
    }
  };

  const handleTemplateChange = (value) => {
    const data = whatsApptemplates?.wabaTemplate?.find((e) => e.name === value);
    setSelectedTemplate(data?.name);
    console.log("Selected template:", data);
  };

  // Extract templates - backend filters APPROVED already
  const rawTemplates = whatsApptemplates?.wabaTemplate || whatsApptemplates?.data || [];

  // Parse components from JSON string to object for preview
  const approvedTemplates = rawTemplates.map(template => {
    try {
      return {
        ...template,
        components: typeof template.components === 'string'
          ? JSON.parse(template.components)
          : template.components
      };
    } catch (e) {
      console.error("Failed to parse template components:", e);
      return template;
    }
  });

  // Extract flows - backend filters PUBLISHED already via ?status=PUBLISHED
  const publishedFlows = flows?.data || [];

  // Extract contact lists
  const contactGroups = contactLists?.data || contactLists || [];

  console.log("=== DEBUGGING DATA ===");
  console.log("1. Phone Numbers:", phoneNumbers, "Length:", phoneNumbers?.length);
  console.log("2. Raw Templates:", whatsApptemplates);
  console.log("3. Approved Templates (parsed):", approvedTemplates, "Length:", approvedTemplates?.length);
  console.log("4. Raw Flows:", flows);
  console.log("5. Published Flows:", publishedFlows, "Length:", publishedFlows?.length);
  console.log("6. Contact Lists:", contactLists);
  console.log("7. Contact Groups:", contactGroups, "Length:", contactGroups?.length);

  return (
    <PageContainer>
      <HeaderSection>
        <Space>
          <Button
            type="text"
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate(-1)}
            style={{ color: "#2d654d" }}
          >
            Back to Broadcasts
          </Button>
        </Space>
        <Title level={2} style={{ marginTop: 16, color: "#2d654d" }}>
          <SendOutlined style={{ marginRight: 12 }} />
          {broadCastId ? "Edit Broadcast Campaign" : "Create Broadcast Campaign"}
        </Title>
        <Text type="secondary">
          Create and schedule WhatsApp broadcast campaigns to your contacts
        </Text>
      </HeaderSection>

      <Row gutter={[24, 24]}>
        {/* LEFT SIDE - BROADCAST FORM (span={12}) */}
        <Col span={12}>
          <StyledCard
            title="Broadcast Form"
            extra={<PlusOutlined style={{ color: "#fff" }} />}
          >
            <Form
              form={form}
              name="broadcastForm"
              onFinish={onFinish}
              autoComplete="off"
              layout="vertical"
              initialValues={{
                schedule: "sendnow",
                broadCastType: "template",
                targetSegments: "manual", // Default to manual selection instead of "all"
              }}
            >
              {/* Broadcast Name */}
              <Form.Item
                label={
                  <Space>
                    <FileTextOutlined />
                    <Text strong>Broadcast Name</Text>
                  </Space>
                }
                name="broadCastName"
                rules={[
                  {
                    required: true,
                    message: "Please enter broadcast name",
                  },
                ]}
              >
                <Input placeholder="Enter broadcast campaign name" size="large" />
              </Form.Item>

              {/* Phone Number Selection - REAL DATA from API */}
              <Form.Item
                label={
                  <Space>
                    <PhoneOutlined />
                    <Text strong>Send From Phone Number</Text>
                  </Space>
                }
                name="fromPhoneNumber"
                rules={[
                  {
                    required: true,
                    message: "Please select phone number",
                  },
                ]}
              >
                <Select
                  placeholder="Select WhatsApp Business Phone Number"
                  size="large"
                  loading={phoneNumbersLoading}
                  notFoundContent={phoneNumbersLoading ? <Spin size="small" /> : "No phone numbers found"}
                >
                  {Array.isArray(phoneNumbers) && phoneNumbers.length > 0 ? (
                    phoneNumbers.map((phone) => (
                      <Option key={phone.id} value={phone.id}>
                        📱 {phone.display_phone_number || phone.phone_number || phone.number}
                        {phone.display_name && ` - ${phone.display_name}`}
                        {phone.verified_name && ` (${phone.verified_name})`}
                        {phone.status === 'CONNECTED' && " ✅"}
                      </Option>
                    ))
                  ) : (
                    <Option disabled value="">
                      No phone numbers connected
                    </Option>
                  )}
                </Select>
              </Form.Item>

              {/* Broadcast Type */}
              <Form.Item
                label={
                  <Space>
                    <SendOutlined />
                    <Text strong>Broadcast Type</Text>
                  </Space>
                }
                name="broadCastType"
                rules={[
                  {
                    required: true,
                    message: "Please select broadcast type",
                  },
                ]}
              >
                <Select placeholder="Select broadcast type" size="large">
                  <Option value="template">📄 Template Message</Option>
                  <Option value="flow">🔄 WhatsApp Flow</Option>
                </Select>
              </Form.Item>

              {/* Template Selection - APPROVED ONLY from API - Use shouldUpdate for reactivity */}
              <Form.Item noStyle shouldUpdate={(prevValues, currentValues) => prevValues.broadCastType !== currentValues.broadCastType}>
                {({ getFieldValue }) => {
                  const broadCastType = getFieldValue("broadCastType");
                  console.log("Current broadCastType:", broadCastType, "Templates count:", approvedTemplates?.length);
                  return broadCastType === "template" && (
                    <Form.Item
                  label={
                    <Space>
                      <FileTextOutlined />
                      <Text strong>Select Template</Text>
                      <Text type="secondary">(Approved Only)</Text>
                    </Space>
                  }
                  name="selectTemplate"
                  rules={[
                    {
                      required: true,
                      message: "Please select a template",
                    },
                  ]}
                >
                  <Select
                    placeholder="Select an approved template"
                    onChange={handleTemplateChange}
                    size="large"
                    loading={whatsAppTemplatesLoad}
                    disabled={state?.key?.id}
                    showSearch
                    filterOption={(input, option) =>
                      option.children.toLowerCase().includes(input.toLowerCase())
                    }
                    notFoundContent={whatsAppTemplatesLoad ? <Spin size="small" /> : "No approved templates"}
                  >
                    {approvedTemplates.length > 0 ? (
                      approvedTemplates.map((template) => (
                        <Option key={template.id} value={template.name}>
                          ✅ {template.name} ({template.category || "UTILITY"})
                        </Option>
                      ))
                    ) : (
                      <Option disabled value="">
                        No approved templates available
                      </Option>
                    )}
                  </Select>
                    </Form.Item>
                  );
                }}
              </Form.Item>

              {/* Flow Selection - PUBLISHED ONLY from API - Use shouldUpdate for reactivity */}
              <Form.Item noStyle shouldUpdate={(prevValues, currentValues) => prevValues.broadCastType !== currentValues.broadCastType}>
                {({ getFieldValue }) => {
                  const broadCastType = getFieldValue("broadCastType");
                  console.log("Checking flow condition - broadCastType:", broadCastType, "Flows count:", publishedFlows?.length);
                  return broadCastType === "flow" && (
                    <Form.Item
                  label={
                    <Space>
                      <SendOutlined />
                      <Text strong>Select Flow</Text>
                      <Text type="secondary">(Published Only)</Text>
                    </Space>
                  }
                  name="selectFlow"
                  rules={[
                    {
                      required: true,
                      message: "Please select a flow",
                    },
                  ]}
                >
                  <Select
                    placeholder="Select a published flow"
                    size="large"
                    loading={flowsLoading}
                    notFoundContent={flowsLoading ? <Spin size="small" /> : "No published flows"}
                  >
                    {publishedFlows.length > 0 ? (
                      publishedFlows.map((flow, index) => (
                        <Option key={`flow-${flow.id}-${index}`} value={flow.id}>
                          🔄 {flow.name || flow.flow_name}
                          {flow.category && ` (${flow.category})`}
                        </Option>
                      ))
                    ) : (
                      <Option disabled value="">
                        No published flows available
                      </Option>
                    )}
                  </Select>
                    </Form.Item>
                  );
                }}
              </Form.Item>

              {/* Schedule */}
              <Form.Item
                label={
                  <Space>
                    <CalendarOutlined />
                    <Text strong>Schedule</Text>
                  </Space>
                }
                name="schedule"
                rules={[{ required: true, message: "Please select schedule type" }]}
              >
                <Radio.Group size="large">
                  <Radio.Button value="sendnow">
                    <Space>
                      <SendOutlined />
                      Send Now
                    </Space>
                  </Radio.Button>
                  <Radio.Button value="scheduled">
                    <Space>
                      <CalendarOutlined />
                      Schedule
                    </Space>
                  </Radio.Button>
                </Radio.Group>
              </Form.Item>

              {/* Schedule Date & Time - Use Form.Item dependencies for reactivity */}
              <Form.Item noStyle shouldUpdate={(prevValues, currentValues) => prevValues.schedule !== currentValues.schedule}>
                {({ getFieldValue }) =>
                  getFieldValue("schedule") === "scheduled" && (
                    <Form.Item
                      label={
                        <Space>
                          <CalendarOutlined />
                          <Text strong>Schedule Date & Time</Text>
                        </Space>
                      }
                      name="scheduleDateTime"
                      rules={[
                        {
                          required: true,
                          message: "Please select date and time",
                        },
                      ]}
                    >
                      <DatePicker
                        showTime
                        placeholder="Select date & time"
                        style={{ width: "100%" }}
                        format="YYYY-MM-DD HH:mm:ss"
                        size="large"
                      />
                    </Form.Item>
                  )
                }
              </Form.Item>

              {/*
                ============================================================
                TARGET AUDIENCE SELECTION
                ============================================================
                Choose how to select recipients for this broadcast:
                1. Contact List/Group - Select existing saved contact groups
                2. Manual Selection - Add phone numbers individually one by one
                3. CSV Upload - Upload bulk contacts from Excel/CSV file

                NOTE: "All Contacts" option removed - backend doesn't support
                automatic recipient addition. Always use specific selection methods.
                ============================================================
              */}
              <Form.Item
                label={
                  <Space>
                    <TeamOutlined />
                    <Text strong>Target Audience</Text>
                  </Space>
                }
                name="targetSegments"
                rules={[
                  {
                    required: true,
                    message: "Please select target audience",
                  },
                ]}
              >
                <Select placeholder="Select target audience" size="large" loading={contactsLoading}>
                  <Option value="group">📋 Contact List/Group</Option>
                  <Option value="manual">✍️ Manual Selection</Option>
                  <Option value="upload">📤 CSV Upload</Option>
                </Select>
              </Form.Item>

              {/* Show contact groups if "group" is selected - Use shouldUpdate for reactivity */}
              <Form.Item noStyle shouldUpdate={(prevValues, currentValues) => prevValues.targetSegments !== currentValues.targetSegments}>
                {({ getFieldValue }) =>
                  getFieldValue("targetSegments") === "group" && (
                    <Form.Item
                  label={
                    <Space>
                      <TeamOutlined />
                      <Text strong>Select Contact Group</Text>
                    </Space>
                  }
                  name="contactGroup"
                  rules={[
                    {
                      required: true,
                      message: "Please select contact group",
                    },
                  ]}
                >
                  <Select
                    placeholder="Select contact group"
                    size="large"
                    loading={contactsLoading}
                    notFoundContent={contactsLoading ? <Spin size="small" /> : "No contact groups"}
                  >
                    {contactGroups.length > 0 ? (
                      contactGroups.map((group) => (
                        <Option key={group.id} value={group.id}>
                          📋 {group.name || group.list_name} ({group.contact_count || 0} contacts)
                        </Option>
                      ))
                    ) : (
                      <Option disabled value="">
                        No contact groups available
                      </Option>
                    )}
                  </Select>
                    </Form.Item>
                  )
                }
              </Form.Item>

              {/* Manual Phone Number Entry - Dynamic List */}
              <Form.Item noStyle shouldUpdate={(prevValues, currentValues) => prevValues.targetSegments !== currentValues.targetSegments}>
                {({ getFieldValue }) =>
                  getFieldValue("targetSegments") === "manual" && (
                    <Form.List name="manualContacts" initialValue={[{ name: "", phone: "" }]}>
                      {(fields, { add, remove }) => (
                        <>
                          <Text strong style={{ display: "block", marginBottom: 12 }}>
                            ✍️ Enter Phone Numbers Manually
                          </Text>
                          {fields.map(({ key, name, ...restField }) => (
                            <Space key={key} style={{ display: "flex", marginBottom: 8 }} align="baseline" size="small">
                              <Form.Item
                                {...restField}
                                name={[name, "name"]}
                                rules={[{ required: false, message: "Enter name" }]}
                                style={{ marginBottom: 0, width: "200px" }}
                              >
                                <Input placeholder="Name (optional)" size="large" />
                              </Form.Item>
                              <Form.Item
                                {...restField}
                                name={[name, "phone"]}
                                rules={[
                                  { required: true, message: "Enter phone number with country code" },
                                  { pattern: /^\+?[0-9]{10,15}$/, message: "Enter valid number with country code (e.g., +919876543210)" }
                                ]}
                                style={{ marginBottom: 0, width: "250px" }}
                              >
                                <Input placeholder="+919876543210 (with country code)" size="large" prefix="📱" />
                              </Form.Item>
                              {fields.length > 1 && (
                                <Button
                                  type="text"
                                  danger
                                  icon={<MinusCircleOutlined />}
                                  onClick={() => remove(name)}
                                />
                              )}
                            </Space>
                          ))}
                          <Form.Item style={{ marginTop: 8 }}>
                            <Button
                              type="dashed"
                              onClick={() => add()}
                              block
                              icon={<PlusOutlined />}
                              size="large"
                            >
                              Add Phone Number
                            </Button>
                          </Form.Item>
                        </>
                      )}
                    </Form.List>
                  )
                }
              </Form.Item>

              {/* CSV Upload */}
              <Form.Item noStyle shouldUpdate={(prevValues, currentValues) => prevValues.targetSegments !== currentValues.targetSegments}>
                {({ getFieldValue }) =>
                  getFieldValue("targetSegments") === "upload" && (
                    <>
                      <Form.Item
                        label={
                          <Space>
                            <UploadOutlined />
                            <Text strong>Upload CSV File</Text>
                          </Space>
                        }
                        name="csvFile"
                        valuePropName="fileList"
                        getValueFromEvent={(e) => {
                          if (Array.isArray(e)) {
                            return e;
                          }
                          return e?.fileList;
                        }}
                        rules={[
                          {
                            required: true,
                            message: "Please upload a CSV file",
                          },
                        ]}
                      >
                        <Upload
                          accept=".csv,.xlsx,.xls"
                          maxCount={1}
                          beforeUpload={() => false}
                          listType="text"
                        >
                          <Button icon={<UploadOutlined />} size="large" block>
                            Click to Upload CSV/Excel
                          </Button>
                        </Upload>
                      </Form.Item>
                      <Alert
                        message="CSV Format"
                        description={
                          <>
                            <Text>Your CSV file should have these columns:</Text>
                            <ul style={{ marginTop: 8, paddingLeft: 20 }}>
                              <li><Text code>name</Text> - Contact name (optional)</li>
                              <li><Text code>phone_number</Text> - Phone number with country code (required)</li>
                            </ul>
                            <Text type="secondary" style={{ fontSize: 12 }}>
                              Example: name,phone_number<br />
                              John Doe,+1234567890
                            </Text>
                          </>
                        }
                        type="info"
                        showIcon
                        style={{ marginTop: -8 }}
                      />
                    </>
                  )
                }
              </Form.Item>

              {/* Alerts for missing data */}
              {phoneNumbers.length === 0 && (
                <Alert
                  message="No Phone Numbers Connected"
                  description="You need to connect at least one WhatsApp Business phone number to send broadcasts."
                  type="error"
                  showIcon
                  style={{ marginBottom: 16 }}
                />
              )}

              {approvedTemplates.length === 0 && form.getFieldValue("broadCastType") === "template" && (
                <Alert
                  message="No Approved Templates"
                  description="You need to create and get approval for WhatsApp message templates before creating broadcasts."
                  type="warning"
                  showIcon
                  style={{ marginBottom: 16 }}
                />
              )}

              {/* Submit Button */}
              <Form.Item>
                <Space>
                  <StyledLoginButton
                    loading={loading || BroadCastAddLoad}
                    type="primary"
                    htmlType="submit"
                    icon={<SaveOutlined />}
                    size="large"
                    disabled={phoneNumbers.length === 0}
                    style={{
                      background: "#25D366",
                      borderColor: "#25D366",
                      height: "45px",
                      minWidth: "200px"
                    }}
                  >
                    {broadCastId ? "Update Broadcast" : "Create Broadcast"}
                  </StyledLoginButton>
                  <Button
                    size="large"
                    onClick={() => navigate(-1)}
                    style={{ height: "45px" }}
                  >
                    Cancel
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          </StyledCard>
        </Col>

        {/* RIGHT SIDE - PREVIEW PANEL (span={12}) - REAL-TIME UPDATES */}
        <Col span={12}>
          <StyledCard
            title="📱 Campaign Preview"
            extra={<EyeFilled style={{ color: "#fff" }} />}
          >
            <Form.Item noStyle shouldUpdate>
              {() => (
                <Space direction="vertical" size="large" style={{ width: "100%" }}>
                  {/* Broadcast Name Preview */}
                  <div>
                    <Text strong style={{ display: "block", marginBottom: 8, color: "#2d654d" }}>
                      Campaign Name:
                    </Text>
                    <Text style={{ fontSize: 16 }}>
                      {form.getFieldValue("broadCastName") || <Text type="secondary">Not entered yet</Text>}
                    </Text>
                  </div>

                  <Divider style={{ margin: "12px 0" }} />

              {/* Template/Flow Preview */}
              <div>
                <Text strong style={{ display: "block", marginBottom: 8, color: "#2d654d" }}>
                  Message Preview:
                </Text>
                {form.getFieldValue("broadCastType") === "template" && selectedTemplate ? (
                  <Card size="small" style={{ background: "#f0f0f0" }}>
                    <Space direction="vertical" size="small" style={{ width: "100%" }}>
                      <Text strong>📄 Template: {selectedTemplate}</Text>
                      {approvedTemplates.find(t => t.name === selectedTemplate)?.components && (
                        <div style={{
                          background: "#fff",
                          padding: "12px",
                          borderRadius: "8px",
                          border: "1px solid #d9d9d9"
                        }}>
                          {approvedTemplates.find(t => t.name === selectedTemplate)?.components.map((comp, idx) => {
                            const hasVariables = comp.text?.includes("{{");
                            return (
                              <div key={idx} style={{ marginBottom: idx < approvedTemplates.find(t => t.name === selectedTemplate)?.components.length - 1 ? 12 : 0 }}>
                                {comp.type === "HEADER" && comp.format === "TEXT" && (
                                  <div>
                                    <Text strong style={{ fontSize: 14 }}>{comp.text}</Text>
                                  </div>
                                )}
                                {comp.type === "BODY" && (
                                  <div>
                                    <Text>{comp.text}</Text>
                                    {hasVariables && (
                                      <Alert
                                        message="⚠️ Variables Detected"
                                        description={
                                          <div>
                                            <Text strong>This template requires variables.</Text>
                                            <br />
                                            <Text>Please upload CSV with column mapping:</Text>
                                            <ul style={{ marginTop: 8, paddingLeft: 20 }}>
                                              {comp.text.match(/\{\{(\d+)\}\}/g)?.map((v, i) => (
                                                <li key={i}>
                                                  <Text code>Column {i + 1}</Text> → <Text strong>{v}</Text>
                                                </li>
                                              ))}
                                            </ul>
                                            <Text type="secondary" style={{ fontSize: 12 }}>
                                              CSV Example: name,value1,value2<br />
                                              John Doe,Order123,Tomorrow
                                            </Text>
                                          </div>
                                        }
                                        type="warning"
                                        showIcon
                                        style={{ marginTop: 8 }}
                                      />
                                    )}
                                  </div>
                                )}
                                {comp.type === "FOOTER" && (
                                  <div style={{ marginTop: 8 }}>
                                    <Text type="secondary" style={{ fontSize: 12 }}>{comp.text}</Text>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </Space>
                  </Card>
                ) : form.getFieldValue("broadCastType") === "flow" && form.getFieldValue("selectFlow") ? (
                  <Card size="small" style={{ background: "#f0f0f0" }}>
                    <Space direction="vertical" size="small">
                      <Text strong>🔄 Flow: {publishedFlows.find(f => f.id === form.getFieldValue("selectFlow"))?.name || form.getFieldValue("selectFlow")}</Text>
                      <Text type="secondary">Interactive flow will be sent to recipients</Text>
                    </Space>
                  </Card>
                ) : (
                  <Card size="small" style={{ background: "#f0f0f0" }}>
                    <Text type="secondary">Select template or flow to see preview</Text>
                  </Card>
                )}
              </div>

              <Divider style={{ margin: "12px 0" }} />

              {/* Target Audience Preview */}
              <div>
                <Text strong style={{ display: "block", marginBottom: 8, color: "#2d654d" }}>
                  Target Audience:
                </Text>
                {form.getFieldValue("targetSegments") === "manual" ? (
                  <Tag color="blue">✍️ Manual Selection</Tag>
                ) : form.getFieldValue("targetSegments") === "group" ? (
                  <Tag color="green">📋 Contact Group</Tag>
                ) : form.getFieldValue("targetSegments") === "upload" ? (
                  <Tag color="purple">📤 CSV Upload</Tag>
                ) : (
                  <Tag color="default">Not selected</Tag>
                )}
              </div>

              {/* Schedule Preview */}
                  <div>
                    <Text strong style={{ display: "block", marginBottom: 8, color: "#2d654d" }}>
                      Schedule:
                    </Text>
                    {form.getFieldValue("schedule") === "sendnow" ? (
                      <Tag color="green">📤 Send Immediately</Tag>
                    ) : form.getFieldValue("schedule") === "scheduled" && form.getFieldValue("scheduleDateTime") ? (
                      <Tag color="orange">📅 Scheduled: {dayjs(form.getFieldValue("scheduleDateTime")).format("DD MMM YYYY, hh:mm A")}</Tag>
                    ) : (
                      <Tag color="default">Not scheduled</Tag>
                    )}
                  </div>
                </Space>
              )}
            </Form.Item>
          </StyledCard>
        </Col>

        {/* BOTTOM SECTION - Contact Reports (Col span={24}) */}
        <Col span={24}>
          {broadCastId && (
            <>
              <Divider style={{ margin: "24px 0" }} />
              <StyledCard
                title="Contacts Report"
                extra={<UnorderedListOutlined style={{ color: "#fff" }} />}
              >
                <ContactListReports broadCastId={broadCastId} />
              </StyledCard>
            </>
          )}
        </Col>
      </Row>
    </PageContainer>
  );
}
