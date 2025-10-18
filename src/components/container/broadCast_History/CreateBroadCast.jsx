import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import View from "../Template/list/View";
import { startGetContatcsNameList } from "../../../actions/Contacts/Contacts";
import {
  Select,
  Form,
  Button,
  Dropdown,
  Menu,
  Input,
  Col,
  Row,
  Card,
  Flex,
  Radio,
  Tag,
  Modal,
  Space,
  Skeleton,
  DatePicker,
  Tabs,
  Upload,
  Typography,
  Divider,
} from "antd";
import {
  ArrowLeftOutlined,
  SaveOutlined,
  PlusSquareOutlined,
  CloseOutlined,
  MinusCircleOutlined,
  PlusOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import { startGetCreateBroadCast } from "../../../actions/BroadCastHistory/BroadCastHistory";
import showNotification from "../../common/SuccessSnac/Notification";
import { startGetWhatsAppTemplates } from "../../../actions/whatsApp/WhatsApp";
import UploadContacts from "./UploadContacts";
import { startGetBroadCastById } from "../../../actions/BroadCastHistory/BroadCastHistory";
import { resetState } from "../../../actions/BroadCastHistory/BroadCastHistory";
import {
  StyledLoginButton,
  SubmitButton,
} from "../../common/styles/GlobalStyles";
import img from "/whatsApp.png";
import Draggable from "react-draggable";
import ContactListReports from "../user/Contacts/ContactListReports";
import { UnorderedListOutlined } from "@ant-design/icons";
import { FaReply } from "react-icons/fa";
const { Option } = Select;
const { TabPane } = Tabs;
export default function CreateBroadCast() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [broadCastId, setBroadCasteId] = useState("");
  const [formData, setFormData] = useState({
    schedule: "",
    broadcastType: "",
  });
  const [csvDrop, setCsvDrop] = useState("");
  const [template, settemplate] = useState("");
  const BroadCastAddLoad = useSelector((state) => {
    return state.broadCast?.BroadCastAddLoad || false;
  });
  const contactsList = useSelector((state) => state.Contacts.namesList);
  const addLoad = useSelector((state) => state.Contacts.addload);
  const { state } = useLocation();
  const whatsApptemplates = useSelector(
    (state) => state.WhatsApp?.whatsAppTemplates
  );
  const handleCsvDropdownChange = (value) => {
    setCsvDrop(value);
    if (value === "Add") {
      setAddForCsv(true);
    } else {
      setAddForCsv(false);
    }
  };

  const whatsAppTemplatesLoad = useSelector(
    (state) => state.WhatsApp?.whatsAppTemplatesLoad
  );
  const broadCastById = useSelector((state) => {
    return state.BroadCastHistory.broadCastById;
  });
  useEffect(() => {
    if (!addLoad) {
      dispatch(startGetContatcsNameList());
    }
  }, [addLoad]);
  useEffect(() => {});
  useEffect(() => {
    if (state?.key?.id) {
      const id = state?.key?.id;
      setBroadCasteId(id);
      dispatch(startGetBroadCastById(id));
    } else {
      dispatch(resetState());
    }
  }, [state]);
  useEffect(() => {
    const newInitialData = {
      broadCastName: broadCastById?.broadCastName || "",
      broadCastMessage: broadCastById?.broadCastMessage || "",
      broadCastType: broadCastById?.broadCastType || "",
      schedule: broadCastById?.schedule || "",
      scheduleDateTime: broadCastById?.scheduleDateTime
        ? dayjs(broadCastById?.scheduleDateTime)
        : dayjs(),
      targetChannel: broadCastById?.targetChannel || "",
      targetSegments: broadCastById?.targetSegments || "",
      selectTemplate: broadCastById?.selectTemplate || "",
    };
    settemplate(broadCastById?.selectTemplate);
    form.setFieldsValue(newInitialData);
  }, [state, broadCastById]);

  useEffect(() => {
    dispatch(startGetWhatsAppTemplates());
  }, [dispatch]);
  const onFinish = (values) => {
    var formattedDate = values?.scheduleDateTime
      ? dayjs(values?.scheduleDateTime).format("YYYY-MM-DD HH:mm:ss")
      : dayjs().format("YYYY-MM-DD HH:mm:ss");
    const formData = {
      ...values,
      scheduleDateTime: formattedDate,
    };
    if (!state?.key?.id) {
      dispatch(startGetCreateBroadCast(formData)).then((res) => {
        if (res.meta.requestStatus === "fulfilled") {
          showNotification({
            type: "success",
            message: "Success",
            description: "BroadCate Created Successfully",
          });
          setBroadCasteId(res?.payload?.id);
        }
      });
    } else {
      showNotification({
        type: "error",
        message: "Error",
        description: "Update The Fields",
      });
    }
  };

  const onValuesChange = (changedValues, allValues) => {
    setFormData({ ...formData, broadcastType: allValues?.BroadcastType });
  };
  const handleTemplate = (id) => {
    const data = whatsApptemplates?.data?.find((e) => {
      return e.name == id;
    });
    settemplate(data?.name);
  };
  return (
    <>
      <Flex justify="left" style={{ margin: "10px" }}>
        <Space>
          <Button
            style={{
              background: " #2d654d",
            }}
            onClick={() => {
              navigate(-1);
            }}
            variant="text"
            icon={
              <FaReply
                style={{
                  fontSize: "18",
                  background: " #2d654d",
                  color: "#fff",
                }}
              />
            }
            sx={{
              color: "blue",
              textDecoration: "underline",
              padding: 0,
            }}
          ></Button>
          <Typography
            style={{
              color: " #2d654d",
              fontSize: "13px",
              paddingTop: "10px",
            }}
          >
            Click The Button To View Available Broadcasts.
          </Typography>
        </Space>
      </Flex>
      <Row
        gutter={[5, 10]}
        justify="center"
        align="start"
        style={{ margin: "10px", marginBottom: "10px" }}
      >
        <Col span={12}>
          <Card
            title={" Broadcast Form"}
            style={{ textAlign: "center" }}
            headStyle={{
              background: " #2d654d",
              textAlign: "left",
              color: "#fff",
            }}
            extra={<PlusOutlined style={{ color: "#fff", fontSize: "20px" }} />}
          >
            {/* <Flex
              justify="space-between"
              style={{
                backgroundColor: "#c5f6fa",
                textAlign: "left",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              <Typography>
                <b>Broadcast Form</b>
              </Typography>
              <Typography>
                <PlusOutlined />
              </Typography>
            </Flex>
            <Divider style={{ border: "1px solid gray", margin: "5px" }} /> */}
            <Form
              form={form}
              name="basic"
              onValuesChange={onValuesChange}
              onFinish={onFinish}
              autoComplete="off"
              // size="small"
              initialValues={{
                scheduleTime: null,
                Schedule: "sendNow",
                broadCastType: "template",
              }}
              layout="vertical"
            >
              <Form.Item
                label="Broadcast Name"
                name="broadCastName"
                rules={[
                  {
                    required: true,
                    message: "Broadcast Name",
                  },
                ]}
              >
                <Input placeholder="Enter  Name" />
              </Form.Item>

              {/* <Form.Item
                label="Target Channel"
                name="targetChannel"
                rules={[
                  {
                    required: true,
                    message: "Please select a role!",
                  },
                ]}
              >
                <Select
                  placeholder="Select a Target Channel"
                  onChange={(value) => {
                    setFormData((prev) => ({ ...prev, role: value }));
                  }}
                >
                  <Option value="website">Website</Option>
                  <Option value="whatsap">WhatsApp</Option>
                </Select>
              </Form.Item> */}
              <Form.Item
                label="Broadcast Type"
                name="broadCastType"
                rules={[
                  {
                    required: true,
                    message: "Please Broadcast Type !",
                  },
                ]}
              >
                <Select
                  placeholder="Select a Broadcast Type"
                  onChange={(value) => {
                    setFormData((prev) => ({ ...prev, role: value }));
                  }}
                  defaultValue={"template"}
                >
                  {/* <Option value="Send message">Send message</Option>
                  <Option value="Send message with options">
                    Send message with options
                  </Option>
                  <Option value="Trigger a path">Trigger a path</Option> */}
                  <Option value="">NAN</Option>
                  <Option value="template">Template</Option>
                </Select>
              </Form.Item>
              {form.getFieldValue("broadCastType") === "Trigger a path" && (
                <Form.Item
                  label="Select Path"
                  name="Path"
                  rules={[
                    {
                      required: true,
                      message: "Please select Path",
                    },
                  ]}
                >
                  <Select
                    placeholder="Select a Broadcast Type"
                    onChange={(value) => {
                      setFormData((prev) => ({ ...prev, role: value }));
                    }}
                  >
                    <Option value="Send message">Send message</Option>
                    <Option value="Send message with options">
                      Send message with options
                    </Option>
                    <Option value="Trigger a path">Trigger a path</Option>
                  </Select>
                </Form.Item>
              )}
              {form.getFieldValue("broadCastType") ==
                "Send message with options" && (
                <Form.List
                  name="Options"
                  initialValue={[]}
                  label="select"
                  rules={[
                    {
                      validator: async (_, fields) => {
                        if (!fields || fields.length < 1) {
                          return Promise.reject(
                            new Error("At least one button is required")
                          );
                        }
                      },
                    },
                  ]}
                >
                  {(fields, { add, remove }) => (
                    <>
                      {fields.map(({ key, name, fieldKey, field }) => (
                        <Form.Item key={key} style={{ marginBottom: "0px" }}>
                          <Space style={{ width: "100%" }}>
                            <Form.Item
                              {...field}
                              name={[name, "text"]}
                              fieldKey={[fieldKey, "text"]}
                              initialValue={`Option ${name + 1}`}
                              rules={[
                                {
                                  required: true,
                                  message: "Please input Key",
                                },
                              ]}
                            >
                              <Input style={{ width: "100%" }} />
                            </Form.Item>
                            <Form.Item
                              {...field}
                              name={[name, "type"]}
                              fieldKey={[fieldKey, "type"]}
                              //   hidden
                            >
                              <Select
                                placeholder="Select Path"
                                style={{ minWidth: 200 }}
                                onChange={(value) => {
                                  setFormData((prev) => ({
                                    ...prev,
                                    role: value,
                                  }));
                                }}
                              >
                                <Option value="Welcome new user">
                                  Welcome new user
                                </Option>
                                <Option value="Greet returning user">
                                  Greet returning user
                                </Option>
                                <Option value="Default Message">
                                  Default Message
                                </Option>
                                <Option value="Post resolution">
                                  Post resolution
                                </Option>
                                <Option value="Agent Unavailable">
                                  Agent Unavailable
                                </Option>
                              </Select>
                            </Form.Item>
                            <Button
                              type="link"
                              icon={<CloseOutlined style={{ color: "red" }} />}
                              onClick={() => remove(name)}
                            />
                          </Space>
                        </Form.Item>
                      ))}
                      <Form.Item>
                        <Button
                          icon={<PlusSquareOutlined />}
                          onClick={() => add()}
                          disabled={fields.length >= 3}
                          type="primary"
                        >
                          {" "}
                          Add
                        </Button>
                      </Form.Item>
                    </>
                  )}
                </Form.List>
              )}
              {form.getFieldValue("broadCastType") === "template" && (
                <Form.Item
                  label="Select Template"
                  name="selectTemplate"
                  rules={[
                    {
                      required: true,
                      message: "Please select Template",
                    },
                  ]}
                >
                  <Select
                    disabled={state?.key?.id}
                    placeholder="Select an Approved Template"
                    onChange={(value) => {
                      handleTemplate(value);
                    }}
                    loading={whatsAppTemplatesLoad}
                    notFoundContent={
                      whatsAppTemplatesLoad ?
                      "Loading templates..." :
                      "No approved templates found. Please create and approve templates first."
                    }
                  >
                    {whatsApptemplates?.data
                      ?.filter((template) => template.status === "APPROVED")
                      ?.map((template) => (
                        <Option key={template.id} value={template.name}>
                          {template.name} ({template.category})
                        </Option>
                      ))}
                  </Select>
                </Form.Item>
              )}
              {/* <Form.Item
                label="Broadcast Message"
                name="broadCastMessage"
                rules={[
                  {
                    required: true,
                    message: "Broadcast Message  is required",
                  },
                ]}
              >
                <ReactQuill
                  //   value={editorContent}
                  //   onChange={handleEditorChange}
                  theme="snow"
                  style={{
                    padding: "2px",
                    wordWrap: "break-word",
                    wordBreak: "break-all",
                    whiteSpace: "normal",
                    display: "flex",
                    flexDirection: "column-reverse",
                  }}
                  placeholder="Compose your Body..."
                  modules={{
                    toolbar: [
                      ["bold", "italic", "underline", "strike"],
                      ["link"],
                      // [{ font: [] }],
                      // [{ list: "ordered" }, { list: "bullet" }],

                      // [{ script: "sub" }, { script: "super" }],
                      // [{ indent: "-1" }, { indent: "+1" }],
                      // [{ size: ["small", false, "large", "huge"] }],
                      // [{ color: [] }, { background: [] }],
                      // [{ align: [] }],
                    ],
                  }}
                />
              </Form.Item>
              <Form.Item
                label="Target Segments"
                name="targetSegments"
                rules={[
                  {
                    required: true,
                    message: "Please Target Segments Type !",
                  },
                ]}
              >
                <Select
                  placeholder="Select a Target Segments Type"
                  onChange={(value) => {
                    setFormData((prev) => ({ ...prev, role: value }));
                  }}
                >
                  <Option value="all">All Users</Option>
                  <Option value="admin">Admin</Option>
                  <Option value="agent">Agent</Option>
                </Select>
              </Form.Item> */}
              <Form.Item
                label="Schedule"
                name="schedule"
                rules={[
                  { required: true, message: "Please select a category type" },
                ]}
              >
                <Radio.Group
                  options={[
                    {
                      value: "sendnow",
                      label: (
                        <Flex
                          gap="small"
                          justify="center"
                          align="center"
                          vertical
                        >
                          <b> Send Now</b>
                        </Flex>
                      ),
                    },
                    {
                      value: "scheduled",
                      label: (
                        <Space
                          gap="small"
                          justify="center"
                          align="center"
                          direction="vertical"
                        >
                          <b>Schedule</b>
                        </Space>
                      ),
                    },
                  ]}
                  onChange={(e) => {
                    form.setFieldsValue({ Schedule: e.target.value });
                  }}
                />
              </Form.Item>
              {form.getFieldValue("schedule") === "scheduled" && (
                <Form.Item
                  label="Schedule Date & Time"
                  name="scheduleDateTime"
                  rules={[
                    {
                      required: true,
                      message: "Please select a date and time for scheduling",
                    },
                  ]}
                >
                  <DatePicker
                    showTime
                    placeholder="Select Date & Time"
                    style={{ width: "100%" }}
                    format="YYYY-MM-DD HH:mm:ss"
                  />
                </Form.Item>
              )}
              {/* <Form.Item
                label="Contacts"
                name="contactsType"
                rules={[
                  { required: true, message: "Please select a Contacts type" },
                ]}
              >
                <Radio.Group
                  options={[
                    {
                      value: "contactList",
                      label: (
                        <Flex
                          gap="small"
                          justify="center"
                          align="center"
                          direction="vertical"
                        >
                          <b>ContactList</b>
                        </Flex>
                      ),
                    },
                    {
                      value: "manualuploading",
                      label: (
                        <Space
                          gap="small"
                          justify="center"
                          align="center"
                          direction="vertical"
                        >
                          <b>Manual Uploading</b>
                        </Space>
                      ),
                    },
                  ]}
                  onChange={(e) => {
                    form.setFieldsValue({ contactsType: e.target.value });
                  }}
                />
              </Form.Item>
              {form.getFieldValue("contactsType") === "contactList" && (
                <Form.Item
                  label="Contacts List"
                  name="contact"
                  rules={[
                    {
                      required: true,
                      message: "Please select contact",
                    },
                  ]}
                >
                  <Select>
                    <Option value={"b1"}>Bot1</Option>
                  </Select>
                </Form.Item>
              )}
              {form.getFieldValue("contactsType") === "manualuploading" && (
                <Form.Item
                  // label="Contacts List"
                  name="tabeSelction"
                  rules={[
                    {
                      required: true,
                      message: "Please select contact",
                    },
                  ]}
                >
                  <Tabs
                    defaultActiveKey="1"
                    onChange={(key) => console.log(key)}
                  >
                    <TabPane tab="individual" key="1">
                      <Form.List name="users">
                        {(fields, { add, remove }) => (
                          <>
                            {fields.map(({ key, name, ...restField }) => (
                              <Space
                                key={key}
                                style={{
                                  display: "flex",
                                  marginBottom: 8,
                                }}
                                align="baseline"
                              >
                                <Form.Item
                                  {...restField}
                                  name={[name, "first"]}
                                  rules={[
                                    {
                                      required: true,
                                      message: "Missing first name",
                                    },
                                  ]}
                                >
                                  <Input placeholder="Enter Variable" />
                                </Form.Item>
                                <Form.Item
                                  {...restField}
                                  name={[name, "last"]}
                                  rules={[
                                    {
                                      required: true,
                                      message: "Missing last name",
                                    },
                                  ]}
                                >
                                  <Input placeholder="Enter Value" />
                                </Form.Item>
                                <MinusCircleOutlined
                                  style={{ color: "red" }}
                                  onClick={() => remove(name)}
                                />
                              </Space>
                            ))}
                            <Flex justify="center">
                              <Form.Item>
                                <Button
                                  style={{ backgroundColor: "orange" }}
                                  type="dashed"
                                  onClick={() => add()}
                                  block
                                  icon={<PlusOutlined />}
                                >
                                  Add Attribute/Variable
                                </Button>
                              </Form.Item>
                            </Flex>
                          </>
                        )}
                      </Form.List>
                    </TabPane>
                    <TabPane tab="Uploading" key="2">
                      <Row gutter={[16, 16]}>
                        <Col span={12}>
                          <Form.Item
                            name="csv_file"
                            label="Upload CSV"
                            rules={[
                              {
                                required: true,
                                message: "Please upload a CSV file!",
                              },
                            ]}
                          >
                            <Upload
                              accept=".csv"
                              beforeUpload={(file) => {
                                const isCSV = file.type === "text/csv";
                                if (!isCSV) {
                                  alert("You can only upload CSV files!");
                                }
                                return isCSV || Upload.LIST_IGNORE;
                              }}
                              maxCount={1}
                              // onChange={handleFileChange} // Set the csvFile state
                            >
                              <Button icon={<UploadOutlined />}>
                                Click to Upload
                              </Button>
                            </Upload>
                          </Form.Item>
                        </Col>
                        <Col span={12}>
                          <Form.Item label="Options" required>
                            <Select
                              placeholder="Select Option"
                              // onChange={handleCsvDropdownChange}
                              // value={csvDrop}
                            >
                              <Select.Option value="Add">Add</Select.Option>
                              <Select.Option value="Remove">
                                Remove
                              </Select.Option>
                            </Select>
                          </Form.Item>
                        </Col>
                      </Row>
                    </TabPane>
                  </Tabs>
                </Form.Item>
              )} */}

              <Form.Item label={null}>
                {!broadCastById?.id ? (
                  <Space>
                    <StyledLoginButton
                      loading={BroadCastAddLoad}
                      type="primary"
                      htmlType="submit"
                      icon={<SaveOutlined />}
                      style={{ height: "30px" }}
                    >
                      Publish Broadcast
                    </StyledLoginButton>
                    {/* <Button
                      type="primary"
                      htmlType="submit"
                      icon={<SaveOutlined />}
                      disabled
                    >
                      Save Draft
                    </Button> */}
                  </Space>
                ) : (
                  <Space>
                    <StyledLoginButton
                      loading={BroadCastAddLoad}
                      type="primary"
                      htmlType="submit"
                      icon={<SaveOutlined />}
                      style={{ height: "30px" }}
                    >
                      Update Broadcast
                    </StyledLoginButton>
                  </Space>
                )}
              </Form.Item>
            </Form>
          </Card>
        </Col>
        <Col
          span={12}
          // className="thin-scrollbar"
          // style={{ maxHeight: "86vh", overflowY: "auto" }}
        >
          <UploadContacts
            broadCastId={broadCastId}
            selectedTemplate={template}
          />
        </Col>
        <Col span={24}>
          {broadCastId && (
            <>
              <Divider style={{ border: "1px solid gray", margin: "5px" }} />
              <Card
                title={" Contacts Report"}
                style={{ textAlign: "center" }}
                headStyle={{
                  background: " #2d654d",
                  textAlign: "left",
                  color: "#fff",
                }}
                extra={<UnorderedListOutlined style={{ color: "#fff" }} />}
              >
                <ContactListReports broadCastId={broadCastId} />
              </Card>
            </>
          )}
        </Col>
      </Row>
    </>
  );
}
