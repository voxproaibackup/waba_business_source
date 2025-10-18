import React, { useEffect, useState } from "react";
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
  Collapse,
  Tag,
  Space,
  Divider,
  Result,
  Flex,
} from "antd";
import {
  UploadOutlined,
  FileAddFilled,
  PlusCircleFilled,
} from "@ant-design/icons";
import * as XLSX from "xlsx";
import CountrySelect from "react-select-country-list";
import {
  startGetContatcsNameList,
  startAddContactsName,
  startGetUploadContactsFile,
} from "../../../../actions/Contacts/Contacts";
import { useDispatch, useSelector } from "react-redux";
import showNotification from "../../../common/SuccessSnac/Notification";
import {
  SubmitButton,
  StyledLoginButton,
} from "../../../common/styles/GlobalStyles";
import { startGetBroadCastListNames } from "../../../../actions/BroadCastHistory/BroadCastHistory";

const { Title } = Typography;

const ContactListUpload = ({ onClose }) => {
  const [nameForm] = Form.useForm();
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const [contactListName, setContactListName] = useState("");
  const [fileValid, setFileValid] = useState(false);
  const countries = CountrySelect();
  const contactsList = useSelector((state) => state.Contacts.namesList);
  const contactsListLoad = useSelector((state) => state.Contacts.BroadCastList);
  const BroadCastListNames = useSelector(
    (state) => state.BroadCastHistory.BroadCastListNames
  );
  const addLoad = useSelector((state) => state.Contacts.addload);
  const UploadLoad = useSelector((state) => state.Contacts.UploadLoad);
  const normFile = (e) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };
  useEffect(() => {
    if (!addLoad) {
      dispatch(startGetContatcsNameList());
      dispatch(startGetBroadCastListNames());
    }
  }, [addLoad]);
  const handleUpload = (values) => {
    const formData = new FormData();
    formData.append("uploadFile", values?.uploadFile[0]?.originFileObj);
    formData.append("contactId", values?.contactId);
    dispatch(startGetUploadContactsFile(formData)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: "Uploaded  Successfully",
        });
        onClose();
      }
    });
  };
  const handleAddName = (values) => {
    dispatch(startAddContactsName(values)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: "ContactsName Add Successfully",
        });
        nameForm.resetFields();
      }
    });
  };
  const items = [
    {
      key: "1",
      label: (
        <Space>
          <StyledLoginButton
            size="small"
            type="primary"
            icon={
              <FileAddFilled
                style={{
                  padding: "0px",
                  backgroundColor: "#000",
                }}
              />
            }
            style={{ width: "100%", height: "30px", margin: "0px" }}
          >
            <Typography.Text style={{ fontSize: "14px", color: "#fff" }}>
              Add Contact List Name
            </Typography.Text>
          </StyledLoginButton>
        </Space>
      ),
      children: (
        <Form
          layout="vertical"
          size="small"
          name="add"
          onFinish={handleAddName}
          initialValues={{
            name: "",
            description: "",
          }}
          form={nameForm}
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[
              {
                required: true,
                message: "Please enter a contact list name",
              },
            ]}
          >
            <Input />
          </Form.Item>
          {/* <Form.Item
            label="BroadCast"
            name={"broadCastId"}
            rules={[
              {
                required: true,
                message: "Please select broadCast",
              },
            ]}
          >
            <Select placeholder={"Select BroadCast"}>
              {BroadCastListNames?.length > 0 &&
                BroadCastListNames?.map((e, i) => (
                  <Select.Option key={i} value={e?.id}>
                    {e?.broadCastName}
                  </Select.Option>
                ))}
            </Select>
          </Form.Item> */}

          <Form.Item label="Description" name={"description"}>
            <Input.TextArea />
          </Form.Item>

          <Form.Item label={null} style={{ textAlign: "center" }}>
            <StyledLoginButton
              htmlType="submit"
              icon={<PlusCircleFilled />}
              // type="primary"
              style={{ width: "20%", height: "35px" }}
            >
              Add
            </StyledLoginButton>
          </Form.Item>
        </Form>
      ),
    },
  ];

  const onChange = (key) => {
    console.log(key);
  };

  return (
    <>
      <Collapse
        expandIconPosition="end"
        items={items}
        defaultActiveKey={["1"]}
        onChange={onChange}
      />
      <Divider style={{ border: "1px solid gray ", margin: "5px" }} />
      <Form layout="vertical" name="upload" form={form} onFinish={handleUpload}>
        <Form.Item
          label="Contacts List Name"
          name={"contactId"}
          rules={[
            {
              required: true,
              message: "Please enter a contacts list name",
            },
          ]}
        >
          <Select placeholder={"Select"}>
            {contactsList?.length > 0 &&
              contactsList?.map((e, i) => (
                <Select.Option key={i} value={e?.id}>
                  {e?.name}
                </Select.Option>
              ))}
          </Select>
        </Form.Item>
        <Form.Item
          name="uploadFile"
          label="Upload"
          valuePropName="fileList"
          getValueFromEvent={normFile}
          rules={[
            {
              required: true,
              message: `Please upload a file"`,
            },
          ]}
        >
          <Upload accept=".csv" maxCount={1}>
            <Button
              style={{
                backgroundColor: "#0b7285",
                borderRadius: "50px",
                color: "#fff",
              }}
              icon={<UploadOutlined />}
            >
              Click to Select
            </Button>
          </Upload>
        </Form.Item>
        <Flex style={{ margin: "0px" }}>
          <div style={{ marginTop: "0px" }}>
            Kindly upload a valid file in CSV format.{" "}
            <a href="/sample-contact-file.xlsx" download>
              Click here to download the sample contact file
            </a>
            <br />
            <b>Headers</b>: Please ensure that the file includes a header row as
            the first row.
            <Typography.Text style={{ fontSize: "12px", marginTop: "5px" }}>
              phone_no is the only mandatory column, you can add additional
              attributes by specifying the header with attribute_name||type.
              Allowed types are TEXT, NUMBER, BOOLEAN, DATE, TIME. If you do not
              include a type, it is treated as text. Please refer to the sample
              file for your reference.
            </Typography.Text>
          </div>
        </Flex>
        <Form.Item label={null} style={{ textAlign: "center" }}>
          <StyledLoginButton
            loading={UploadLoad}
            icon={<UploadOutlined />}
            type="primary"
            htmlType="submit"
            style={{ width: "20%", height: "35px" }}
          >
            Submit
          </StyledLoginButton>
        </Form.Item>
      </Form>
    </>
  );
};
export default ContactListUpload;
