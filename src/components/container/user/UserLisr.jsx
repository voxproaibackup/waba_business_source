// import CustomTable from "../../common/customTable/CustomTable";
// import {
//   Grid,
//   Stack,
//   IconButton,
//   Avatar,
//   CardContent,
//   CardHeader,
// } from "@mui/material";

// import EditIcon from "@mui/icons-material/Edit";
// import AppPath from "../../common/appPath/AppPath";
// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { startGetUserList } from "../../../actions/user/user";
// import { useNavigate } from "react-router-dom";
// import PersonAddIcon from "@mui/icons-material/PersonAdd";
// import { Row, Button, Col, Card } from "antd";
// export default function UserList() {
//   const navigate = useNavigate();
//   const data = useSelector((state) => {
//     return state.UsersSlice.usersList || [];
//   });
//   const listLoading = useSelector((state) => {
//     return state.UsersSlice.usersListLoad || false;
//   });
//   const Columns = [
//     {
//       field: "fname",
//       headerName: "First Name",
//       renderCell: (cellValues) => (
//         <Stack direction="row" alignItems="center" spacing={1}>
//           {cellValues.row.image_url ? (
//             <Avatar
//               alt={cellValues.row.fname}
//               src={cellValues.row.image_url}
//               sx={{ width: 30, height: 30 }}
//             />
//           ) : (
//             <Avatar
//               sx={{
//                 width: 30,
//                 height: 30,
//                 backgroundColor: "#ff5722",
//                 fontSize: "14px",
//               }}
//             >
//               {cellValues.row.fname.charAt(0).toUpperCase()}
//             </Avatar>
//           )}
//           <span>{cellValues.row.fname}</span>
//         </Stack>
//       ),
//     },
//     { field: "lname", headerName: "Last Name" },
//     {
//       field: "email_id",
//       headerName: "Email",
//     },
//     { field: "role", headerName: "Role" },
//     {
//       field: "Action",
//       renderCell: (cellValues) => (
//         <IconButton
//           aria-label="edit"
//           size="medium"
//           color="primary"
//           onClick={() => {
//             navigate(`/users/editUser/${cellValues.row.id}`);
//           }}
//         >
//           <EditIcon fontSize="inherit" />
//         </IconButton>
//       ),
//     },
//   ];

//   const dispatch = useDispatch();
//   useEffect(() => {
//     dispatch(startGetUserList());
//   }, [dispatch]);

//   return (
//     <>
//       <Row gutter={16} style={{ margin: "10px" }}>
//         <Col span={24}>
//           <Card
//             title={
//               <>
//                 <Button
//                   size="small"
//                   onClick={() => {
//                     navigate("/users/adduser");
//                   }}
//                   type="primary"
//                   icon={<PersonAddIcon />}
//                 >
//                   add user
//                 </Button>
//               </>
//             }
//           >
//             <CustomTable columns={Columns} rows={data || []} />
//           </Card>
//         </Col>
//       </Row>
//     </>
//   );
// }
import CustomTable from "../../common/customTable/CustomTable";
import {
  Row,
  Col,
  Button,
  Card,
  Space,
  Avatar,
  Table,
  Flex,
  Typography,
} from "antd";
import { EditOutlined, UserAddOutlined } from "@ant-design/icons";
import AppPath from "../../common/appPath/AppPath";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { startGetUserList } from "../../../actions/user/user";
import { useNavigate } from "react-router-dom";
import { FaFileUpload } from "react-icons/fa";
import { FcDeleteDatabase } from "react-icons/fc";
import { capitalizeFirstLetter } from "../../common/caps/Caps";
import { StyledLoginButton } from "../../common/styles/GlobalStyles";
import { FaPlus, FaList, FaTh } from "react-icons/fa";
import { useColumnSearch } from "../../common/customTable/CustomPaginationTable";
import { pagination } from "../../common/customTable/helper";
import UniversalTable from "../../common/customTable/GlobalTable";

