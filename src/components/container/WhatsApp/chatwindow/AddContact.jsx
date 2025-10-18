import React, { useState, useEffect } from "react";
import { Form, Input, Button, Row, Col, Select } from "antd";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { isValidPhoneNumber } from "react-phone-number-input";
import {
  StyledInput,
  StyledLoginButton,
  StyledLoginInput,
  StyledSelect,
  StyledInputSelect,
  StyledPhoneInput,
} from "../../../common/styles/GlobalStyles";
import { MdOutlineContactPage } from "react-icons/md";
import {
  startGetWhatsAppContactList,
  startGetWhatsAppAddContact,
  startGetWhatsAppUpdateContact,
} from "../../../../actions/whatsApp/chat";
import { useDispatch, useSelector } from "react-redux";

const ContactForm = ({ handleCancel, contact }) => {
  const dispatch = useDispatch();
  const [phone, setPhone] = useState(contact ? contact?.phone_number : "");
  const [form] = Form.useForm();

  useEffect(() => {
    if (contact) {
      const formattedPhone = contact.phone_number.startsWith("+")
        ? contact.phone_number
        : `+${contact.phone_number}`;

      setPhone(formattedPhone);
      form.setFieldsValue({ phone_number: formattedPhone });
    }
  }, [contact, form]);

  const handleSubmit = (values) => {
    const cleanedNumber = values.phone_number.replace("+", "");
    const formData = {
      phone_number: cleanedNumber,
      name: values.name,
    };
    if (contact) {
      const updateFormData = {
        id: contact?.id,
        displayName: values.name,
      };
      dispatch(startGetWhatsAppUpdateContact(updateFormData)).then((result) => {
        if (result.meta.requestStatus === "fulfilled") {
          dispatch(startGetWhatsAppContactList());
          handleCancel();
          form.resetFields("");
        }
      });
    } else {
      dispatch(startGetWhatsAppAddContact(formData)).then((result) => {
        if (result.meta.requestStatus === "fulfilled") {
          dispatch(startGetWhatsAppContactList());
          handleCancel();
          form.resetFields("");
        }
      });
    }
  };

  const addLoading = useSelector((state) => {
    return state.chatSlice?.addContactLoad || false;
  });

  const updateLoading = useSelector((state) => {
    return state.chatSlice?.updateContactLoad || false;
  });

  return (
    <>
      <Form
        form={form}
        onFinish={handleSubmit}
        size="small"
        layout="vertical"
        style={{ padding: 10 }}
      >
        <Row gutter={16} style={{ padding: 20 }}>
          {/* <Col span={24}>
            <Form.Item
              name="chanel"
              label="Select Channel"
              rules={[{ required: true, message: "Please Select Channel" }]}
            >
              <StyledInputSelect>
                <Option>"hi"</Option>
              </StyledInputSelect>
            </Form.Item>
          </Col> */}
          <Col span={24}>
            <Form.Item
              name="phone_number"
              label="Phone Number"
              rules={[
                {
                  required: true,
                  message: "Please input your phone number",
                },
                {
                  validator: (_, value) => {
                    if (!value || isValidPhoneNumber(value)) {
                      return Promise.resolve();
                    }
                    return Promise.reject("Invalid phone number");
                  },
                },
              ]}
            >
              <StyledPhoneInput
                defaultCountry="IN"
                style={{ width: "100%" }}
                value={phone}
                onChange={(value) => {
                  setPhone(value);
                  form.setFieldsValue({ phone_number: value });
                }}
                international
                countryCallingCodeEditable={false}
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              name="name"
              label="Name"
              rules={[
                {
                  required: true,
                  message: "Please enter contact name",
                },
              ]}
            >
              <StyledLoginInput
                style={{ width: "100%" }}
                size="small"
                placeholder="Enter your name"
              />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item style={{ textAlign: "center" }}>
          <StyledLoginButton
            style={{ width: "70%" }}
            loading={addLoading || updateLoading}
            htmlType="submit"
            icon={<MdOutlineContactPage />}
          >
            Add Contact
          </StyledLoginButton>
        </Form.Item>
      </Form>
    </>
  );
};

export default ContactForm;
