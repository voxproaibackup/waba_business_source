import React from "react";
import { Row, Col, Avatar, Typography, Card, Space, Form, Button } from "antd";
import {
  PhoneOutlined,
  ClockCircleOutlined,
  HourglassOutlined,
  SendOutlined,
} from "@ant-design/icons";
import { MdSmsFailed } from "react-icons/md";
import { FaBookReader } from "react-icons/fa";
import { FaReplyAll } from "react-icons/fa6";
import { MdPending } from "react-icons/md";
import { BsFillSendFill } from "react-icons/bs";
import { MdFeaturedPlayList } from "react-icons/md";
import { FaCheckDouble } from "react-icons/fa";

const { Title, Text } = Typography;

const ViewReports = ({ data }) => {
  console.log(data, "dataview");
  const {
    sentCount,
    readCount,
    deliveredCount,
    failedCount,
    pendingCount,
    TOTAL,
  } = data?.[0] || {};

  const stats = [
    {
      title: "Total",
      count: TOTAL || 0,
      color: "#495057",
      icon: <MdFeaturedPlayList style={{ fontSize: "24px", color: "white" }} />,
    },
    {
      title: "Pending",
      count: pendingCount || 0,

      color: "orange",
      icon: <MdPending style={{ fontSize: "24px", color: "white" }} />,
    },
    {
      title: "Sent",
      count: sentCount || 0,

      color: "blue",
      icon: <BsFillSendFill style={{ fontSize: "24px", color: "white" }} />,
    },
    {
      title: "Delivered",
      count: deliveredCount || 0,
      color: "#339af0",
      icon: <FaCheckDouble style={{ fontSize: "24px", color: "white" }} />,
    },
    {
      title: "Read",
      count: readCount || "0",
      color: "green",
      icon: <FaBookReader style={{ fontSize: "24px", color: "white" }} />,
    },
    {
      title: "Failed",
      count: failedCount || 0,
      color: "red",
      icon: <MdSmsFailed style={{ fontSize: "24px", color: "white" }} />,
    },
  ];

  return (
    <>
      <Row gutter={[16, 16]}>
        {stats.map((stat, index) => (
          <Col xs={24} sm={12} md={6} key={index}>
            <Card
              hoverable
              style={{
                display: "flex",
                flexDirection: "column",
                // alignItems: "center",
                // borderRadius: "8px",
                boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
                // height: "120px",
              }}
              actions={[`${stat.title}`]}
              size="small"
            >
              <Space
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                }}
                size={"large"}
              >
                <Avatar
                  style={{
                    backgroundColor: stat.color,
                    width: 36,
                    height: 36,
                    borderRadius: "8px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {stat.icon}
                </Avatar>

                <div style={{ textAlign: "center" }}>
                  <Title
                    level={4}
                    style={{
                      margin: 0,
                      color: stat.color,
                      fontWeight: "bold",
                    }}
                  >
                    {stat.count}
                  </Title>
                </div>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default ViewReports;
