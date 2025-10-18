import React, { useState, useId } from "react";
import {
  Form,
  Input,
  Checkbox,
  Radio,
  Select,
  DatePicker,
  Button,
  Flex,
  Row,
  Divider,
  Typography,
} from "antd";
import DynamicForm from "./FormContent/FlowJson";
const RenderContent = ({ previewData, setButtonLabel }) => {
  const uniqueId = useId();
  const screenData = previewData?.layout?.children;
  console.log(previewData, screenData, "previewData");
  const [form] = Form.useForm();
  const onFinish = (values) => {
    if (screenData.terminal) {
      console.log("Form completed:", values);
    } else {
      console.log("Navigating to next screen with values:", values);
    }
  };
  const renderFormItem = (item) => {
    switch (item.type) {
      case "TextHeading":
        return <Typography.Title level={5}>{item.text}</Typography.Title>;
      case "TextSubheading":
        return (
          <Typography style={{ fontSize: "15px" }}>{item.text}</Typography>
        );
      case "TextCaption":
        return (
          <Typography style={{ fontSize: "12px" }}>{item.text}</Typography>
        );
      case "TextBody":
        return <Typography.Text>{item.text}</Typography.Text>;
      case "TextInput":
        return (
          <>
            <Form.Item
              name={item.name}
              label={item.label}
              rules={[
                {
                  required: item.required,
                  message: `${item.label} is required`,
                },

                ...(() => {
                  switch (item["input-type"]) {
                    case "email":
                      return [
                        {
                          type: "email",
                          message: "Please enter a valid email address",
                        },
                      ];
                    case "phone":
                      return [
                        {
                          pattern: /^\+?[\d\s-]{10,}$/,
                          message: "Please enter a valid phone number",
                        },
                      ];
                    case "number":
                      return [
                        {
                          type: "number",
                          transform: (value) => (value ? Number(value) : value),
                          message: "Please enter a valid number",
                        },
                      ];
                    case "passcode":
                      return [
                        {
                          pattern: /^\d{6}$/,
                          message: "Passcode must be exactly 6 digits",
                        },
                      ];
                    case "password":
                      return [
                        {
                          min: 8,
                          message:
                            "Password must be at least 8 characters long",
                        },
                        {
                          pattern:
                            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                          message:
                            "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character",
                        },
                      ];
                    default:
                      return [];
                  }
                })(),
              ]}
            >
              {(() => {
                switch (item["input-type"]) {
                  case "text":
                    return <Input placeholder={`Enter ${item.label}`} />;
                  case "password":
                    return (
                      <Input.Password placeholder={`Enter ${item.label}`} />
                    );
                  case "email":
                    return (
                      <Input type="email" placeholder={`Enter ${item.label}`} />
                    );
                  case "number":
                    return (
                      <Input
                        type="number"
                        placeholder={`Enter ${item.label}`}
                      />
                    );
                  case "passcode":
                    return (
                      <Input.Password
                        placeholder={`Enter ${item.label}`}
                        maxLength={6}
                      />
                    );
                  case "phone":
                    return (
                      <Input type="tel" placeholder={`Enter ${item.label}`} />
                    );
                  default:
                    return <Input placeholder={`Enter ${item.label}`} />;
                }
              })()}
            </Form.Item>
            <Form.Item style={{ margin: "0px" }}>
              <Divider style={{ margin: "0px" }} />
            </Form.Item>
          </>
        );
      case "TextArea":
        return (
          <>
            <Form.Item
              name={item.name}
              label={item.label}
              rules={[
                {
                  required: item.required,
                  message: `${item.label} is required`,
                },
              ]}
            >
              <Input.TextArea
                placeholder={`Enter ${item.label} `}
                maxLength={600}
                showCount
              />
            </Form.Item>
            <Form.Item style={{ margin: "0px" }}>
              {" "}
              <Divider style={{ margin: "0px" }}></Divider>
            </Form.Item>
          </>
        );

      case "CheckboxGroup":
        return (
          <>
            <Form.Item name={item.name} label={item.label}>
              <Checkbox.Group>
                {item["data-source"]?.map((option, i) => (
                  <Checkbox key={i} value={option?.id}>
                    {option?.title}
                  </Checkbox>
                ))}
              </Checkbox.Group>
            </Form.Item>
            <Form.Item style={{ margin: "0px" }}>
              {" "}
              <Divider style={{ margin: "0px" }}></Divider>
            </Form.Item>
          </>
        );

      case "RadioButtonsGroup":
        return (
          <>
            <Form.Item name={item.name} label={item.label}>
              <Radio.Group>
                {item["data-source"]?.map((option, i) => (
                  <Radio key={i} value={option?.id}>
                    {option.title}
                  </Radio>
                ))}
              </Radio.Group>
            </Form.Item>
            <Form.Item style={{ margin: "0px" }}>
              {" "}
              <Divider style={{ margin: "0px" }}></Divider>
            </Form.Item>
          </>
        );

      case "Dropdown":
        return (
          <Form.Item name={item.name} label={item.label}>
            <Select placeholder={`Select ${item.label}`}>
              {item["data-source"]?.map((option, i) => (
                <Select.Option key={i} value={option.id}>
                  {option.title}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        );

      case "DatePicker":
        return (
          <>
            <Form.Item name={item.name} label={item.label}>
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>
            <Form.Item style={{ margin: "0px" }}>
              {" "}
              <Divider style={{ margin: "0px" }}></Divider>
            </Form.Item>
          </>
        );
      case "Image":
        return (
          <>
            {item.src && (
              <img
                src={atob(item.src)}
                alt={item.alt || "Image"}
                style={{ width: "100%", height: item.height }}
              />
            )}
          </>
        );

      case "Footer":
        return setButtonLabel(item?.label);
      // <Form.Item>
      //   <Button type="primary" htmlType="submit">
      //     {item.label}
      //   </Button>
      // </Form.Item>

      default:
        return null;
    }
  };
  const data = {
    version: "6.0",
    screens: [
      {
        id: "IVR_FLOW",
        layout: {
          type: "SingleColumnLayout",
          children: [
            {
              type: "RadioButtonsGroup",
              name: "select_season",
              label: "Select season:",
              "data-source": "${data.seasons}",
            },
            {
              type: "RadioButtonsGroup",
              name: "select_main_option",
              label: "Select main option:",
              visible: "${data.show_main_options}",
              "data-source": "${data.main_options}",
            },
            {
              type: "TextInput",
              name: "application_number",
              label: "Enter application number:",
              visible: "${data.show_raise_claim_fields}",
            },
            {
              type: "RadioButtonsGroup",
              name: "select_loss_type",
              label: "Select loss type:",
              visible: "${data.show_raise_claim_fields}",
              "data-source": "${data.loss_types}",
            },
            {
              type: "TextInput",
              name: "date_of_loss",
              label: "Enter date of loss (DD-MM-YYYY):",
              visible: "${data.show_raise_claim_fields}",
            },
            {
              type: "Button",
              name: "submit_claim",
              label: "Submit Claim",
              visible: "${data.show_raise_claim_fields}",
              "on-click-action": {
                name: "submit_claim",
                payload: {},
              },
            },
            {
              type: "TextInput",
              name: "ticket_number",
              label: "Enter ticket number:",
              visible: "${data.show_check_status_fields}",
            },
            {
              type: "Button",
              name: "check_ticket",
              label: "Check Ticket",
              visible: "${data.show_check_status_fields}",
              "on-click-action": {
                name: "validate_ticket",
                payload: {},
              },
            },
            {
              type: "Text",
              name: "error_message",
              label: "Error: Invalid ticket number. Please try again.",
              visible: "${data.show_error_message}",
            },
            {
              type: "Button",
              name: "intimate_claim",
              label: "Intimate Claim",
              visible: "${data.show_status_options}",
              "on-click-action": {
                name: "intimate_claim",
                payload: {},
              },
            },
            {
              type: "Button",
              name: "return_main_menu",
              label: "Return to Main Menu",
              visible: "${data.show_status_options}",
              "on-click-action": {
                name: "return_main_menu",
                payload: {},
              },
            },
            {
              type: "Button",
              name: "speak_representative",
              label: "Speak with Representative",
              visible: "${data.show_status_options}",
              "on-click-action": {
                name: "speak_representative",
                payload: {},
              },
            },
            {
              type: "Button",
              name: "connect_representative",
              label: "Connect to Representative",
              visible: "${data.show_general_queries}",
              "on-click-action": {
                name: "connect_representative",
                payload: {},
              },
            },
            {
              type: "Footer",
              label: "Complete",
              "on-click-action": {
                name: "complete",
                payload: {},
              },
            },
          ],
        },
        title: "Oriental Insurance IVR",
        terminal: true,
        success: true,
        data: {
          seasons: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                title: { type: "string" },
                "on-select-action": { type: "object" },
              },
            },
            __example__: [
              {
                id: "kharif",
                title: "Kharif",
                "on-select-action": {
                  name: "update_data",
                  payload: {
                    show_main_options: true,
                  },
                },
              },
              {
                id: "rabi",
                title: "Rabi",
                "on-select-action": {
                  name: "update_data",
                  payload: {
                    show_main_options: true,
                  },
                },
              },
              {
                id: "summer",
                title: "Summer",
                "on-select-action": {
                  name: "update_data",
                  payload: {
                    show_main_options: true,
                  },
                },
              },
            ],
          },
          main_options: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                title: { type: "string" },
                "on-select-action": { type: "object" },
              },
            },
            __example__: [
              {
                id: "raise_claim",
                title: "Raise a new ticket claim",
                "on-select-action": {
                  name: "update_data",
                  payload: {
                    show_raise_claim_fields: true,
                    show_check_status_fields: false,
                    show_general_queries: false,
                    show_error_message: false,
                    show_status_options: false,
                  },
                },
              },
              {
                id: "check_status",
                title: "Check the status of an existing ticket",
                "on-select-action": {
                  name: "update_data",
                  payload: {
                    show_raise_claim_fields: false,
                    show_check_status_fields: true,
                    show_general_queries: false,
                    show_error_message: false,
                    show_status_options: false,
                  },
                },
              },
              {
                id: "general_queries",
                title: "General queries",
                "on-select-action": {
                  name: "update_data",
                  payload: {
                    show_raise_claim_fields: false,
                    show_check_status_fields: false,
                    show_general_queries: true,
                    show_error_message: false,
                    show_status_options: false,
                  },
                },
              },
            ],
          },
          loss_types: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                title: { type: "string" },
              },
            },
            __example__: [
              { id: "flood", title: "Flood" },
              { id: "pest", title: "Pest havoc loss" },
              { id: "cyclone", title: "Cyclone" },
              { id: "unseasonal", title: "Unseasonal" },
              { id: "unusual_rains", title: "Unusual seasonal rains" },
              { id: "others", title: "Others" },
            ],
          },
          show_main_options: {
            type: "boolean",
            __example__: false,
          },
          show_raise_claim_fields: {
            type: "boolean",
            __example__: false,
          },
          show_check_status_fields: {
            type: "boolean",
            __example__: false,
          },
          show_general_queries: {
            type: "boolean",
            __example__: false,
          },
          show_error_message: {
            type: "boolean",
            __example__: false,
          },
          show_status_options: {
            type: "boolean",
            __example__: false,
          },
        },
      },
    ],
  };
  return (
    <>
      {/* <DynamicForm flowJson={data} /> */}
      <Form
        form={form}
        size="small"
        layout="vertical"
        onFinish={onFinish}
        style={{ width: "100%" }}
      >
        {screenData?.[0]?.children
          ? screenData?.[0]?.children?.map((item, index) => (
              <div key={`${uniqueId}-child-${index}`}>
                {renderFormItem(item)}
              </div>
            ))
          : screenData?.map((item, index) => (
              <div key={`${uniqueId}-screen-${index}`}>
                {renderFormItem(item)}
              </div>
            ))}
      </Form>
    </>
  );
};

export default RenderContent;
