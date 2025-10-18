import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  startLoginUser,
  startForceLogOut,
  startMultiTenantLogin,
} from "../../../actions/Userauth/signIn";
import { useNavigate } from "react-router";
import { useState, useEffect } from "react";
// MUI responsive hooks removed - not being used
// import useMediaQuery from "@mui/material/useMediaQuery";
// import { useTheme } from "@mui/material/styles";
import {
  startForgotPassword,
  startVerifyPassword,
  startUpdatePassword,
} from "../../../actions/Userauth/signIn";
import loginIm from "/login.svg";
import otpImage from "/otp.svg";
import forgotImage from "/forgot.svg";
import passwordImage from "/password.svg";
import {
  Button,
  Checkbox,
  Form,
  Input,
  Row,
  Col,
  Avatar,
  Typography,
  Flex,
  Card,
  Space,
  Divider,
} from "antd";
import {
  UserOutlined,
  MailOutlined,
  LockOutlined,
  LoginOutlined,
  SendOutlined,
  AlertOutlined,
  FacebookFilled,
  GoogleCircleFilled,
} from "@ant-design/icons";
import Status from "../../common/pages/Status";
import img from "/voxpro.ico";
import styled from "styled-components";
import { clearError } from "../../../actions/errorSlice/errorSlice";
import {
  StyledButton,
  StyledInput,
  StyledLoginButton,
  StyledLoginInput,
  StyledLoginPassword,
  StyledSettingInput,
} from "../../common/styles/GlobalStyles";
const StyledAvatar = styled(Avatar)`
  // background-color: #6e85f7;
  img {
    width: 70%;
    height: 50%;
    object-fit: cover;
    image-rendering: auto;
  }
  background-color: #fff;
  margin-bottom: 16px;
  box-shadow: 0 4px 10px rgba(110, 133, 247, 0.5);
`;
const { Link } = Typography;
export default function SignIn() {
  const token = localStorage.getItem("token");
  const roles = localStorage.getItem("roles");
  const dispatch = useDispatch();
  const [settings, setSettings] = useState({
    signIn: true,
    forgot: false,
    otp: false,
    password: false,
    success: false,
    login: false,
  });
  const navigate = useNavigate();
  const [email_id, setEmail_id] = useState("");
  const [password, setPassword] = useState("");
  const [confirm_password, setConfirm_password] = useState("");
  const [formErrors, setFormErrors] = useState({});
  console.log(formErrors, "err");
  const [open, setOpen] = React.useState(false);
  // MUI responsive variables removed - not being used
  // const theme = useTheme();
  // const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  const [otp, setOtp] = useState("");
  const [isResendDisabled, setIsResendDisabled] = useState(false);
  const [timer, setTimer] = useState(0);
  const [showPassword, setShowPassword] = useState({
    password: false,
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });
  const backgroundImage = settings.signIn
    ? loginIm
    : settings.forgot
    ? forgotImage
    : settings.otp
    ? otpImage
    : passwordImage;
  const signInLoad = useSelector((state) => {
    return state.AuthSlice.loginLoading;
  });
  const forgotLoad = useSelector((state) => {
    return state.AuthSlice.otpLoading;
  });
  const verifyLoading = useSelector((state) => {
    return state.AuthSlice.verifyLoading;
  });
  const passwordLoading = useSelector((state) => {
    return state.AuthSlice.passwordLoading;
  });

  const handleSettings = (data) => {
    {
      data == "signIn" &&
        setSettings({
          signIn: true,
          forgot: false,
          otp: false,
          password: false,
          success: false,
          login: false,
        });
      setFormErrors({});
    }
    {
      data == "forgot" &&
        setSettings({
          signIn: false,
          forgot: true,
          otp: false,
          password: false,
          success: false,
          login: false,
        });
      setFormErrors({});
    }
    {
      data == "otp" &&
        setSettings({
          signIn: false,
          forgot: false,
          otp: true,
          password: false,
          success: false,
          login: false,
        });
      setFormErrors({});
    }
    {
      data == "password" &&
        setSettings({
          signIn: false,
          forgot: false,
          otp: false,
          password: true,
          success: false,
          login: false,
        });
      setFormErrors({});
    }
    {
      data == "success" &&
        setSettings({
          signIn: false,
          forgot: false,
          otp: false,
          password: false,
          success: true,
          login: false,
        });
      setFormErrors({});
    }
    {
      data == "login" &&
        setSettings({
          signIn: false,
          forgot: false,
          otp: false,
          password: false,
          success: false,
          login: true,
        });
      setFormErrors({});
    }
  };
  const handleVerify = (values) => {
    const data = {
      email: email_id,
      ...values,
    };
    dispatch(startVerifyPassword(data))
      .then((res) => {
        if (res.meta.requestStatus === "fulfilled") {
          handleSettings("password");
          setPassword("");
          setConfirm_password("");
          setFormErrors({});
        } else {
          setFormErrors({ otp: "Invalid OTP" });
        }
      })
      .catch((err) => {
        console.log(err, "err");
      });
  };
  const handleClickOpen = () => {
    setOpen(true);
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  const handleSend = (values) => {
    dispatch(startForgotPassword({ email: email_id })).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        setIsResendDisabled(true);
        setTimer(120);
        setFormErrors({});
        handleSettings("otp");
      } else {
        setFormErrors({ email_id: "Email Is Not Exist" });
      }
    });
  };
  const handleForceLogOut = () => {
    dispatch(startForceLogOut({ email_id, password })).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        // localStorage.clear();
        handleSettings("/templatelist");
      }
    });
  };
  
  // Multi-tenant login handler
  const handleMultiTenantLogin = () => {
    console.log('Attempting multi-tenant login for:', email_id);
    dispatch(startMultiTenantLogin({ 
      email_id, 
      password 
    })).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        console.log('Multi-tenant login successful:', res.payload);
        
        // Navigate based on role
        const role = localStorage.getItem("role");
        const tenantName = localStorage.getItem("tenant_name");
        
        console.log(`Multi-tenant login successful for ${tenantName} as ${role}`);
        
        if (role && role.toLowerCase() === "admin") {
          navigate("/dashboard");
        } else {
          navigate("/whatsapp");
        }
      } else {
        console.error('Multi-tenant login failed:', res);
      }
    }).catch((err) => {
      console.error('Multi-tenant login error:', err);
    });
  };
  const handleUpdate = (values) => {
    const data = {
      email: email_id,
      newPass: password,
    };
    dispatch(startUpdatePassword(data)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        setConfirm_password("");
        handleSettings("success");
      }
    });
  };
  useEffect(() => {
    if (token) {
      const role = localStorage.getItem("role");
      if (role && role.toLowerCase() === "admin") {
        navigate("/dashboard");
      } else if (role && role.toLowerCase() === "agent") {
        navigate("/whatsapp");
      }
    }
  }, [token, roles]);
  useEffect(() => {
    let interval;
    if (isResendDisabled && timer > 0) {
      interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsResendDisabled(false);
    }
    return () => clearInterval(interval);
  }, [isResendDisabled, timer]);
  const handleSignIn = (values) => {
    console.log(values, "values");
    dispatch(startLoginUser(values)).then((res) => {
      // if (res.error.message === "Invalid username or password.") {
      //   setFormErrors({ invalid: "Invalid username or password." });
      // }
      // if (res.meta.requestStatus === "fulfilled") {
      //   console.log(res.payload, "****");
      //   dispatch(clearError());
      //   if (res.payload.user_type === "admin") {
      //     navigate("/teldashboard");
      //   } else if (res.payload.user_type === "agent") {
      //     navigate("/agentdashboard");
      //   }
      // } else if (res.payload.Errors === "User Already logged-In") {
      //   handleSettings("login");
      //   dispatch(clearError());
      // } else if (res.payload.Errors === "Invalid username or password.") {
      //   setFormErrors({ invalid: "Invalid username or password." });
      // }
      console.log(res, "res");
      if (res.meta.requestStatus === "fulfilled") {
        if (localStorage.getItem("role") === "admin") {
          navigate("/dashboard");
        } else if (localStorage.getItem("role") === "agent") {
          navigate("/whatsapp");
        }
        dispatch(clearError());
      } else if (res.error.message === "user has already login") {
        handleSettings("login");
        dispatch(clearError());
      } else if (res.error.message === "Invalid username or password.") {
        setFormErrors({ invalid: "Invalid username or password." });
      }
    });
  };
  return (
    <>
      <Row
        style={{
          //background: `linear-gradient(165deg, rgb(235, 176, 222), rgb(188, 143, 134), rgb(167, 147, 216))`,
          //background: "#23523d",
          background: `linear-gradient(165deg, #23523d, #4a8b6c, #a8d5ba)`,
        }}
      >
        <Col
          xs={0}
          sm={10}
          md={12}
          style={{
            position: "relative",
            objectFit: "contain",
            backgroundImage: `url(${backgroundImage})`,
            backgroundRepeat: "no-repeat",
            backgroundColor: "#f5f5f5",
            backgroundSize: "50% 50%",
            backgroundPosition: "center",
            borderTopRightRadius: "150px",
          }}
        ></Col>
        <Col
          xs={24}
          sm={14}
          md={12}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "100vh",
            flexDirection: "column",
            textAlign: "center",
            // background: `linear-gradient(135deg, rgb(235, 176, 222), rgb(188, 143, 134), rgb(167, 147, 216))`,
            //background: `linear-gradient(165deg, #23523d, #4a8b6c, #a8d5ba)`,
          }}
        >
          {!settings.success && !settings.login && (
            <Card
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
                textAlign: "center",
                borderRadius: "30px",
                background:
                  "linear-gradient(135deg,rgb(240, 240, 240),rgb(251, 251, 251))",
                boxShadow: "none",
                border: "none",
                width: "90%",
                marginTop: "20px",
              }}
            >
              <StyledAvatar
                size={60}
                src={img}
                alt={"img"}
                style={{
                  position: "absolute",
                  top: "-40px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 8px rgba(35, 82, 61, 0.4)",
                }}
              />
              {settings.signIn && (
                <>
                  <Flex
                    style={{
                      //margin: "20px 30px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <Typography.Title level={2}>
                      <b>Sign In</b>
                    </Typography.Title>
                    <Form
                      initialValues={{
                        remember: true,
                      }}
                      onFinish={handleSignIn}
                      autoComplete="off"
                      layout="vertical"
                    >
                      <Form.Item
                        label="Email Id"
                        name="email_id"
                        rules={[
                          {
                            required: true,
                            message: "Please input your username!",
                          },
                        ]}
                      >
                        <StyledLoginInput
                          autoComplete="new-email"
                          onChange={(e) => setEmail_id(e.target.value)}
                        />
                      </Form.Item>
                      <Form.Item
                        label="Password"
                        name="password"
                        rules={[
                          {
                            required: true,
                            message: "Please input your password!",
                          },
                        ]}
                        help={formErrors.invalid}
                        validateStatus={
                          formErrors.invalid ? "error" : "success"
                        }
                        style={{
                          marginBottom: "5px",
                        }}
                      >
                        <StyledLoginPassword
                          autoComplete="new-password"
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </Form.Item>

                      <Form.Item
                        name="remember"
                        label={null}
                        on
                        style={{
                          marginBottom: "15px",
                          cursor: "pointer",
                          marginLeft: "150px",
                        }}
                      >
                        <Link
                          onClick={() => {
                            handleSettings("forgot");
                          }}
                          style={{ color: "#23523d" }}
                        >
                          Forgot password?
                        </Link>
                      </Form.Item>
                      <Form.Item
                        label={null}
                        style={{
                          marginBottom: "0px",
                          cursor: "pointer",
                        }}
                      >
                        <StyledLoginButton
                          onClick={handleMultiTenantLogin}
                          loading={signInLoad}
                          type="primary"
                        >
                          Sign In
                        </StyledLoginButton>
                      </Form.Item>
                    </Form>
                  </Flex>
                  <Divider> Or Login using</Divider>
                  {/* <Space>
                    <Button
                      icon={
                        <FacebookFilled
                          style={{
                            background:
                              "linear-gradient(15deg,#1971c2,#1864ab)",
                            color: "#fff",
                            fontSize: "20px",
                          }}
                        />
                      }
                      style={{
                        borderRadius: "50px",
                        // background: "linear-gradient(15deg,#1971c2,#1864ab)",
                      }}
                    >
                      Facebook
                    </Button>
                    <Button
                      icon={<Avatar size={"small"} src={"/image.png"}></Avatar>}
                      style={{ borderRadius: "50px" }}
                    >
                      Google
                    </Button>
                  </Space> */}
                  {/* </Flex> */}
                </>
              )}
              {settings.forgot && (
                <Flex
                  style={{
                    margin: "20px 30px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <Typography.Title level={2}>
                    Reset Your Password
                  </Typography.Title>
                  <Typography.Text type="secondary" style={{ marginTop: 10 }}>
                    Please enter your email address to receive OTP
                  </Typography.Text>
                  <Form
                    name="forgot_password"
                    layout="vertical"
                    onFinish={handleSend}
                  >
                    <Form.Item
                      label="Email"
                      name="email"
                      rules={[
                        {
                          required: true,
                          message: "Please input your email address!",
                        },
                        {
                          type: "email",
                          message: "Please enter a valid email!",
                        },
                      ]}
                      help={formErrors.email_id}
                      validateStatus={formErrors.email_id ? "error" : "success"}
                    >
                      <StyledSettingInput
                        type="email"
                        placeholder="Enter your email"
                        prefix={<MailOutlined />}
                        value={email_id}
                        onChange={(e) => setEmail_id(e.target.value)}
                      />
                    </Form.Item>
                    <Form.Item
                      on
                      style={{
                        marginBottom: "5px",
                        cursor: "pointer",
                        marginRight: "200px",
                      }}
                    >
                      <Link
                        onClick={() => handleSettings("signIn")}
                        style={{
                          textDecoration: "none",
                          cursor: "pointer",
                          color: "#23523d",
                        }}
                      >
                        Login to your account?
                      </Link>
                    </Form.Item>
                    <Form.Item label={null}>
                      <StyledLoginButton
                        loading={forgotLoad}
                        htmlType="submit"
                        block
                      >
                        Send OTP
                      </StyledLoginButton>
                    </Form.Item>
                  </Form>
                </Flex>
              )}
              {settings.otp && (
                <Flex
                  style={{
                    margin: "20px 30px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <Typography.Title level={2}>
                    {" "}
                    OTP Verification
                  </Typography.Title>
                  <Typography.Text type="secondary" style={{ marginTop: 10 }}>
                    Enter The 6-Digit OTP You Have Recieved
                  </Typography.Text>
                  <Form
                    name="forgot_password"
                    layout="vertical"
                    style={{ width: "100%", maxWidth: 600, marginTop: 20 }}
                    onFinish={handleVerify}
                  >
                    <Form.Item
                      label=""
                      name="otp"
                      rules={[
                        { required: true, message: "Please enter your otp!" },
                      ]}
                      help={formErrors.otp}
                      validateStatus={formErrors.otp ? "error" : "success"}
                    >
                      <Input.OTP
                        mask="🔒"
                        onChange={(e) => {
                          setOtp(e.target.value);
                        }}
                      />
                    </Form.Item>
                    <Flex
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Form.Item
                        style={{
                          marginBottom: "5px",
                          cursor: "pointer",
                        }}
                      >
                        <Link
                          onClick={() => handleSettings("signIn")}
                          style={{ textDecoration: "none", cursor: "pointer" }}
                        >
                          Login to your account
                        </Link>
                      </Form.Item>
                      <Form.Item
                        style={{
                          marginBottom: "5px",
                          cursor: "pointer",
                        }}
                      >
                        {!isResendDisabled && (
                          <Link
                            onClick={handleSend}
                            sx={{
                              textDecoration: "none",
                              cursor: isResendDisabled
                                ? "not-allowed"
                                : "pointer",
                              color: isResendDisabled ? "gray" : "#08313a",
                            }}
                            disabled={isResendDisabled}
                          >
                            Resend OTP
                          </Link>
                        )}
                        {isResendDisabled && (
                          <Typography
                            variant="body2"
                            style={{ color: "#08313a" }}
                          >
                            Resend after{" "}
                            <span style={{ color: "red" }}>{timer}</span> s
                          </Typography>
                        )}
                      </Form.Item>
                    </Flex>

                    <Form.Item>
                      <Button
                        style={{
                          marginBottom: "5px",
                          cursor: "pointer",
                          width: "30%",
                          background: "linear-gradient(15deg,#1971c2,#1864ab)",
                        }}
                        loading={forgotLoad}
                        type="primary"
                        htmlType="submit"
                        block
                        icon={
                          <AlertOutlined
                            style={{
                              fontSize: "16px",
                              color: "#000",
                              cursor: "pointer",
                              transition:
                                "transform 0.3s ease, z-index 0s ease 0.3s",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.transform = "scale(1.2)";
                              e.currentTarget.style.zIndex = "10";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.transform = "scale(1)";
                              e.currentTarget.style.zIndex = "1";
                            }}
                          />
                        }
                        // disabled={otp.length != 6}
                      >
                        Verify Otp
                      </Button>
                    </Form.Item>
                  </Form>
                </Flex>
              )}
              {settings.password && (
                <Flex
                  style={{
                    margin: "20px 30px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <Typography.Title level={2}> ReSet Password</Typography.Title>
                  <Form
                    name="basic"
                    labelCol={{
                      span: 10,
                    }}
                    // wrapperCol={{
                    //     span: 17,
                    // }}
                    style={{
                      maxWidth: 400,
                      width: "100%",
                    }}
                    initialValues={{
                      remember: true,
                    }}
                    autoComplete="off"
                    onFinish={handleUpdate}
                  >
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
                      <Input.Password
                        onChange={(e) => setPassword(e.target.value)}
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
                      <Input.Password />
                    </Form.Item>
                    <Form.Item
                      on
                      style={{
                        marginBottom: "5px",
                        cursor: "pointer",
                        marginRight: "200px",
                      }}
                    >
                      <Link
                        onClick={() => handleSettings("signIn")}
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        Login to your account
                      </Link>
                    </Form.Item>
                    <Form.Item>
                      <Button
                        style={{
                          marginBottom: "5px",
                          cursor: "pointer",
                          width: "30%",
                          background: "linear-gradient(15deg,#1971c2,#1864ab)",
                        }}
                        loading={passwordLoading}
                        type="primary"
                        htmlType="submit"
                        block
                        icon={
                          <SendOutlined
                            style={{
                              fontSize: "16px",
                              color: "#000",
                              cursor: "pointer",
                              transition:
                                "transform 0.3s ease, z-index 0s ease 0.3s",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.transform = "scale(1.2)";
                              e.currentTarget.style.zIndex = "10";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.transform = "scale(1)";
                              e.currentTarget.style.zIndex = "1";
                            }}
                          />
                        }
                        iconPosition="end"
                      >
                        Submit
                      </Button>
                    </Form.Item>
                  </Form>
                </Flex>
              )}
            </Card>
          )}
          {/* <Flex
            align="center"
            justify="center"
            style={{
              textAlign: "center",
              marginTop: "10px",
            }}
          >
            <span style={{ color: "red", fontWeight: "bold" }}>
              VoxPro Solutions Pvt Ltd
            </span>
          </Flex> */}
          {settings.success && (
            <Status
              icon={""}
              status={"success"}
              title={"Password Updated Successfully"}
              subTitle={
                "Your password has been updated. You can now use your new password to sign in."
              }
              handleUpdate={() => {
                handleSettings("signIn");
              }}
              text={"Go to Sign In"}
            />
          )}
          {settings.login && (
            <Status
              icon={""}
              status={"404"}
              title={"Already Logged In"}
              subTitle={
                "You are currently logged in. If you wish to sign in account, please click the button below to sign in ."
              }
              handleUpdate={handleForceLogOut}
              text={"Force Logout"}
              back={() => {
                handleSettings("signIn");
              }}
            />
          )}
        </Col>
      </Row>
    </>
  );
}
