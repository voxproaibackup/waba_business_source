import React, { useState } from "react";
import {
  Row,
  Col,
  Flex,
  Timeline,
  Input,
  Button,
  Space,
  Typography,
} from "antd";
import { CheckCircleOutlined } from "@ant-design/icons";
import {
  GlobalGreenRadioGroup,
  StyledLoginButton,
} from "../../common/styles/GlobalStyles";
import { FaCircleDot } from "react-icons/fa6";

export default function EndPointSettings() {
  const [formData, setFormData] = useState({
    selectedFlowType: "without",
    listData: [],
  });
  const [currentStep, setCurrentStep] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [completedSteps, setCompletedSteps] = useState([]);
  const [submittedData, setSubmittedData] = useState({ uri: "", key: "" });

  const steps = [
    {
      label: "Set EndPoint URI",
      key: "uri",
      text: "This will identify the endpoint That the Flow Will exchange data With.",
    },
    {
      label: "Sign Public Key",
      key: "key",
      text: "Setup Publick Key",
    },
    { label: "Health Check", key: "health" },
  ];

  const handleNextStep = () => {
    if (currentStep === 0) {
      setSubmittedData({ ...submittedData, uri: inputValue });
    } else if (currentStep === 1) {
      setSubmittedData({ ...submittedData, key: inputValue });
    }
    if (inputValue.trim() || currentStep === 2) {
      setCompletedSteps([...completedSteps, currentStep]);
      setCurrentStep(currentStep + 1);
      setInputValue("");
    }
  };

  const handleHealthCheckSubmit = () => {
    console.log("Submitted Data:", submittedData);
    setCompletedSteps([...completedSteps, currentStep]);
    setCurrentStep(currentStep + 1);
  };

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Flex justify="center" style={{ margin: "10px" }}>
          <GlobalGreenRadioGroup
            value={formData?.selectedFlowType}
            options={[
              {
                value: "without",
                label: "WithOut EndPoint",
              },
              {
                value: "with",
                label: "With EndPoint",
              },
            ]}
            onChange={(value) => {
              setFormData({
                ...formData,
                selectedFlowType: value.target.value,
              });
            }}
          />
        </Flex>
      </Col>
      {formData.selectedFlowType === "with" && (
        <Col span={24}>
          <Row gutter={[1, 1]}>
            <Col span={9}>
              <Timeline>
                {steps.map((step, index) => (
                  <Timeline.Item
                    key={step.key}
                    dot={
                      completedSteps.includes(index) ? (
                        <CheckCircleOutlined style={{ color: "green" }} />
                      ) : (
                        <FaCircleDot style={{ color: "gray" }} />
                      )
                    }
                  >
                    <Typography.Title level={5}>{step.label}</Typography.Title>
                  </Timeline.Item>
                ))}
              </Timeline>
            </Col>
            <Col span={15}>
              {currentStep < steps.length && (
                <Flex
                  justify="center"
                  align="center"
                  style={{ flexDirection: "column" }}
                >
                  <Typography
                    style={{
                      marginBottom: "16px",
                      textAlign: "center",
                      fontSize: "13px",
                    }}
                  >
                    {steps[currentStep]?.text}
                  </Typography>
                  <Space>
                    {currentStep < 2 ? (
                      <Input
                        placeholder={`Enter ${steps[currentStep].label}`}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                      />
                    ) : (
                      <StyledLoginButton
                        type="primary"
                        onClick={handleHealthCheckSubmit}
                      >
                        Submit Health Check
                      </StyledLoginButton>
                    )}
                    {currentStep < 2 && (
                      <Button
                        style={{
                          backgroundColor: "#23523d",
                          borderColor: "#23523d",
                          color: "#fff",
                        }}
                        onClick={handleNextStep}
                      >
                        Submit
                      </Button>
                    )}
                  </Space>
                </Flex>
              )}
              {currentStep >= steps.length && (
                <h3 style={{ color: "green" }}>All steps completed!</h3>
              )}
            </Col>
          </Row>
        </Col>
      )}
    </Row>
  );
}
