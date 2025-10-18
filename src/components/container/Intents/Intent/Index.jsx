import React, { useState } from "react";
import { Row, Col } from "antd";
import IntentForm from "./AddIntent";
import IntentList from "./List";

export default function IntentsFlow() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleIntentCreated = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <Row gutter={[5, 16]} style={{ marginTop: "20px" }}>
      <Col span={12}>
        <IntentForm onIntentCreated={handleIntentCreated} />
      </Col>
      <Col span={12}>
        <IntentList refreshTrigger={refreshTrigger} />
      </Col>
    </Row>
  );
}
