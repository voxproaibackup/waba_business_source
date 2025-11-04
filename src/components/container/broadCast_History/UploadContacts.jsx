/**
 * ============================================================================
 * UPLOAD CONTACTS COMPONENT
 * ============================================================================
 *
 * PURPOSE:
 * This component handles uploading contacts to a broadcast campaign after it's created.
 * It supports multiple upload methods: Contact Lists, Manual Entry, and CSV File Upload.
 *
 * KEY FEATURES:
 * 1. Contact List Selection - Choose from existing contact groups
 * 2. CSV File Upload - Bulk upload contacts from Excel/CSV files
 * 3. Template Mapping - Map template variables to contact data
 * 4. Real-time Sync - Syncs uploaded contacts with broadcast campaign
 *
 * WORKFLOW:
 * 1. User creates broadcast campaign → gets broadCastId
 * 2. Component enables after broadCastId is available
 * 3. User selects upload method (Contact List or CSV)
 * 4. User maps template variables if template is selected
 * 5. Contacts are uploaded and mapped to broadcast
 * 6. ContactListReports shows upload status and statistics
 *
 * COMPONENT PROPS:
 * @param {number} broadCastId - Broadcast campaign ID (from CreateBroadCast)
 * @param {object} selectedTemplate - Selected WhatsApp template object
 *
 * INTEGRATION POINTS:
 * - Redux Actions: startGetBroadCasteMapping, startGetContatcsNameList
 * - Backend API: POST /api/v1/broadcasts/add (contact mapping)
 * - Child Components: TemplateInputs (variable mapping)
 *
 * ============================================================================
 */

