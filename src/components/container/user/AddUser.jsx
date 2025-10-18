import { useSelector } from "react-redux";
import AppPath from "../../common/appPath/AppPath";
import { useState, useEffect } from "react";
import { startAddUser, startGetUserList } from "../../../actions/user/user";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { UserAddOutlined } from "@ant-design/icons";
import SuccessSnac from "../../common/SuccessSnac/SuccessSnac";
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
  Avatar,
  Typography,
  Tooltip,
} from "antd";
import { ArrowLeftOutlined, SaveOutlined } from "@ant-design/icons";
import { FaImage, FaVideo, FaFileAlt, FaReply } from "react-icons/fa";

const formItemLayout = {
  labelCol: {
    xs: {
      span: 24,
    },
    sm: {
      span: 8,
    },
  },
  wrapperCol: {
    xs: {
      span: 24,
    },
    sm: {
      span: 16,
    },
  },
};
const { Option } = Select;
export default function AddUsers() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email_id: "",
    password: "",
    confirm_password: "",
    role: "",
    monitor_ext: "",
    telephony_ext: "",
  });
  const [error, setError] = useState([]);
  const [openSuccess, setOpenSuccess] = useState(false);
  const [msg, setMsg] = useState("");
  const [severity, setSeverity] = useState("success");
  useEffect(() => {
    if (openSuccess && severity === "success") {
      const timer = setTimeout(() => {
        navigate(-1);
        dispatch(startGetUserList());
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [openSuccess]);
  const addUserLoading = useSelector((state) => {
    return state.UsersSlice?.addLoad || false;
  });
  const onFinish = (values) => {
    dispatch(startAddUser(values)).then((res) => {
      if (res.payload.message == "Added Successfully") {
        setFormData({
          fname: "",
          lname: "",
          email_id: "",
          password: "",
          confirm_password: "",
          role: "",
          monitor_ext: "",
          telephony_ext: "",
        });
        setMsg("User Added Successfully!");
        setSeverity("success");
        setOpenSuccess(true);
      }
    });
  };

  return (
    <>
      <Row>
        <Col span={24}>
          <Flex
            style={{
              padding: "5px",
              justifyContent: "space-between",
              backgroundColor: "#23523d",
              borderRadius: "5px",
            }}
          >
            <Space>
              <Avatar
                shape="square"
                size={30}
                onClick={() => {
                  navigate(-1);
                }}
                style={{ backgroundColor: "#fafafa", cursor: "pointer" }}
                icon={
                  <FaReply style={{ color: "#23523d", fontSize: "20px" }} />
                }
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#d3d3d3")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "#fafafa")
                }
              />
              <Typography
                style={{
                  color: "rgb(255, 255, 255)",
                  fontSize: "13px",
                  paddingTop: "10px",
                }}
              >
                Click The Button To View Available Templates.
              </Typography>
            </Space>
          </Flex>
        </Col>
      </Row>
      <Flex justify="center" align="center">
        <Card
          style={{ width: "50%", marginTop: "20px" }}
          loading={addUserLoading}
          title={<span style={{ color: "#fff" }}>Add User Details</span>}
          extra={
            <Button
              type="text"
              icon={
                <UserAddOutlined
                  onClick={() => setOpen(true)}
                  style={{ fontSize: "30px", color: "#fff" }}
                />
              }
            />
          }
          headStyle={{
            backgroundColor: "#23523d",
            color: "#fff",
            textAlign: "left",
          }}
        >
          <Col span={24}></Col>
          <Flex align="center" vertical>
            <Form
              {...formItemLayout}
              form={form}
              name="basic"
              labelCol={{
                span: 10,
              }}
              onFinish={onFinish}
              autoComplete="off"
              initialValues={formData}
            >
              <Form.Item
                label="First Name"
                name="fname"
                rules={[
                  {
                    required: true,
                    message: "First Name",
                  },
                ]}
              >
                <Input placeholder="Enter First Name" />
              </Form.Item>

              <Form.Item label="Last Name" name="lname">
                <Input placeholder="Enter Last Name" />
              </Form.Item>

              <Form.Item
                name="email_id"
                label="Email Id"
                rules={[
                  {
                    required: true,
                    message: "Enter Email ID!",
                  },
                  {
                    type: "email",
                    message: "Please input a valid email!",
                  },
                ]}
              >
                <Input placeholder="Enter Email Id" />
              </Form.Item>
              <Form.Item
                name="password"
                label="Password"
                rules={[
                  {
                    required: true,
                    message: "Please input your password!",
                  },
                  {
                    pattern:
                      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                    message:
                      "Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, one number, and one special character.",
                  },
                ]}
                hasFeedback
              >
                <Input.Password />
              </Form.Item>

              <Form.Item
                name="confirm_password"
                label="Confirm Password"
                dependencies={["password"]}
                hasFeedback
                rules={[
                  {
                    required: true,
                    message: "Please confirm your password!",
                  },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("password") === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(
                        new Error(
                          "The new password that you entered do not match!"
                        )
                      );
                    },
                  }),
                ]}
              >
                <Input.Password />
              </Form.Item>

              <Form.Item
                label="Role"
                name="role"
                rules={[
                  {
                    required: true,
                    message: "Please select a role!",
                  },
                ]}
              >
                <Select
                  placeholder="Select a role"
                  onChange={(value) => {
                    setFormData((prev) => ({ ...prev, role: value }));
                  }}
                >
                  <Option value="">None</Option>
                  <Option value="admin">Admin</Option>
                  <Option value="agent">Agent</Option>
                </Select>
              </Form.Item>

              {formData?.role === "Admin" && (
                <Form.Item
                  label="Monetary Extension"
                  name="monitor_ext"
                  rules={[
                    {
                      required: true,
                      message: "Please enter the monetary extension!",
                    },
                    {
                      pattern: /^[0-9]{1,12}$/,
                      message:
                        "Monetary extension number should be between 1 and 12 digits.",
                    },
                  ]}
                >
                  <Input placeholder="Enter Monetary Extension" />
                </Form.Item>
              )}

              {formData?.role === "Agent" && (
                <Form.Item
                  label="Telephony Extension"
                  name="telephony_ext"
                  rules={[
                    {
                      required: true,
                      message: "Please enter the telephony extension!",
                    },
                    {
                      pattern: /^[0-9]{1,12}$/,
                      message:
                        "Telephony extension number should be between 1 and 12 digits.",
                    },
                  ]}
                >
                  <Input placeholder="Enter Telephony Extension" />
                </Form.Item>
              )}
              <Form.Item label={null}>
                <Button
                  type="primary"
                  htmlType="submit"
                  style={{
                    backgroundColor: "#23523d",
                    borderColor: "#23523d",
                  }}
                  icon={<SaveOutlined />}
                  loading={addUserLoading}
                >
                  Save
                </Button>
              </Form.Item>
            </Form>
          </Flex>
        </Card>
      </Flex>
      <SuccessSnac
        open={openSuccess}
        successHandleClose={() => setOpenSuccess(false)}
        msg={msg}
        severity={severity}
      />
    </>
  );
}
