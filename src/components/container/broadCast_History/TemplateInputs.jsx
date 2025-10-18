import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { startGetWhatsAppTemplateDetailsByName } from "../../../actions/whatsApp/WhatsApp";
import {
  Card,
  Row,
  Col,
  Typography,
  Input,
  Flex,
  Form,
  Checkbox,
  Select,
  Radio,
  Button,
  Space,
  Divider,
  Upload,
  Popover,
  Avatar,
  Tag,
  Spin,
  Modal,
  Tooltip,
} from "antd";
import img from "/whatsApp.png";
import View from "../Template/list/View";
import empty_image from "/empty_image.jpg";
import { startGetHederNames } from "../../../actions/Contacts/Contacts";
import { startgetFiles } from "../../../actions/TemplateMedia/TemplateMedia";
import { StyledLoginButton } from "../../common/styles/GlobalStyles";
import { MdPermMedia, MdDevices } from "react-icons/md";
import EmptyPage from "../../common/pages/Empty";
import MediaComponent from "../Template/mediaComp";
import { AiOutlineSelect } from "react-icons/ai";
import { FaWindowClose } from "react-icons/fa";
import { IoCloseCircleOutline } from "react-icons/io5";
import { FaCheck } from "react-icons/fa";
import { AiOutlineFileWord, AiOutlineFileText } from "react-icons/ai";
export default function TemplateInputs({
  selectedTemplate,
  selectedContact,
  form,
  setTemp,
}) {
  const dispatch = useDispatch();
  const [inputs, setInputs] = useState({});
  const [templateDetails, setTemplateDetails] = useState({});
  const [headerInputs, setHeaderInputs] = useState({});
  const [mediaurl, setMediaurl] = useState("");
  const [mediaType, setMediaType] = useState("");
  const [openMedia, setOpenMedia] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [media, setMedia] = useState([]);
  // const whatsAppTemplateDetails = useSelector(
  //   (state) => state?.WhatsApp?.whatsAppTemplateDetails?.data[0]
  // );
  const whatsAppTemplateDetails = useSelector(
    (state) => state?.WhatsApp?.whatsAppTemplateDetails?.MetaResponse
  );
  const whatsAppTemplateDetailsLoad = useSelector(
    (state) => state?.WhatsApp?.whatsAppTemplatesDetailsLoad
  );
  const Heders = useSelector((state) => state?.Contacts?.hederList);
  const parsedata = Heders?.excelHeaderList
    ? JSON.parse(Heders?.excelHeaderList)
    : [];
  useEffect(() => {
    if (selectedTemplate) {
      setInputs({});
      setHeaderInputs({});
      dispatch(
        startGetWhatsAppTemplateDetailsByName({
          wabaTemplateId: selectedTemplate,
        })
      );
    } else {
      setHeaderInputs({});
      setInputs({});
    }
  }, [selectedTemplate]);
  useEffect(() => {
    if (selectedContact) {
      dispatch(
        startGetHederNames({
          id: selectedContact,
        })
      );
    }
  }, [selectedContact]);
  const templateButtons = whatsAppTemplateDetails?.components?.find((e) => {
    return e.type == "BUTTONS";
  });
  const headerContent = whatsAppTemplateDetails?.components?.find((e) => {
    return e.type == "HEADER";
  });
  const bodyContent = whatsAppTemplateDetails?.components?.find((e) => {
    return e.type == "BODY";
  });
  const footerContent = whatsAppTemplateDetails?.components?.find((e) => {
    return e.type == "FOOTER";
  });
  useEffect(() => {
    const extractPlaceholders = (template) => {
      const placeholderRegex = /\{\{(\d+)\}\}/g;
      const matches = [...new Set(template?.matchAll(placeholderRegex))];
      const uniquePlaceholders = {};
      matches.forEach((match) => {
        const placeholder = match[0];
        const placeholderId = match[1];
        uniquePlaceholders[placeholderId] = "";
      });
      setInputs(uniquePlaceholders);
    };

    extractPlaceholders(bodyContent?.text);
  }, [bodyContent]);
  useEffect(() => {
    const extractPlaceholders = (template) => {
      const placeholderRegex = /\{\{(\d+)\}\}/g;
      const matches = [...new Set(template?.matchAll(placeholderRegex))];
      const uniquePlaceholders = {};
      matches.forEach((match) => {
        const placeholder = match[0];
        const placeholderId = match[1];
        uniquePlaceholders[placeholderId] = "";
      });
      setHeaderInputs(uniquePlaceholders);
    };

    extractPlaceholders(headerContent?.text);
    setMediaType(headerContent?.format);
  }, [headerContent]);
  useEffect(() => {
    setTemplateDetails(whatsAppTemplateDetails);
    setTemplateDetails((prevData) => ({
      ...prevData,
      components: prevData?.components?.map((component) => {
        if (component?.type === "HEADER") {
          return {
            ...component,
            example: {
              header_handle: [""],
            },
          };
        }
        return component;
      }),
    }));
  }, [whatsAppTemplateDetails]);
  useEffect(() => {
    setTemplateDetails((prevData) => ({
      ...prevData,
      components: prevData?.components?.map((component) => {
        if (component?.type === "HEADER") {
          return {
            ...component,
            example: {
              header_handle: [form.getFieldValue("media") || empty_image],
            },
          };
        }
        return component;
      }),
    }));
  }, [form.getFieldValue("media")]);
  const getList = useSelector(
    (state) => state.TemplateMediaUploading?.getList || []
  );
  useEffect(() => {
    const data = getList?.filter((item) => {
      return item?.type?.toUpperCase() === mediaType?.toUpperCase();
    });
    setMedia(data);

  }, [mediaType]);
  useEffect(() => {
    dispatch(startgetFiles());
  }, []);
  const handleMediaClose = () => {
    setOpenMedia(false);
  };
  const selectedMeida = (data, index) => {
    form.setFieldsValue({ media: data?.link || "" });
    setSelectedMedia(index);
    handleMediaClose();
  };
  const handleOpen = () => {
    setOpenMedia(true);
  };
  useEffect(() => {
    setTemp(templateDetails);
  }, [templateDetails]);
  return (
    <div>
      {whatsAppTemplateDetailsLoad ? (
        <Spin tip="Loading" style={{ color: "green" }}></Spin>
      ) : (
        <>
          <Row>
            <Col span={24}>
              {whatsAppTemplateDetails && (
                <Row>
                  <Col span={24}>
                    <Card
                      size="small"
                      style={{
                        background: `url(${img}) no-repeat center center`,

                        backgroundSize: "cover",
                      }}
                    >
                      <View data={templateDetails} />
                    </Card>
                  </Col>
                </Row>
              )}
            </Col>
            {headerContent &&
              headerContent?.format !== "TEXT" &&
              headerContent?.format !== "LOCATION" && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={
                        <Space style={{ fontSize: "20px" }}>
                          <Typography>Media URL</Typography>
                          <Tooltip title={"Selct From Media"}>
                            <AiOutlineSelect
                              onClick={handleOpen}
                              style={{ cursor: "pointer" }}
                            />
                          </Tooltip>
                        </Space>
                      }
                      name={"media"}
                      rules={[
                        {
                          required: true,
                          message: " Media is required",
                        },
                      ]}
                    >
                      <Input
                        disabled
                        placeholder="Select the URL"
                        value={form.getFieldValue("media")}
                      ></Input>
                      <Typography.Text
                        style={{
                          fontSize: "14px",
                          textAlign: "left",
                          color: "#888",
                        }}
                      >
                        <span style={{ color: "orange", fontStyle: "italic" }}>
                          Note:{" "}
                        </span>
                        <span style={{ color: "blue", fontStyle: "italic" }}>
                          Click the above icon to select a media URL
                        </span>
                      </Typography.Text>
                    </Form.Item>
                  </Col>
                </>
              )}
            {Object.keys(headerInputs).length > 0 && (
              <Col span={12} style={{ marginTop: "15px" }}>
                <>
                  <Typography>
                    <Tag style={{ color: "#000", backgroundColor: "#ffd8a8" }}>
                      <Space>Header PlaceHolders</Space>
                    </Tag>
                  </Typography>
                  {Object.keys(headerInputs).map((key) => {
                    return (
                      <Col style={{ marginTop: "15px" }}>
                        <Space size={"large"}>
                          <Form.Item>
                            <Tag
                              style={{ color: "#fff", background: " #2d654d" }}
                            >{`{{${key}}}`}</Tag>
                          </Form.Item>
                          <Form.Item
                            label=""
                            name={`H${key}`}
                            rules={[
                              {
                                required: true,
                                message: "Header  is required",
                              },
                            ]}
                          >
                            <Select style={{ width: 200 }}>
                              {parsedata &&
                                parsedata.map((e) => {
                                  return <Option value={e}>{e}</Option>;
                                })}
                            </Select>
                          </Form.Item>
                        </Space>
                      </Col>
                    );
                  })}
                </>
              </Col>
            )}
            <Col span={12} style={{ marginTop: "15px" }}>
              {Object.keys(inputs).length > 0 && (
                <>
                  <Typography>
                    <Tag style={{ color: "#000", backgroundColor: "#ffd8a8" }}>
                      <Space>
                        {/* <IoBody /> */}
                        Body PlaceHolders
                      </Space>
                    </Tag>
                  </Typography>
                  {Object.keys(inputs).map((key) => {
                    return (
                      <Col style={{ marginTop: "15px" }}>
                        <Space size={"large"}>
                          <Form.Item>
                            <Tag
                              style={{ color: "#fff", background: " #2d654d" }}
                            >{`{{${key}}}`}</Tag>
                          </Form.Item>
                          {/* <Form.Item
                            label=""
                            name={key}
                            rules={[
                              {
                                required: true,
                                message: "Body inputs is required",
                              },
                            ]}
                          >
                            <Input
                              onChange={(e) => {
                                handleInputChange(key, e.target.value, "BODY");
                              }}
                              placeholder={`Enter input for {{${key}}}`}
                            ></Input>
                          </Form.Item> */}
                          <Form.Item
                            label=""
                            name={`B${key}`}
                            rules={[
                              {
                                required: true,
                                message: "Body  is required",
                              },
                            ]}
                          >
                            <Select style={{ width: 200 }}>
                              {parsedata &&
                                parsedata.map((e) => {
                                  return <Option value={e}>{e}</Option>;
                                })}
                            </Select>
                          </Form.Item>
                        </Space>
                      </Col>
                    );
                  })}
                </>
              )}
            </Col>
          </Row>
        </>
      )}
      <Modal
        open={openMedia}
        onCancel={handleMediaClose}
        centered
        bodyStyle={{
          padding: "10px",
          borderRadius: "8px",
          maxHeight: "350px",
          overflow: "auto",
        }}
        style={{ zIndex: 10001 }}
        footer={null}
        closable={false}
      >
        <input type="file" id="fileInput" style={{ display: "none" }} />
        <Flex justify="end">
          <IoCloseCircleOutline
            onClick={handleMediaClose}
            style={{ fontSize: "20px", cursor: "pointer" }}
          />
        </Flex>
        {/* <Flex style={{ marginTop: "10px" }}>
          {media.length > 0 ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 2fr)",
                height: "100%",
              }}
            >
              {media
                ?.filter((item) =>
                  item?.type === "image"
                    ? item?.link?.endsWith(".png") ||
                      item?.link?.endsWith(".jpg")
                    : item?.type.toUpperCase() === "document"
                    ? item?.link?.endsWith(".pdf")
                    : true
                )
                .map((media, index) => (
                  <Card
                    key={index}
                    style={{
                      border:
                        selectedMedia === index ? "1px solid blue" : "none",
                      cursor: "pointer",
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      selectedMeida(media, index);
                    }}
                  >
                    <MediaComponent type={media?.type} source={media?.link} />
                  </Card>
                ))}
            </div>
          ) : (
            <Flex justify="center">
              <EmptyPage />
            </Flex>
          )}
        </Flex> */}

        <Flex style={{ marginTop: "10px" }}>
          {media.length > 0 ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 2fr)",
                height: "100%",
                gap: "20px",
              }}
            >
              {media
                ?.filter((item) =>
                  item?.type === "image"
                    ? item?.link?.endsWith(".png") ||
                      item?.link?.endsWith(".jpg")
                    : item?.type.toLowerCase() === "document"
                    ? item?.link?.endsWith(".pdf")
                    : true
                )
                .map((media, index) => {
                  switch (media?.type) {
                    case "image":
                      return (
                        <Tooltip title={media?.actualPath} key={index}>
                          <div
                            style={{
                              position: "relative",
                              cursor: "pointer",
                              borderRadius: "8px",
                              overflow: "hidden",
                              boxShadow:
                                selectedMedia === index
                                  ? "0 0 6px 2px #1890ff"
                                  : "0 2px 4px rgba(0,0,0,0.2)",
                              width: "100px",
                              height: "100px",
                            }}
                            onClick={() => selectedMeida(media, index)}
                          >
                            <Avatar
                              shape="square"
                              size={100}
                              src={media?.link}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                            {selectedMedia === index && (
                              <FaCheck
                                style={{
                                  position: "absolute",
                                  top: "50%",
                                  left: "50%",
                                  transform: "translate(-50%, -50%)",
                                  fontSize: "20px",
                                  color: "#1890ff",
                                  background: "white",
                                  borderRadius: "50%",
                                  padding: "5px",
                                }}
                              />
                            )}
                          </div>
                        </Tooltip>
                      );

                    case "video":
                      return (
                        <Tooltip title={media?.actualPath} key={index}>
                          <div
                            style={{
                              position: "relative",
                              cursor: "pointer",
                              borderRadius: "8px",
                              overflow: "hidden",
                              boxShadow:
                                selectedMedia?.id === media?.id
                                  ? "0 0 6px 2px #1890ff"
                                  : "0 2px 4px rgba(0,0,0,0.2)",
                              width: "100%",
                              height: "100px",
                            }}
                          >
                            {playingVideo?.link === media?.link ? (
                              <video
                                width="150"
                                height="100"
                                controls
                                autoPlay
                                style={{ width: "100%" }}
                              >
                                <source src={media?.link} type="video/mp4" />
                              </video>
                            ) : (
                              <img
                                src={
                                  media?.thumbnail || "default-thumbnail.jpg"
                                }
                                alt="video"
                                width="150"
                                height="100"
                                style={{ filter: "brightness(0.8)" }}
                              />
                            )}
                            {selectedMedia?.id === media?.id && (
                              <FaCheck
                                style={{
                                  position: "absolute",
                                  top: "50%",
                                  left: "50%",
                                  transform: "translate(-50%, -50%)",
                                  fontSize: "20px",
                                  color: "#1890ff",
                                  background: "white",
                                  borderRadius: "50%",
                                  padding: "5px",
                                }}
                              />
                            )}
                          </div>
                        </Tooltip>
                      );
                    case "document":
                      return (
                        <Tooltip title={media?.actualPath} key={index}>
                          <div
                            style={{
                              textAlign: "center",
                              border: "1px solid #ddd",
                              padding: "10px",
                              cursor: "pointer",
                              position: "relative",
                              borderRadius: "8px",
                              overflow: "hidden",
                              boxShadow:
                                selectedMedia === index
                                  ? "0 0 6px 2px #1890ff"
                                  : "0 2px 4px rgba(0,0,0,0.2)",
                              width: "100px",
                              height: "100px",
                            }}
                            onClick={() => selectedMeida(media, index)}
                          >
                            {media?.type.includes("pdf") ? (
                              <iframe
                                src={`https://docs.google.com/gview?url=${media?.link}&embedded=true`}
                                style={{ width: "100px", height: "160px" }}
                                title="PDF Preview"
                              />
                            ) : media?.type.includes("word") ? (
                              <AiOutlineFileWord size={40} color="blue" />
                            ) : (
                              <AiOutlineFileText size={40} color="gray" />
                            )}
                            <StyledLoginButton
                              style={{ width: "80px", height: "6px" }}
                              onClick={() => window.open(media?.link, "_blank")}
                            >
                              Preview
                            </StyledLoginButton>
                            <span
                              style={{
                                fontSize: "12px",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                width: "100px",
                              }}
                            >
                              {media?.name}
                            </span>
                            {selectedMedia === index && (
                              <FaCheck
                                style={{
                                  position: "absolute",
                                  top: "50%",
                                  left: "50%",
                                  transform: "translate(-50%, -50%)",
                                  fontSize: "20px",
                                  color: "#1890ff",
                                  background: "white",
                                  borderRadius: "50%",
                                  padding: "5px",
                                }}
                              />
                            )}
                          </div>
                        </Tooltip>
                      );
                    default:
                      return null;
                  }
                })}
            </div>
          ) : (
            <Flex justify="center">
              <EmptyPage />
            </Flex>
          )}
        </Flex>
      </Modal>
    </div>
  );
}
