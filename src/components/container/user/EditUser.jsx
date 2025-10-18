import AppPath from "../../common/appPath/AppPath";
import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  startGetUserById,
  startUpdateUser,
  startDeleteUser,
  startGetUserList,
  startGetUpdateUserPassword,
} from "../../../actions/user/user";
import { useParams, useNavigate } from "react-router-dom";
import ConfirmationModal from "../../common/modal/conformationModal";
import SuccessSnac from "../../common/SuccessSnac/SuccessSnac";
import { LockOutlined } from "@ant-design/icons";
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
  Badge,
  Spin,
  Tooltip,
  Avatar,
  Typography,
} from "antd";
import { FaImage, FaVideo, FaFileAlt, FaReply } from "react-icons/fa";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { DeleteOutlined } from "@ant-design/icons";
import {
  ShoppingCartOutlined,
  SearchOutlined,
  SaveOutlined,
} from "@ant-design/icons";
export default function EditUser() {
  const formRef = useRef(null);
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const id = useParams();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email_id: "",
    role: "",
  });
  const [open, setOpen] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [openSuccess, setOpenSuccess] = useState(false);
  const [msg, setMsg] = useState("");
  const [severity, setSeverity] = useState("success");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passData, setPassData] = useState({
    currentPassword: "",
    newPassword: "",
  });
  const data = useSelector((state) => {
    return state.UsersSlice.userDetails || [];
  });
  console.log(id, "data");
  const getUserLoading = useSelector((state) => {
    return state.UsersSlice.userDetailsLoad || false;
  });

  useEffect(() => {
    dispatch(startGetUserById(id));
  }, []);
  useEffect(() => {
    if (data) {
      setFormData(data);
    }
    if (formRef.current) {
      formRef.current.setFieldsValue(data);
    }
  }, [data]);

  useEffect(() => {
    if (openSuccess && severity === "success") {
      const timer = setTimeout(() => {
        navigate(-1);
        dispatch(startGetUserList());
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [openSuccess]);

  const handleDelete = () => {
    setOpenDialog(true);
  };
  const handleConfirmDelete = async () => {
    if (id?.id) {
      dispatch(startDeleteUser({ ...id })).then((res) => {
        if (res.payload.message == "User deleted successfully") {
          setMsg("User Deleted Successfully!");
          setSeverity("success");
          setOpenSuccess(true);
          setOpenDialog(false);
        }
      });
    }
  };

  const updateUserLoading = useSelector((state) => {
    return state.UsersSlice?.userUpdateLoad || false;
  });

  const deleteUserLoading = useSelector((state) => {
    return state.UsersSlice?.userDeleteLoad || false;
  });

  const updatePasswordLoading = useSelector((state) => {
    return state.UsersSlice?.userUpdatePassword || false;
  });

  const handleClose = () => {
    setOpen(false);
    setPassData((prevData) => ({
      ...prevData,
      newPassword: "",
      currentPassword: "",
    }));
    setConfirmPassword("");
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setPassData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handlePasswordUpdate = () => {
    const passwordData = { ...passData, id: id.id, email: formData.email_id };
    dispatch(startGetUpdateUserPassword(passwordData)).then((result) => {
      if (result.meta.requestStatus === "fulfilled") {
        setPassData((prevData) => ({
          ...prevData,
          newPassword: "",
          currentPassword: "",
        }));
        setConfirmPassword("");
        setMsg("New Password Updated Successfully!");
        setSeverity("success");
        setOpenSuccess(true);
      }
    });
  };
  const onFinish = (values) => {
    const hasChanges = Object.keys(values).some(
      (key) => values[key] !== formData[key]
    );
    const d = { ...values, ...id };
    if (!hasChanges) {
      setMsg("No changes made to update.");
      setSeverity("error");
      setOpenSuccess(true);
      return;
    }
    dispatch(startUpdateUser(d)).then((result) => {
      if (result.meta.requestStatus === "fulfilled") {
        console.log(result, "re");
        setFormData({});
        setMsg("User Updated Successfully!");
        setSeverity("success");
        setOpenSuccess(true);
      }
    });
  };
  return (
    <>
      <Row style={{ margin: "10px" }}>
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

            <Button
              style={{
                backgroundColor: "#f03e3e",
                borderColor: "#f03e3e",
                color: "#fff",
              }}
              onClick={handleDelete}
              icon={<DeleteOutlined />}
            ></Button>
          </Flex>
        </Col>
      </Row>
      <Flex justify="center" align="center">
        <Card
          style={{ width: "50%", marginTop: "20px" }}
          loading={getUserLoading}
          title={<span style={{ color: "#fff" }}>Edit User Details</span>}
          extra={
            <Button
              type="text"
              icon={
                <Tooltip title="Update Password">
                  <LockOutlined
                    onClick={() => setOpen(true)}
                    style={{ fontSize: "30px", color: "#fff" }}
                  />
                </Tooltip>
              }
            />
          }
          headStyle={{
            backgroundColor: "#23523d",
            color: "#fff",
            textAlign: "left",
          }}
        >
        
          <Flex align="center" vertical>
            <Form
              ref={formRef}
              name="basic"
              labelCol={{
                span: 9,
              }}
              onFinish={onFinish}
              autoComplete="off"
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
                <Input disabled placeholder="Enter Email Id" />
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
                  disabled
                  placeholder="Select a role"
                  onChange={(value) => {
                    setFormData((prev) => ({ ...prev, role: value }));
                  }}
                >
                  <Option value="">None</Option>
                  <Option value="Admin">Admin</Option>
                  <Option value="Agent">Agent</Option>
                </Select>
              </Form.Item>
              <Form.Item label={null}>
                <Button
                  type="primary"
                  htmlType="submit"
                  size="small"
                  icon={<SaveOutlined />}
                  style={{ backgroundColor: "#23523d" }}
                >
                  Update
                </Button>
              </Form.Item>
            </Form>
          </Flex>
        </Card>
      </Flex>
      <Modal
        title={
          <Typography style={{ color: "#23523d", padding: "20px" }}>
            Update Password
          </Typography>
        }
        width={500}
        open={open}
        onCancel={handleClose}
        footer={null}
        style={{ padding: "10px", backgroundColor: "#f5f5f5" }}
      >
        <Flex width="100%" justify="center" align="center">
          <Form
            layout="vertical"
            size="small"
            onFinish={handlePasswordUpdate}
            style={{ padding: "30px" }}
          >
            <Form.Item
              name="Current password"
              label="Current Password"
              rules={[
                {
                  required: true,
                  message: "Please input your Current password!",
                },
              ]}
            >
              <Input.Password
                placeholder="Enter current password"
                value={passData.currentPassword || ""}
                name="currentPassword"
                onChange={(e) => handleChange(e)}
                maxLength={150}
              />
            </Form.Item>

            <Form.Item
              name="password"
              label="New Password"
              rules={[
                {
                  required: true,
                  message: "Please input your new password!",
                },
                {
                  pattern:
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                  message:
                    "Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, one number, and one special character.",
                },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("Current password") !== value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error(
                        "The new password must not be the same as the current password!"
                      )
                    );
                  },
                }),
              ]}
              hasFeedback
            >
              <Input.Password
                placeholder="Enter new password"
                value={passData.newPassword || ""}
                name="newPassword"
                onChange={(e) => handleChange(e)}
                maxLength={150}
              />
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
              <Input.Password
                placeholder="Confirm new password"
                value={confirmPassword || ""}
                onChange={(e) => setConfirmPassword(e.target.value)}
                maxLength={150}
              />
            </Form.Item>
            <Row justify="center" gutter={[0, 16]}>
              <Col>
                <Button
                  loading={updatePasswordLoading}
                  type="primary"
                  htmlType="submit"
                  disabled={updatePasswordLoading}
                  icon={<SaveOutlined />}
                  style={{ backgroundColor: "#23523d" }}
                >
                  Update
                </Button>
              </Col>
            </Row>
          </Form>
        </Flex>
      </Modal>
      <ConfirmationModal
        open={openDialog}
        handleClose={() => setOpenDialog(false)}
        handleConfirm={handleConfirmDelete}
        deletedata={data ? data.email_id : "ivr"}
        loading={deleteUserLoading || false}
      />
      <SuccessSnac
        open={openSuccess}
        successHandleClose={() => setOpenSuccess(false)}
        msg={msg}
        severity={severity}
      />
    </>
  );
}
