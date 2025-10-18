import React, { useState, useEffect } from "react";
import { Row, Col, Card, Spin, Flex } from "antd";
import Screens from "./Screens";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import EditContent from "./Content";
import Preview from "../Preview";
import { startGetFlowDetails } from "../../../../actions/whatsApp/Flows";
import { LoadingOutlined } from "@ant-design/icons";
export default function FlowContentIndex({
  flows,
  setFlows,
  setSelectedFlow,
  selectedFlow,
  previewData,
  setPreviewData,
  handleUpdate,
}) {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { updateLoad, flowDetailsLoad } = useSelector((state) => {
    return state?.Flows;
  });
  useEffect(() => {
    if (!updateLoad) {
      dispatch(
        startGetFlowDetails({
          flowId: id,
          fields:
            "id,name,categories,preview,status,validation_errors,json_version,data_api_version,data_channel_uri",
        })
      )
        .then((res) => {
          if (res.meta.requestStatus === "fulfilled") {
            // Handle different API response structures
            const flowData = res.payload?.data || res.payload;
            const screens = flowData?.flow_json?.screens || flowData?.jsonData?.screens || flowData?.screens || [];

            const apiFlows = screens.map(
              (screen, index) => {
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
                            getContentTitle(child.type) == "Image"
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
                            options: child["data-source"]?.map(
                              (opt) => opt.title
                            ),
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
                            options: child["data-source"]?.map(
                              (opt) => opt.title
                            ),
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
              }
            );

            setFlows(apiFlows);
            setSelectedFlow(apiFlows[0] || null);
          }
        })
        .catch((error) => {
          console.error("Error fetching flows:", error);
        });
    }
  }, [dispatch, id, updateLoad]);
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
  return (
    <Spin
      indicator={<LoadingOutlined spin />}
      spinning={updateLoad || flowDetailsLoad}
    >
      <Row gutter={[1, 10]} style={{ marginTop: "0px" }}>
        <Col
          span={8}
          style={{
            borderRight: "1px solid #23523d",
            paddingRight: "5px",
            backgroundColor: "#fff",
          }}
        >
          <Screens
            flows={flows}
            setFlows={setFlows}
            setSelectedFlow={setSelectedFlow}
          />
        </Col>
        <Col
          span={10}
          style={{
            borderRight: "1px solid #23523d",
            paddingRight: "5px",
            paddingLeft: "5px",
            backgroundColor: "#fff",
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
        <Col span={6} style={{ paddingLeft: "5px" }} className="bg-gray-200">
          <Preview selectedFlow={selectedFlow} previewData={previewData} />
        </Col>
      </Row>
    </Spin>
  );
}
