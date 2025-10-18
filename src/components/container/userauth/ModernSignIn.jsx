import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { startMultiTenantLogin } from "../../../actions/Userauth/signIn";
import { useNavigate } from "react-router";
import {
  Button,
  Form,
  Input,
  Typography,
  Card,
  Space,
  Alert,
  Row,
  Col,
  Avatar,
  Divider,
  Spin,
  App,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  LoginOutlined,
  WhatsAppOutlined,
  ApiOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import styled from "styled-components";
import img from "/voxpro.ico";
import sessionMonitor from "../../../utils/sessionMonitor";

const { Title, Text } = Typography;

// Styled Components
const ModernContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const LoginCard = styled(Card)`
  width: 100%;
  max-width: 450px;
  border-radius: 20px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
  border: none;
  overflow: hidden;
  position: relative;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
`;

const LogoContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 30px;
  position: relative;
`;

const StyledAvatar = styled(Avatar)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: 4px solid white;
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
  
  img {
    width: 70%;
    height: 70%;
    object-fit: contain;
  }
`;

const ModernButton = styled(Button)`
  height: 50px;
  border-radius: 25px;
  font-weight: 600;
  font-size: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 25px rgba(102, 126, 234, 0.4);
    background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &:focus {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }
`;

const ModernInput = styled(Input)`
  height: 50px;
  border-radius: 25px;
  border: 2px solid #e8e9f3;
  font-size: 16px;
  padding: 0 20px;
  transition: all 0.3s ease;
  
  &:focus {
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
  
  &:hover {
    border-color: #b8c5ff;
  }
`;

const ModernPasswordInput = styled(Input.Password)`
  height: 50px;
  border-radius: 25px;
  border: 2px solid #e8e9f3;
  font-size: 16px;
  
  .ant-input {
    padding: 0 20px;
  }
  
  &:focus-within {
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
  
  &:hover {
    border-color: #b8c5ff;
  }
`;

const FeaturesList = styled.div`
  margin: 20px 0;
  padding: 20px;
  background: rgba(102, 126, 234, 0.05);
  border-radius: 15px;
  border-left: 4px solid #667eea;
`;

const CredentialHint = styled.div`
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 15px;
  padding: 20px;
  margin: 20px 0;
  border: 1px solid #dee2e6;
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 10px 0;
  padding: 8px 12px;
  border-radius: 8px;
  background: ${props => 
    props.status === 'success' ? 'rgba(52, 211, 153, 0.1)' : 
    props.status === 'error' ? 'rgba(239, 68, 68, 0.1)' : 
    'rgba(59, 130, 246, 0.1)'
  };
  color: ${props => 
    props.status === 'success' ? '#059669' : 
    props.status === 'error' ? '#dc2626' : 
    '#2563eb'
  };
  font-size: 14px;
`;

export default function ModernSignIn() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const multiTenantLoginLoading = useSelector((state) => state.AuthSlice.multiTenantLoginLoading);
  const token = localStorage.getItem("token");

  // No demo credentials - use real backend authentication only

  useEffect(() => {
    const checkExistingAuth = async () => {
      // Allow brief delay for incognito mode localStorage access
      await new Promise(resolve => setTimeout(resolve, 100));

      const currentToken = localStorage.getItem("token");

      // Only check for existing auth if we have a token
      if (currentToken) {
        const role = localStorage.getItem("role");
        const userId = localStorage.getItem("userId");
        const email = localStorage.getItem("email_id");

        try {
          // Validate token format and expiration
          const tokenParts = currentToken.split('.');
          if (tokenParts.length === 3) {
            const payload = JSON.parse(atob(tokenParts[1]));
            const currentTime = Date.now() / 1000;

            // If token is valid and not expired, redirect
            if (currentToken && role && userId && email && (!payload.exp || payload.exp > currentTime)) {
              if (role.toLowerCase() === "admin") {
                navigate("/app/dashboard");
              } else {
                navigate("/app/whatsapp");
              }
              return;
            }
          }
        } catch (error) {
          console.warn("Token validation failed:", error);
        }

        // If we reach here, token is invalid - clear it
        localStorage.clear();
        sessionStorage.clear();
      }
    };

    checkExistingAuth();
  }, [navigate]);

  const handleLogin = async (values) => {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const result = await dispatch(startMultiTenantLogin({
        email_id: values.username,
        password: values.password
      }));

      if (result.meta.requestStatus === "fulfilled") {
        setSuccess("Login successful! Redirecting...");

        // START SESSION MONITOR FOR SINGLE SESSION ENFORCEMENT
        console.log('🔒 Starting session monitor after successful login');
        sessionMonitor.start();

        // Navigate based on role and user type
        const role = localStorage.getItem("role");
        const userType = localStorage.getItem("userType") || localStorage.getItem("user_type");
        const tenantName = localStorage.getItem("tenant_name");

        console.log(`Login successful for ${tenantName} as ${role}, userType: ${userType}`);

        // Optimized routing with reduced delay and agent-specific routing
        setTimeout(() => {
          // Get fresh values from localStorage after login
          const currentRole = localStorage.getItem("role");
          const currentUserType = localStorage.getItem("userType") || localStorage.getItem("user_type");

          console.log(`🔄 Routing decision: role=${currentRole}, userType=${currentUserType}`);

          if (currentRole && currentRole.toLowerCase() === "admin") {
            console.log("📍 Navigating to admin dashboard");
            navigate("/app/dashboard");
          } else if (currentUserType === "agent" || currentRole === "agent") {
            console.log("📍 Navigating directly to WhatsApp chat window");
            navigate("/app/whatsapp");
          } else {
            console.log("📍 Navigating to default whatsapp interface");
            navigate("/app/whatsapp");
          }
        }, 800); // Reduced delay from 1500ms to 800ms
      } else {
        throw new Error(result.error?.message || "Login failed");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Removed quickLogin function - no demo credentials allowed

  return (
    <App>
      <ModernContainer>
      <LoginCard>
        <div style={{ padding: '40px 30px' }}>
          {/* Logo Section */}
          <LogoContainer>
            <StyledAvatar size={80} src={img} />
          </LogoContainer>

          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <Title level={2} style={{ margin: '0 0 10px 0', color: '#2d3748' }}>
              <WhatsAppOutlined style={{ color: '#25d366', marginRight: '10px' }} />
              WABA Business
            </Title>
            <Text type="secondary" style={{ fontSize: '16px' }}>
              WhatsApp Business API Platform
            </Text>
          </div>

          {/* Success/Error Messages */}
          {success && (
            <Alert
              message={success}
              type="success"
              showIcon
              style={{ marginBottom: '20px', borderRadius: '10px' }}
            />
          )}
          
          {error && (
            <Alert
              message={error}
              type="error"
              showIcon
              style={{ marginBottom: '20px', borderRadius: '10px' }}
            />
          )}

          {/* Login Form */}
          <Form
            form={form}
            name="modern_login"
            onFinish={handleLogin}
            layout="vertical"
            size="large"
          >
            <Form.Item
              name="username"
              label="Username or Email"
              rules={[
                { required: true, message: 'Please input your username!' }
              ]}
            >
              <ModernInput
                prefix={<UserOutlined style={{ color: '#667eea' }} />}
                placeholder="Enter username or email"
                autoComplete="username"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[
                { required: true, message: 'Please input your password!' }
              ]}
            >
              <ModernPasswordInput
                prefix={<LockOutlined style={{ color: '#667eea' }} />}
                placeholder="Enter password"
                autoComplete="current-password"
              />
            </Form.Item>

            <Form.Item style={{ marginBottom: '10px' }}>
              <ModernButton
                type="primary"
                htmlType="submit"
                block
                loading={loading || multiTenantLoginLoading}
                icon={<LoginOutlined />}
              >
                {loading || multiTenantLoginLoading ? 'Signing In...' : 'Sign In'}
              </ModernButton>
            </Form.Item>
          </Form>

          <Divider>Platform Login</Divider>

          {/* Features List */}
          <FeaturesList>
            <Text strong style={{ color: '#667eea' }}>
              <ApiOutlined /> Platform Features:
            </Text>
            <div style={{ marginTop: '12px' }}>
              {[
                'WhatsApp Business API Integration',
                'Multi-tenant Management',
                'Template & Campaign Management',
                'Bot Creation & Automation',
                'Real-time Analytics Dashboard',
                'Contact & Media Management'
              ].map((feature, index) => (
                <StatusIndicator key={index} status="success">
                  <CheckCircleOutlined />
                  {feature}
                </StatusIndicator>
              ))}
            </div>
          </FeaturesList>

          {/* Footer */}
          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <Text type="secondary" style={{ fontSize: '12px' }}>
              Powered by VoxPro Solutions • Secure & Reliable
            </Text>
          </div>
        </div>
      </LoginCard>
    </ModernContainer>
    </App>
  );
}