import React, { useState, useEffect } from "react";
import {
  Avatar,
  Typography,
  Divider,
  List,
  Flex,
  Button,
  Tooltip,
  Switch,
  Space,
  Modal,
  Row,
  Col,
} from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  FaUser,
  FaLock,
  FaStar,
  FaQrcode,
  FaBell,
  FaTrash,
  FaBan,
  FaClock,
  FaHeart,
  FaRegHeart,
  FaUserPlus,
} from "react-icons/fa";
import { BiSolidDislike } from "react-icons/bi";
import {
  startGetAddFavContact,
  startGetWhatsAppContactList,
  startGetWhatsAppFavContactList,
} from "../../../../actions/whatsApp/chat";
import { capitalizeFirstLetter } from "../../../common/caps/Caps";
import { CloseOutlined } from "@ant-design/icons";
import ContactForm from "./AddContact";

const ViewProfile = ({ contact, drawerOnClose, key }) => {
  const dispatch = useDispatch();
  const [hoverList, setHoverList] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [addFav, setAddFav] = useState(
    contact?.favourite !== "" ? contact?.favourite : "No"
  );

  const handleAddFav = () => {
    const newFavStatus = contact?.favourite === "Yes" ? "No" : "Yes";
    setAddFav(newFavStatus);

    dispatch(
      startGetAddFavContact({ id: contact?.id, value: newFavStatus })
    ).then((result) => {
      if (result.meta.requestStatus === "fulfilled") {
        dispatch(startGetWhatsAppFavContactList());
        drawerOnClose();
      }
    });
  };

  // useEffect(() => {
  //   dispatch(startGetAddFavContact({ id: contact?.id, value: addFav })).then(
  //     (result) => {
  //       if (result.meta.requestStatus === "fulfilled") {
  //         dispatch(startGetWhatsAppContactList());
  //       }
  //     }
  //   );
  // }, [addFav]);

  useEffect(() => {
    setAddFav(contact?.favourite !== "" ? contact?.favourite : "No");
  }, [contact]);

  const handleAddContact = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <div
      className="thin-scrollbar"
      style={{
        overflow: "auto",
        padding: "20px",
        borderRadius: "10px",
      }}
    >
      <Flex justify="center" style={{ marginBottom: "10px" }}>
        <Avatar
          style={{ backgroundColor: "#e9ecef" }}
          size={150}
          icon={<FaUser size={100} style={{ marginTop: "60px" }} />}
        />
      </Flex>
      <Typography.Title level={4} style={{ textAlign: "center" }}>
        {capitalizeFirstLetter(contact?.displayName || contact?.name)}
      </Typography.Title>
      <Typography.Text
        type="secondary"
        style={{ display: "block", textAlign: "center" }}
      >
        {contact?.phone_number}
      </Typography.Text>

      <Divider />
      <Typography.Title level={5}>About</Typography.Title>
      <Space
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography.Text type="secondary">
          Hey there! I am using WhatsApp.
        </Typography.Text>
        {/* <Flex justify="center">
          <Tooltip title="Scan QR Code">
            <Button shape="circle" size="large">
              <FaQrcode size={20} />
            </Button>
          </Tooltip>
        </Flex> */}
      </Space>
      <Divider />
      {/* <List>
        <List.Item style={{ fontSize: "16px" }}>
          <FaStar size={20} style={{ marginRight: "10px", color: "#f1c40f" }} />
          Starred Messages
        </List.Item>
        <List.Item style={{ fontSize: "16px" }}>
          <FaBell size={20} style={{ marginRight: "10px", color: "#007bff" }} />
          Mute Notifications
          <Switch style={{ marginLeft: "10px" }} />
        </List.Item>
        <List.Item style={{ fontSize: "16px" }}>
          <FaClock
            size={20}
            style={{ marginRight: "10px", color: "#6c757d" }}
          />
          Disappearing Messages
          <Typography.Text style={{ marginLeft: "auto" }}>Off</Typography.Text>
        </List.Item>
        <List.Item style={{ fontSize: "16px" }}>
          <FaLock size={20} style={{ marginRight: "10px", color: "#28a745" }} />
          Encryption{" "}
          <Typography.Text style={{ marginLeft: "auto" }}>
            Messages are end-to-end encrypted. Click to verify.
          </Typography.Text>
        </List.Item>
      </List>
      <Divider /> */}
      <List>
        {contact?.displayName === "" && (
          <List.Item
            style={{ fontSize: "16px", cursor: "pointer" }}
            onClick={handleAddContact}
          >
            <FaUserPlus
              size={20}
              style={{
                color: "blue",
                marginRight: "10px",
                marginBottom: "-5px",
              }}
            />
            Add Contact
          </List.Item>
        )}
        <List.Item style={{ fontSize: "16px" }}>
          {addFav === "Yes" ? (
            <FaHeart
              size={20}
              style={{
                color: "red",
                marginRight: "10px",
                marginBottom: "-5px",
                cursor: "pointer",
              }}
              onClick={handleAddFav}
            />
          ) : (
            <FaRegHeart
              size={20}
              style={{
                color: "black",
                marginRight: "10px",
                marginBottom: "-5px",
                cursor: "pointer",
              }}
              onClick={handleAddFav}
            />
          )}
          Add to Favorites
        </List.Item>
        {/* <List.Item style={{ color: "red", fontSize: "16px" }}>
          <FaBan
            size={20}
            style={{ marginRight: "10px", marginBottom: "-5px" }}
          />
          Block {capitalizeFirstLetter(contact?.displayName || contact?.name)}
        </List.Item>
        <List.Item style={{ color: "red", fontSize: "16px" }}>
          <BiSolidDislike
            size={20}
            style={{ marginRight: "10px", marginBottom: "-5px" }}
          />
          Report {capitalizeFirstLetter(contact?.displayName || contact?.name)}
        </List.Item>
        <List.Item style={{ color: "red", fontSize: "16px" }}>
          <FaTrash
            size={20}
            style={{ marginRight: "10px", marginBottom: "-5px" }}
          />
          Delete Chat
        </List.Item> */}
      </List>
      {console.log(contact, key, "contactttttt")}
      <Modal
        title={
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
              onClick={handleCancel}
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
              Add to Contact
            </Typography.Title>
          </Row>
        }
        centered
        open={isModalOpen}
        onCancel={handleCancel}
        closable={false}
        footer={false}
        width={350}
      >
        <ContactForm handleCancel={handleCancel} contact={contact} />
      </Modal>
    </div>
  );
};

export default ViewProfile;
