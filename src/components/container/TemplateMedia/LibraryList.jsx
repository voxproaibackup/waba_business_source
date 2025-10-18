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
  Tooltip,
  Radio,
} from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  EllipsisOutlined,
  SearchOutlined,
  ExclamationCircleOutlined,
  DeleteFilled,
  UpCircleFilled,
  CopyOutlined,
} from "@ant-design/icons";
import { IoFilterSharp } from "react-icons/io5";
import { FcDeleteDatabase } from "react-icons/fc";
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
import AddTemplateMedia from "./AddTemplateMediaLibrary";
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
import {
  startgetFiles,
  startgetPaginationFiles,
  startDeleteTemplateMedia,
} from "../../../actions/TemplateMedia/TemplateMedia";
export default function ManageMediaLibrary() {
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
    (state) => state.TemplateMediaUploading?.getPaginationList || []
  );
  const loading = useSelector((state) => state.TemplateMediaUploading?.AddLoad);
  const deleteLoading = useSelector(
    (state) => state.TemplateMediaUploading?.deleteLoad
  );
  const handleCopy = (data) => {
    if (data?.link) {
      navigator.clipboard
        .writeText(data?.link)
        .then(() => {
          console.log("Text copied to clipboard!");
        })
        .catch((err) => {
          console.error("Failed to copy text: ", err);
        });
    }
  };
  useEffect(() => {
    if (!loading || !deleteLoading) {
      dispatch(
        startgetPaginationFiles({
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
    loading,
    deleteLoading,
  ]);
  const handleMouseEnter = (row) => {
    console.log(row);
    setOpenMedia(true);
    setView({
      type: row?.type,
      source: row?.link,
    });
  };
  const handleDeleteConfirm = (data) => {
    dispatch(startDeleteTemplateMedia({ id: data?.id })).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        showNotification({
          type: "success",
          message: "Success",
          description: "Media Deleted Successfully",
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
    {
      title: "URL ",
      dataIndex: "",
      sorter: true,
      width: 10,
      key: "2",
      ...getColumnSearchProps("link"),
      render: (row) => (
        <>
          <Space>
            <div style={{ display: "flex", alignItems: "center" }}>
              <Typography.Text style={{ color: "blue" }}>
                {row?.link?.substring(0, 15)}...
              </Typography.Text>
              <Tooltip title="Copy to clipboard">
                <CopyOutlined
                  style={{ marginLeft: 5, cursor: "pointer", fontSize: "18px" }}
                  onClick={() => {
                    handleCopy(row);
                  }}
                />
              </Tooltip>
            </div>
          </Space>
        </>
      ),
    },
    {
      title: "MediaType",
      dataIndex: "type",
      sorter: true,
      width: 50,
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
          <Popconfirm
            title="Delete the Media"
            description={
              <>
                Are you sure to delete this,
                <span style={{ color: "red" }}> *{row?.type}* </span>?
              </>
            }
            // disabled
            onConfirm={() => {
              handleDeleteConfirm(row);
            }}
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
              }}
            />
          </Popconfirm>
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
            <StyledLoginButton
              type="primary"
              onClick={() => {
                setOpenModal(true);
              }}
              style={{ width: "100%", height: "35px" }}
              icon={<FaFileUpload />}
            >
              Create TemplateMedia
            </StyledLoginButton>
            <StyledLoginButton
              type="primary"
              onClick={() => {
                navigate("/app/template-media/deleted");
              }}
              style={{ width: "100%", height: "35px" }}
              icon={<FcDeleteDatabase />}
            >
              Deleted List
            </StyledLoginButton>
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
          <Col span={24}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <Typography.Text style={{ color: "blue" }}>
                {view?.source}
              </Typography.Text>
              <Tooltip title="Copy to clipboard">
                <CopyOutlined
                  style={{ marginLeft: 8, cursor: "pointer", fontSize: "18px" }}
                  onClick={handleCopy}
                />
              </Tooltip>
            </div>
          </Col>
        </Row>
      </Modal>
      <Modal
        open={openModal}
        onCancel={handleCloseReport}
        footer={null}
        closable={false}
        width={600}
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
