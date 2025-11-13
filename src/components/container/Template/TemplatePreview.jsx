import React, { useState, useEffect, useCallback } from "react";
import { Row, Col, Button, Typography, Space, Tag, Image, Rate } from "antd";
import { EyeOutlined, StarOutlined, MessageOutlined } from "@ant-design/icons";
const { Title, Text, Paragraph } = Typography;
export default function TemplatePreviewModel({ selectedTemplate }) {
  return (
    <div>
      {selectedTemplate && (
        <div style={{ padding: "8px 0" }}>
          <div
            style={{
              background: "linear-gradient(135deg, #f8f9fa 0%, #e8f4f8 100%)",
              borderRadius: "12px",
              padding: "20px",
              marginBottom: 24,
              border: "1px solid #e1e8ed",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 16,
              }}
            >
              <div style={{ flex: 1 }}>
                <Title
                  level={3}
                  style={{ margin: 0, color: "#2c3e50", fontSize: "24px" }}
                >
                  {selectedTemplate.name}
                </Title>
                {selectedTemplate.description && (
                  <Paragraph
                    style={{
                      marginTop: 8,
                      color: "#666",
                      fontSize: "14px",
                      lineHeight: "1.6",
                    }}
                  >
                    {selectedTemplate.description}
                  </Paragraph>
                )}
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 8,
                }}
              >
                {selectedTemplate.rating && (
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <Rate
                      disabled
                      value={selectedTemplate.rating}
                      count={5}
                      style={{ fontSize: 16 }}
                    />
                    <Text strong style={{ fontSize: "16px", color: "#fa8c16" }}>
                      {selectedTemplate.rating}/5.0
                    </Text>
                  </div>
                )}
                <div style={{ fontSize: "12px", color: "#666" }}>
                  {(
                    selectedTemplate?.usage_count ||
                    selectedTemplate?.usage ||
                    0
                  ).toLocaleString()}{" "}
                  uses
                </div>
              </div>
            </div>

            <Space wrap size={8}>
              {selectedTemplate.status && (
                <Tag
                  color={getStatusColor(selectedTemplate.status)}
                  style={{ borderRadius: "6px", fontSize: "11px" }}
                >
                  {selectedTemplate.status.toUpperCase()}
                </Tag>
              )}
              <Tag
                color="blue"
                style={{ borderRadius: "6px", fontSize: "11px" }}
              >
                {selectedTemplate.category || selectedTemplate.meta_category}
              </Tag>
              {selectedTemplate.subcategory && (
                <Tag
                  color="green"
                  style={{ borderRadius: "6px", fontSize: "11px" }}
                >
                  {selectedTemplate.subcategory}
                </Tag>
              )}
              {selectedTemplate.type && (
                <Tag style={{ borderRadius: "6px", fontSize: "11px" }}>
                  {selectedTemplate.type}
                </Tag>
              )}
              {selectedTemplate.language && (
                <Tag
                  color="purple"
                  style={{ borderRadius: "6px", fontSize: "11px" }}
                >
                  {selectedTemplate.language.toUpperCase()}
                </Tag>
              )}
            </Space>
          </div>

          {/* Meta-Style Template Preview */}
          <Row gutter={24}>
            <Col xs={24} lg={14}>
              <div
                style={{
                  background: "white",
                  borderRadius: "12px",
                  border: "1px solid #e1e8ed",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    background:
                      "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
                    padding: "16px",
                    color: "white",
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        background: "rgba(255,255,255,0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <MessageOutlined
                        style={{ color: "white", fontSize: "16px" }}
                      />
                    </div>
                    <div>
                      <div style={{ fontSize: "14px", fontWeight: 600 }}>
                        WhatsApp Business
                      </div>
                      <div style={{ fontSize: "11px", opacity: 0.8 }}>
                        Template Preview
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ padding: "20px" }}>
                  {selectedTemplate.media && (
                    <div style={{ marginBottom: 16 }}>
                      <Image
                        src={selectedTemplate.media}
                        width="100%"
                        style={{ borderRadius: 8 }}
                        preview={{ mask: <EyeOutlined /> }}
                      />
                    </div>
                  )}

                  <div
                    style={{
                      background: "#f8f9fa",
                      borderRadius: "12px",
                      padding: "16px",
                      borderLeft: "4px solid #25D366",
                      fontFamily: "SFMono-Regular, Consolas, monospace",
                      fontSize: "14px",
                      lineHeight: "1.6",
                      color: "#2c3e50",
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {selectedTemplate.body_text || selectedTemplate.content}
                  </div>

                  {selectedTemplate.buttons &&
                    selectedTemplate.buttons.length > 0 && (
                      <div style={{ marginTop: 16 }}>
                        <Text
                          strong
                          style={{
                            display: "block",
                            marginBottom: 8,
                            fontSize: "13px",
                          }}
                        >
                          Interactive Buttons:
                        </Text>
                        <Space wrap size={8}>
                          {selectedTemplate.buttons.map((button, index) => (
                            <Button
                              key={index}
                              size="small"
                              style={{
                                borderRadius: "8px",
                                background: "#e6f7ff",
                                borderColor: "#91d5ff",
                                color: "#0958d9",
                              }}
                            >
                              {button.text}
                            </Button>
                          ))}
                        </Space>
                      </div>
                    )}
                </div>
              </div>
            </Col>

            <Col xs={24} lg={10}>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 16 }}
              >
                {/* Variables Section */}
                {selectedTemplate.variables &&
                  selectedTemplate.variables.length > 0 && (
                    <div
                      style={{
                        background: "white",
                        borderRadius: "12px",
                        border: "1px solid #e1e8ed",
                        padding: "16px",
                      }}
                    >
                      <Title
                        level={5}
                        style={{ margin: "0 0 12px 0", color: "#2c3e50" }}
                      >
                        📝 Template Variables
                      </Title>
                      <Space wrap size={8}>
                        {selectedTemplate.variables.map((variable) => (
                          <Tag
                            key={variable}
                            color="processing"
                            style={{
                              borderRadius: "8px",
                              fontSize: "11px",
                              padding: "4px 8px",
                            }}
                          >
                            {`{{${variable}}}`}
                          </Tag>
                        ))}
                      </Space>
                    </div>
                  )}

                {/* Tags Section */}
                {selectedTemplate.tags && selectedTemplate.tags.length > 0 && (
                  <div
                    style={{
                      background: "white",
                      borderRadius: "12px",
                      border: "1px solid #e1e8ed",
                      padding: "16px",
                    }}
                  >
                    <Title
                      level={5}
                      style={{ margin: "0 0 12px 0", color: "#2c3e50" }}
                    >
                      🏷️ Template Tags
                    </Title>
                    <Space wrap size={8}>
                      {selectedTemplate.tags.map((tag) => (
                        <Tag
                          key={tag}
                          color="green"
                          style={{
                            borderRadius: "8px",
                            fontSize: "11px",
                            padding: "4px 8px",
                          }}
                        >
                          {tag}
                        </Tag>
                      ))}
                    </Space>
                  </div>
                )}

                {/* Stats Section */}
                <div
                  style={{
                    background: "white",
                    borderRadius: "12px",
                    border: "1px solid #e1e8ed",
                    padding: "16px",
                  }}
                >
                  <Title
                    level={5}
                    style={{ margin: "0 0 16px 0", color: "#2c3e50" }}
                  >
                    📊 Template Stats
                  </Title>
                  <Row gutter={[16, 12]}>
                    <Col span={12}>
                      <div style={{ textAlign: "center" }}>
                        <div
                          style={{
                            fontSize: "20px",
                            fontWeight: 600,
                            color: "#1890ff",
                          }}
                        >
                          {selectedTemplate.language?.toUpperCase() || "EN"}
                        </div>
                        <div
                          style={{
                            fontSize: "11px",
                            color: "#666",
                            marginTop: 4,
                          }}
                        >
                          Language
                        </div>
                      </div>
                    </Col>
                    <Col span={12}>
                      <div style={{ textAlign: "center" }}>
                        <div
                          style={{
                            fontSize: "20px",
                            fontWeight: 600,
                            color: "#25D366",
                          }}
                        >
                          {selectedTemplate.meta_category ||
                            selectedTemplate.category}
                        </div>
                        <div
                          style={{
                            fontSize: "11px",
                            color: "#666",
                            marginTop: 4,
                          }}
                        >
                          Category
                        </div>
                      </div>
                    </Col>
                    {selectedTemplate.rating && (
                      <Col span={24}>
                        <div
                          style={{
                            textAlign: "center",
                            paddingTop: 8,
                            borderTop: "1px solid #f0f0f0",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: 8,
                            }}
                          >
                            <StarOutlined
                              style={{ color: "#faad14", fontSize: "16px" }}
                            />
                            <Text strong style={{ fontSize: "16px" }}>
                              {selectedTemplate.rating}/5.0
                            </Text>
                          </div>
                          <div
                            style={{
                              fontSize: "11px",
                              color: "#666",
                              marginTop: 4,
                            }}
                          >
                            Community Rating
                          </div>
                        </div>
                      </Col>
                    )}
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      )}
    </div>
  );
}
