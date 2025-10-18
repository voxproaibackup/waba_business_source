import React, { useState, useEffect } from "react";
import {
  Row,
  Col,
  Typography,
  Space,
  Button,
  Select,
  Form,
  Tabs,
  Dropdown,
  Menu,
  Input,
  DatePicker,
  Segmented,
  Flex,
  Spin,
  message,
  Divider,
  Card,
} from "antd";
import styled from "styled-components";
import {
  SearchOutlined,
  EditFilled,
  BorderOutlined,
  TableOutlined,
  UserOutlined,
  EyeFilled,
  EyeInvisibleFilled,
} from "@ant-design/icons";
import { FaPlus, FaList, FaTh } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
import { FcDeleteDatabase } from "react-icons/fc";

import { startGetWhatsAppTemplates } from "../../../../actions/whatsApp/WhatsApp";
import TemaplatesTable from "./TemplatesTable";
import CardsView from "./Cards";
import { useNavigate } from "react-router-dom";
import {
  StyledLoginButton,
  StyledButton,
} from "../../../common/styles/GlobalStyles";

const { Option } = Select;
const { Title } = Typography;
const { RangePicker } = DatePicker;

// Styled Components
const ModernContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
`;

const TemplateList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [view, setView] = useState("grid");
  const [activeKey, setActiveKey] = useState("1");
  const [template, setTemplate] = useState("");
  const [selectedOption, setSelectedOption] = useState("1");
  const whatsAppTemplatesLoad = useSelector(
    (state) => state.WhatsApp?.whatsAppTemplatesLoad
  );
  const handleMenuClick = (e) => {
    setSelectedOption(e.key);
  };
  const items = [
    {
      label: "Table View",
      key: "1",
      icon: (
        <TableOutlined
          style={{
            color: "orange",
            fontSize: "20px",
          }}
        />
      ),
    },
    {
      label: "Cards View",
      key: "2",
      icon: (
        <BorderOutlined
          style={{
            color: "greeen",
            fontSize: "20px",
          }}
        />
      ),
    },
  ];
  const menuProps = {
    items,
    selectable: true,
    defaultSelectedKeys: ["1"],
    onClick: handleMenuClick,
  };
  const [isOpen, setIsOpen] = useState(false);
  const handleDropdownToggle = (open) => {
    setIsOpen(open);
  };

  return (
    <ModernContainer>
      <Card size="small">
        <Flex justify="right">
          <Space size={"small"} style={{ width: "100", marginBottom: 0 }}>
            <StyledLoginButton
              icon={<EditFilled />}
              // disabled
              style={{ color: "#fff", height: 40, fontSize: "14px" }}
              onClick={() => {
                navigate("/createtemplate");
              }}
            >
              Create Template
            </StyledLoginButton>
            <StyledLoginButton
              style={{ height: 40, fontSize: "14px" }}
              icon={<EditFilled />}
              disabled
            >
              View Template Library
            </StyledLoginButton>
            <StyledLoginButton
              type="primary"
              onClick={() => {
                navigate("/templateDeletedList");
              }}
              style={{ width: "100%", height: "35px" }}
              icon={<FcDeleteDatabase />}
              disabled
            >
              Deleted List
            </StyledLoginButton>
            <Button
              style={{
                backgroundColor: view === "list" ? "#ece5dd" : "#ece5dd",
                color: "#000",
                height: 35,
                fontSize: "14px",
                marginTop: "15px",
                borderRadius: "50px",
              }}
              type="primary"
              icon={view === "list" ? <FaList /> : <FaTh />}
              onClick={() => setView(view === "list" ? "grid" : "list")}
            >
              {view === "list" ? "List" : "Grid"}
            </Button>
          </Space>
        </Flex>
        <Typography style={{ color: "green" }}>
          <span style={{ color: "orange" }}>Note:</span> Message Templates are
          approved by WhatsApp and the time taken for approval may vary
          depending on content. Typically the approval may happen within 24
          hours of submission.
        </Typography>
      </Card>
      <Row>
        <Col span={24}>
          <Spin tip="Loading" spinning={whatsAppTemplatesLoad} size="small">
            {view === "list" ? (
              <TemaplatesTable />
            ) : (
              <CardsView
                setActiveKey={setActiveKey}
                setTemplate={setTemplate}
              />
            )}
          </Spin>
        </Col>
      </Row>
    </ModernContainer>
  );
};

export default TemplateList;
