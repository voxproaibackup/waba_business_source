import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { Avatar, Tabs, Typography, List, Empty, Image, Spin } from "antd";
import {
  CloseOutlined,
  FileImageOutlined,
  LinkOutlined,
  FileTextOutlined,
  InfoCircleOutlined,
  StarOutlined,
  BellOutlined,
  LockOutlined,
} from "@ant-design/icons";
import { WhatsAppAPI } from "../../../services/api/whatsappAPI";

const WhatsApp = {
  green: "#25D366",
  darkGreen: "#075E54",
  gray: "#F0F0F0",
  darkGray: "#303030",
  lightGray: "#667781",
};

const Panel = styled.div`
  width: 400px;
  height: 100vh;
  background: white;
  border-left: 1px solid #e0e0e0;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 999;
`;

const Header = styled.div`
  background: ${WhatsApp.gray};
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  border-bottom: 1px solid #e0e0e0;
`;

const ProfileSection = styled.div`
  background: ${WhatsApp.gray};
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`;

const ContentSection = styled.div`
  flex: 1;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background: #ccc;
    border-radius: 3px;
  }
`;

const InfoRow = styled.div`
  padding: 16px 20px;
  background: white;
  margin-bottom: 8px;

  &:hover {
    background: #f5f5f5;
  }
`;

const MediaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  padding: 8px;
`;

const MediaItem = styled.div`
  position: relative;
  padding-bottom: 100%;
  background: ${WhatsApp.gray};
  cursor: pointer;
  overflow: hidden;

  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &:hover {
    opacity: 0.9;
  }
