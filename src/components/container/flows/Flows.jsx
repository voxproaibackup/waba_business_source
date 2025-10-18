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
import { useDispatch } from "react-redux";
import { startUpdateFlowDetails } from "../../../actions/whatsApp/Flows";

const Flows = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [selectedFlow, setSelectedFlow] = useState({});
  const [flows, setFlows] = useState([]);
  const [previewData, setPreviewData] = useState({});
  useEffect(() => {
    if (selectedFlow) {
      const data = flows.find((e) => e?.id == selectedFlow?.id);
      setSelectedFlow(data);
    }
  }, [flows]);
  const handleUpdate = () => {
    console.log(previewData, "flowdata");

    // Send flow data in JSON format expected by backend
    const flowData = {
      id: id,
      flowId: id,
      flow_json: previewData,
      screens: previewData?.screens || []
    };

    dispatch(startUpdateFlowDetails(flowData))
      .then((res) => {
        if (res.meta.requestStatus === "fulfilled") {
          message.success("Flow updated successfully");
          // Optionally navigate back to flows list
          // navigate("/flows");
        } else {
          message.error("Failed to update flow");
        }
      })
      .catch((error) => {
        console.error("Error updating flow:", error);
        message.error("Error updating flow");
      });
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
      />
    </>
  );
};
export default Flows;
