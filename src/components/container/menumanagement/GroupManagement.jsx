import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Input,
  Button,
  Space,
  Row,
  Col,
  Form,
  Popconfirm,
  Tooltip,
  Card,
} from "antd";
import {
  PlusOutlined,
  DeleteFilled,
  EditFilled,
  ExclamationCircleOutlined,
  EditOutlined,
  KeyOutlined,
  LockOutlined,
  LockFilled,
} from "@ant-design/icons";
import { useColumnSearch } from "../../common/customTable/CustomPaginationTable";
import { pagination } from "../../common/customTable/helper";
import UniversalTable from "../../common/customTable/GlobalTable";
import showNotification from "../../common/SuccessSnac/Notification";

const GroupManagement = () => {
  const dispatch = useDispatch();
  const [form1] = Form.useForm();
  const { getColumnSearchProps } = useColumnSearch();
  const [tableParams, setTableParams] = useState({
    pagination,
  });
  const [editG, setEditG] = useState(null);
  const [deleteG, setDeleteG] = useState({});
  const [deleteTitle, setDeleteTitle] = useState("");
  const [totalData, setTotalData] = useState("0");
  const [users, setUsers] = useState([]);

  //   useEffect(() => {
  //     dispatch(startGetListParameters(tableParams));
  //   }, []);

  //   const parameters = useSelector((state) => {
  //     return state.parameterSlice?.parameterList || [];
  //   });

  //   const getLoading = useSelector((state) => {
  //     return state.parameterSlice?.parameterListLoad || false;
  //   });

  //   const addLoading = useSelector((state) => {
  //     return state.parameterSlice?.parameterAddLoad || false;
  //   });

  //   const updateLoading = useSelector((state) => {
  //     return state.parameterSlice?.parameterUpdateLoad || false;
  //   });

  //   const deleteLoading = useSelector((state) => {
  //     return state.parameterSlice?.parameterDeleteLoad || false;
  //   });

  //   useEffect(() => {
  //     dispatch(startGetListParameters(tableParams));
  //   }, [
  //     tableParams?.pagination,
  //     tableParams?.sortOrder,
  //     tableParams?.sortField,
  //     JSON.stringify(tableParams.filters),
  //   ]);

  //   const handleTableChange = (pagination, filters, sorter) => {
  //     setTableParams({
  //       pagination,
  //       filters,
  //       sortOrder: Array.isArray(sorter) ? undefined : sorter.order,
  //       sortField: Array.isArray(sorter) ? undefined : sorter.field,
  //     });
  //   };

  //   useEffect(() => {
  //     if (parameters?.countParameter) {
  //       setTotalData(parameters?.countParameter);
  //     }
  //   }, [parameters?.countParameter]);

  const usersSubmit = (values) => {
    if (!editG) {
      //const formData = { user: values.user };
      // dispatch(startGetAddParameter(formData)).then((result) => {
      //   if (result.meta.requestStatus === "fulfilled") {
      //     form1.resetFields();
      //     dispatch(startGetListParameters());
      //     showNotification({
      //       type: "success",
      //       message: "Add Confirmation!.",
      //       description: `The Parameter , ${formData.parameterName} has been added Successfully!.`,
      //     });
      //   }
      // });
      setUsers((prevData) => [
        ...prevData,
        { id: Date.now(), user: values.user },
      ]);
      form1.resetFields();
    } else {
      const formData = { id: editG?.id, user: values.user };
      if (editG.user === formData.user) {
        showNotification({
          type: "info",
          message: "No Changes Detected!.",
          description: `There is no changes to update, do some changes to update!.`,
        });
      } else {
        // dispatch(startGetUpdateParameter(formData)).then((result) => {
        //   if (result.meta.requestStatus === "fulfilled") {
        //     form1.resetFields();
        //     dispatch(startGetListParameters());
        //     showNotification({
        //       type: "success",
        //       message: "Update Confirmation!.",
        //       description: `The Parameter , ${formData.parameterName} has been Updated Successfully!.`,
        //     });
        //     form1.resetFields();
        //     setEditG(null);
        //   }
        // });
        const updatedUsers = users.map((user) => {
          if (user.id === editG.id) {
            return { ...user, ...formData };
          } else {
            return user;
          }
        });
        setUsers(updatedUsers);
        form1.resetFields();
      }
    }
  };

  const handleEdit = (data, title) => {
    if (title === "user") {
      setEditG(data);
      form1.setFieldValue("user", data.user);
    }
  };

  const handleDelete = (data, title) => {
    if (title === "user") {
      setDeleteG(data);
      setDeleteTitle(title);
    }
  };

  const handleDeleteConfirm = () => {
    if (deleteTitle === "user") {
      //   dispatch(startGetDeleteParameter({ id: deleteG?.id })).then((result) => {
      //     if (result.meta.requestStatus === "fulfilled") {
      //       form1.resetFields();
      //       dispatch(startGetListParameters());
      //       showNotification({
      //         type: "success",
      //         message: "Delete Confirmation!.",
      //         description: `The Parameter , ${deleteP.parameterName} has been Deleted Successfully!.`,
      //       });
      //     }
      //   });
      const updatedUsers = users.filter((user) => {
        return user.id !== deleteG.id;
      });
      setUsers(updatedUsers);
    }
  };

  //   const usersData = parameters?.listParameter?.map((parameter) => {
  //     return {
  //       key: parameter.id,
  //       ...parameter,
  //     };
  //   });

  const usersData = users.map((user, i) => {
    return {
      key: i,
      ...user,
    };
  });

  const usersColumns = [
    {
      title: "User Name",
      dataIndex: "user",
      sorter: true,
      width: 150,
      render: (user) => `${user}`,
      ...getColumnSearchProps("user"),
    },
    {
      title: "Action",
      dataIndex: "",
      key: "x",
      width: 60,
      fixed: "right",
      render: (row) => (
        <>
          <EditFilled
            style={{
              fontSize: "12px",
              color: "#0c8599",
              cursor: "pointer",
              padding: "3px",
              borderRadius: "50%",
              border: "1px solid lightgray",
              //cursor: "not-allowed",
            }}
            disabled={true}
            onClick={() => handleEdit({ ...row }, "user")}
          />
        </>
      ),
    },
    {
      title: "Action",
      dataIndex: "",
      key: "y",
      width: 60,
      fixed: "right",
      render: (row) => (
        <>
          <Popconfirm
            title={`Do you really want to delete Parameter,${row.user}?`}
            onConfirm={handleDeleteConfirm}
            okText="Yes, Delete"
            cancelText="Cancel"
            icon={<ExclamationCircleOutlined />}
          >
            <DeleteFilled
              style={{
                fontSize: "12px",
                color: "#c92a2a",
                cursor: "pointer",
                padding: "3px",
                borderRadius: "50%",
                border: "1px solid lightgray",
                //cursor: "not-allowed",
              }}
              onClick={() => handleDelete({ ...row }, "user")}
            />
          </Popconfirm>
        </>
      ),
    },
    {
      title: "Permission Access",
      dataIndex: "",
      key: "y",
      width: 60,
      fixed: "right",
      render: (row) => (
        <>
          <Tooltip title="click to permission">
            <LockFilled
              style={{
                fontSize: "12px",
                color: "#1e90ff",
                cursor: "pointer",
                padding: "3px",
                borderRadius: "50%",
                border: "1px solid lightgray",
                //cursor: "not-allowed",
              }}
              onClick={() => handleDelete({ ...row }, "user")}
            />
          </Tooltip>
        </>
      ),
    },
  ];

  const handleNewClick = () => {
    setEditG(null);
    form1.resetFields();
  };

  return (
    <Card>
      <Row>
        {editG && (
          <>
            <Col span={24}>
              <Button onClick={handleNewClick}>
                <Tooltip title="Add new UserType">
                  <EditOutlined />
                </Tooltip>
              </Button>
            </Col>
          </>
        )}
        <Col span={10}>
          <Space
            direction="vertical"
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Form
              onFinish={usersSubmit}
              form={form1}
              name="handleUser"
              layout="vertical"
            >
              <Form.Item
                label="New User Type"
                name="user"
                rules={[
                  {
                    required: true,
                    message: "Please enter a user",
                  },
                ]}
                hasFeedback
              >
                <Input
                  placeholder="Enter Parameter Name"
                  style={{ width: "200px" }}
                />
              </Form.Item>
              <Form.Item>
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  htmlType="submit"
                  //loading={addLoading || updateLoading}
                >
                  {editG ? "Update User" : "Add User"}
                </Button>
              </Form.Item>
            </Form>
          </Space>
        </Col>
        <Col span={14}>
          <UniversalTable
            columns={usersColumns}
            rowKey={(record) => record.id}
            dataSource={usersData}
            //   pagination={{
            //     ...tableParams?.pagination,
            //     total: totalData,
            //   }}
            loading={false}
            //onTableChange={handleTableChange}
            excel={false}
          />
        </Col>
      </Row>
    </Card>
  );
};

export default GroupManagement;
