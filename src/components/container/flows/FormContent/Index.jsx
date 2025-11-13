import React, { useState, useEffect } from "react";
import { Row, Col, Card, Spin, Flex, Typography } from "antd";
import Screens from "./Screens";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import EditContent from "./Content";
import Preview from "../Preview";
import { startGetFlowDetails } from "../../../../actions/whatsApp/Flows";
import { LoadingOutlined } from "@ant-design/icons";

const { Text } = Typography;

export default function FlowContentIndex({
  flows,
  setFlows,
  setSelectedFlow,
  selectedFlow,
  previewData,
  setPreviewData,
  handleUpdate,
  loading,
}) {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { updateLoad, flowDetailsLoad } = useSelector((state) => {
    return state?.Flows;
  });

  // Parse flow data from API response and convert to internal format
  const parseFlowData = (flowData) => {
    const screens =
      flowData?.flow_json?.screens ||
      flowData?.jsonData?.screens ||
      flowData?.screens ||
      [];

    // Set preview data immediately for the preview panel
    if (flowData?.flow_json) {
      setPreviewData(flowData.flow_json);
    }

    const apiFlows = screens.map((screen, index) => {
      const contentItems = screen?.layout?.children?.[0]?.children
        ? screen?.layout?.children?.[0]?.children
            ?.map((child) => {
              if (child.type === "Footer") {
                return {
                  id: Date.now() + Math.random(),
                  title: "Footer",
                  subTitle: "Footer",
                  values: { label: child.label || "Submit" },
                };
              }
              return {
                id: Date.now() + Math.random(),
                title:
                  getContentTitle(child.type) === "Image"
                    ? "Media"
                    : getContentTitle(child.type),
                subTitle: child.type,
                values: {
                  type: child.type,
                  text: child.text,
                  label: child.label,
                  name: child.name,
                  src: child.type === "Image" ? atob(child.src) : "",
                  Height: child?.height,
                  options: child["data-source"]?.map((opt) => opt.title),
                  required: child.required,
                },
              };
            })
            .filter((item) => item.title !== "Unknown") || []
        : screen?.layout?.children
            ?.map((child) => {
              if (child.type === "Footer") {
                return {
                  id: Date.now() + Math.random(),
                  title: "Footer",
                  subTitle: "Footer",
                  values: { label: child.label || "Submit" },
                };
              }
              return {
                id: Date.now() + Math.random(),
                title: getContentTitle(child.type),
                subTitle: child.type,
                values: {
                  type: child.type,
                  text: child.text,
                  label: child.label,
                  name: child.name,
                  src: child.type === "Image" ? atob(child.src) : "",
                  options: child["data-source"]?.map((opt) => opt.title),
                  required: child.required,
                },
              };
            })
            .filter((item) => item.title !== "Unknown") || [];

      return {
        id: screen.id || Date.now() + index,
        name: screen.title,
        contant: contentItems,
        selected: index === 0,
      };
    });

    return apiFlows;
  };
  const getContentTitle = (type) => {
    const mapping = {
      TextHeading: "Text",
      TextSubheading: "Text",
      TextBody: "Text",
      TextCaption: "Text",
      TextInput: "TextAnswer",
      CheckboxGroup: "Selection",
      RadioButtonsGroup: "Selection",
      Dropdown: "Selection",
      DatePicker: "TextAnswer",
      Image: "Image",
      Footer: "Footer",
    };
    return mapping[type] || "Unknown";
  };
  console.log(flows, "flowsdata");
  return (
    <Spin
      indicator={<LoadingOutlined spin />}
      spinning={loading || updateLoad || flowDetailsLoad}
      tip={
        <Text className="text-green-700 font-medium">Loading flow data...</Text>
      }
    >
      <Row gutter={[16, 16]} style={{ marginTop: "0px", minHeight: "75vh" }}>
        {/* Left Panel - Screens List */}
        <Col
          xs={24}
          sm={24}
          md={7}
          lg={7}
          xl={6}
          style={{
            borderRight: "2px solid #e5e7eb",
            paddingRight: "12px",
            backgroundColor: "#fff",
            borderRadius: "8px",
          }}
        >
          <Screens
            flows={flows}
            setFlows={setFlows}
            setSelectedFlow={setSelectedFlow}
          />
        </Col>

        {/* Middle Panel - Edit Content */}
        <Col
          xs={24}
          sm={24}
          md={11}
          lg={11}
          xl={12}
          style={{
            borderRight: "2px solid #e5e7eb",
            paddingRight: "12px",
            paddingLeft: "12px",
            backgroundColor: "#fff",
            borderRadius: "8px",
          }}
        >
          <EditContent
            selectedFlow={selectedFlow}
            setSelectedFlow={setSelectedFlow}
            setFlows={setFlows}
            flows={flows}
            previewData={previewData}
            setPreviewData={setPreviewData}
            handleUpdate={handleUpdate}
          />
        </Col>

        {/* Right Panel - Preview */}
        <Col
          xs={24}
          sm={24}
          md={6}
          lg={6}
          xl={6}
          style={{
            paddingLeft: "12px",
            backgroundColor: "#f9fafb",
            borderRadius: "8px",
          }}
        >
          <Preview selectedFlow={selectedFlow} previewData={previewData} />
        </Col>
      </Row>
    </Spin>
  );
}
