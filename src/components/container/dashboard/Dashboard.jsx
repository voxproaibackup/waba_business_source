import React, { useState, useEffect } from "react";
import {
  Row,
  Col,
  Dropdown,
  Typography,
  Divider,
  DatePicker,
  Card,
  Flex,
  Menu,
  Space,
  Switch,
  Badge,
  Select,
  Avatar,
} from "antd";
import {
  StyledSelect,
  StyledLoginButton,
  GreenCheckbox,
} from "../../common/styles/GlobalStyles";
import clsx from "clsx";

import { IoFilterSharp } from "react-icons/io5";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import TemplateView from "./TemplateView";
import MessageView from "./MessageView";
import { LuMessageSquareHeart } from "react-icons/lu";
import { PiCardsThreeThin } from "react-icons/pi";
import { AiOutlineSelect } from "react-icons/ai";
const { Title, Text } = Typography;
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa6";
const { RangePicker } = DatePicker;
import AgentTimeDetails from "./agenttimedetails/AgentTimeDetails";
import { startGetTotalCount } from "../../../actions/BroadCastHistory/BroadCastHistory";
import { useDispatch } from "react-redux";
import { WhatsAppAPI } from "../../../services/api/whatsappAPI";

const Dashboard = () => {
  const dispatch = useDispatch();
  const [visible, setVisible] = useState(false);
  const [showDisplay, setShowDisplay] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [customDateVisible, setCustomDateVisible] = useState(false);
  const [template, setTemplate] = useState(false);
  const [customDates, setCustomDates] = useState([
    dayjs().startOf("day").format("YYYY-MM-DD HH:mm:ss"),
    dayjs().endOf("day").format("YYYY-MM-DD HH:mm:ss"),
  ]);
  const [option, setOption] = useState("");
  const [number, setNumber] = useState("");
  const [filterForm, setFilterForm] = useState({});
  const [dashboardStats, setDashboardStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleFilterChange = (filter) => {
    setSelectedFilter(filter);
    setCustomDateVisible(filter === "custom");
  };

  const getDateRange = (filter) => {
    switch (filter) {
      case "yesterday":
        const yesterday = dayjs().subtract(1, "day");
        return [
          yesterday.startOf("day").format("YYYY-MM-DD HH:mm:ss"),
          yesterday.endOf("day").format("YYYY-MM-DD HH:mm:ss"),
        ];
      case "lastWeek":
        const lastWeekStart = dayjs().subtract(1, "week").startOf("week");
        const lastWeekEnd = lastWeekStart.endOf("week");
        return [
          lastWeekStart.format("YYYY-MM-DD HH:mm:ss"),
          lastWeekEnd.format("YYYY-MM-DD HH:mm:ss"),
        ];
      case "lastMonth":
        const lastMonthStart = dayjs().subtract(1, "month").startOf("month");
        const lastMonthEnd = lastMonthStart.endOf("month");
        return [
          lastMonthStart.format("YYYY-MM-DD HH:mm:ss"),
          lastMonthEnd.format("YYYY-MM-DD HH:mm:ss"),
        ];
      case "custom":
        return [
          dayjs(customDates[0]).format("YYYY-MM-DD HH:mm:ss"),
          dayjs(customDates[1]).format("YYYY-MM-DD HH:mm:ss"),
        ];
      default:
        return [
          dayjs().startOf("day").format("YYYY-MM-DD HH:mm:ss"),
          dayjs().endOf("day").format("YYYY-MM-DD HH:mm:ss"),
        ];
    }
  };

  const handleApply = () => {
    const formData = {
      data: getDateRange(selectedFilter),
    };
    setFilterForm(getDateRange(selectedFilter));
    setVisible(false);
    const isTrue = Object.values(formData).every((value) => {
      return value;
    });
    if (isTrue) {
      setShowDisplay(true);
    } else {
      setShowDisplay(false);
    }
  };

  const handleChange = (dates, dateStrings) => {
    setCustomDates(dateStrings);
  };

  const menu = (
    <div
      style={{
        padding: "10px",
        width: 300,
        backgroundColor: "#fff",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        borderRadius: "8px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "10px",
          backgroundColor: "#f5f5f5",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            backgroundColor: "#f5f5f5",
          }}
        >
          <Typography.Title level={5} style={{ margin: 0 }}>
            Filter DashBoard
          </Typography.Title>
        </div>
      </div>

      <Divider style={{ margin: "8px 0" }} />
      <Flex
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography.Text style={{ fontSize: "12px" }}>
          Select Filters
        </Typography.Text>
        <Link
          style={{ textDecoration: "underline", fontSize: "12px" }}
          onClick={() => {
            setSelectedFilter(null);
            setCustomDateVisible(false);
          }}
        >
          Clear Filters
        </Link>
      </Flex>
      <Divider style={{ margin: "8px 0" }} />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          padding: "10px",
        }}
      >
        <GreenCheckbox
          checked={selectedFilter === "yesterday"}
          onChange={() => handleFilterChange("yesterday")}
        >
          Yesterday
        </GreenCheckbox>
        <GreenCheckbox
          checked={selectedFilter === "lastWeek"}
          onChange={() => handleFilterChange("lastWeek")}
        >
          Last Week
        </GreenCheckbox>
        <GreenCheckbox
          checked={selectedFilter === "lastMonth"}
          onChange={() => handleFilterChange("lastMonth")}
        >
          Last Month
        </GreenCheckbox>
        <GreenCheckbox
          checked={selectedFilter === "custom"}
          onChange={() => handleFilterChange("custom")}
        >
          Custom
        </GreenCheckbox>
      </div>

      {customDateVisible && (
        <div style={{ marginTop: "10px" }}>
          <RangePicker style={{ width: "100%" }} onChange={handleChange} />
        </div>
      )}
      <Divider style={{ margin: "8px 0", marginTop: "10px" }} />

      <Flex
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography.Text style={{ fontSize: "12px" }}>
          Custom Filters
        </Typography.Text>
        <Link style={{ textDecoration: "underline", fontSize: "12px" }}>
          Add Custom Filters
        </Link>
      </Flex>
      <Divider style={{ margin: "8px 0" }} />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "10px",
          marginTop: "15px",
        }}
      >
        <StyledLoginButton
          size="small"
          style={{
            backgroundColor: "#f5f5f5",
            color: "#000",
            height: 40,
            padding: 20,
          }}
          onClick={() => {
            setVisible(false);
            setSelectedFilter(null);
          }}
        >
          Cancel
        </StyledLoginButton>
        <StyledLoginButton
          size="small"
          style={{ height: 40, padding: 20 }}
          onClick={handleApply}
        >
          Apply
        </StyledLoginButton>
      </div>
    </div>
  );

  const handleSelectChange = (title, value) => {
    if (title === "option") {
      setOption(value);
    } else {
      setNumber(value);
    }
  };

  const [agentView, setAgentView] = useState(false);

  // Load dashboard analytics on component mount
  useEffect(() => {
    const loadDashboardStats = async () => {
      try {
        setLoading(true);
        const dateFrom = dayjs().startOf('month').format('YYYY-MM-DD');
        const dateTo = dayjs().endOf('day').format('YYYY-MM-DD');

        const [
          dashboardData,
          messageAnalytics,
          templatePerformance
        ] = await Promise.all([
          WhatsAppAPI.analytics.getDashboardStats(dateFrom, dateTo),
          WhatsAppAPI.analytics.getMessageAnalytics(dateFrom, dateTo),
          WhatsAppAPI.analytics.getTemplatePerformance(dateFrom, dateTo)
        ]);

        setDashboardStats({
          dashboard: dashboardData,
          messages: messageAnalytics,
          templates: templatePerformance
        });
      } catch (error) {
        console.error('Failed to load dashboard analytics:', error);
        // Don't show toast error in case user is not logged in yet
      } finally {
        setLoading(false);
      }
    };

    loadDashboardStats();
  }, []);

  return (
    <div className="p-5">
      <div className="flex items-center justify-between m-2 backdrop-blur-xl bg-white/30 border-b border-white/20 sticky top-0 z-10">
        <Space className="flex items-center justify-center gap-2">
          {agentView ? (
            <Avatar
              className="bg-[#e5dbff]"
              icon={
                <FaEye
                  className="text-[20px] cursor-pointer text-[#7048e8]"
                  onClick={() => setAgentView(false)}
                />
              }
            />
          ) : (
            <Avatar
              className="bg-[#e5dbff]"
              icon={
                <FaEyeSlash
                  className="text-[20px] cursor-pointer text-[#7048e8]"
                  onClick={() => setAgentView(true)}
                />
              }
            />
          )}
          <Text>View Agent Time Details</Text>
        </Space>
        {!agentView && (
          <>
            <div className="gap-4 flex items-center">
              <Space
                style={{
                  borderRadius: "12px",
                  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
                }}
                className="bg-gradient-to-br from-gray-800 via-gray-800 to-gray-800 p-2"
              >
                <div
                  onClick={() => setTemplate(!template)}
                  className={clsx(
                    "w-32 h-10 flex items-center justify-between px-2 cursor-pointer rounded-full transition-all duration-300",
                    template ? "bg-green-500" : "bg-blue-700"
                  )}
                >
                  {template ? (
                    <div className="flex items-center gap-2 text-white">
                      <PiCardsThreeThin />
                      <span className="text-sm">Templates</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-white">
                      <span className="text-sm">Messages</span>
                      <LuMessageSquareHeart />
                    </div>
                  )}
                  <div
                    className={clsx(
                      "w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-300",
                      template ? "translate-x-20" : "translate-x-0"
                    )}
                  />
                </div>
                {!template && (
                  <Select
                    suffixIcon={
                      <AiOutlineSelect
                        style={{ fontSize: "15px", color: "#000" }}
                      />
                    }
                    style={{ width: 280 }}
                    value={number}
                    placeholder="Select WABA Number"
                    onChange={(value) => handleSelectChange("number", value)}
                  >
                    <Select.Option key="1" value="9901144833">
                      9901144833
                    </Select.Option>
                    <Select.Option key="2" value="9686100569">
                      9686100569
                    </Select.Option>
                  </Select>
                )}
              </Space>

              <Dropdown
                overlay={menu}
                trigger={["click"]}
                placement="bottomRight"
                open={visible}
                onOpenChange={(flag) => setVisible(flag)}
                style={{ zIndex: 1000 }}
              >
                <div
                  style={{
                    position: "relative",
                    display: "inline-flex",
                    padding: "8px",
                    backgroundColor: "#fafafa",
                    borderRadius: "50%",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid lightgray",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#d3d3d3")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#fafafa")
                  }
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 7,
                      right: 3,
                      width: 10,
                      height: 10,
                      backgroundColor: "green",
                      borderRadius: "50%",
                    }}
                  ></div>
                  <IoFilterSharp
                    size={24}
                    color="black"
                    style={{ cursor: "pointer" }}
                  />
                </div>
              </Dropdown>
            </div>
          </>
        )}
      </div>

      {agentView ? (
        <AgentTimeDetails />
      ) : (
        <>
          {template ? (
            <TemplateView filterForm={filterForm} />
          ) : (
            <MessageView />
          )}
        </>
      )}
    </div>
  );
};

export default Dashboard;
