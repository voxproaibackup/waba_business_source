import React, { useEffect, useState } from "react";
import {
  List as AntdList,
  Card,
  Row,
  Col,
  Typography,
  Button,
  Flex,
  Input,
  Space,
  Radio,
  Dropdown,
  Menu,
  Tag,
  Avatar,
} from "antd";
import { FaArrowsToEye } from "react-icons/fa6";
const { Search } = Input;
const { Title, Text } = Typography;
import { useNavigate } from "react-router-dom";
import { startGetFlowList } from "../../../../actions/whatsApp/Flows";
import { useDispatch, useSelector } from "react-redux";
import { MdOutlinePublish } from "react-icons/md";
import { startPublishFlowDetails } from "../../../../actions/whatsApp/Flows";
import { GlobalGreenRadioGroup } from "../../../common/styles/GlobalStyles";
import { EditFilled, DeleteOutlined } from "@ant-design/icons";
import { MdAutoDelete } from "react-icons/md";
import {
  PlusCircleOutlined,
  RocketOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";
const List = ({ setSlectedFlow }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [selectedFlowId, setSelectedFlowId] = useState(null);
  const [formData, setFormData] = useState({
    selectedFlowType: "all",
    listData: [],
    searchQuery: "",
  });
  const data = useSelector((e) => {
    return e?.Flows?.getList?.data;
  });
  const { createLoad, getLoad, publishLoad } = useSelector((e) => {
    return e?.Flows;
  });
  const handleSelectFlow = (id) => {
    setSlectedFlow(id);
    setSelectedFlowId(id);
  };
  useEffect(() => {
    if (!createLoad && !publishLoad) {
      dispatch(startGetFlowList());
    }
  }, [createLoad, publishLoad]);
  // useEffect(() => {
  //   const result = data?.filter((e) => {
  //     return e.status == formData?.selectedFlowType;
  //   });
  //   if (formData?.selectedFlowType !== "all") {
  //     setFormData((prev) => ({ ...prev, listData: result }));
  //   } else {
  //     setFormData((prev) => ({ ...prev, listData: data }));
  //   }
  // }, [formData?.selectedFlowType, data]);
  useEffect(() => {
    const filteredData = data?.filter((e) => {
      const matchesStatus =
        formData?.selectedFlowType === "all" ||
        e.status === formData?.selectedFlowType;
      const matchesSearch =
        (e.name && e.name.toLowerCase().includes(formData.searchQuery.toLowerCase())) ||
        (Array.isArray(e.categories) &&
          e.categories.some((category) =>
            category && category.toLowerCase().includes(formData.searchQuery.toLowerCase())
          ));
      return matchesStatus && matchesSearch;
    });
    setFormData((prev) => ({ ...prev, listData: filteredData }));
  }, [formData?.selectedFlowType, formData?.searchQuery, data]);
  const handleSearch = (value) => {
    setFormData((prev) => ({ ...prev, searchQuery: value }));
  };
  const handlePublish = (data) => {
    if (data) {
      dispatch(startPublishFlowDetails({ flowId: data }));
    }
  };
  const radioItems = [
    { value: "all", label: "ALL" },
    { value: "PUBLISHED", label: "PUBLISHED" },
    { value: "DRAFT", label: "DRAFT" },
    { value: "DEPRECATED", label: "DEPRECATED" },
  ];
  const notificationMenu = (item) => (
    <Menu style={{ width: 200, padding: 3, backgroundColor: "#f5f5f5" }}>
      {item?.status?.toUpperCase() == "PUBLISHED" ? (
        <Menu.Item
          style={{
            display: "flex",
            alignItems: "center",
            fontWeight: "bold",
            justifyContent: "start",
          }}
          // onClick={() => handleSelectRow(item, "view")}
          // onClick={(e) => {
          //   handlePublish(item?.id);
          // }}
        >
          <Space>
            <Avatar style={{ backgroundColor: "#ffc078" }}>
              <MdAutoDelete style={{ color: "#d9480f" }} />
            </Avatar>

            <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
              DEPRECAT
            </Typography.Text>
          </Space>
        </Menu.Item>
      ) : (
        <>
          <Menu.Item
            style={{
              display: "flex",
              alignItems: "center",
              fontWeight: "bold",
              justifyContent: "start",
            }}
            onClick={(e) => {
              handlePublish(item?.id);
            }}
          >
            <Space>
              <Avatar style={{ backgroundColor: "#8ce99a" }}>
                <MdOutlinePublish
                  style={{ color: "#2b8a3e", fontSize: "20px" }}
                />
              </Avatar>
              <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
                PUBLISH
              </Typography.Text>
            </Space>
          </Menu.Item>
          <Menu.Item
            style={{
              display: "flex",
              alignItems: "center",
              fontWeight: "bold",
              justifyContent: "start",
            }}
            onClick={(e) => {
              setSlectedFlow("");
              navigate(`/screens/${item?.id}`);
            }}
          >
            <Space>
              <Avatar style={{ backgroundColor: "#91a7ff" }}>
                {" "}
                <EditFilled style={{ color: "#364fc7" }} />
              </Avatar>

              <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
                Edit
              </Typography.Text>
            </Space>
          </Menu.Item>
          <Menu.Item
            style={{
              display: "flex",
              alignItems: "center",
              fontWeight: "bold",
              justifyContent: "start",
            }}
            // onClick={() => {
            //   navigate("/ManageBroadCast", { state: { key: row } });
            // }}
          >
            <Space>
              <Avatar style={{ backgroundColor: "#ffa8a8" }}>
                <DeleteOutlined style={{ color: "red" }} />
              </Avatar>
              <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
                Delete
              </Typography.Text>
            </Space>
          </Menu.Item>
        </>
      )}
    </Menu>
  );
  return (
    <>
      <div className="bg-gradient-to-r from-green-900 to-green-800 text-white p-2 rounded-r-2xl rounded-l-md flex items-center">
        <Space>
          <Title level={3} className="!text-white !m-0 flex items-center">
            List 📋
          </Title>
        </Space>
        <Search
          placeholder="Search Flow... 🔍"
          value={formData.searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-64 rounded-lg bg-white text-gray-800"
        />
      </div>
      <Flex justify="center" style={{ padding: "5px" }}>
        <GlobalGreenRadioGroup
          value={formData?.selectedFlowType}
          options={radioItems}
          onChange={(value) => {
            setFormData({ ...formData, selectedFlowType: value.target.value });
          }}
        />
      </Flex>
      <Row justify="center">
        <Col
          xs={24}
          sm={20}
          md={24}
          className="thin-scrollbar"
          style={{ marginTop: "20px", maxHeight: "60vh", overflowY: "auto" }}
        >
          <AntdList
            // pagination={{
            //   pageSize: 10,
            //   showSizeChanger: false,
            //   style: { marginBottom: "20px" },
            // }}
            size="small"
            loading={getLoad}
            dataSource={formData?.listData || []}
            renderItem={(item) => (
              <AntdList.Item
                onClick={() => handleSelectFlow(item?.id)}
                size="small"
              >
                <Card
                  hoverable
                  size="small"
                  style={{
                    width: "100%",
                    cursor: "pointer",
                    backgroundColor:
                      selectedFlowId === item?.id ? "#23523d" : "#f5f5f5",
                    transition: "background-color 0.3s",
                  }}
                >
                  <Row justify="space-between" style={{ width: "100%" }}>
                    <Col>
                      <Text
                        style={{
                          color: selectedFlowId === item?.id ? "#fff" : "#000",
                        }}
                        strong
                      >
                        {item?.name}
                      </Text>
                      <br />
                      <Text
                        type="secondary"
                        style={{
                          color: selectedFlowId === item?.id ? "#fff" : "#000",
                        }}
                      >
                        {Array.isArray(item?.categories)
                          ? item.categories.join(", ")
                          : item?.categories}
                      </Text>
                    </Col>
                    <Col>
                      <Space size={"small"}>
                        {item?.status?.toUpperCase() !== "DEPRECATED" && (
                          <Dropdown
                            overlay={() => notificationMenu(item)}
                            trigger={["click"]}
                          >
                            <Button
                              size="small"
                              style={{
                                color: "#23523d",
                                borderColor: "#23523d",
                                borderRadius: "50px",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <span
                                style={{
                                  display: "inline-block",
                                  transition: "transform 0.2s ease-in-out",
                                }}
                                onMouseEnter={(e) =>
                                  (e.currentTarget.style.transform =
                                    "scale(1.2)")
                                }
                                onMouseLeave={(e) =>
                                  (e.currentTarget.style.transform = "scale(1)")
                                }
                              >
                                <FaArrowsToEye
                                  style={{
                                    fontSize: "16px",
                                    cursor: "pointer",
                                    marginTop: "4px",
                                  }}
                                />
                              </span>
                            </Button>
                          </Dropdown>
                        )}
                      </Space>
                    </Col>
                  </Row>
                </Card>
              </AntdList.Item>
            )}
          />
        </Col>
      </Row>
    </>
  );
};
export default List;
// import React, { useEffect, useState } from "react";
// import {
//   List as AntdList,
//   Row,
//   Col,
//   Typography,
//   Button,
//   Flex,
//   Input,
//   Space,
//   Dropdown,
//   Menu,
// } from "antd";
// import { FaArrowsToEye } from "react-icons/fa6";
// const { Search } = Input;
// const { Title, Text } = Typography;
// import { useNavigate } from "react-router-dom";
// import { startGetFlowList } from "../../../../actions/whatsApp/Flows";
// import { useDispatch, useSelector } from "react-redux";
// import { MdOutlinePublish } from "react-icons/md";
// import { startPublishFlowDetails } from "../../../../actions/whatsApp/Flows";
// import { GlobalGreenRadioGroup } from "../../../common/styles/GlobalStyles";
// import { EditFilled, DeleteOutlined } from "@ant-design/icons";
// import { MdAutoDelete } from "react-icons/md";

// const List = ({ setSlectedFlow }) => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const [selectedFlowId, setSelectedFlowId] = useState(null);
//   const [formData, setFormData] = useState({
//     selectedFlowType: "all",
//     listData: [],
//     searchQuery: "",
//   });

//   const data = useSelector((e) => e?.Flows?.getList?.data);
//   const { createLoad, getLoad, publishLoad } = useSelector((e) => e?.Flows);

//   const handleSelectFlow = (id) => {
//     setSlectedFlow(id);
//     setSelectedFlowId(id);
//   };

//   useEffect(() => {
//     if (!createLoad && !publishLoad) {
//       dispatch(startGetFlowList());
//     }
//   }, [createLoad, publishLoad]);

//   useEffect(() => {
//     const filteredData = data?.filter((e) => {
//       const matchesStatus =
//         formData?.selectedFlowType === "all" ||
//         e.status === formData?.selectedFlowType;
//       const matchesSearch =
//         e.name.toLowerCase().includes(formData.searchQuery.toLowerCase()) ||
//         (Array.isArray(e.categories) &&
//           e.categories.some((category) =>
//             category.toLowerCase().includes(formData.searchQuery.toLowerCase())
//           ));
//       return matchesStatus && matchesSearch;
//     });
//     setFormData((prev) => ({ ...prev, listData: filteredData }));
//   }, [formData?.selectedFlowType, formData?.searchQuery, data]);

//   const handleSearch = (value) => {
//     setFormData((prev) => ({ ...prev, searchQuery: value }));
//   };

//   const radioItems = [
//     { value: "all", label: "ALL" },
//     { value: "PUBLISHED", label: "PUBLISHED" },
//     { value: "DRAFT", label: "DRAFT" },
//     { value: "DEPRECATED", label: "DEPRECATED" },
//   ];

//   const notificationMenu = (item) => (
//     <Menu style={{ width: 200, padding: 3, backgroundColor: "#f5f5f5" }}>
//       {item?.status?.toUpperCase() === "PUBLISHED" ? (
//         <Menu.Item>
//           <MdAutoDelete
//             style={{ color: "#d9480f", fontSize: "15px", marginRight: 8 }}
//           />
//           <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
//             DEPRECATE
//           </Typography.Text>
//         </Menu.Item>
//       ) : (
//         <>
//           <Menu.Item onClick={() => handlePublish(item?.id)}>
//             <Space>
//               <MdOutlinePublish
//                 style={{ color: "#4dabf7", fontSize: "20px" }}
//               />
//               <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
//                 PUBLISH
//               </Typography.Text>
//             </Space>
//           </Menu.Item>
//           <Menu.Item onClick={() => navigate(`/screens/${item?.id}`)}>
//             <Space>
//               <EditFilled style={{ color: "#364fc7", marginRight: 8 }} />
//               <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
//                 Edit
//               </Typography.Text>
//             </Space>
//           </Menu.Item>
//           <Menu.Item>
//             <Space>
//               <DeleteOutlined style={{ marginRight: 8, color: "red" }} />
//               <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
//                 Delete
//               </Typography.Text>
//             </Space>
//           </Menu.Item>
//         </>
//       )}
//     </Menu>
//   );

//   return (
//     <>
//       <Flex
//         style={{
//           backgroundColor: "#23523d",
//           padding: "10px",
//           borderRadius: "5px",
//         }}
//         justify="space-between"
//       >
//         <Title style={{ color: "#fff", fontSize: "18px" }}>Flows List</Title>
//         <Search
//           placeholder="Search Flow..."
//           value={formData.searchQuery}
//           onChange={(e) => handleSearch(e.target.value)}
//           style={{
//             width: 250,
//             borderRadius: "5px",
//             padding: "5px",
//           }}
//         />
//       </Flex>
//       <Flex justify="center" style={{ padding: "5px" }}>
//         <GlobalGreenRadioGroup
//           value={formData?.selectedFlowType}
//           options={radioItems}
//           onChange={(value) =>
//             setFormData({ ...formData, selectedFlowType: value.target.value })
//           }
//         />
//       </Flex>
//       <Row justify="center">
//         <Col
//           xs={24}
//           sm={20}
//           md={24}
//           className="thin-scrollbar"
//           style={{ marginTop: "20px", maxHeight: "70vh", overflowY: "auto" }}
//         >
//           <AntdList
//             loading={getLoad}
//             dataSource={formData?.listData || []}
//             renderItem={(item) => (
//               <AntdList.Item
//                 onClick={() => handleSelectFlow(item?.id)}
//                 style={{
//                   padding: "5px",
//                   borderRadius: "0px",
//                   cursor: "pointer",
//                   backgroundColor:
//                     selectedFlowId === item?.id ? "#23523d" : "transparent",
//                   transition: "background-color 0.3s",
//                 }}
//               >
//                 <Row justify="space-between" style={{ width: "100%" }}>
//                   <Col>
//                     <Text
//                       style={{
//                         color: selectedFlowId === item?.id ? "#fff" : "#000",
//                       }}
//                       strong
//                     >
//                       {item?.name}
//                     </Text>
//                     <br />
//                     <Text
//                       type="secondary"
//                       style={{
//                         color: selectedFlowId === item?.id ? "#fff" : "#000",
//                       }}
//                     >
//                       {Array.isArray(item?.categories)
//                         ? item.categories.join(", ")
//                         : item?.categories}
//                     </Text>
//                   </Col>
//                   <Col>
//                     <Space size={"small"} style={{ marginTop: "10px" }}>
//                       {item?.status?.toUpperCase() !== "DEPRECATED" && (
//                         <Dropdown
//                           overlay={() => notificationMenu(item)}
//                           trigger={["click"]}
//                         >
//                           <Button
//                             size="small"
//                             style={{
//                               color: "#23523d",
//                               borderColor: "#23523d",
//                               borderRadius: "50px",
//                               display: "inline-flex",
//                               alignItems: "center",
//                               justifyContent: "center",
//                             }}
//                           >
//                             <FaArrowsToEye
//                               style={{
//                                 fontSize: "16px",
//                                 cursor: "pointer",
//                                 marginTop: "4px",
//                               }}
//                             />
//                           </Button>
//                         </Dropdown>
//                       )}
//                     </Space>
//                   </Col>
//                 </Row>
//               </AntdList.Item>
//             )}
//           />
//         </Col>
//       </Row>
//     </>
//   );
// };

// export default List;
// import React, { useEffect, useState } from "react";
// import {
//   List as AntdList,
//   Card,
//   Row,
//   Col,
//   Typography,
//   Button,
//   Flex,
//   Input,
//   Space,
//   Radio,
//   Dropdown,
//   Menu,
//   Tag,
//   Avatar,
// } from "antd";
// import { FaArrowsToEye } from "react-icons/fa6";
// import { IoSettings } from "react-icons/io5";
// const { Title, Text } = Typography;
// import { useNavigate } from "react-router-dom";
// import { startGetFlowList } from "../../../../actions/whatsApp/Flows";
// import { useDispatch, useSelector } from "react-redux";
// import { MdOutlinePublish } from "react-icons/md";
// import { startPublishFlowDetails } from "../../../../actions/whatsApp/Flows";
// import { EditFilled, DeleteOutlined } from "@ant-design/icons";
// import { MdAutoDelete } from "react-icons/md";
// const List = ({ setSlectedFlow, formData }) => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const [selectedFlowId, setSelectedFlowId] = useState(null);
//   const data = useSelector((e) => {
//     return e?.Flows?.getList?.data;
//   });
//   const { createLoad, getLoad, publishLoad } = useSelector((e) => {
//     return e?.Flows;
//   });
//   const handleSelectFlow = (id) => {
//     setSlectedFlow(id);
//     setSelectedFlowId(id);
//   };
//   useEffect(() => {
//     if (!createLoad && !publishLoad) {
//       dispatch(startGetFlowList());
//     }
//   }, [createLoad, publishLoad]);

//   const handlePublish = (data) => {
//     if (data) {
//       dispatch(startPublishFlowDetails({ flowId: data }));
//     }
//   };
//   const radioItems = [
//     { value: "all", label: "ALL" },
//     { value: "PUBLISHED", label: "PUBLISHED" },
//     { value: "DRAFT", label: "DRAFT" },
//     { value: "DEPRECATED", label: "DEPRECATED" },
//   ];
//   const notificationMenu = (item) => (
//     <Menu style={{ width: 150, padding: 3, backgroundColor: "#f5f5f5" }}>
//       {item?.status?.toUpperCase() == "PUBLISHED" ? (
//         <Menu.Item
//           style={{
//             display: "flex",
//             alignItems: "center",
//             fontWeight: "bold",
//             justifyContent: "start",
//           }}
//           // onClick={() => handleSelectRow(item, "view")}
//           // onClick={(e) => {
//           //   handlePublish(item?.id);
//           // }}
//         >
//           <Space>
//             <Avatar style={{ backgroundColor: "#ffc078" }}>
//               <MdAutoDelete style={{ color: "#d9480f" }} />
//             </Avatar>

//             <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
//               DEPRECAT
//             </Typography.Text>
//           </Space>
//         </Menu.Item>
//       ) : (
//         <>
//           <Menu.Item
//             style={{
//               display: "flex",
//               alignItems: "center",
//               fontWeight: "bold",
//               justifyContent: "start",
//             }}
//             onClick={(e) => {
//               handlePublish(item?.id);
//             }}
//           >
//             <Space>
//               <Avatar style={{ backgroundColor: "#8ce99a" }}>
//                 <MdOutlinePublish
//                   style={{ color: "#2b8a3e", fontSize: "20px" }}
//                 />
//               </Avatar>
//               <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
//                 PUBLISH
//               </Typography.Text>
//             </Space>
//           </Menu.Item>
//           <Menu.Item
//             style={{
//               display: "flex",
//               alignItems: "center",
//               fontWeight: "bold",
//               justifyContent: "start",
//             }}
//             onClick={(e) => {
//               setSlectedFlow("");
//               navigate(`/screens/${item?.id}`);
//             }}
//           >
//             <Space>
//               <Avatar style={{ backgroundColor: "#91a7ff" }}>
//                 {" "}
//                 <EditFilled style={{ color: "#364fc7" }} />
//               </Avatar>

//               <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
//                 Edit
//               </Typography.Text>
//             </Space>
//           </Menu.Item>
//           <Menu.Item
//             style={{
//               display: "flex",
//               alignItems: "center",
//               fontWeight: "bold",
//               justifyContent: "start",
//             }}
//             // onClick={() => {
//             //   navigate("/ManageBroadCast", { state: { key: row } });
//             // }}
//           >
//             <Space>
//               <Avatar style={{ backgroundColor: "#ffa8a8" }}>
//                 <DeleteOutlined style={{ color: "red" }} />
//               </Avatar>
//               <Typography.Text type="secondary" style={{ fontSize: "12px" }}>
//                 Delete
//               </Typography.Text>
//             </Space>
//           </Menu.Item>
//         </>
//       )}
//     </Menu>
//   );
//   return (
//     <>
//       <Row justify="center">
//         <Col xs={24} sm={20} md={24} className="thin-scrollbar">
//           <AntdList
//             size="small"
//             loading={getLoad}
//             dataSource={formData?.listData || []}
//             renderItem={(item) => (
//               <AntdList.Item
//                 onClick={() => handleSelectFlow(item?.id)}
//                 size="small"
//               >
//                 <Card
//                   hoverable
//                   size="small"
//                   className={`w-full cursor-pointer rounded-lg shadow-md transition-all duration-300 ${
//                     selectedFlowId === item?.id
//                       ? "bg-teal-900 text-white"
//                       : "bg-white text-gray-900"
//                   } hover:scale-[1.02] hover:shadow-lg`}
//                 >
//                   <Row justify="space-between" style={{ width: "100%" }}>
//                     <Col>
//                       <Text
//                         style={{
//                           color: selectedFlowId === item?.id ? "#fff" : "#000",
//                         }}
//                         strong
//                       >
//                         ➿ {item?.name}
//                       </Text>
//                       <br />
//                       <Text
//                         type="secondary"
//                         style={{
//                           color: selectedFlowId === item?.id ? "#fff" : "#000",
//                         }}
//                       >
//                         {Array.isArray(item?.categories)
//                           ? item.categories.join(", ")
//                           : item?.categories}
//                       </Text>
//                     </Col>
//                     <Col>
//                       <Space size={"small"}>
//                         {item?.status?.toUpperCase() !== "DEPRECATED" && (
//                           <Dropdown
//                             arrow
//                             overlay={() => notificationMenu(item)}
//                             trigger={["click"]}
//                           >
//                             <Avatar
//                               shape="square"
//                               style={{
//                                 color: "#23523d",
//                                 backgroundColor:
//                                   selectedFlowId === item?.id
//                                     ? "#fff"
//                                     : "#f1f5f9",
//                                 cursor: "pointer",
//                               }}
//                               icon={
//                                 <span
//                                   style={{
//                                     display: "inline-block",
//                                     transition: "transform 0.2s ease-in-out",
//                                   }}
//                                   onMouseEnter={(e) =>
//                                     (e.currentTarget.style.transform =
//                                       "scale(1.2)")
//                                   }
//                                   onMouseLeave={(e) =>
//                                     (e.currentTarget.style.transform =
//                                       "scale(1)")
//                                   }
//                                 >
//                                   <IoSettings />
//                                 </span>
//                               }
//                             ></Avatar>
//                           </Dropdown>
//                         )}
//                         <Avatar
//                           shape="square"
//                           style={{
//                             color: "#23523d",

//                             cursor: "pointer",

//                             backgroundColor:
//                               selectedFlowId === item?.id ? "#fff" : "#f1f5f9",
//                           }}
//                           icon={
//                             <span
//                               style={{
//                                 display: "inline-block",
//                                 transition: "transform 0.2s ease-in-out",
//                               }}
//                               onMouseEnter={(e) =>
//                                 (e.currentTarget.style.transform = "scale(1.2)")
//                               }
//                               onMouseLeave={(e) =>
//                                 (e.currentTarget.style.transform = "scale(1)")
//                               }
//                             >
//                               <FaArrowsToEye />
//                             </span>
//                           }
//                         ></Avatar>
//                       </Space>
//                     </Col>
//                   </Row>
//                 </Card>
//               </AntdList.Item>
//             )}
//           />
//         </Col>
//       </Row>
//     </>
//   );
// };
// export default List;
//
