import React, { useState } from "react";
import { Tabs, Row, Col, Flex } from "antd";
import IntentsFlow from "./Intent/Index";
import EntitiesIndex from "./Entity/Index";
import { CustomWhatsAppTabs } from "../../common/styles/GlobalStyles";
const { TabPane } = Tabs;
export default function IntentsIndex() {
  const [activeTab, setActiveTab] = useState("1");
  const handleTabChange = (key) => {
    setActiveTab(key);
  };
  return (
    <Flex vertical style={{ height: "100%" }}>
      <Flex
        justify="space-between"
        style={{
          backgroundColor: "#23523d",
          padding: "0px",
          borderRadius: "5px",
        }}
      >
        <CustomWhatsAppTabs
          style={{
            // backgroundColor: "#23523d",
            // padding: "5px",
            // borderRadius: "5px",
            marginTop: "10px",
          }}
          activeKey={activeTab}
          onChange={handleTabChange}
        >
          <TabPane tab="Intents" key="1" />
          <TabPane tab="Entities" key="2" />
        </CustomWhatsAppTabs>
      </Flex>
      <Row gutter={[10, 16]}>
        <Col span={24}>
          {activeTab === "1" && <IntentsFlow />}
          {activeTab === "2" && <EntitiesIndex />}
        </Col>
      </Row>
    </Flex>
  );
}