import React, { useState, useEffect } from "react";
import {
  Select,
  Form,
  Button,
  Input,
  Col,
  Row,
  Card,
  Space,
  Radio,
  Tabs,
  Upload,
  Flex,
} from "antd";
import {
  UploadOutlined,
  PlusOutlined,
  MinusCircleOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { startGetBroadCastContacts } from "../../../actions/BroadCastHistory/BroadCastHistory";
import TemplateInputs from "./TemplateInputs";
import { startGetContatcsNameList } from "../../../actions/Contacts/Contacts";
import {
  StyledLoginButton,
  SubmitButton,
} from "../../common/styles/GlobalStyles";
import { startGetBroadCasteMapping } from "../../../actions/BroadCastHistory/BroadCastHistory";
import showNotification from "../../common/SuccessSnac/Notification";

const { TabPane } = Tabs;
const { Option } = Select;

/**
 * UPLOAD CONTACTS MAIN COMPONENT
 * Manages contact upload for broadcast campaigns
 */
export default function UploadContacts({ broadCastId, selectedTemplate }) {
  // ========== FORM & NAVIGATION ==========
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // ========== LOCAL STATE ==========
  const [contactsType, setContactsType] = useState("contactList"); // Upload method: "contactList" or "manualuploading"
  const [temp, setTemp] = useState(""); // Selected template object
  const [contact, setContact] = useState(""); // Selected contact list ID

  // ========== REDUX STATE ==========
  const contacts = useSelector((state) => state.BroadCastHistory.contacts); // All broadcast contacts
  const addLoad = useSelector((state) => state.Contacts.addload); // Loading state for adding contacts
  const contactsList = useSelector((state) => state.Contacts.namesList); // Available contact groups/lists
  // const onFinish = (values) => {
  //   const wabadata = { ...values };
  //   delete wabadata.contactsType;
  //   delete wabadata.contact;
  //   const wabadataArray = Object.entries(wabadata).map(([key, value]) => ({
  //     [key]: value,
  //   }));
  //   const header = [];
  //   const hederplace = [];

  //   const body = [];
  //   const bodyplace = [];
  //   wabadataArray.forEach((entry) => {
  //     const [key, value] = Object.entries(entry)[0];
  //     if (key.includes("H")) {
  //       header.push({ [key]: value });
  //     }
  //     if (key.includes("B")) {
  //       body.push({ [key]: value });
  //     }
  //     console.log(header, body);
  //   });
  //   header.forEach((entry, index) => {
  //     const [key, value] = Object.entries(entry)[0];
  //     hederplace.push({ [`{{${index + 1}}}`]: value });
  //   });
  //   body.forEach((entry, index) => {
  //     const [key, value] = Object.entries(entry)[0];
  //     bodyplace.push({ [`{{${index + 1}}}`]: value });
  //   });
  //   const formData = {
  //     broadCastId: broadCastId,
  //     contactId: values.contact,

  //     wabaHeader: [
  //       {
  //         header: {
  //           ...hederplace,
  //         },
  //       },
  //       {
  //         body: {
  //           ...bodyplace,
  //         },
  //       },
  //     ],
  //   };
  //   dispatch(startGetBroadCasteMapping(formData)).then((res) => {
  //     showNotification({
  //       type: "success",
  //       message: "Success",
  //       description: "Contacts Mapped Successfully",
  //     });
  //     form.resetFields();
  //   });
  // };
  const headerContent = temp?.components?.find((e) => {
    return e.type == "HEADER";
  });
  console.log(headerContent, "headerContent");
  const onFinish = (values) => {
    const wabadata = { ...values };
    delete wabadata.contactsType;
    delete wabadata.contact;
    const wabadataArray = Object.entries(wabadata).map(([key, value]) => ({
      [key]: value,
    }));
    const header = [];
    const hederplace = [];
    const body = [];
    const bodyplace = [];
    wabadataArray.forEach((entry) => {
      const [key, value] = Object.entries(entry)[0];
      if (key.includes("H")) {
        header.push({ [key]: value });
      }
      if (key.includes("B")) {
        body.push({ [key]: value });
      }
      console.log(header, body);
    });

    header.forEach((entry, index) => {
      const [key, value] = Object.entries(entry)[0];
      hederplace.push({ [`{{${index + 1}}}`]: value });
    });

    body.forEach((entry, index) => {
      const [key, value] = Object.entries(entry)[0];
      bodyplace.push({ [`{{${index + 1}}}`]: value });
    });
    const formData = {
      broadCastId: broadCastId,
      contactId: values.contact,
    };
    formData.wabaHeader = [];
    formData.wabaHeader.push({
      temp_type: headerContent?.format?.toLowerCase(),
    });
    if (hederplace.length > 0 || headerContent?.example) {
      formData.wabaHeader.push({
        header: {
          ...(headerContent?.example ? [{ "{{1}}": values?.media }] : {}),
          ...(hederplace?.length > 0 ? hederplace : {}),
        },
      });
    }
    if (bodyplace.length > 0) {
      formData.wabaHeader.push({
        body: {
          ...bodyplace,
        },
      });
    }
    dispatch(startGetBroadCasteMapping(formData)).then((res) => {
      showNotification({
        type: "success",
        message: "Success",
        description: "Contacts Mapped Successfully",
      });
      form.resetFields();
    });
  };

  const onValuesChange = (changedValues, allValues) => {
    console.log(allValues, "alldataaaaa");
  };
  useEffect(() => {
    if (!addLoad) {
      dispatch(startGetContatcsNameList());
    }
  }, [addLoad]);
  useEffect(() => {
    form.setFieldsValue({ contactsType });
  }, [contactsType]);
  return (
    <Card
      title={
        <Space direction="vertical" size={0}>
          <div style={{ fontSize: "16px", fontWeight: "bold" }}>📤 Contacts Uploading</div>
          <div style={{ fontSize: "12px", fontWeight: "normal", opacity: 0.9 }}>
            {broadCastId
              ? "Upload contacts to your broadcast campaign"
              : "⚠️ Create broadcast first to enable contact upload"}
          </div>
        </Space>
      }
      style={{ textAlign: "center" }}
      headStyle={{ background: " #2d654d", textAlign: "left", color: "#fff", minHeight: "70px" }}
      extra={<UploadOutlined style={{ color: "#fff", fontSize: "20px" }} />}
    >
      <Flex
        className="thin-scrollbar"
        style={{ maxHeight: "72vh", overflowY: "auto" }}
      >
        {/*
          ============================================================
          CONTACTS UPLOAD FORM
          ============================================================
          - Disabled until broadCastId is available (campaign created)
          - Supports two upload methods:
            1. Contact List: Select from existing contact groups
            2. Manual Upload: CSV file upload with Excel support
          - Template variable mapping for personalization
          ============================================================
        */}
        <Form
          form={form}
          name="uploadContacts"
          onFinish={onFinish}
          onValuesChange={onValuesChange}
          autoComplete="off"
          disabled={!broadCastId}
          initialValues={{
            contactsType: "contactList",
          }}
          layout="vertical"
        >
          <Form.Item
            label="Contacts"
            name="contactsType"
            rules={[
              { required: true, message: "Please select a Contacts type" },
            ]}
          >
            <Radio.Group
              value={contactsType}
              onChange={(e) => setContactsType(e.target.value)}
            >
              <Radio value="contactList">
                <b>ContactList</b>
              </Radio>
              <Radio disabled value="manualuploading">
                <b>Manual Uploading</b>
              </Radio>
            </Radio.Group>
          </Form.Item>
          {contactsType === "contactList" && (
            <Form.Item
              label="Contacts List"
              name="contact"
              rules={[{ required: true, message: "Please select a contact" }]}
            >
              <Select
                onChange={(value) => {
                  setContact(value);
                }}
              >
                {contactsList?.length > 0 &&
                  contactsList?.map((e, i) => (
                    <Select.Option key={i} value={e?.id}>
                      {e?.name}
                    </Select.Option>
                  ))}
              </Select>
            </Form.Item>
          )}
          {contactsType === "manualuploading" && (
            <Form.Item
              name="tabeSelction"
              // rules={[{ required: true, message: "Please select contact" }]}
            >
              <Tabs defaultActiveKey="1">
                {/* <TabPane tab="Individual" key="Individual">
                  <Form.List name="users">
                    {(fields, { add, remove }) => (
                      <>
                        {fields.map(({ key, name, fieldKey, ...restField }) => (
                          <Space
                            key={key}
                            style={{ display: "flex", marginBottom: 8 }}
                            align="baseline"
                          >
                            <Form.Item
                              {...restField}
                              name={[name, "first"]}
                              fieldKey={[fieldKey, "first"]}
                              rules={[
                                {
                                  required: true,
                                  message: "Missing Variable ",
                                },
                              ]}
                            >
                              <Input placeholder="Enter Variable" />
                            </Form.Item>
                            <Form.Item
                              {...restField}
                              name={[name, "last"]}
                              fieldKey={[fieldKey, "last"]}
                              rules={[
                                {
                                  required: true,
                                  message: "Missing Value",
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
                        <Form.Item>
                          <Button
                            type="dashed"
                            onClick={() => add()}
                            block
                            icon={<PlusOutlined />}
                            style={{ backgroundColor: "orange" }}
                          >
                            Add Attribute/Variable
                          </Button>
                        </Form.Item>
                      </>
                    )}
                  </Form.List>
                </TabPane> */}

                <TabPane tab="Uploading" key="Uploading">
                  <Row gutter={[16, 16]}>
                    <Col span={12}>
                      <Form.Item
                        name="name"
                        label="Name"
                        rules={[
                          {
                            required: true,
                            message: "Please Enter Name!",
                          },
                        ]}
                      >
                        <Input></Input>
                      </Form.Item>
                    </Col>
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
                        >
                          <Button icon={<UploadOutlined />}>
                            Click to Upload
                          </Button>
                        </Upload>
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        label="Options"
                        name={"option"}
                        rules={[
                          {
                            required: true,
                            message: "Please Select upload Type",
                          },
                        ]}
                      >
                        <Select placeholder="Select Option">
                          <Option value="Add">Add</Option>
                          <Option value="Remove">Remove</Option>
                        </Select>
                      </Form.Item>
                    </Col>
                  </Row>
                </TabPane>
              </Tabs>
            </Form.Item>
          )}
          {selectedTemplate && (
            <Row>
              {/* <Col span={24}>
                <Card
                  size="small"
                  style={{
                    background: `url(${img}) no-repeat center center`,

                    backgroundSize: "cover",
                  }}
                >
                  <View data={selectedTemplate} />
                </Card>
              </Col> */}
              <Col span={24}>
                <TemplateInputs
                  selectedTemplate={selectedTemplate}
                  selectedContact={contact}
                  form={form}
                  setTemp={setTemp}
                />
              </Col>
            </Row>
          )}
          <Form.Item label={null} style={{ margin: "20px" }}>
            <Space>
              <StyledLoginButton
                type="primary"
                htmlType="submit"
                icon={<UploadOutlined />}
                style={{ height: "30px" }}
              >
                Upload Contacts
              </StyledLoginButton>
            </Space>
          </Form.Item>
        </Form>
      </Flex>
    </Card>
  );
}
