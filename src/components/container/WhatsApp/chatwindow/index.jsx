import React, { useState, useEffect } from "react";
import Chat from "./Chat";
import Contacts from "./Contacts";
import { Row, Col } from "antd";

export default function Index() {
  const [contact, setContact] = useState(null);
  const [isEmpty, setIsEmpty] = useState("No");
  const [key, setKey] = useState("");

  const getContact = (data) => {
    setContact(data);
  };

  const emptyContact = (data) => {
    setIsEmpty(data);
  };

  const keyFunc = (data) => {
    setKey(data);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Professional WhatsApp Business Messages Layout */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <Row className="h-screen">
          <Col span={9} className="border-r border-gray-200 bg-white">
            <Contacts
              getContact={getContact}
              isEmpty={isEmpty}
              keyFunc={keyFunc}
            />
          </Col>
          <Col span={15} className="bg-gray-50">
            <Chat
              contact={contact && contact}
              emptyContact={emptyContact}
              key={key}
            />
          </Col>
        </Row>
      </div>
    </div>
  );
}
