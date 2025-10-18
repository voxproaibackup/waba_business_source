import React, { useState } from "react";
import {
  Typography,
  Avatar,
  Modal as AntdModal,
  Row,
  Col,
  Tag,
  Flex,
} from "antd";
import { HeartTwoTone } from "@ant-design/icons";
import ContactSelection from "../contactselection/ContactSelection";
import { CloseOutlined, SearchOutlined } from "@ant-design/icons";
import {
  StyledLoginButton,
  StyledInput,
} from "../../../common/styles/GlobalStyles";
import { FaCheck } from "react-icons/fa";

const NoFavoritesData = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState([]);

  const onContactClose = () => {
    setContactOpen(false);
  };

  const handleOpenContact = () => {
    setContactOpen(true);
  };

  const updateContacts = (data) => {
    setSelectedContact(data);
  };

  const handleAddFavClick = () => {};

  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <Avatar size={150} style={{ backgroundColor: "#E8F5E9" }}>
          <HeartTwoTone twoToneColor="#4CAF50" style={{ fontSize: "70px" }} />
        </Avatar>
        <Typography.Title level={4} style={{ color: "#000" }}>
          Add to favorites
        </Typography.Title>
        <Typography.Text type="secondary">
          Make it easy to find the people and groups that matter most across
          WhatsApp.
        </Typography.Text>
        <Typography.Link
          onClick={handleOpenContact}
          style={{ marginTop: "10px", color: "#4CAF50" }}
        >
          Add to favorites
        </Typography.Link>
      </div>
      <AntdModal
        title={
          <>
            <Row
              justify="space-between"
              align="middle"
              style={{
                width: "100%",
                padding: 15,
                backgroundColor: "#087f5b",
                marginBottom: 5,
              }}
            >
              <CloseOutlined
                style={{ fontSize: "18px", cursor: "pointer", color: "#fff" }}
                onClick={onContactClose}
              />
              <Typography.Title
                level={4}
                style={{
                  fontWeight: "500",
                  margin: 0,
                  color: "#fff",
                  fontSize: "18px",
                }}
              >
                Add to favorites
              </Typography.Title>
            </Row>
            <Row style={{ borderBottom: "1px solid lightgray", padding: 5 }}>
              <Col span={24}>
                <StyledInput
                  size="small"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search"
                  prefix={
                    <SearchOutlined
                      style={{
                        color: "#8696a0",
                        marginLeft: "10px",
                        marginRight: "20px",
                      }}
                    />
                  }
                  style={{
                    width: "100%",
                    backgroundColor: "#F0F2F5",
                    borderRadius: "20px",
                    border: "none",
                    padding: "6px 12px",
                    outline: "none",
                    boxShadow: "none",
                    marginBottom: 5,
                  }}
                />
              </Col>
            </Row>
          </>
        }
        open={contactOpen}
        onCancel={onContactClose}
        centered
        width={400}
        modalStyle={{ borderRadius: 0 }}
        footer={
          selectedContact?.length > 0 && (
            <>
              <Row gutter={[0, 10]} style={{ padding: 10, borderRadius: 0 }}>
                <Col span={20}>
                  {selectedContact?.map((contact, index) => {
                    return (
                      <Tag color="cyan" style={{ marginBottom: "5px" }}>
                        {contact?.displayName
                          ? contact?.displayName
                          : contact?.name
                          ? contact?.name
                          : contact?.phone_number}
                      </Tag>
                    );
                  })}
                </Col>
                <Col span={4}>
                  <StyledLoginButton
                    type="primary"
                    shape="circle"
                    size="small"
                    icon={
                      <FaCheck
                        style={{
                          fontSize: "1.2rem",
                          color: "#fff",
                          cursor: "pointer",
                        }}
                      />
                    }
                    onClick={handleAddFavClick}
                    style={{
                      height: "30px",
                      fontSize: "12px",
                      marginTop: "2px",
                      padding: "22px",
                    }}
                  ></StyledLoginButton>
                </Col>
              </Row>
            </>
          )
        }
        closable={false}
      >
        <Row
          className="thin-scrollbar"
          style={{
            maxHeight: "60vh",
            overflowY: "auto",
            overflowX: "hidden",
            color: "#fff",
            padding: 5,
          }}
        >
          <Col span={24}>
            <ContactSelection
              searchTerm={searchTerm}
              updateContacts={updateContacts}
            />
          </Col>
        </Row>
      </AntdModal>
    </>
  );
};

export default NoFavoritesData;
