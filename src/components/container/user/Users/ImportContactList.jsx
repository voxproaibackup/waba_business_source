import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Upload,
  Radio,
  message,
  Row,
  Col,
  Typography,
  Select,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import * as XLSX from "xlsx";
import CountrySelect from "react-select-country-list";
const { Title } = Typography;
const ContactListUpload = () => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const [country, setCountry] = useState("single");
  const [fileValid, setFileValid] = useState(false);
  const countries = CountrySelect();
  const handleFileChange = (info) => {
    if (info.file.status === "done") {
      message.success(`${info.file.name} file uploaded successfully`);
      setFileValid(true);
    } else if (info.file.status === "error") {
      message.error(`${info.file.name} file upload failed.`);
      setFileValid(false);
    }
    setFileList(info.fileList);
  };
  const handleUpload = (values) => {
    console.log(values);
  };
  return (
    <Form layout="vertical" form={form} onFinish={handleUpload}>
      <Form.Item
        label="Select Channel"
        name="channel"
        rules={[{ required: true, message: "Please select a channel." }]}
      >
        <Select>
          <Option value="Whatsapp">Whatsapp</Option>
        </Select>
      </Form.Item>
      <Form.Item label="Select Country" name={"country"} required>
        <Radio.Group
          name="radiogroup"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          defaultValue={"single"}
          options={[
            {
              value: "single",
              label: "Single Country",
            },
            {
              value: "multiple",
              label: "Multiple Countries",
            },
          ]}
        />
      </Form.Item>
      {country == "single" ? (
        <Form.Item
          label="Select Country"
          name="selectedCountry"
          rules={[
            {
              required: true,
              message: "Please select Country",
            },
          ]}
        >
          <Select placeholder="Select Country" style={{ width: "100%" }}>
            {countries?.data?.map((country) => (
              <Option key={country.value} value={country.value}>
                {country.label}
              </Option>
            ))}
          </Select>
        </Form.Item>
      ) : (
        <Form.Item>
          <Typography.Text style={{ fontSize: "12px", marginBottom: "5px" }}>
            {
              "Multiple country list phone numbers will not be auto formatted. Phone number to be provided in the format <country code><phone number>. Example: For country code +91 and number 98765432 input phone number as 9198765432"
            }
          </Typography.Text>
        </Form.Item>
      )}
      <Form.Item label="Upload Contact List" required>
        <Upload
          customRequest={({ file, onSuccess, onError }) => {
            setTimeout(() => onSuccess("ok"), 0);
          }}
          fileList={fileList}
          onChange={handleFileChange}
          beforeUpload={() => false}
          accept=".xlsx,.csv"
          showUploadList={{ showPreviewIcon: false }}
        >
          <Button
            style={{ backgroundColor: "orange" }}
            icon={<UploadOutlined />}
          >
            Browse
          </Button>
        </Upload>
        <div style={{ marginTop: "10px" }}>
          Kindly upload a valid file in xlsx or CSV format.{" "}
          <a href="/sample-contact-file.xlsx" download>
            Click here to download the sample contact file
          </a>
        </div>
        <b>Headers</b>: Please ensure that the file includes a header row as the
        first row. phone_no is the only mandatory column, you can add additional
        attributes by specifying the header with the attribute_name||type. For
        example amount_paid||NUMBER. Allowed types are TEXT, NUMBER, BOOLEAN,
        DATE, TIME. If you do not include a type, it is treated as text. Please
        refer the sample file for your referece.
      </Form.Item>
      <Form.Item
        label="Contacts List Name"
        name={"contactListName"}
        rules={[
          {
            required: true,
            message: "Please enter  contacts list name",
          },
        ]}
      >
        <Input placeholder="Enter a name for your contact list" />
      </Form.Item>
      <Form.Item label={null} style={{ textAlign: "center" }}>
        <Button icon={<UploadOutlined />} type="primary" htmlType="submit">
          Upload
        </Button>
      </Form.Item>
    </Form>
  );
};

export default ContactListUpload;
