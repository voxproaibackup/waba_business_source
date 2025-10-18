import React from "react";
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
} from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import { BiSolidMessageRoundedDetail } from "react-icons/bi";
import { IoCloseCircleSharp } from "react-icons/io5";
const { Search } = Input;

const { Title } = Typography;

const EntityForm = () => {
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

  const onFinish = (values) => {
    const intentData = {
      name: values.name,
      description: values.description,
      examples: values.examples || [],
    };
    console.log("Saved Intent:", intentData);
    message.success("Intent saved successfully");
    form.resetFields();
  };

  return (
    <Card
      style={{ marginBottom: 24, maxWidth: 800 }}
      title={
        <div className="flex justify-left items-center">
          <Space>
            <Avatar
              style={{ backgroundColor: "orange" }}
              icon={<BiSolidMessageRoundedDetail />}
            />
            <Title level={4}>Add New Entities</Title>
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
              label="Entity Name"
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
        <Form.Item label=" Values">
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
              style={{ maxHeight: 200, overflowY: "auto", marginBottom: 16 }}
            />
          )}
        </Form.Item>
        <Form.Item>
          <Space>
            <Button
              type="primary"
              htmlType="submit"
              disabled={!(form.getFieldValue("examples")?.length > 0)}
            >
              Save Entity
            </Button>
            <Button onClick={() => form.resetFields()}>Reset</Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default EntityForm;
