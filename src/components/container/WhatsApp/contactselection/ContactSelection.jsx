import React, { useState, useEffect } from "react";
import {
  Input,
  Avatar,
  Typography,
  Row,
  Col,
  Button,
  Divider,
  Space,
  Flex,
  Badge,
  Tabs,
  Switch,
  Modal,
  Form,
  Empty,
  Spin,
  Tooltip,
  Card,
  Dropdown,
} from "antd";
import { useDispatch, useSelector } from "react-redux";
import { capitalizeFirstLetter } from "../../../common/caps/Caps";
import {
  startGetWhatsAppContactList,
  startGetWhatsAppAddContact,
} from "../../../../actions/whatsApp/chat";
import { FaTimes, FaUser } from "react-icons/fa";
const { Text, Title } = Typography;
import {
  StyledInput,
  GreenCheckbox,
  GlobalGreenCheckbox,
} from "../../../common/styles/GlobalStyles";
import { SearchOutlined } from "@ant-design/icons";

const ContactSelection = ({
  searchTerm,
  updateContacts,
  selectedMsg,
  contactOpen,
}) => {
  const dispatch = useDispatch();
  //const [searchTerm, setSearchTerm] = useState("");
  const [selectedContact, setSelectedContact] = useState({});
  const [hoveredContactId, setHoveredContactId] = useState(null);
  const [selectedChats, setSelectedChats] = useState([]);
  const [forwordContact, setForwardContact] = useState({});

  useEffect(() => {
    dispatch(startGetWhatsAppContactList());
  }, []);

  const getContacts = useSelector((state) => {
    return state.chatSlice?.getContactList || [];
  });

  const getLoading = useSelector((state) => {
    return state.chatSlice?.getContactLoad || false;
  });

  const filteredContacts = getContacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(contact.phone_number).includes(Number(searchTerm))
  );

  const handleSelectedChats = (e, contact) => {
    e.stopPropagation();

    setSelectedChats((prevChats) => {
      const updatedChats = prevChats.includes(contact)
        ? prevChats.filter((c) => c !== contact)
        : [contact, ...prevChats];
      updateContacts(updatedChats);
      return updatedChats;
    });
  };

  const handleContactView = (contact) => {
    setSelectedContact(contact);
    setForwardContact(contact);
    updateContacts(contact);
  };

  //const handleForwardSend = () => {};

  useEffect(() => {
    console.log("contactOpen changed:", contactOpen);
    if (!contactOpen) {
      setForwardContact({});
      console.log("Resetting forwardContact to empty:", forwordContact);
    }
  }, [contactOpen]);

  return (
    <Row gutter={[0, 0]} style={{ backgroundColor: "#fff" }}>
      {filteredContacts?.map((contact) => (
        <Col
          span={24}
          key={contact.id}
          style={{
            display: "flex",
            alignItems: "center",
            padding: "12px 15px",
            cursor: "pointer",
            transition: "background 0.2s",
            borderBottom: "1px solid #e0e0e0",
            backgroundColor:
              hoveredContactId === contact?.id
                ? "#F0F2F5"
                : selectedContact?.id === contact?.id
                ? "#F0F2F5"
                : "transparent",
          }}
          onMouseEnter={() => setHoveredContactId(contact.id)}
          onMouseLeave={() => setHoveredContactId(null)}
          onClick={() => handleContactView(contact)}
        >
          {Object.keys(forwordContact).length > 0 &&
            forwordContact?.id === contact?.id && (
              <GlobalGreenCheckbox
                style={{
                  marginRight: "25px",
                  transform: "scale(1)",
                  transformOrigin: "center",
                  cursor: selectedChats?.length === 5 ? "none" : "pointer",
                }}
                checked={forwordContact?.id === contact?.id}
                // checked={selectedChats.includes(contact)}
                // onClick={(e) => handleSelectedChats(e, contact)}
              />
            )}
          <Avatar
            style={{
              backgroundColor: "#ced4da",
              marginRight: "12px",
            }}
            size={50}
            icon={
              <FaUser style={{ color: "#fff", marginTop: "18px" }} size={35} />
            }
          ></Avatar>

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <Text
                style={{
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#495057",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {contact?.displayName
                  ? capitalizeFirstLetter(contact?.displayName)
                  : contact?.name
                  ? capitalizeFirstLetter(contact?.name)
                  : contact?.phone_number}
              </Text>
            </div>

            <Text
              type="secondary"
              style={{
                fontSize: "13px",
                color: "#666",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: "250px",
                marginTop: "2px",
              }}
            >
              {/* {contact.lastMessage.length > 30
                        ? `${contact.lastMessage.slice(0, 30)}...`
                        : contact.lastMessage} */}
              About Message
            </Text>
          </div>
        </Col>
      ))}
    </Row>
  );
};

export default ContactSelection;
