import React, { useState, useEffect } from "react";
import {
  Button,
  Select,
  Row,
  Col,
  Card,
  Transfer,
  Form,
  Spin,
  Space,
  Collapse,
  Tooltip,
  Tabs,
  Result,
  Typography,
  theme,
  Flex,
} from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  CustomNewTabs,
  StyledSearchButton,
  StyledInput,
  StyledSelect,
  StyledLoginButton,
} from "../../common/styles/GlobalStyles";
import GroupManagement from "./GroupManagement";
import showNotification from "../../common/SuccessSnac/Notification";
import {
  EyeOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeFilled,
  PlusCircleFilled,
  EditFilled,
  DeleteFilled,
  SettingFilled,
  CheckCircleFilled,
  AppstoreOutlined,
  CloseCircleOutlined,
  SearchOutlined,
  CaretRightOutlined,
  FileAddFilled,
} from "@ant-design/icons";
import {
  UserOutlined,
  ContainerOutlined,
  AliyunOutlined,
  CalendarOutlined,
  MinusCircleOutlined,
  AreaChartOutlined,
  HistoryOutlined,
  ArrowDownOutlined,
  ArrowUpOutlined,
  SnippetsFilled,
  PhoneFilled,
  WhatsAppOutlined,
  ApiOutlined,
  SubnodeOutlined,
  MailOutlined,
} from "@ant-design/icons";
const { TabPane } = Tabs;
import _ from "lodash";
import { startGetUserList } from "../../../actions/user/user";
import { startAddUserRoles } from "../../../actions/UserRoles/UserRoles";
import {
  startGetUserRolesList,
  startGetUserRolesUpdate,
} from "../../../actions/UserRoles/UserRoles";
import { GrDocumentUpdate } from "react-icons/gr";

