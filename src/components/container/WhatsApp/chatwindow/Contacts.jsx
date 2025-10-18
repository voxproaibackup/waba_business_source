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
  Menu,
} from "antd";
import {
  SearchOutlined,
  MoreOutlined,
  FolderAddOutlined,
  ArrowLeftOutlined,
  UserAddOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { capitalizeFirstLetter } from "../../../common/caps/Caps";
import {
  startGetWhatsAppContactList,
  startGetWhatsAppAddContact,
  startGetWhatsAppFavContactList,
  startGetAddPinContact,
} from "../../../../actions/whatsApp/chat";
import { MdError } from "react-icons/md";
import { BiCheck, BiCheckDouble } from "react-icons/bi";
import { HiUserAdd } from "react-icons/hi";
// import { IoMdMore } from "react-icons/io";
import { FiMoreVertical } from "react-icons/fi";
import { RiRefreshFill } from "react-icons/ri";
import { FaTimes, FaUser, FaUserPlus } from "react-icons/fa";
import { RiContactsFill, RiWifiOffLine, RiWifiFill } from "react-icons/ri";
import { IoMdContact } from "react-icons/io";

import { BsThreeDots } from "react-icons/bs"; // Horizontal 3 dots
import { AiOutlineUserAdd } from "react-icons/ai";
import { MdOutlineContactPage } from "react-icons/md";
import { MdKeyboardDoubleArrowDown, MdDoubleArrow } from "react-icons/md";
import { BsThreeDotsVertical } from "react-icons/bs";
import {
  CustomWhatsAppTabs,
  GlobalGreenCheckbox,
  StyledLoginButton,
} from "../../../common/styles/GlobalStyles";
import { FaLocationArrow } from "react-icons/fa";
const { Text, Title } = Typography;
import PhoneInput from "react-phone-number-input";
import EmptyPage from "../../../common/pages/Empty";
import "./Tabs.css";
import Status from "../../../common/pages/Status";
import { Link } from "react-router-dom";
import ContactForm from "./AddContact";
import {
  StyledInput,
  GreenCheckbox,
} from "../../../common/styles/GlobalStyles";
import NoUnreadMessages from "../nounreadpage/NoUnreadMessages";
import NoContactsFound from "../nocontactfound/NoContactsFound";
import NoFavoritesData from "../nofavoritesdata/NoFavoritesData";
import {
  MdGroup,
  MdStarBorder,
  MdChat,
  MdLogout,
  MdLaptopWindows,
} from "react-icons/md";
import {
  MdMarkEmailUnread,
  MdNotificationsOff,
  MdPushPin,
  MdFavoriteBorder,
} from "react-icons/md";
import { BsFillPinFill } from "react-icons/bs";
import LastMsgPreview from "../lastmsgpreview/LastMsgPreview";
import { daytimeFormat } from "../daytimeformat/daytimeFormat";
import InfiniteScroll from "react-infinite-scroll-component";

export default function Contacts({ getContact, isEmpty, keyFunc }) {
  const dispatch = useDispatch();
  const [type, setType] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedContact, setSelectedContact] = useState({});
  const [hoveredContactId, setHoveredContactId] = useState(null);

  // for more clicking state
  const [visible, setVisible] = useState(false);
  const [hoverName, setHoverName] = useState(null);

  //for making selectedContact empty
  useEffect(() => {
    if (isEmpty === "Yes") {
      setSelectedContact(null);
    }
  }, [isEmpty]);

  useEffect(() => {
    dispatch(startGetWhatsAppContactList());
  }, []);

  const des = `
   Sorry, there are no messages. Change status to available or if you
              have been inactive, try logging in again to start talking to
              customers.
 `;

  const getContacts = useSelector((state) => {
    return state.chatSlice?.getContactList || [];
  });

  const getFavContacts = useSelector((state) => {
    return state.chatSlice?.favContactList || [];
  });

  const getLoading = useSelector((state) => {
    return state.chatSlice?.getContactLoad || false;
  });

  const getFavLoading = useSelector((state) => {
    return state.chatSlice?.favListLoad || false;
  });

  const [visibleContacts, setVisibleContacts] = useState(10);

  const filteredContacts = getContacts?.filter((contact) => {
    const nameMatch = contact.name
      ? contact?.name?.toLowerCase().includes(searchTerm.toLowerCase())
      : false;
    const phoneMatch = contact?.phone_number
      ? String(contact?.phone_number).includes(searchTerm)
      : false;
    return nameMatch || phoneMatch;
  });

  //for apply the lazy loading

  const [page, setPage] = useState(1);
  //  const [hasMore, setHasMore] = useState(true);

  const loadMoreData = () => {
    if (getLoading) return;

    const nextPage = page + 1;
    dispatch(startGetWhatsAppContactList(nextPage)).then((res) => {
      if (res?.length === 0) {
        setHasMore(false);
      } else {
        setPage(nextPage);
      }
    });
  };

  const filteredFavContacts = getFavContacts?.filter((contact) => {
    const nameMatch = contact.name
      ? contact.name.toLowerCase().includes(searchTerm.toLowerCase())
      : false;
    const phoneMatch = contact.phone_number
      ? String(contact.phone_number).includes(searchTerm)
      : false;
    return nameMatch || phoneMatch;
  });

  const handleContactView = (contact) => {
    getContact(contact);
    setSelectedContact(contact);
  };

  useEffect(() => {
    if (getContacts?.length > 0) {
      setSelectedContact(getContacts[0]);
      getContact(getContacts[0]);
    }
  }, [getContacts.length]);

  const onChange = (key) => {
    keyFunc(key);
    if (key === "1") {
      dispatch(startGetWhatsAppContactList());
    } else if (key === "3") {
      dispatch(startGetWhatsAppFavContactList());
    }
  };
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [online, setOnline] = useState(true);
  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = () => {
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };
  const onFinish = (values) => {
    console.log("Success:", values);
  };
  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };
  const [phone, setPhone] = useState("");

  const handlePhoneChange = (value) => {
    setPhone(value);
  };

  //this for handling option when you click on more icon
  const [selectChat, setSelectChat] = useState(false);
  const [selectedChats, setSelectedChats] = useState([]);

  const handleSelectChats = () => {
    setSelectChat(true);
    setVisible(false);
  };

  const handleSelectedChats = (e, contact) => {
    e.stopPropagation();

    setSelectedChats((prevChats) =>
      prevChats.includes(contact)
        ? prevChats?.filter((c) => c !== contact)
        : [...prevChats, contact]
    );
  };

  const moreList = [
    // { name: "New Group", icon: <MdGroup />, click: "" },
    // { name: "Starred Message", icon: <MdStarBorder />, click: "" },
    { name: "Select Chats", icon: <MdChat />, click: handleSelectChats },
    // { name: "Log out", icon: <MdLogout />, click: "" },
    // { name: "Get WhatsApp for Windows", icon: <MdLaptopWindows />, click: "" },
  ];

  const menu = (
    <Menu style={{ padding: 10, width: 220, borderRadius: 6 }}>
      {moreList.map((item) => (
        <Menu.Item key={item.name} onClick={item.click} style={{ padding: 10 }}>
          {item.icon} <span style={{ marginLeft: 5 }}>{item.name}</span>
        </Menu.Item>
      ))}
    </Menu>
  );

  const handlePinContacts = (e) => {
    e.stopPropagation();
    // const newArray = selectedChats.map((chat) => chat.id);
    // const formData = {
    //   id: newArray,
    //   value: "Yes",
    // };
    // dispatch(startGetAddPinContact(formData)).then((result) => {
    //   if (result.meta.requestStatus === "fulfilled") {
    //     dispatch(startGetWhatsAppContactList());
    //   }
    // });
  };

  const optionList = [
    // { name: "Mark as unread", icon: <MdMarkEmailUnread /> },
    // { name: "Mute notification", icon: <MdNotificationsOff /> },
    { name: "Pin Contacts", icon: <MdPushPin />, click: handlePinContacts },
    { name: "Add favorites", icon: <MdFavoriteBorder /> },
  ];
  const [optionVisible, setOptionVisible] = useState(false);

  const optionMenu = (
    <Menu style={{ padding: 10, width: 200, borderRadius: 6 }}>
      {optionList.map((item) => (
        <Menu.Item key={item.name} onClick={item.click} style={{ padding: 10 }}>
          {item.icon} <span style={{ marginLeft: 5 }}>{item.name}</span>
        </Menu.Item>
      ))}
    </Menu>
  );

  // this is for individual Contacts menu option list
  const [indVisible, setIndVisible] = useState(false);
  const contactMenuList = [
    { name: "Pin Contacts", icon: <MdPushPin />, click: handlePinContacts },
    { name: "Add favorites", icon: <MdFavoriteBorder /> },
    { name: "Add Contact", icon: <IoMdContact /> },
  ];

  const contactMenu = (
    <Menu
      style={{ padding: 10, width: 220, borderRadius: 6 }}
      onClick={(e) => e.stopPropagation()}
    >
      {contactMenuList.map((item) => (
        <Menu.Item
          key={item.name}
          onClick={(e) => {
            e.stopPropagation();
            if (item.click) item.click();
          }}
          style={{ padding: 10 }}
        >
          {item.icon} <span style={{ marginLeft: 5 }}>{item.name}</span>
        </Menu.Item>
      ))}
    </Menu>
  );

  const items = [
    {
      key: "1",
      label: "All",
      children: (
        <Col
          span={24}
          className="thin-scrollbar"
          style={{
            maxHeight: "70vh",
            overflowY: "auto",
            overflowX: "hidden",
            color: "#FFFFFF",
          }}
        >
          {getContacts?.length === 0 ? (
            <>
              <Card
                style={{
                  textAlign: "center",
                  padding: "35px",
                  borderRadius: "12px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                }}
                bordered={false}
              >
                <Avatar size={150} style={{ backgroundColor: "#E6F7FF" }}>
                  <RiContactsFill size={70} color="green" />
                </Avatar>
                <Title level={3} style={{ color: "#555" }}>
                  No Contacts Found!
                </Title>
                <Text type="secondary">
                  Looks like you haven’t added any contacts yet. Let’s start
                  adding your friends.
                </Text>
                <br />
                <StyledLoginButton
                  type="primary"
                  icon={<MdOutlineContactPage />}
                  size="large"
                  style={{ marginTop: "20px" }}
                  onClick={() => {
                    setIsModalOpen(true);
                  }}
                >
                  Add Contact
                </StyledLoginButton>
              </Card>
            </>
          ) : (
            <InfiniteScroll
              dataLength={filteredContacts.length}
              next={loadMoreData}
              hasMore={visibleContacts < filteredContacts.length}
              loader={<Spin style={{ textAlign: "center", padding: "10px" }} />}
              scrollableTarget="scrollableDiv"
            >
              <div className="bg-white">
                {filteredContacts?.length > 0 ? (
                  filteredContacts?.map((contact, index) => (
                    <div
                      key={contact?.phone_number || contact?.id || index}
                      className={`flex items-center p-3 cursor-pointer transition-all duration-200 border-b border-gray-100 hover:bg-gray-50 ${
                        selectedContact?.id === contact?.id
                          ? "bg-green-50 border-l-4 border-l-green-500"
                          : "hover:bg-gray-50"
                      }`}
                      onMouseEnter={() => setHoveredContactId(contact.id)}
                      onMouseLeave={() => setHoveredContactId(null)}
                      onClick={() => handleContactView(contact)}
                    >
                      {selectChat && (
                        <div className="mr-3">
                          <GlobalGreenCheckbox
                            checked={selectedChats.includes(contact)}
                            onClick={(e) => handleSelectedChats(e, contact)}
                          />
                        </div>
                      )}
                      <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mr-3 flex-shrink-0">
                        <FaUser className="text-gray-500 text-lg" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between w-full mb-1">
                          <h3 className="font-medium text-gray-900 text-sm truncate pr-2">
                            {contact?.displayName ||
                              contact?.name ||
                              contact?.phone_number}
                          </h3>
                          <div className="flex items-center space-x-2 flex-shrink-0">
                            <span
                              className={`text-xs ${
                                contact?.unreadCount !== "0"
                                  ? "text-green-600 font-medium"
                                  : "text-gray-500"
                              }`}
                            >
                              {contact?.msgTimestamp
                                ? daytimeFormat(contact?.msgTimestamp)
                                : ""}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 text-xs text-gray-500 truncate">
                          {contact?.msgFrom !== contact?.phone_number && (
                            <>
                              {contact?.msgStatus === "read" ? (
                                <BiCheckDouble className="text-blue-500 text-sm flex-shrink-0" />
                              ) : contact?.msgStatus === "delivered" ? (
                                <BiCheckDouble className="text-gray-400 text-sm flex-shrink-0" />
                              ) : contact?.msgStatus === "sent" ? (
                                <BiCheck className="text-gray-400 text-sm flex-shrink-0" />
                              ) : contact?.msgStatus === "failed" ? (
                                <MdError className="text-red-500 text-sm flex-shrink-0" />
                              ) : null}
                            </>
                          )}
                          <LastMsgPreview
                            msgType={contact?.msgType}
                            msgTypeData={contact?.msgTypeData}
                            contact={contact && contact}
                          />
                        </div>
                      </div>
                      {contact?.unreadCount !== "0" && (
                        <div className="ml-2 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium flex-shrink-0">
                          {contact?.unreadCount}
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <NoContactsFound />
                )}
              </div>
            </InfiniteScroll>
          )}
        </Col>
      ),
    },
    {
      key: "2",
      label: "Unread",
      children: <NoUnreadMessages />,
    },
    {
      key: "3",
      label: "Favorites",
      children: (
        <Col
          span={24}
          className="thin-scrollbar"
          style={{
            maxHeight: "70vh",
            overflowY: "auto",
            overflowX: "hidden",
            color: "#FFFFFF",
          }}
        >
          <div className="bg-white">
            {filteredFavContacts?.length > 0 ? (
              filteredFavContacts?.map((contact, index) => (
                <div
                  key={contact?.phone_number || contact?.id || index}
                  className={`flex items-center p-3 cursor-pointer transition-all duration-200 border-b border-gray-100 hover:bg-gray-50 ${
                    selectedContact?.id === contact?.id
                      ? "bg-green-50 border-l-4 border-l-green-500"
                      : "hover:bg-gray-50"
                  }`}
                  onMouseEnter={() => setHoveredContactId(contact.id)}
                  onMouseLeave={() => setHoveredContactId(null)}
                  onClick={() => handleContactView(contact)}
                >
                  {selectChat && (
                    <div className="mr-3">
                      <GlobalGreenCheckbox
                        checked={selectedChats.includes(contact)}
                        onClick={(e) => handleSelectedChats(e, contact)}
                      />
                    </div>
                  )}
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mr-3 flex-shrink-0">
                    <FaUser className="text-gray-500 text-lg" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between w-full mb-1">
                      <h3 className="font-medium text-gray-900 text-sm truncate pr-2">
                        {contact?.displayName ||
                          contact?.name ||
                          contact?.phone_number}
                      </h3>
                      <span className="text-xs text-gray-500 flex-shrink-0">
                        {contact?.msgTimestamp
                          ? dayjs.unix(contact?.msgTimestamp).format("hh:mm A")
                          : ""}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-gray-500 truncate">
                      {contact?.msgFrom !== contact?.phone_number && (
                        <>
                          {contact?.msgStatus === "read" ? (
                            <BiCheckDouble className="text-blue-500 text-sm flex-shrink-0" />
                          ) : contact?.msgStatus === "delivered" ? (
                            <BiCheckDouble className="text-gray-400 text-sm flex-shrink-0" />
                          ) : contact?.msgStatus === "sent" ? (
                            <BiCheck className="text-gray-400 text-sm flex-shrink-0" />
                          ) : contact?.msgStatus === "failed" ? (
                            <MdError className="text-red-500 text-sm flex-shrink-0" />
                          ) : null}
                        </>
                      )}
                      <LastMsgPreview
                        msgType={contact?.msgType}
                        msgTypeData={contact?.msgTypeData}
                        contact={contact}
                      />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <NoFavoritesData />
            )}
          </div>
        </Col>
      ),
    },
  ];

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Professional Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              {online ? (
                <div className="flex items-center space-x-2 text-green-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium">Online</span>
                  <RiWifiFill size={18} />
                </div>
              ) : (
                <div className="flex items-center space-x-2 text-gray-500">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span className="text-sm font-medium">Offline</span>
                  <RiWifiOffLine size={18} />
                </div>
              )}
            </div>
            <Switch
              checked={online}
              size="small"
              onChange={(checked) => setOnline(checked)}
              className="bg-gray-300"
              style={{
                backgroundColor: online ? "#25D366" : "#D1D5DB",
              }}
            />
          </div>
          <div className="flex items-center space-x-2">
            <Tooltip title="Add New Contact">
              <button
                onClick={() => showModal()}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors duration-200"
              >
                <FaUserPlus className="text-gray-600 text-sm" />
              </button>
            </Tooltip>
            <Dropdown
              overlay={menu}
              trigger={["click"]}
              placement="bottomRight"
              visible={visible}
              onVisibleChange={(flag) => setVisible(flag)}
            >
              <button className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors duration-200">
                <FiMoreVertical className="text-gray-600 text-sm" />
              </button>
            </Dropdown>
          </div>
        </div>
        {/* Search and Selection Area */}
        <div className="px-4 pb-3">
          {selectChat ? (
            <div className="flex items-center justify-between bg-blue-50 px-3 py-2 rounded-lg">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => {
                    setSelectChat(false);
                    setOptionVisible(false);
                    setSelectedChats([]);
                  }}
                  className="p-1 hover:bg-blue-100 rounded-full transition-colors duration-200"
                >
                  <FaTimes className="text-gray-600 text-sm" />
                </button>
                <span className="text-sm font-medium text-gray-700">
                  {selectedChats?.length} Selected
                </span>
              </div>
              {selectedChats?.length > 0 && (
                <Dropdown
                  overlay={optionMenu}
                  trigger={["click"]}
                  placement="bottomRight"
                  visible={optionVisible}
                  onVisibleChange={(flag) => setOptionVisible(flag)}
                >
                  <button className="p-1 hover:bg-blue-100 rounded-full transition-colors duration-200">
                    <BsThreeDots className="text-gray-600 text-lg" />
                  </button>
                </Dropdown>
              )}
            </div>
          ) : (
            <div className="relative">
              <SearchOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search contacts..."
                className="w-full pl-10 pr-4 py-2 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
              />
            </div>
          )}
        </div>
      </div>

      {/* Contact Tabs */}
      <div className="flex-1 overflow-hidden">
        <Spin spinning={getLoading || getFavLoading} tip="Loading contacts...">
          <CustomWhatsAppTabs
            defaultActiveKey="1"
            items={items}
            onChange={onChange}
            className="h-full"
            tabBarStyle={{
              backgroundColor: "white",
              borderBottom: "1px solid #E5E7EB",
              margin: 0,
              padding: "0 16px",
              fontSize: "12px",
              fontWeight: "500",
            }}
          />
        </Spin>
      </div>

      {/* Professional Modal */}
      <Modal
        title={
          <div className="flex items-center justify-between bg-green-600 text-white p-4 -m-6 mb-4">
            <button
              onClick={handleCancel}
              className="text-white hover:text-gray-200 transition-colors duration-200"
            >
              <CloseOutlined className="text-lg" />
            </button>
            <h3 className="text-lg font-semibold m-0">New Chat</h3>
          </div>
        }
        centered
        open={isModalOpen}
        onCancel={handleCancel}
        closable={false}
        footer={false}
        width={400}
        className="professional-modal"
      >
        <ContactForm handleCancel={handleCancel} />
      </Modal>
    </div>
  );
}
