import React from "react";
import { Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";
import styled from "styled-components";
import { Select, Form, Button, Dropdown, Menu, Input, Col, Row, Card, Flex, Radio, Tag, Modal, Space, Skeleton } from "antd";

const StyledBreadcrumbItem = styled.span`
  color: ${(props) => (props.isLast ? "#495057" : "#738580")};
  font-weight: ${(props) => (props.isLast ? "bold" : "normal")};
`;
const AppPath = ({ path }) => {
  const basename = "/deskvoxpro";
  const cleanPath = path.replace(basename, "");

  const currentPath = () => {
    const pathParts = cleanPath.split("/").filter(Boolean);
    const capitalizeFirstLetter = (str) =>
      str.charAt(0).toUpperCase() + str.slice(1);
    const finalPathParts = pathParts.map(capitalizeFirstLetter);
    return finalPathParts;
  };
  let pathParts = currentPath();
  const isNumber = !isNaN(Number(pathParts[pathParts.length - 1])) && pathParts[pathParts.length - 1].trim() !== '';
  if (isNumber) {
    pathParts.pop()
  }
  return (
    <Row
      style={{
        padding: "5px",
        backgroundColor: "#dee2e6",
        borderRadius: "8px",
        width: "100%",
      }}
      justify="end"
    >
      <Breadcrumb
        separator=">"
        style={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <Breadcrumb.Item>
          <HomeOutlined style={{ color: "#970c10" }} />
        </Breadcrumb.Item>
        {pathParts.map((part, index) => (
          <Breadcrumb.Item key={index}>
            <StyledBreadcrumbItem isLast={index === pathParts.length - 1}>
              {part}
            </StyledBreadcrumbItem>
          </Breadcrumb.Item>
        ))}
      </Breadcrumb>
    </Row>

  );
};

export default AppPath;
