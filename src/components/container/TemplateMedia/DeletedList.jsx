import React from "react";
import {
  Row,
  Col,
  Avatar,
  Typography,
  Card,
  Space,
  DatePicker,
  Flex,
  Form,
  Button,
  Select,
  Input,
  Descriptions,
  Menu,
  Dropdown,
  Modal,
  Popover,
  Popconfirm,
  Divider,
  Radio,
  Tooltip,
} from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  EllipsisOutlined,
  SearchOutlined,
  ExclamationCircleOutlined,
  DeleteFilled,
  UpCircleFilled,
} from "@ant-design/icons";

import { IoFilterSharp } from "react-icons/io5";
import { FaTrashRestore } from "react-icons/fa";
import {
  StyledSelect,
  StyledLoginButton,
  GreenCheckbox,
  GlobalGreenRadioGroup,
} from "../../common/styles/GlobalStyles";
import { FaFileUpload } from "react-icons/fa";
const { RangePicker } = DatePicker;
import dayjs from "dayjs";
import { useState, useEffect } from "react";
import { useColumnSearch } from "../../common/customTable/CustomPaginationTable";
import { pagination } from "../../common/customTable/helper";
import UniversalTable from "../../common/customTable/GlobalTable";
import { EditFilled } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import AddMediaLibrary from "./AddTemplateMediaLibrary";
import AddTemplateMedia from "./AddTemplateMediaLibrary";
import {
  startGetMedia,
  startDeleteMedia,
} from "../../../actions/MediaUploading/MediaUploading";
import Link from "antd/es/typography/Link";
import MediaPreview from "./MediaPreview";
import showNotification from "../../common/SuccessSnac/Notification";
import { MdPermMedia } from "react-icons/md";
import {
  FileImageOutlined,
  VideoCameraOutlined,
  AudioOutlined,
  FileTextOutlined,
  PushpinOutlined,
} from "@ant-design/icons";
import { FaReply } from "react-icons/fa";
import {
  startgetFiles,
  startgetPaginationFiles,
  startDeleteTemplateMedia,
  startgetDeletedFiles,
  RestoreMedia,
  startPermanentDelete,
} from "../../../actions/TemplateMedia/TemplateMedia";
export default function DeletedList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { getColumnSearchProps } = useColumnSearch();
  const [openModal, setOpenModal] = useState(false);
  const [tableParams, setTableParams] = useState({
    pagination,
  });
  const [total, setTotal] = useState("0");
  const [openmedia, setOpenMedia] = useState(false);
  const [formData, setFormData] = useState({
    type: "All",
  });
  const [view, setView] = useState({
    type: "",
    source: "",
  });
  const getListLoad = useSelector(
    (state) => state.TemplateMediaUploading?.getListLoad
  );
  const getList = useSelector(
    (state) => state.TemplateMediaUploading?.deletedList || []
  );
  console.log(getList, "getList");
  const deleteLoading = useSelector(
    (state) => state.TemplateMediaUploading?.permanentdeleteLoad
  );
  const restoreLoad = useSelector(
    (state) => state.TemplateMediaUploading?.restoreLoad
  );

  useEffect(() => {
    if (!deleteLoading || !restoreLoad) {
      dispatch(
        startgetDeletedFiles({
          ...tableParams,
        })
      );
    }
  }, [
    tableParams?.pagination,
    tableParams?.sortOrder,
    tableParams?.sortField,
    JSON.stringify(tableParams.filters),
    // formData,
    restoreLoad,
    deleteLoading,
  ]);
  const handleMouseEnter = (row) => {
    setOpenMedia(true);
    setView({
      type: row?.type,
      source: row?.link,
    });
  };
  const handleDeleteConfirm = (data) => {
    dispatch(startPermanentDelete({ id: data?.id })).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: "Media Deleted Successfully",
        });
      }
    });
  };
  const handleRestore = (data) => {
    dispatch(RestoreMedia({ id: data?.id })).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: "Restored Successfully",
        });
      }
    });
  };
  const mediaColumns = [
    {
      title: "SlNO",
      dataIndex: "SLNO",
      width: 100,

      key: "1",
    },
    // {
    //   title: "UploadId ",
    //   dataIndex: "uploadId",
    //   sorter: true,
    //   width: 100,
    //   key: "2",
    //   ...getColumnSearchProps("uploadId"),
    // },
    {
      title: "MediaType",
      dataIndex: "type",
      sorter: true,
      width: 100,
      key: "3",
      ...getColumnSearchProps("type"),
    },
    {
      title: "Media",
      dataIndex: "",
      sorter: true,
      width: 150,
      key: "5",
      ...getColumnSearchProps("localPath"),
      render: (row) => (
        <>
          <Space>
            <Avatar shape="square" src={`${row?.link}`}>
              {row.type === "document" && (
                <iframe src={`${row?.link}`} title="Document" />
              )}
              {row.type === "audio" && (
                <audio controls>
                  <source src={`${row?.link}`} type="audio/mp3" />
                  Your browser does not support the audio element.
                </audio>
              )}
              {row.type === "video" && (
                <video controls>
                  <source src={`${row?.link}`} type="video/mp4" />
                  <track kind="captions" srcLang="en" label="English" />
                </video>
              )}
            </Avatar>
            <Typography
              onClick={() => {
                handleMouseEnter(row);
              }}
            >
              <Link>{row?.link?.substring(10, 20)}...</Link>
            </Typography>
          </Space>
        </>
      ),
    },
    {
      title: "Actions",
      dataIndex: "",
      key: "6",
      width: 100,
      fixed: "right",
      render: (row) => (
        <>
          <Space>
            <Tooltip title="Restore Media">
              <Popconfirm
                title="Restore the Media"
                description={
                  <>
                    Are you sure to Restore this,
                    <span style={{ color: "red" }}> *{row?.type}* </span>?
                  </>
                }
                onConfirm={() => {
                  handleRestore(row);
                }}
                okText="Yes, "
                cancelText="Cancel"
                icon={<ExclamationCircleOutlined />}
              >
                <FaTrashRestore
                  style={{
                    fontSize: "17px",
                    color: "green",
                    cursor: "pointer",
                  }}
                />
              </Popconfirm>
            </Tooltip>
            <Tooltip title="Delete Media">
              <Popconfirm
                title="Delete the Media"
                description={
                  <>
                    Are you sure you want to permanently delete this media item?{" "}
                    <span style={{ color: "red" }}>**{row?.type}**</span>
                  </>
                }
                disabled
                // onConfirm={() => {
                //   handleDeleteConfirm(row);
                // }}
                okText="Yes, Delete Permanently"
                cancelText="Cancel"
                icon={<ExclamationCircleOutlined />}
              >
                <DeleteFilled
                  style={{
                    fontSize: "17px",
                    color: "#c92a2a",
                    cursor: "pointer",
                    padding: "3px",
                    borderRadius: "50%",
                    border: "1px solid lightgray",
                  }}
                />
              </Popconfirm>
            </Tooltip>
          </Space>
        </>
      ),
    },
  ];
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
  const broadCasteRows = getList?.templateMediaList?.map((data, i) => {
    return {
      key: i,
      SLNO: (currentPage - 1) * pageSize + i + 1,
      ...data,
    };
  });
  useEffect(() => {
    if (getList?.templateMediaCount) {
      setTotal(getList?.templateMediaCount);
    }
  }, [getList]);
  const handleCloseReport = () => {
    setOpenModal(false);
  };
  const handleCloseMedia = () => {
    setOpenMedia(false);
  };
  const handleSearch = (values) => {
    setFormData(values);
  };
  const [visible, setVisible] = useState(false);
  const menu = (
    <div
      style={{
        padding: "10px",
        width: 250,
        backgroundColor: "#fff",
        boxShadow: "0 4px 12px rgba(43, 2, 2, 0.1)",
        borderRadius: "8px",
      }}
    >
      <Space>
        <MdPermMedia style={{ color: "#0b7285" }} />
        <Typography.Title level={5} style={{ margin: 0 }}>
          Filter Media
        </Typography.Title>
      </Space>

      <Divider style={{ margin: "3px 0" }} />
      <Form
        layout="inline"
        name="basic"
        autoComplete="off"
        onFinish={handleSearch}
      >
        {/* <Flex justify="space-between">
            <Typography.Text style={{ fontSize: "12px" }}>
              Select Filters
            </Typography.Text>
            <Button type="primary" htmlType="reset">
              reset
            </Button>
          </Flex>
          <Divider style={{ margin: "8px 0" }} /> */}
        <Form.Item
          name="type"
          rules={[
            {
              required: true,
              message: "Please select  type",
            },
          ]}
        >
          <GlobalGreenRadioGroup
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              "&:hover": {
                backgroundColor: "rgba(0, 114, 255, 0.1)",
                borderRadius: "10px",
                transition: "background-color 0.3s ease",
              },
            }}
            options={[
              {
                value: "image",
                label: (
                  <Space>
                    <FileImageOutlined style={{ color: "#4dabf7" }} />
                    Image
                  </Space>
                ),
              },
              {
                value: "video",
                label: (
                  <Space>
                    <VideoCameraOutlined style={{ color: "#862e9c" }} />
                    Video
                  </Space>
                ),
              },
              {
                value: "audio",
                label: (
                  <Space>
                    <AudioOutlined />
                    Audio
                  </Space>
                ),
              },
              {
                value: "document",
                label: (
                  <Space>
                    <FileTextOutlined style={{ color: "#f03e3e" }} />
                    Document
                  </Space>
                ),
              },
              {
                value: "sticker",
                label: (
                  <Space>
                    <PushpinOutlined style={{ color: "#e67700" }} />
                    Sticker
                  </Space>
                ),
              },
            ]}
          />
        </Form.Item>
        <Form.Item>
          <Divider style={{ margin: "5px 0" }} />

          <Space>
            <StyledLoginButton
              size="small"
              style={{ height: 30, padding: 10 }}
              onClick={() => {
                setVisible(false);
                setSelectedFilter(null);
              }}
            >
              Cancel
            </StyledLoginButton>
            <StyledLoginButton
              size="small"
              style={{ height: 30, padding: 10 }}
              htmlType="submit"
            >
              Apply
            </StyledLoginButton>
          </Space>
        </Form.Item>
      </Form>
    </div>
  );
  return (
    <>
      <Card>
        <Flex justify="space-between">
          <Space>
            <Button
              style={{
                background: " #2d654d",
              }}
              onClick={() => {
                navigate(-1);
              }}
              variant="text"
              icon={
                <FaReply
                  style={{
                    fontSize: "18",
                    background: " #2d654d",
                    color: "#fff",
                  }}
                />
              }
              sx={{
                color: "blue",
                textDecoration: "underline",
                padding: 0,
              }}
              // size="small"
            >
              {/* Show Templates */}
            </Button>
            <Typography
              style={{
                color: " #2d654d",
                fontSize: "13px",
                paddingTop: "10px",
              }}
            >
              Click the button to return.
            </Typography>
          </Space>
          <Dropdown
            popupRender={() => menu}
            trigger={["click"]}
            placement="bottomRight"
            open={visible}
            onOpenChange={(flag) => setVisible(flag)}
            style={{ zIndex: 1000 }}
          >
            <div
              style={{
                position: "relative",
                display: "flex",
                padding: "8px",
                backgroundColor: "#fafafa",
                borderRadius: "50%",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid lightgray",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#d3d3d3")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#fafafa")
              }
            >
              <div
                style={{
                  position: "absolute",
                  top: 7,
                  right: 3,
                  width: 10,
                  height: 10,
                  backgroundColor: "green",
                  borderRadius: "50%",
                }}
              ></div>
              <IoFilterSharp
                size={24}
                color="black"
                style={{ cursor: "pointer" }}
              />
            </div>
          </Dropdown>
        </Flex>
      </Card>
      <Divider style={{ border: "1px solid gray" }} />
      <Card
        style={{
          textAlign: "center",
          justifyContent: "center",
          justify: "center",
          width: "100%",
          marginTop: "10px",
        }}
        size="small"
      >
        <Row gutter={[16, 16]}>
          <Col span={24}>
            <UniversalTable
              loading={getListLoad}
              columns={mediaColumns}
              dataSource={broadCasteRows || []}
              pagination={{
                ...tableParams?.pagination,
                total: total,
              }}
              onTableChange={handleTableChange}
              name={""}
            />
          </Col>
        </Row>
      </Card>
      <Modal
        open={openmedia}
        onCancel={handleCloseMedia}
        footer={null}
        closable={false}
        title={""}
      >
        <Row style={{ padding: "10px" }}>
          <Col span={24}>
            <MediaPreview view={view} />
          </Col>
        </Row>
      </Modal>
      <Modal
        open={openModal}
        onCancel={handleCloseReport}
        footer={null}
        closable={false}
        width={400}
        centered={true}
        title={
          <>
            <Row
              justify="space-between"
              align="middle"
              style={{
                width: "100%",
                padding: 10,
                backgroundColor: "#087f5b",
                marginBottom: 0,
              }}
            >
              <Space>
                <FaFileUpload style={{ fontSize: "20px", color: "#fff" }} />
                <Typography.Title
                  level={4}
                  style={{
                    fontWeight: "500",
                    margin: 0,
                    color: "#fff",
                    fontSize: "16px",
                  }}
                >
                  Template Media
                </Typography.Title>
              </Space>
            </Row>
          </>
        }
        // style={{ padding: "10px", backgroundColor: "#c5f6fa" }}
      >
        <Row style={{ margin: "20px" }}>
          <Col span={24}>
            {/* <Divider style={{ border: "1px solid gray", marginTop: "5px" }} /> */}
            <AddTemplateMedia
              close={() => {
                setOpenModal(false);
              }}
            />
          </Col>
        </Row>
      </Modal>
    </>
  );
}