export default function UserList() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [openModal, setOpenModal] = useState(false);
  const { getColumnSearchProps } = useColumnSearch();
  const [tableParams, setTableParams] = useState({
    pagination,
  });
  const [total, setTotal] = useState("0");
  const data = useSelector((state) => state.UsersSlice.usersList || []);
  const listLoading = useSelector(
    (state) => state.UsersSlice.usersListLoad || false
  );
  const columns = [
    {
      title: "SLNO",
      dataIndex: "SLNO",
      key: "SLNO",
    },
    {
      title: "First Name",
      dataIndex: "fname",
      key: "fname",
      render: (text, record) => (
        <Space>
          {record.image_url ? (
            <Avatar src={record.image_url} size={30} />
          ) : (
            <Avatar style={{ backgroundColor: "#ff5722" }} size={30}>
              {text.charAt(0).toUpperCase()}
            </Avatar>
          )}
          <span>{text}</span>
        </Space>
      ),
    },
    {
      title: "Last Name",
      dataIndex: "lname",
      key: "lname",
    },
    {
      title: "Email",
      dataIndex: "email_id",
      key: "email_id",
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Button
          type="link"
          icon={<EditOutlined />}
          onClick={() => navigate(`/users/editUser/${record.id}`)}
        />
      ),
    },
  ];

  useEffect(() => {
    dispatch(startGetUserList());
  }, [dispatch]);
  const handleTableChange = (pagination, filters, sorter) => {
    setTableParams({
      pagination,
      filters,
      sortOrder: Array.isArray(sorter) ? undefined : sorter.order,
      sortField: Array.isArray(sorter) ? undefined : sorter.field,
    });
  };
  const currentPage = tableParams.pagination?.current;
  const pageSize = tableParams.pagination.pageSize;
  const templateRows = data?.userResponse?.map((data, i) => {
    return {
      key: i,
      SLNO: (currentPage - 1) * pageSize + i + 1,
      ...data,
    };
  });
  useEffect(() => {
    dispatch(
      startGetUserList({
        ...tableParams,
      })
    );
  }, [
    tableParams?.pagination,
    tableParams?.sortOrder,
    tableParams?.sortField,
    JSON.stringify(tableParams.filters),
  ]);
  useEffect(() => {
    if (data?.count) {
      setTotal(data?.count);
    }
  }, [data?.count]);
  return (
    <>
      <Card>
        <Row>
          <Col
            span={12}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "start",
            }}
          >
            <div>
              <Typography.Title level={2}>
                {capitalizeFirstLetter("Users")}
              </Typography.Title>
            </div>
          </Col>
          <Col
            span={12}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "end",
              textAlign: "right",
            }}
          >
            <Space>
              <StyledLoginButton
                icon={<FaPlus />}
                style={{
                  width: "100%",
                  marginRight: "10px",
                  height: "35px",
                }}
                onClick={() => navigate("/users/adduser")}
              >
                Add User
              </StyledLoginButton>
              <StyledLoginButton
                type="primary"
                // onClick={() => {
                //   navigate("/contactsDeletedList");
                // }}
                style={{ width: "100%", height: "35px" }}
                icon={<FcDeleteDatabase />}
              >
                Deleted List
              </StyledLoginButton>
            </Space>
          </Col>
        </Row>
      </Card>
      <Row gutter={16} style={{ marginTop: "10px" }}>
        <Col span={24}>
          <Card>
            <UniversalTable
              loading={listLoading}
              columns={columns}
              dataSource={templateRows || []}
              pagination={{
                ...tableParams?.pagination,
                total: total,
              }}
              onTableChange={handleTableChange}
              name={""}
            />
            {/* <Table
            columns={columns}
            dataSource={data}
            loading={listLoading}
            rowKey="id"
          /> */}
          </Card>
        </Col>
      </Row>
    </>
  );
}

// import React, { useState } from "react";
// import { List, Avatar, Spin } from "antd";
// import InfiniteScroll from "react-infinite-scroll-component";
// import { UserOutlined } from "@ant-design/icons";

// const dummyContacts = Array.from({ length: 50 }, (_, i) => ({
//   id: i + 1,
//   name: `Contact ${i + 1}`,
//   phone_number: `99999000${i + 1}`,
// }));

// const ContactList = () => {
//   const [contacts, setContacts] = useState(dummyContacts.slice(0, 10));
//   const [hasMore, setHasMore] = useState(true);

//   const loadMoreData = () => {
//     if (contacts.length >= dummyContacts.length) {
//       setHasMore(false);
//       return;
//     }

//     // Simulate API call delay
//     setTimeout(() => {
//       const nextContacts = dummyContacts.slice(
//         contacts.length,
//         contacts.length + 10
//       );
//       setContacts((prev) => [...prev, ...nextContacts]);
//     }, 1000);
//   };

//   return (
//     <div
//       id="scrollableDiv"
//       style={{
//         height: 500,
//         overflow: "auto",
//         padding: "10px",
//         border: "1px solid #e0e0e0",
//         background: "#fff",
//       }}
//     >
//       <InfiniteScroll
//         dataLength={contacts.length}
//         next={loadMoreData}
//         hasMore={hasMore}
//         loader={
//           <div style={{ textAlign: "center", padding: 10 }}>
//             <Spin />
//           </div>
//         }
//         endMessage={
//           <div style={{ textAlign: "center", padding: 10, color: "#888" }}>
//             No more contacts
//           </div>
//         }
//         scrollableTarget="scrollableDiv"
//       >
//         <List
//           dataSource={contacts}
//           renderItem={(item) => (
//             <List.Item key={item.id}>
//               <List.Item.Meta
//                 avatar={<Avatar icon={<UserOutlined />} />}
//                 title={item.name}
//                 description={item.phone_number}
//               />
//             </List.Item>
//           )}
//         />
//       </InfiniteScroll>
//     </div>
//   );
// };

// export default ContactList;
