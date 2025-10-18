import React from "react";
import {
  Form,
  Input,
  Checkbox,
  Button,
  Row,
  Col,
  Typography,
  Spin,
} from "antd";
import { PlusCircleOutlined, RocketOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { startGetCreateFlows, startGetFlowList } from "../../../../actions/whatsApp/Flows";
import showNotification from "../../../common/SuccessSnac/Notification";

const { Title } = Typography;

const AddFlows = ({ onFlowCreated }) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const createLoad = useSelector((state) => state?.Flows?.createLoad || false);

  const categories = [
    "SIGN_UP",
    "SIGN_IN",
    "APPOINTMENT_BOOKING",
    "LEAD_GENERATION",
    "CONTACT_US",
    "CUSTOMER_SUPPORT",
    "SURVEY",
    "OTHER",
  ];

  const onFinish = (values) => {
    dispatch(startGetCreateFlows(values)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success 🎉",
          description: "Flow Added Successfully!",
        });
        form.resetFields();

        // Refresh the flow list
        dispatch(startGetFlowList({}));

        // Switch to flows tab if callback provided
        if (onFlowCreated) {
          onFlowCreated();
        }
      }
    });
  };

  return (
    <div>
      <div className=" rounded-2xl  p-4 w-full max-w-2xl">
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{ name: "", categories: [] }}
          className="space-y-4"
        >
          <Form.Item
            label={<span className="text-lg font-semibold">Flow Name ✨</span>}
            name="name"
            rules={[
              { required: true, message: "Please enter a flow name" },
              { max: 45, message: "Flow name cannot exceed 45 characters" },
              {
                pattern: /^[A-Za-z0-9 _-]{1,45}$/,
                message:
                  "Name must be 1-45 characters long and can only contain letters, numbers, spaces, hyphens, or underscores.",
              },
            ]}
            extra={
              <div className="text-xs text-gray-500">
                Name must be 1–45 characters long and can only contain letters,
                numbers, spaces, hyphens, or underscores.
              </div>
            }
          >
            <Input
              maxLength={45}
              showCount={true}
              placeholder="e.g., Product Order Flow"
              className="rounded-lg border-gray-300 hover:border-green-500 focus:border-green-500"
              prefix={<span>📋</span>}
            />
          </Form.Item>

          <Form.Item
            label={<span className="text-lg font-semibold">Categories 🗂️</span>}
            name="categories"
            rules={[
              {
                required: true,
                message: "Please select at least one category",
              },
            ]}
          >
            <Checkbox.Group>
              <Row gutter={[0, 8]}>
                {categories.map((category) => (
                  <Col span={24} key={category}>
                    <Checkbox
                      value={category}
                      className="text-gray-700 hover:text-green-600"
                    >
                      {category
                        .replace("_", " ")
                        .toLowerCase()
                        .replace(/\b\w/g, (c) => c.toUpperCase())}{" "}
                      {category === "OTHER" ? "🌟" : ""}
                    </Checkbox>
                  </Col>
                ))}
              </Row>
            </Checkbox.Group>
          </Form.Item>
          <Form.Item>
            <Row justify="center">
              <Col>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={createLoad}
                  icon={<PlusCircleOutlined />}
                  className="w-full bg-green-900 hover:bg-green-900 border-none rounded-lg py-2 text-white font-semibold flex items-center justify-center"
                >
                  Add Flow
                </Button>
              </Col>
            </Row>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default AddFlows;
