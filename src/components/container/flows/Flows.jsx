import React, { useEffect } from "react";
import {
  Row,
  Col,
  Card,
  Button,
  Flex,
  Avatar,
  Space,
  Typography,
  Dropdown,
  message,
} from "antd";
import FlowContentIndex from "./FormContent/Index";
import { useState } from "react";
import { FaReply } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { TbSettingsUp } from "react-icons/tb";
import EndPointSettings from "./EndPointSettings";
import { useDispatch, useSelector } from "react-redux";
import {
  startUpdateFlowDetails,
  startGetFlowDetails,
} from "../../../actions/whatsApp/Flows";

const Flows = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [selectedFlow, setSelectedFlow] = useState({});
  const [flows, setFlows] = useState([]);
  const [previewData, setPreviewData] = useState({});
  const [loading, setLoading] = useState(true);

  // Get flow details from Redux store
  const flowDetails = useSelector((state) => state.Flows?.flowDetails);

  // Parse flow data from API and convert to internal format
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

  // Load flow data when component mounts or ID changes
  useEffect(() => {
    if (id) {
      setLoading(true);
      dispatch(startGetFlowDetails({ flowId: id }))
        .then((res) => {
          if (res.meta.requestStatus === "fulfilled") {
            const flowData = res.payload?.data;

            // Parse and set flows for editing
            const parsedFlows = parseFlowData(flowData);
            setFlows(parsedFlows);
            setSelectedFlow(parsedFlows[0] || null);

            // Set preview data
            setPreviewData(flowData?.flow_json || {});
          }
        })
        .catch((error) => {
          console.error("Error loading flow:", error);
          message.error("Failed to load flow data");
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (selectedFlow) {
      const data = flows.find((e) => e?.id == selectedFlow?.id);
      setSelectedFlow(data);
    }
  }, [flows]);
  const handleUpdate = () => {
    console.log(previewData, "flowdata");
    alert("Update functionality is currently disabled.");

    // // Send flow data in JSON format expected by backend
    // const flowData = {
    //   id: id,
    //   flowId: id,
    //   flow_json: previewData,
    //   screens: previewData?.screens || []
    // };

    // dispatch(startUpdateFlowDetails(flowData))
    //   .then((res) => {
    //     if (res.meta.requestStatus === "fulfilled") {
    //       message.success("Flow updated successfully");
    //       // Optionally navigate back to flows list
    //       // navigate("/flows");
    //     } else {
    //       message.error("Failed to update flow");
    //     }
    //   })
    //   .catch((error) => {
    //     console.error("Error updating flow:", error);
    //     message.error("Error updating flow");
    //   });
  };
  const notificationMenu = (item) => (
    <Card size="small" style={{ width: 500 }}>
      <EndPointSettings />
    </Card>
  );
  return (
    <>
      <Flex
        justify="space-between"
        style={{
          // backgroundColor: "#23523d",
          padding: "5px",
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
            className="bg-green-900"
            style={{ cursor: "pointer" }}
            icon={<FaReply style={{ color: "#fff", fontSize: "20px" }} />}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#d3d3d3")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#fafafa")
            }
          />
          <Typography
            style={{
              color: "rgb(1, 7, 1)",
              fontSize: "13px",
              paddingTop: "10px",
            }}
          >
            Click The Button To View Available Flows.
          </Typography>
        </Space>
        {/* <Button
          style={{
            borderColor: "#fff",
          }}
          onClick={() => {
            navigate(-1);
          }}
          variant="text"
          icon={
            <FaReply
              style={{
                fontSize: "18",
                color: "#2d654d",
              }}
            />
          }
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = " #2d654d")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "#fafafa")
          }
        ></Button> */}
      </Flex>

      <FlowContentIndex
        flows={flows}
        setFlows={setFlows}
        setSelectedFlow={setSelectedFlow}
        selectedFlow={selectedFlow}
        previewData={previewData}
        setPreviewData={setPreviewData}
        handleUpdate={handleUpdate}
        loading={loading}
      />
    </>
  );
};
export default Flows;