const MenuManagement = () => {
  const { token } = theme.useToken();
  const dispatch = useDispatch();
  const [menuPermissions, setMenuPermissions] = useState({});
  const [activeTab, setActiveTab] = useState("overall");
  const [finalPermission, setFinalPermission] = useState({});
  const [searchUser, setSearchUser] = useState([]);
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [finalMenuItems, setFinalMenuItems] = useState([]);
  const [edit, setEdit] = useState("");
  const rolesList = ["admin", "User", "agent"];
  const menuItems = useSelector((state) => {
    return state.menuItemSlice?.menuData || [];
  });
  const userList = useSelector((state) => {
    return state.UsersSlice?.usersList || [];
  });
  const userRolesList = useSelector((state) => {
    return state.UserRolesSlice?.userRolesList || [];
  });
  const updateLoad = useSelector((state) => {
    return state.UserRolesSlice?.updateLoad;
  });
  const addLoad = useSelector((state) => {
    return state.UserRolesSlice?.addLoad;
  });
  const allMenuItems =
    menuItems?.flatMap((menu) => (menu?.subItems ? menu.subItems : menu)) || [];
  useEffect(() => {
    const data = userRolesList?.find((e) => e.role == selectedRoles);
    setEdit(data);
    if (data?.model) {
      setMenuPermissions(Object.assign({}, ...data?.model));
    } else {
      setMenuPermissions({});
    }
  }, [selectedRoles, userRolesList]);
  useEffect(() => {
    if (!updateLoad && !addLoad) {
      dispatch(startGetUserRolesList());
    }
  }, [updateLoad, addLoad]);
  useEffect(() => {
    dispatch(startGetUserList());
  }, []);
  const dummyMenuItems = [
    {
      key: "1",
      label: "Dashboard",
      icon: "AppstoreOutlined",
      subItems: [],
    },
    {
      key: "2",
      label: "Users",
      icon: "UserOutlined",
      subItems: [
        { key: "2-1", label: "User List", icon: "UserOutlined" },
        { key: "2-2", label: "User Profile", icon: "UserOutlined" },
      ],
    },
    {
      key: "3",
      label: "Reports",
      icon: "AreaChartOutlined",
      subItems: [
        { key: "3-1", label: "Sales Report", icon: "AreaChartOutlined" },
        { key: "3-2", label: "Analytics", icon: "AreaChartOutlined" },
      ],
    },
  ];
  useEffect(() => {
    const allMenuItems =
      menuItems?.flatMap((menu) => (menu?.subItems ? menu.subItems : menu)) ||
      [];
    setFinalMenuItems(dummyMenuItems);
  }, [menuItems]);
  const isMenuFullySelected = (label) => {
    return (
      menuPermissions[label]?.add === "yes" &&
      menuPermissions[label]?.view === "yes" &&
      menuPermissions[label]?.edit === "yes" &&
      menuPermissions[label]?.remove === "yes"
    );
  };
  const togglePermission = (label, action) => {
    setMenuPermissions((prevData) => ({
      ...prevData,
      [label]: {
        add: prevData[label]?.add ?? "no",
        view: prevData[label]?.view ?? "no",
        edit: prevData[label]?.edit ?? "no",
        remove: prevData[label]?.remove ?? "no",
        [action]: prevData[label]?.[action] === "yes" ? "no" : "yes",
      },
    }));
  };
  const clearAllPermissions = () => {
    const allMenuItems =
      menuItems?.flatMap((menu) => (menu?.subItems ? menu.subItems : menu)) ||
      [];
    setMenuPermissions((prevData) => {
      const updatedPermissions = { ...prevData };
      allMenuItems.forEach((item) => {
        if (item.label) {
          updatedPermissions[item.label] = {
            add: "no",
            view: "no",
            edit: "no",
            remove: "no",
          };
        }
      });
      return updatedPermissions;
    });
  };
  const hasAnyPermission =
    (menuPermissions &&
      Object.values(menuPermissions).some(
        (actions) => actions && Object.values(actions).some((value) => value)
      )) ||
    false;
  const handleRoleChange = (choosedRoles) => {
    setSelectedRoles(choosedRoles);
  };
  const handleUsersChange = (choosedUsers) => {
    setSelectedUsers(choosedUsers);
  };
  const handleSearchChange = (e) => {
    const searchValue = e.target.value.toLowerCase();
    const filterMenu = allMenuItems.filter((menu) => {
      return menu.label.toLowerCase().includes(searchValue);
    });
    setFinalMenuItems(filterMenu);
  };
  const iconMapping = {
    AppstoreOutlined,
    UserOutlined,
    ContainerOutlined,
    AliyunOutlined,
    CalendarOutlined,
    PlusOutlined,
    SearchOutlined,
    MinusCircleOutlined,
    SubnodeOutlined,
    MailOutlined,
    AreaChartOutlined,
    HistoryOutlined,
    ArrowDownOutlined,
    ArrowUpOutlined,
    SnippetsFilled,
    PhoneFilled,
    WhatsAppOutlined,
    ApiOutlined,
  };
  // const renderIcon = (iconName) => {
  //   const IconComponent = iconMapping[iconName];
  //   return IconComponent ? <IconComponent /> : null;
  // };
  const handlePermission = () => {
    let finalObject = {};
    const models = [];
    for (const key in menuPermissions) {
      models.push({ [key]: menuPermissions[key] });
    }
    if (activeTab === "overall") {
      finalObject.role = [selectedRoles];
      finalObject.model = models;
      if (edit?.id) {
        dispatch(startGetUserRolesUpdate(finalObject)).then((res) => {
          if (res.meta.requestStatus === "fulfilled") {
            showNotification({
              type: "success",
              message: "Permission Granted ✅",
              description: "The permission has been successfully assigned!.",
            });
          }
        });
      } else {
        dispatch(startAddUserRoles(finalObject)).then((res) => {
          if (res.meta.requestStatus === "fulfilled") {
            showNotification({
              type: "success",
              message: "Permission Granted ✅",
              description: "The permission has been successfully assigned!.",
            });
          }
        });
      }
    }
  };

  const handleSearchClick = () => {
    const permObj = finalPermission[searchUser];
    setMenuPermissions(permObj);
  };

  const checkPermissionsStatus = () => {
    if (Object.keys(menuPermissions)?.length > 0) {
      return Object.values(menuPermissions).some((perm) => {
        return (
          perm.add !== "no" ||
          perm.view !== "no" ||
          perm.edit !== "no" ||
          perm.remove !== "no"
        );
      });
    }
  };
  const handleSelectAll = (label) => {
    setMenuPermissions((prevData) => ({
      ...prevData,
      [label]: { add: "yes", view: "yes", edit: "yes", remove: "yes" },
    }));
  };
  const clickToCancel = (label) => {
    setMenuPermissions((prevData) => ({
      ...prevData,
      [label]: { add: "no", view: "no", edit: "no", remove: "no" },
    }));
  };

  return (
    <Row gutter={[16, 16]} justifyContent="center">
      <Col span={24}>
        <>
          <Card
            title={
              <Space
                direction="horizontal"
                size="large"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                }}
              >
                <Space direction="vertical" style={{ marginTop: "5px" }}>
                  <Flex
                    justify="left"
                    align="left"
                    style={{ display: "flex", gap: "10px" }}
                  >
                    <SettingFilled
                      style={{ color: "#1890ff", fontSize: "20px" }}
                    />
                    <span
                      style={{
                        fontSize: "16px",
                        fontWeight: "bold",
                      }}
                    >
                      Manage User Roles
                    </span>
                    {hasAnyPermission &&
                      (activeTab === "overall"
                        ? selectedRoles?.length > 0
                        : selectedUsers?.length > 0) && (
                        <Button
                          icon={
                            edit?.id ? <GrDocumentUpdate /> : <FileAddFilled />
                          }
                          size="small"
                          style={{
                            backgroundColor: "darkgreen",
                            color: "white",
                            fontWeight: "600",
                            textTransform: "uppercase",
                            padding: "10px 20px",
                            border: "none",
                            transition: "all 0.3s ease",
                            fontSize: "14px",
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.backgroundColor = "forestgreen";
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.backgroundColor = "darkgreen";
                          }}
                          onClick={handlePermission}
                        >
                          {edit?.id ? "Update" : " Give Permission"}
                        </Button>
                      )}
                  </Flex>
                  <Typography style={{ textAlign: "left" }}>
                    <span style={{ color: "#ff4d4f", fontWeight: "bold" }}>
                      Note:
                    </span>{" "}
                    <span
                      style={{
                        backgroundColor: "#fff3cd",
                        color: "#856404",
                        padding: "2px 6px",
                      }}
                    >
                      Click the icons below to select options
                    </span>
                  </Typography>
                </Space>
                <CustomNewTabs
                  type="card"
                  animated={{ inkBar: true, tabPane: false }}
                  activeKey={activeTab}
                  onChange={(key) => setActiveTab(key)}
                  tabBarStyle={{
                    fontSize: "16px",
                    marginBottom: "0px",
                    backgroundColor: "#23523d",
                    borderRadius: "10px",
                    padding: "8px",
                  }}
                >
                  <TabPane
                    disabled
                    tab="User-Specific Permissions"
                    key="individual"
                  />
                  <TabPane tab="Global Permissions" key="overall" />
                </CustomNewTabs>
              </Space>
            }
          >
            <>
              <Row gutter={[16, 16]}>
                <Col
                  span={24}
                  style={{
                    marginBottom: "20px",
                    width: "100%",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Space>
                    <StyledInput
                      placeholder="Search for permissions"
                      prefix={<SearchOutlined />}
                      onChange={handleSearchChange}
                    />
                    {activeTab === "individual" && (
                      <Select
                        mode="multiple"
                        placeholder="Select Users"
                        onChange={handleUsersChange}
                        allowClear
                        style={{
                          width: "100%",
                          minWidth: 200,
                        }}
                      >
                        {userList
                          ?.filter((e) => e.role != "admin")
                          .map((user) => (
                            <Option key={user?.id} value={user?.email_id}>
                              {user?.email_id}
                            </Option>
                          ))}
                      </Select>
                    )}
                    {activeTab === "overall" && (
                      <Select
                        mode="single"
                        placeholder="Select Roles"
                        onChange={handleRoleChange}
                        style={{
                          width: "100%",
                          minWidth: 200,
                        }}
                        allowClear
                      >
                        {rolesList?.map((role) => (
                          <Option key={role} value={role}>
                            {role}
                          </Option>
                        ))}
                      </Select>
                    )}
                    <Button
                      icon={<FileAddFilled />}
                      style={{
                        height: "35px",
                        width: "100%",
                        backgroundColor: " #23523d ",
                        color: "#fff",
                        border: "1px solid #23523d",
                      }}
                    >
                      Add User Role
                    </Button>
                  </Space>
                </Col>
              </Row>
            </>
            <Row
              align="middle"
              justify="space-between"
              style={{
                marginBottom: "5px",
                fontWeight: "bold",
                position: "sticky",
                top: 0,
                background: "#fff",
                zIndex: 1,
                backgroundColor: "lightgray",
                padding: "10px",
                border: "1px solid lightgray",
              }}
            >
              <Col
                span={6}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span>Permission</span>
                {checkPermissionsStatus() && hasAnyPermission && (
                  <>
                    <Tooltip title="clear all permission">
                      <CloseCircleOutlined
                        onClick={() => clearAllPermissions()}
                        style={{
                          fontSize: "18px",
                          color: "red",
                          cursor: "pointer",
                          marginLeft: "10px",
                          transition: "transform 0.2s ease",
                        }}
                        title="Clear All"
                      />
                    </Tooltip>
                  </>
                )}
              </Col>
              <Col span={14}>
                <Space
                  size={80}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-evenly",
                    marginRight: "20px",
                  }}
                >
                  <span>Add</span>
                  <span>View</span>
                  <span>Modify</span>
                  <span>Delete</span>
                </Space>
              </Col>
            </Row>
            <div>
              {finalMenuItems?.map((menu) => (
                <Row
                  key={menu.key}
                  align="middle"
                  justify="space-between"
                  style={{
                    marginBottom: "5px",
                    borderBottom: "1px solid #f0f0f0",
                    position: "relative",
                    padding: "10px",
                  }}
                >
                  <Col span={6} style={{ position: "relative" }}>
                    <span style={{ marginRight: "5px", color: "blue" }}>
                      {/* You can uncomment and implement renderIcon if needed */}
                      {/* {renderIcon(menu.icon)} */}
                    </span>
                    {menu.label}
                    <Tooltip title="Click to Select All">
                      <CheckCircleFilled
                        style={{
                          color: isMenuFullySelected(menu.label)
                            ? "green"
                            : "lightgray",
                          fontSize: "18px",
                          position: "absolute",
                          right: "20px",
                          top: "10%",
                          transform: "translateY(-50%)",
                        }}
                        onClick={() => handleSelectAll(menu.label)}
                      />
                    </Tooltip>
                    {isMenuFullySelected(menu.label) && (
                      <Tooltip title="Click to Cancel">
                        <CloseCircleOutlined
                          onClick={() => clickToCancel(menu.label)}
                          style={{
                            fontSize: "18px",
                            color: "red",
                            cursor: "pointer",
                            marginLeft: "10px",
                            transition: "transform 0.2s ease",
                            position: "absolute",
                            right: "20px",
                            top: "70%",
                          }}
                          title="Clear All"
                        />
                      </Tooltip>
                    )}
                  </Col>
                  <Col span={14}>
                    <Space
                      size={80}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-evenly",
                      }}
                    >
                      {["add", "view", "edit", "remove"].map((action) => (
                        <span
                          key={action}
                          onClick={() => togglePermission(menu.label, action)}
                          style={{
                            cursor: "pointer",
                            fontSize: "18px",
                            border: "1px solid lightgray",
                            padding: "3px 6px",
                            backgroundColor:
                              menuPermissions?.[menu.label]?.[action] === "yes"
                                ? action === "view"
                                  ? "#d4ffd6"
                                  : action === "add"
                                  ? "#cce0ff"
                                  : action === "edit"
                                  ? "#ffe5b4"
                                  : "#f8d7da"
                                : "transparent",
                            borderRadius: "5px",
                            boxShadow:
                              menuPermissions?.[menu.label]?.[action] === "yes"
                                ? "0px 0px 8px rgba(0, 128, 0, 0.3)"
                                : "none",
                            position: "relative",
                            transition: "all 0.3s ease",
                          }}
                        >
                          {menuPermissions?.[menu.label]?.[action] === "yes" ? (
                            action === "view" ? (
                              <EyeFilled style={{ color: "green" }} />
                            ) : action === "add" ? (
                              <PlusCircleFilled style={{ color: "blue" }} />
                            ) : action === "edit" ? (
                              <EditFilled style={{ color: "orange" }} />
                            ) : (
                              <DeleteFilled style={{ color: "red" }} />
                            )
                          ) : action === "view" ? (
                            <EyeOutlined />
                          ) : action === "add" ? (
                            <PlusOutlined />
                          ) : action === "edit" ? (
                            <EditOutlined />
                          ) : (
                            <DeleteOutlined />
                          )}
                          {menuPermissions?.[menu.label]?.[action] ===
                            "yes" && (
                            <CheckCircleFilled
                              style={{
                                color: "#52c41a",
                                fontSize: "18px",
                                position: "absolute",
                                top: "10%",
                                left: "100%",
                                transform: "translate(-50%, -50%) scale(0.7)",
                              }}
                            />
                          )}
                        </span>
                      ))}
                    </Space>
                  </Col>
                </Row>
              ))}
            </div>
          </Card>
        </>
      </Col>
    </Row>
  );
};

export default MenuManagement;
