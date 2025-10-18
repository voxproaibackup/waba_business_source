import React from "react";
import { Row, Col } from "antd";
import { useSelector } from "react-redux";
import AddForm from "./Add";
import EntityList from "./List";
export default function EntitiesIndex() {
  return (
    <Row gutter={[5, 16]} style={{ marginTop: "20px" }}>
      <Col span={12}>
        <AddForm />
      </Col>
      <Col span={12}>
        <EntityList />
      </Col>
    </Row>
  );
}