`;

const LinkItem = styled.div`
  padding: 12px 20px;
  border-bottom: 1px solid ${WhatsApp.gray};
  cursor: pointer;

  &:hover {
    background: #f5f5f5;
  }

  .link-preview {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .link-icon {
    width: 48px;
    height: 48px;
    background: ${WhatsApp.green};
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 24px;
  }

  .link-content {
    flex: 1;
    min-width: 0;
  }

  .link-title {
    font-size: 14px;
    font-weight: 500;
    color: ${WhatsApp.darkGray};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .link-url {
    font-size: 12px;
    color: ${WhatsApp.lightGray};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

const DocumentItem = styled.div`
  padding: 12px 20px;
  border-bottom: 1px solid ${WhatsApp.gray};
  cursor: pointer;

  &:hover {
    background: #f5f5f5;
  }

  .doc-preview {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .doc-icon {
    width: 48px;
    height: 48px;
    background: #ff4d4f;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 24px;
  }

  .doc-content {
    flex: 1;
    min-width: 0;
  }

  .doc-name {
    font-size: 14px;
    font-weight: 500;
    color: ${WhatsApp.darkGray};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .doc-size {
    font-size: 12px;
    color: ${WhatsApp.lightGray};
  }
`;

const ContactInfoPanel = ({ contact, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [media, setMedia] = useState([]);
  const [links, setLinks] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [activeTab, setActiveTab] = useState("media");
  const [whatsappProfile, setWhatsappProfile] = useState({
    profile_picture_url: null,
    whatsapp_name: null,
    about: "Hey there! I am using WhatsApp.",
  });

  useEffect(() => {
    if (contact) {
      console.log("📸 Contact data in panel:", contact);
      // Use contact data from backend - includes profile_picture_url, display_name, profile_name
      const aboutText =
        contact.business_description ||
        contact.about ||
        (contact.status &&
        contact.status !== "ASSIGNED" &&
        contact.status !== "NEW" &&
        contact.status !== "ACTIVE"
          ? contact.status
          : null) ||
        "Hey there! I am using WhatsApp.";

      setWhatsappProfile({
        profile_picture_url:
          contact.profile_picture_url ||
          contact.avatar_url ||
          contact.profile_pic ||
          contact.image_url,
        whatsapp_name:
          contact.display_name ||
          contact.profile_name ||
          contact.name ||
          contact.phone_number,
        about: aboutText,
      });
      console.log("📸 WhatsApp profile set:", {
        picture: contact.profile_picture_url || contact.avatar_url,
        name: contact.display_name || contact.profile_name || contact.name,
        about: contact.status || contact.business_description,
      });
      // Don't fetch media/files for now - endpoint returns 404
      // fetchMediaAndFiles();
    }
  }, [contact]);

  const fetchMediaAndFiles = async () => {
    try {
      setLoading(true);

      // Fetch messages for this contact to extract media/links/documents
      const response = await WhatsAppAPI.messages.getMessages(
        contact.phone_number,
        100,
        0
      );
      const messages = response.data?.messages || response.messages || [];

      // Extract media (images/videos)
      const mediaMessages = messages.filter(
        (msg) => msg.type === "image" || msg.type === "video"
      );
      setMedia(mediaMessages);

      // Extract links
      const linkMessages = messages.filter((msg) => {
        if (msg.type !== "text") return false;
        const text = msg.body || msg.text || "";
        return text.match(/https?:\/\/[^\s]+/);
      });
      setLinks(linkMessages);

      // Extract documents
      const docMessages = messages.filter(
        (msg) => msg.type === "document" || msg.type === "audio"
      );
      setDocuments(docMessages);
    } catch (error) {
      console.error("Failed to fetch media/files:", error);
    } finally {
      setLoading(false);
    }
  };

  const extractLinks = (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const matches = text?.match(urlRegex);
    return matches || [];
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return "0 KB";
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(1)} KB`;
    return `${(kb / 1024).toFixed(1)} MB`;
  };

  return (
    <Panel>
      {/* Header */}
      <Header>
        <CloseOutlined
          style={{
            fontSize: "20px",
            cursor: "pointer",
            color: WhatsApp.lightGray,
          }}
          onClick={onClose}
        />
        <Typography.Text
          strong
          style={{ fontSize: "16px", color: WhatsApp.darkGray }}
        >
          Contact info
        </Typography.Text>
      </Header>
      {/* Profile Section */}
      <ProfileSection>
        <Avatar
          size={150}
          src={
            whatsappProfile.profile_picture_url ||
            contact?.avatar_url ||
            contact?.profile_picture_url ||
            contact?.profile_pic ||
            contact?.image_url
          }
          style={{ backgroundColor: WhatsApp.green }}
        >
          {whatsappProfile.whatsapp_name || contact?.name
            ? (whatsappProfile.whatsapp_name || contact?.name)
                .charAt(0)
                .toUpperCase()
            : "?"}
        </Avatar>
        <Typography.Title
          level={4}
          style={{ margin: 0, color: WhatsApp.darkGray }}
        >
          {whatsappProfile.whatsapp_name ||
            contact?.name ||
            contact?.phone_number}
        </Typography.Title>
        <Typography.Text type="secondary">
          {contact?.phone_number}
        </Typography.Text>
      </ProfileSection>
      {/* Content Section */}
      <ContentSection>
        {/* About Section */}
        <InfoRow>
          <Typography.Text
            type="secondary"
            style={{ fontSize: "12px", display: "block", marginBottom: "4px" }}
          >
            About
          </Typography.Text>
          <Typography.Text>{whatsappProfile.about}</Typography.Text>
        </InfoRow>

        {/* Tabs for Media, Links, Documents */}
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          style={{ padding: "0 8px" }}
          items={[
            {
              key: "media",
              label: (
                <span>
                  <FileImageOutlined /> Media
                </span>
              ),
              children: (
                <div style={{ minHeight: "200px" }}>
                  {loading ? (
                    <div style={{ textAlign: "center", padding: "40px" }}>
                      <Spin />
                    </div>
                  ) : media.length > 0 ? (
                    <MediaGrid>
                      {media.map((item, index) => (
                        <MediaItem key={index}>
                          <Image
                            src={item.media_url || item.url}
                            alt="Media"
                            preview
                            style={{ width: "100%", height: "100%" }}
                          />
                        </MediaItem>
                      ))}
                    </MediaGrid>
                  ) : (
                    <Empty
                      description="No media shared yet"
                      image={Empty.PRESENTED_IMAGE_SIMPLE}
                      style={{ padding: "40px 0" }}
                    />
                  )}
                </div>
              ),
            },
            {
              key: "links",
              label: (
                <span>
                  <LinkOutlined /> Links
                </span>
              ),
              children: (
                <div style={{ minHeight: "200px" }}>
                  {loading ? (
                    <div style={{ textAlign: "center", padding: "40px" }}>
                      <Spin />
                    </div>
                  ) : links.length > 0 ? (
                    links.map((item, index) => {
                      const urls = extractLinks(item.body || item.text);
                      return urls.map((url, urlIndex) => (
                        <LinkItem
                          key={`${index}-${urlIndex}`}
                          onClick={() => window.open(url, "_blank")}
                        >
                          <div className="link-preview">
                            <div className="link-icon">
                              <LinkOutlined />
                            </div>
                            <div className="link-content">
                              <div className="link-title">
                                {url.replace(/^https?:\/\//, "").split("/")[0]}
                              </div>
                              <div className="link-url">{url}</div>
                            </div>
                          </div>
                        </LinkItem>
                      ));
                    })
                  ) : (
                    <Empty
                      description="No links shared yet"
                      image={Empty.PRESENTED_IMAGE_SIMPLE}
                      style={{ padding: "40px 0" }}
                    />
                  )}
                </div>
              ),
            },
            {
              key: "documents",
              label: (
                <span>
                  <FileTextOutlined /> Documents
                </span>
              ),
              children: (
                <div style={{ minHeight: "200px" }}>
                  {loading ? (
                    <div style={{ textAlign: "center", padding: "40px" }}>
                      <Spin />
                    </div>
                  ) : documents.length > 0 ? (
                    documents.map((item, index) => (
                      <DocumentItem
                        key={index}
                        onClick={() =>
                          item.media_url &&
                          window.open(item.media_url, "_blank")
                        }
                      >
                        <div className="doc-preview">
                          <div className="doc-icon">
                            <FileTextOutlined />
                          </div>
                          <div className="doc-content">
                            <div className="doc-name">
                              {item.filename || item.caption || "Document"}
                            </div>
                            <div className="doc-size">
                              {formatFileSize(item.filesize)}
                            </div>
                          </div>
                        </div>
                      </DocumentItem>
                    ))
                  ) : (
                    <Empty
                      description="No documents shared yet"
                      image={Empty.PRESENTED_IMAGE_SIMPLE}
                      style={{ padding: "40px 0" }}
                    />
                  )}
                </div>
              ),
            },
            {
              key: "info",
              label: (
                <span>
                  <InfoCircleOutlined /> Info
                </span>
              ),
              children: (
                <div>
                  <InfoRow>
                    <Typography.Text
                      strong
                      style={{ display: "block", marginBottom: "8px" }}
                    >
                      Contact Information
                    </Typography.Text>
                    <Typography.Text
                      type="secondary"
                      style={{ fontSize: "12px", display: "block" }}
                    >
                      Phone: {contact?.phone_number}
                    </Typography.Text>
                    {contact?.email && (
                      <Typography.Text
                        type="secondary"
                        style={{ fontSize: "12px", display: "block" }}
                      >
                        Email: {contact?.email}
                      </Typography.Text>
                    )}
                  </InfoRow>

                  <InfoRow>
                    <Typography.Text
                      strong
                      style={{ display: "block", marginBottom: "8px" }}
                    >
                      Status
                    </Typography.Text>
                    <Typography.Text
                      type="secondary"
                      style={{ fontSize: "12px" }}
                    >
                      {contact?.is_online
                        ? "🟢 Online"
                        : `Last seen: ${contact?.last_seen || "Recently"}`}
                    </Typography.Text>
                  </InfoRow>

                  {contact?.status && (
                    <InfoRow>
                      <Typography.Text
                        strong
                        style={{ display: "block", marginBottom: "8px" }}
                      >
                        Assignment Status
                      </Typography.Text>
                      <Typography.Text
                        type="secondary"
                        style={{
                          fontSize: "12px",
                          textTransform: "capitalize",
                        }}
                      >
                        {contact?.status}
                      </Typography.Text>
                    </InfoRow>
                  )}
                </div>
              ),
            },
          ]}
        />
      </ContentSection>
    </Panel>
  );
};

export default ContactInfoPanel;
