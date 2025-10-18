import React, { useState } from "react";
import {
  Card,
  Form,
  Input,
  Button,
  List,
  Row,
  Col,
  Typography,
  Space,
  message,
  Avatar,
  Select,
  Switch,
  Spin
} from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import { BiSolidMessageRoundedDetail } from "react-icons/bi";
import { IoCloseCircleSharp } from "react-icons/io5";
import WhatsAppAPI from "../../../../services/api/whatsappAPI";

const { Title } = Typography;
const { Search } = Input;
const { Option } = Select;
const { TextArea } = Input;

const IntentForm = ({ onIntentCreated }) => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onAddExample = () => {
    const newExample = form.getFieldValue("newExample")?.trim();
    if (!newExample) {
      message.error("Please enter an example ");
      return;
    }

    const examples = form.getFieldValue("examples") || [];
    if (examples.includes(newExample)) {
      message.warning("This example already exists");
      return;
    }

    form.setFieldsValue({
      examples: [...examples, newExample],
      newExample: "",
    });
  };

  const onRemoveExample = (exampleToRemove) => {
    const examples = form.getFieldValue("examples") || [];
    form.setFieldsValue({
      examples: examples.filter((example) => example !== exampleToRemove),
    });
  };

  const onFinish = async (values) => {
    try {
      setLoading(true);

      const intentData = {
        name: values.name,
        description: values.description,
        keywords: values.examples || [], // Using examples as keywords
        replies: values.replies || [],
        priority: values.priority || 5,
        is_active: values.is_active !== false
      };

      const response = await WhatsAppAPI.intents.create(intentData);

      if (response.success) {
        message.success("Intent created successfully");
        form.resetFields();
        if (onIntentCreated) {
          onIntentCreated(); // Trigger refresh in parent component
        }
      } else {
        message.error("Failed to create intent");
      }
    } catch (error) {
      console.error("Error creating intent:", error);
      message.error("Failed to create intent");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card
      style={{ marginBottom: 24, maxWidth: 800 }}
      title={
        <div className="flex justify-left items-center">
          <Space>
            <Avatar
              style={{ backgroundColor: "#1864ab" }}
              icon={<BiSolidMessageRoundedDetail />}
            />
            <Typography> Add New Intent</Typography>
          </Space>
        </div>
      }
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{
          name: "",
          description: "",
          examples: [],
          newExample: "",
        }}
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="Intent Name"
              name="name"
              rules={[
                { required: true, message: "Please enter the entity name" },
                { max: 50, message: "Name must be 50 characters or less" },
              ]}
            >
              <Input placeholder="e.g., datetime" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="Description"
              name="description"
              rules={[
                { required: true, message: "Please enter the description" },
                {
                  max: 200,
                  message: "Description must be 200 characters or less",
                },
              ]}
            >
              <Input placeholder="e.g., Date and time expressions" />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item label="Examples">
          <Form.Item name="newExample" style={{ marginBottom: "0px" }}>
            <Search
              className="custom-search"
              placeholder="Add an example phrase"
              allowClear
              enterButton={<PlusOutlined />}
              onSearch={onAddExample}
            />
          </Form.Item>
        </Form.Item>
        <Form.Item
          shouldUpdate={(prev, curr) => prev.examples !== curr.examples}
        >
          {() => (
            <List
              bordered
              dataSource={form.getFieldValue("examples") || []}
              renderItem={(example) => (
                <List.Item
                  actions={[
                    <Button
                      danger
                      size="small"
                      type="link"
                      icon={<IoCloseCircleSharp style={{ fontSize: "20px" }} />}
                      onClick={() => onRemoveExample(example)}
                    />,
                  ]}
                >
                  {example}
                </List.Item>
              )}
              locale={{ emptyText: "No Values added yet" }}
              className="thin-scrollbar"
              style={{
                maxHeight: 120,
                minHeight: 120,
                overflowY: "auto",
                marginBottom: 0,
              }}
            />
          )}
        </Form.Item>
        <Form.Item
          style={{
            justifyItems: "center",
            marginBottom: "0px",
          }}
        >
          <Space>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              disabled={!(form.getFieldValue("examples")?.length > 0)}
            >
              Save Intent
            </Button>
            <Button onClick={() => form.resetFields()}>Reset</Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default IntentForm;
