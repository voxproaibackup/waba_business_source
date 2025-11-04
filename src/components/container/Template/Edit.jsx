import React, { useState, useRef, useEffect } from "react";
import {
  Form,
  Input,
  Select,
  Button,
  Typography,
  Row,
  Col,
  Space,
  Card,
  Tag,
  Popover,
  Spin,
  Tooltip,
  Modal,
  Avatar,
} from "antd";
import {
  EyeFilled,
  PlusSquareOutlined,
  PlusOutlined,
  MinusCircleOutlined,
} from "@ant-design/icons";
import { IoIosCreate } from "react-icons/io";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { IoPencilOutline } from "react-icons/io5";
import { BsEmojiSunglassesFill } from "react-icons/bs";
import { MdEmojiEmotions } from "react-icons/md";
import { IoMdRemoveCircle } from "react-icons/io";
import { startgetFiles } from "../../../actions/TemplateMedia/TemplateMedia";
import { startGetFlowList } from "../../../actions/whatsApp/Flows";
import WhatsAppAPI from "../../../services/api/whatsappAPI";
import { FaImage, FaVideo, FaFileAlt, FaReply } from "react-icons/fa";
import { MdOutlinePermMedia } from "react-icons/md";
import EmptyPage from "../../common/pages/Empty";
import {
  StyledLoginButton,
  GlobalGreenRadioGroup,
} from "../../common/styles/GlobalStyles";
import { MdPermMedia, MdDevices } from "react-icons/md";
import { Flex, Radio } from "antd";
import { useSelector, useDispatch } from "react-redux";
import pic from "/whats_app_logo.jpg";
import {
  startGetCreateTemplate,
  startUpdateTemplateDetails,
} from "../../../actions/whatsApp/WhatsApp";
import showNotification from "../../common/SuccessSnac/Notification";
import EmojiPicker from "emoji-picker-react";
import iso6391 from "iso-639-1";
import "react-quill/dist/quill.snow.css";
import View from "./list/View";
import { useNavigate, useParams } from "react-router-dom";
import {
  startGetWhatsAppTemplateDetails,
  resetState,
} from "../../../actions/whatsApp/WhatsApp";
import FlowPreview from "./FlowPreview";
import MediaComponent from "./mediaComp";
import { filter } from "lodash";
const { Option, OptGroup } = Select;
const { TextArea } = Input;
const { Title } = Typography;
const extractPlaceholders = (str) => {
  const regex = /{{\d+}}/g;
  const matches = str.match(regex);
  return matches ? matches : [];
};
const ManageTemplate = ({}) => {
  const id = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const formRef = useRef(null);
  const [body, setBody] = useState("");
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [temp, settemp] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [mediaFiles, setMediaFiles] = useState("");
  const [data, setData] = useState("");
  const [headerType, setHeaderType] = useState(null);
  const [mediaurl, setMediaUrl] = useState("");
  const [selectedFlow, setSelectedFlow] = useState(null);
  const [showFlow, setShowFlow] = useState(false);
  const [placeholders, setPlaceholders] = useState(
    extractPlaceholders(body).map((placeholder) => ({
      placeholder,
      value: "",
    }))
  );
  const [hederPlaceholders, setHederPlaceholders] = useState(
    extractPlaceholders(body).map((placeholder) => ({
      placeholder,
      value: "",
    }))
  );
  const [initialData, setInitialData] = useState({
    category: "MARKETING",
    body: "",
    buttonType: [],
    footer: "",
    headerText: "",
    headerType: "",
    language: "en",
    name: "",
    buttons: [],
    mediaurl: "",
  });
  const [showMediaLibrary, setShowMediaLibrary] = useState(false);
  const [openMedia, setOpenMedia] = useState(false);
  const template = useSelector(
    (state) => state.WhatsApp?.whatsAppTemplateDetails?.MetaResponse
  );
  const templateLoad = useSelector(
    (state) => state.WhatsApp?.whatsAppTemplatesDetailsLoad
  );
  const languageOptions = iso6391
    .getLanguages(iso6391.getAllCodes())
    .map((language) => language.code);

  useEffect(() => {
    dispatch(resetState());
    if (!template) return;
    const componentMap = template?.components?.reduce((acc, comp) => {
      acc[comp.type] = comp;
      return acc;
    }, {});
    const newInitialData = {
      category: template?.category || "MARKETING",
      body: componentMap?.["BODY"]?.text || "",
      buttonType: componentMap?.["BUTTONS"]
        ? componentMap?.["BUTTONS"].buttons.map((btn) =>
            btn.type === "QUICK_REPLY"
              ? "Custom"
              : btn.type === "PHONE_NUMBER"
              ? "Call Phone Number"
              : "VisitWebsite"
          )
        : [],
      footer: componentMap?.["FOOTER"]?.text || "",
      headerText: componentMap?.["HEADER"]?.text || "",
      headerType:
        componentMap?.["HEADER"]?.format === "TEXT" ? "Text" : "MEDIA",
      mediaType: componentMap?.["HEADER"]?.format?.toLowerCase() || "",
      language: template?.language || "en",
      name: template?.name || "",
      mediaUrl: componentMap?.["HEADER"]?.example?.header_handle?.[0] || "",
      Custom:
        componentMap?.["BUTTONS"]?.buttons.filter(
          (btn) => btn.type === "QUICK_REPLY"
        ) || [],
      phoneNumber:
        componentMap?.["BUTTONS"]?.buttons.filter(
          (btn) => btn.type === "PHONE_NUMBER"
        ) || [],
      VisitWebsite:
        componentMap?.["BUTTONS"]?.buttons.filter(
          (btn) => btn.type === "URL"
        ) || [],
    };

    setInitialData(newInitialData);
    form.setFieldsValue(newInitialData);
    setHeaderType(newInitialData.headerType);
    setMediaUrl(newInitialData.mediaUrl);
    setData(template);

    // Set placeholders
  }, [template, form]);
  useEffect(() => {
    if (id?.id) {
      dispatch(startGetWhatsAppTemplateDetails({ wabaTemplateId: id?.id }));
    }
  }, [id]);

  // Template Media state (replaces Redux)
  const [media, setMedia] = useState([]);
  const [templateMediaList, setTemplateMediaList] = useState([]);
  const [loadingMedia, setLoadingMedia] = useState(false);

  // Fetch template media from API
  const fetchTemplateMedia = async () => {
    try {
      setLoadingMedia(true);
      console.log('🔍 Loading template media for template creation...');

      const response = await WhatsAppAPI.templateMedia.getAll({
        page: 1,
        perPage: 100, // Get all media for selection
      });

      if (response.success) {
        setTemplateMediaList(response.data || []);
        console.log('✅ Template media loaded:', response.data?.length || 0, 'files');
      }
    } catch (error) {
      console.error('❌ Error loading template media:', error);
    } finally {
      setLoadingMedia(false);
    }
  };

  // Filter media by selected mediaType
  useEffect(() => {
    const selectedType = form.getFieldValue("mediaType");
    if (!selectedType || !templateMediaList.length) {
      setMedia([]);
      return;
    }

    const filtered = templateMediaList.filter((item) => {
      return item?.type?.toUpperCase() === selectedType?.toUpperCase();
    });

    console.log('🎯 Filtered media by type:', selectedType, '→', filtered.length, 'files');
    setMedia(filtered);
  }, [form.getFieldValue("mediaType"), templateMediaList]);
  useEffect(() => {
    setMediaFiles("");
    setMediaUrl("");
    setData((prevData) => ({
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
    // Load template media from API instead of Redux
    fetchTemplateMedia();
    form.setFieldsValue({
      media: "",
    });
  }, [form.getFieldValue("mediaType")]);
  const addHeaderPlaceholder = () => {
    let currentBody = form.getFieldValue("headerText");
    const placeholderMatches = currentBody.match(/{{(\d+)}}/g);
    let newPlaceholderNumber = 1;
    if (placeholderMatches) {
      const numbers = placeholderMatches.map((match) =>
        parseInt(match.match(/\d+/)[0], 10)
      );
      newPlaceholderNumber = Math.max(...numbers) + 1;
    }

    const newPlaceholder = `{{${newPlaceholderNumber}}}`;
    const updatedBody = currentBody + newPlaceholder;
    setHederPlaceholders((prevPlaceholders) => [
      ...prevPlaceholders,
      { placeholder: newPlaceholder, value: "", id: newPlaceholderNumber },
    ]);
    form.setFieldsValue({ headerText: updatedBody });
  };
  const addPlaceholder = () => {
    let currentBody = form.getFieldValue("body");
    const placeholderMatches = currentBody.match(/{{(\d+)}}/g);
    let newPlaceholderNumber = 1;
    if (placeholderMatches) {
      const numbers = placeholderMatches.map((match) =>
        parseInt(match.match(/\d+/)[0], 10)
      );
      newPlaceholderNumber = Math.max(...numbers) + 1;
    }

    const newPlaceholder = `{{${newPlaceholderNumber}}}`;
    const updatedBody = currentBody + newPlaceholder;
    setPlaceholders((prevPlaceholders) => [
      ...prevPlaceholders,
      { placeholder: newPlaceholder, value: "", id: newPlaceholderNumber },
    ]);
    form.setFieldsValue({ body: updatedBody });
  };
  const removePlaceholder = (placeholdersToRemove, type) => {
    if (type === "body") {
      let updatedString = form.getFieldValue("body");
      updatedString = updatedString.replace(placeholdersToRemove, "");
      let index = 1;
      updatedString = updatedString.replace(
        /\{\{(\d+)\}\}/g,
        (match, number) => {
          return `{{${index++}}}`;
        }
      );
      setPlaceholders((prevPlaceholders) =>
        prevPlaceholders
          .filter((item) => item.placeholder !== placeholdersToRemove)
          .map((item, idx) => {
            const newPlaceholder = `{{${idx + 1}}}`;
            return {
              ...item,
              placeholder: newPlaceholder,
              id: `${idx + 1}`,
              value:
                item.placeholder === placeholdersToRemove ? "" : item.value,
            };
          })
      );
      if (formRef.current) {
        formRef.current.setFieldsValue({ body: updatedString });
      }
      return updatedString;
    }
    if (type === "header") {
      let updatedString = form.getFieldValue("headerText");
      updatedString = updatedString.replace(placeholdersToRemove, "");
      let index = 1;
      updatedString = updatedString.replace(
        /\{\{(\d+)\}\}/g,
        (match, number) => {
          return `{{${index++}}}`;
        }
      );
      setHederPlaceholders((prevPlaceholders) =>
        prevPlaceholders
          .filter((item) => item.placeholder !== placeholdersToRemove)
          .map((item, idx) => {
            const newPlaceholder = `{{${idx + 1}}}`;
            return {
              ...item,
              placeholder: newPlaceholder,
              id: `${idx + 1}`,
              value:
                item.placeholder === placeholdersToRemove ? "" : item.value,
            };
          })
      );
      if (formRef.current) {
        formRef.current.setFieldsValue({ headerText: updatedString });
      }
      return updatedString;
    }
  };
  const handleEmojiSelect = (emojiData) => {
    let currentBody = form.getFieldValue("body");
    const updatedBody = currentBody + emojiData.emoji;
    form.setFieldsValue({ body: updatedBody });
  };
  const onValuesChange = (changedValues, allValues) => {
    setSelectedFlow(allValues?.flow);
    const formData = {
      name: allValues?.name,
      language: allValues?.language,
      category: allValues?.category,
      components: [
        {
          type: "HEADER",
          format:
            allValues?.headerType === "Text"
              ? "TEXT"
              : allValues?.mediaType?.toUpperCase(),
          ...(allValues?.headerType === "Text" && {
            text: allValues?.headerText,
          }),
          ...(allValues?.headerType === "MEDIA" &&
            mediaurl && {
              example: { header_handle: [mediaurl] },
            }),
        },
        { type: "BODY", text: allValues?.body || "" },
        { type: "FOOTER", text: allValues?.footer || "" },
      ],
    };
    if (allValues?.buttonType?.length > 0) {
      const allButtons = [
        ...(allValues?.VisitWebsite || []),
        ...(allValues?.phoneNumber || []),
        ...(allValues?.Custom || []),
      ].filter(Boolean);
      if (allButtons.length > 0) {
        formData.components.push({
          type: "BUTTONS",
          buttons: allButtons,
        });
      }
    }
    setData(formData);
  };
  // const onValuesChange = (changedValues, allValues) => {
  //   console.log(mediaFiles, "mediaFiles");
  //   const formData = {
  //     name: allValues?.name,
  //     language: allValues?.language,
  //     category: allValues?.category,
  //     components: [
  //       {
  //         type: "HEADER",
  //         format:
  //           allValues?.headerType?.toUpperCase() === "TEXT"
  //             ? allValues?.headerType?.toUpperCase()
  //             : allValues?.mediaType?.toUpperCase(),
  //         ...(allValues?.headerType?.toUpperCase() === "TEXT" && {
  //           text: allValues?.headerText,
  //         }),
  //         ...(allValues?.headerType?.toUpperCase() === "MEDIA" && {
  //           example: {
  //             header_handle: [mediaFiles?.link],
  //           },
  //         }),
  //       },
  //       {
  //         type: "BODY",
  //         text: allValues?.body || "",
  //       },
  //       {
  //         type: "FOOTER",
  //         text: allValues?.footer || "",
  //       },
  //     ],
  //   };
  //   if (allValues?.buttonType?.length > 0) {
  //     formData.components.push({
  //       type: "BUTTONS",
  //       buttons: [
  //         ...(allValues?.VisitWebsite || []),
  //         ...(allValues?.phoneNumber || []),
  //         ...(allValues?.Custom || []),
  //         ...(allValues?.code || []),
  //       ],
  //     });
  //   }
  //   setData(formData);
  // };
  useEffect(() => {
    onValuesChange(null, form.getFieldsValue());
  }, [
    form.getFieldValue("headerText"),
    form.getFieldValue("body"),
    form.getFieldValue("buttonType"),
  ]);
  const [inputs, setInputs] = useState({});
  useEffect(() => {
    const extractPlaceholders = (template) => {
      const placeholderRegex = /\{\{(\d+)\}\}/g;
      const matches = [...new Set(template.matchAll(placeholderRegex))];
      const uniquePlaceholders = {};
      matches.forEach((match) => {
        const placeholder = match[0];
        const placeholderId = match[1];
        uniquePlaceholders[placeholderId] = "";
      });
      setInputs(uniquePlaceholders);
    };

    extractPlaceholders(body);
  }, [body]);
  const handleAdd = (values) => {
    const formData = {
      name: values?.name,
      language: values?.language,
      category: values?.category,
      categoryType: values?.category_value,
      components: [
        {
          type: "HEADER",
          format:
            values?.headerType?.toUpperCase() === "TEXT"
              ? values?.headerType?.toUpperCase()
              : values?.mediaType?.toUpperCase(),
          ...(values?.headerType?.toUpperCase() === "TEXT" && {
            text: values?.headerText,
          }),
          ...(values?.headerType?.toUpperCase() === "MEDIA" && {
            example: {
              header_handle: [mediaFiles?.uploadId || ""],
            },
          }),
        },
        {
          type: "BODY",
          text: values?.body,
        },
        {
          type: "FOOTER",
          text: values?.footer || "",
        },
      ],
    };
    if (values?.buttonType?.length > 0) {
      formData.components.push({
        type: "BUTTONS",
        buttons: [
          ...(values?.VisitWebsite || []),
          ...(values?.phoneNumber || []),
          ...(values?.Custom || []),
          ...(values?.code || []),
        ],
      });
    }
    if (values?.category_value == "FLOW") {
      formData.components.push({
        type: "BUTTONS",
        buttons: [
          {
            type: "FLOW",
            text: "Open flow!",
            flow_id: values?.flow,
          },
        ],
      });
    }
    // const formData = {
    //   templateName: values?.name,
    //   category: values?.category,
    //   language: values?.language,
    //   component: [
    //     {
    //       type: "HEADER",
    //       format: values?.headerType?.toUpperCase(),
    //       text: values?.headerText,
    //     },
    //     {
    //       type: "BODY",
    //       text: values?.body,
    //     },
    //     {
    //       type: "FOOTER",
    //       text: values?.footer || "",
    //     },
    //     {
    //       type: "BUTTONS",
    //       buttons: [
    //         {
    //           type: "OTP",
    //           otp_type: "ONE_TAP",
    //           text: "Copy Code",
    //           autofill_text: "Autofill",
    //           package_name: "com.example.luckyshrub",
    //           signature_hash: "K8a%2FAINcGX7",
    //         },
    //       ],
    //     },
    //   ],
    // };
    if (id?.id) {
      dispatch(startUpdateTemplateDetails({ formData, ...id })).then((res) => {
        if (res.meta.requestStatus === "fulfilled") {
          showNotification({
            type: "success",
            message: "Success",
            description: "Template Updated Successfully",
          });
        }
      });
    } else {
      dispatch(startGetCreateTemplate(formData)).then((res) => {
        if (res.meta.requestStatus === "fulfilled") {
          showNotification({
            type: "success",
            message: "Success",
            description: "Template Created Successfully",
          });
        }
      });
    }
    console.log(formData, "formData");
  };
  const handleError = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };
  useEffect(() => {
    const buttonType = form.getFieldValue("buttonType") || "";
    if (!buttonType.includes("Custom")) {
      form.setFieldValue("Custom", []);
    }
    if (!buttonType.includes("VisitWebsite")) {
      form.setFieldValue("VisitWebsite", []);
    }
    if (!buttonType.includes("Code")) {
      form.setFieldValue("Code", []);
    }
    if (!buttonType.includes("phoneNumber")) {
      form.setFieldValue("phoneNumber", []);
    }
  }, [form.getFieldValue("buttonType")]);
  const handleMedia = (data) => {
    setOpenMedia(true);
  };
  const handleMediaClose = () => {
    setOpenMedia(false);
  };
  const handleFlowClose = () => {
    setShowFlow(false);
  };
  const selectedMeida = (data, index) => {
    setData((prevData) => ({
      ...prevData,
      components: prevData?.components.map((component) => {
        if (component?.type === "HEADER") {
          return {
            ...component,
            example: {
              header_handle: [data?.link],
            },
          };
        }
        return component;
      }),
    }));
    setMediaUrl(data?.link);
    setMediaFiles(data);
    setSelectedMedia(index);
  };
  const [totalButons, setTotalButtons] = useState([]);
  useEffect(() => {
    setTotalButtons([
      ...form.getFieldValue("Custom"),
      ...form.getFieldValue("VisitWebsite"),
      ...form.getFieldValue("phoneNumber"),
    ]);
  }, [
    form.getFieldValue("Custom"),
    form.getFieldValue("VisitWebsite"),
    form.getFieldValue("phoneNumber"),
  ]);
  const items = [
    {
      key: "1",
      type: "group",
      label: "Quick Reply Buttons",
      children: [
        // {
        //   key: "Marketing opt-out Recommended",
        //   label: "Marketing opt-out Recommended",
        // },
        {
          key: "Custom",
          label: "Custom (8 buttons maximum)",
        },
      ],
    },
    {
      key: "2",
      type: "group",
      label: "Call To Action Buttons",
      children: [
        {
          key: "VisitWebsite",
          label: "Visit Website (2 buttons maximum)",
        },
        {
          key: "phoneNumber",
          label: "Call Phone Number (1 Button maximum)",
        },
        // {
        //   key: "Complete Flow",
        //   label: "Complete Flow (1 Button maximum)",
        // },
        // {
        //   key: "Copy Offer Code",
        //   label: "Copy Offer Code (1 Button maximum)",
        // },
      ],
    },
  ];
  const renderMenu = items.map((group) => (
    <OptGroup label={group.label} key={group.key}>
      {group.children.map((child) => (
        <Option key={child.key} value={child.key}>
          {child.label}
        </Option>
      ))}
    </OptGroup>
  ));
  const flows = useSelector((e) => {
    return e?.Flows?.getList?.data;
  });
  const createLoad = useSelector((e) => {
    return e?.Flows?.createLoad;
  });
  useEffect(() => {
    if (!createLoad) {
      dispatch(startGetFlowList());
    }
  }, [createLoad]);

  return (
    <Spin tip="Loading" spinning={templateLoad} size="small">
      <Flex
        style={{
          backgroundColor: "#23523d",
          padding: "5px",
          borderRadius: "5px",
          marginBottom: "10px",
        }}
        vertical
        gap={20}
      >
        <Space>
          <Avatar
            shape="square"
            size={30}
            onClick={() => {
              navigate(-1);
            }}
            style={{ backgroundColor: "#fafafa", cursor: "pointer" }}
            icon={<FaReply style={{ color: "#23523d", fontSize: "20px" }} />}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#d3d3d3")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#fafafa")
            }
          />
          <Typography
            style={{
              color: "rgb(255, 255, 255)",
              fontSize: "13px",
              paddingTop: "10px",
            }}
          >
            Click The Button To View Available Templates.
          </Typography>
        </Space>
      </Flex>
      <Row
        justify="center"
        gutter={[10, 1]}
        className="thin-scrollbar"
        style={{ maxHeight: "80vh", overflowY: "auto" }}
      >
        <Col span={14}>
          <Card
            // headStyle={{
            //   background: " #2d654d",
            //   textAlign: "left",
            //   color: "#fff",
            // }}
            loading={templateLoad}
            title={"WhatsApp Template"}
            extra={
              <IoIosCreate style={{ color: "#2d654d", fontSize: "25px" }} />
            }
          >
            <Form
              size="small"
              ref={formRef}
              form={form}
              layout="vertical"
              onValuesChange={onValuesChange}
              initialValues={initialData}
              onFinish={handleAdd}
              onFinishFailed={handleError}
            >
              <Flex vertical gap={10}>
                <Card size="small">
                  <Form.Item
                    label="Template Name"
                    name="name"
                    rules={[
                      { required: true, message: "Template name is required" },
                      {
                        pattern: /^[a-z_]+$/,
                        message:
                          "Template name must only contain lowercase letters and underscores",
                      },
                    ]}
                  >
                    <Input
                      showCount
                      maxLength={30}
                      placeholder="Enter template name"
                    />
                  </Form.Item>
                  <Typography style={{ margin: "0px" }}>
                    Template names can only contain small letters, numbers and
                    underscores.
                  </Typography>
                </Card>
                <Card>
                  <Form.Item
                    label="Category"
                    name="category"
                    rules={[
                      {
                        required: true,
                        message: "Please select a category type",
                      },
                    ]}
                  >
                    <GlobalGreenRadioGroup
                      options={[
                        {
                          value: "MARKETING",
                          label: (
                            <Flex gap="small" vertical>
                              <b> MARKETING</b>
                              <Typography
                                style={{
                                  fontSize: "0.8rem",
                                  maxWidth: "24ch",
                                  whiteSpace: "normal",
                                  width: "100%",
                                  display: "block",
                                  wordWrap: "break-word",
                                  wordBreak: "break-word",
                                }}
                              >
                                Send promo offers, product offers and more to
                                increase awareness and engagement.
                              </Typography>
                            </Flex>
                          ),
                        },
                        {
                          value: "UTILITY",
                          label: (
                            <Space
                              gap="small"
                              justify="center"
                              align="center"
                              direction="vertical"
                            >
                              <b>UTILITY</b>
                              <Typography
                                style={{
                                  fontSize: "0.8rem",
                                  maxWidth: "24ch",
                                  whiteSpace: "normal",
                                  width: "100%",
                                  display: "block",
                                  wordWrap: "break-word",
                                  wordBreak: "break-word",
                                }}
                              >
                                Send account updates, order updates, alerts and
                                more to share important information.
                              </Typography>
                            </Space>
                          ),
                        },
                        {
                          value: "AUTHENTICATION",
                          disabled: true,
                          label: (
                            <Flex
                              gap="small"
                              justify="left"
                              align="left"
                              textAlign="left"
                              vertical
                            >
                              <b>AUTHENTICATION</b>
                              <Typography
                                style={{
                                  fontSize: "0.8rem",
                                  maxWidth: "24ch",
                                  whiteSpace: "normal",
                                  width: "100%",
                                  display: "block",
                                  wordWrap: "break-word",
                                  wordBreak: "break-word",
                                }}
                              >
                                Send codes that allow your customers to access
                                their accounts.
                              </Typography>
                            </Flex>
                          ),
                        },
                      ]}
                    />
                  </Form.Item>
                  <Flex>
                    {form.getFieldValue("category") === "MARKETING" && (
                      <Form.Item
                        name="category_value"
                        rules={[
                          {
                            required: true,
                            message: "Please select a category type",
                          },
                        ]}
                      >
                        <GlobalGreenRadioGroup
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 8,
                          }}
                          options={[
                            {
                              value: "custom_message",
                              label: "custom Message",
                            },
                            {
                              value: "product_message",
                              label: "Product Message",
                            },
                            {
                              value: "Carousel",
                              label: "carousel",
                            },
                            {
                              value: "lto",
                              label: "lto",
                            },
                          ]}
                        />
                      </Form.Item>
                    )}
                  </Flex>

                  <Flex>
                    {form.getFieldValue("category") === "UTILITY" && (
                      <Form.Item
                        name="category_value"
                        rules={[
                          {
                            required: true,
                            message: "Please select a category type",
                          },
                        ]}
                      >
                        <GlobalGreenRadioGroup
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 8,
                          }}
                          options={[
                            {
                              label: "Custom Message",
                              value: "custom_message",
                            },
                            {
                              value: "FLOW",
                              label: "Flow",
                            },
                            {
                              value: "Carousel",
                              label: "carousel",
                            },
                            // {
                            //   value: "lto",
                            //   label: "lto",
                            // },
                          ]}
                        />
                      </Form.Item>
                    )}
                  </Flex>
                  <Typography mb={2} mt={2}>
                    Choose what type of message template you want to create.
                  </Typography>
                </Card>
                {form.getFieldValue("category") === "UTILITY" &&
                  form.getFieldValue("category_value") === "FLOW" && (
                    <Card
                      title={
                        <Flex justify="space-between">
                          {" "}
                          <Typography style={{ margin: "0px" }}>
                            Choose Flow from List
                          </Typography>{" "}
                          <Space>
                            <Button
                              icon={<PlusSquareOutlined />}
                              style={{
                                background: " #2d654d",
                                borderColor: "#2d654d",
                                color: "#fff",
                              }}
                              onClick={() => navigate("/flowIndex")}
                            >
                              ADD FLOW
                            </Button>
                            <Button
                              onClick={() => {
                                setShowFlow(true);
                              }}
                              disabled={!selectedFlow}
                              style={{
                                background: " #2d654d",
                                borderColor: "#2d654d",
                                color: "#fff",
                              }}
                              // onClick={() => setOpenMedia(true)}
                            >
                              <EyeFilled
                                style={{ cursor: "pointer", color: "#fff" }}
                              />
                            </Button>
                          </Space>
                        </Flex>
                      }
                    >
                      <Form.Item
                        name="flow"
                        rules={[
                          {
                            required: true,
                            message: "Please select a Flow ",
                          },
                        ]}
                      >
                        <Select>
                          {flows
                            ?.filter((e) => {
                              return e.status == "PUBLISHED";
                            })
                            ?.map((e, i) => {
                              return (
                                <Option value={e?.id || ""} key={i}>
                                  {e?.name}
                                </Option>
                              );
                            })}
                          <Option></Option>
                        </Select>
                      </Form.Item>
                    </Card>
                  )}
                <Card>
                  <Typography style={{ margin: "0px" }}>
                    Choose which languages your message template will be sent
                    in.
                  </Typography>
                  <Form.Item
                    label="Language"
                    name="language"
                    rules={[
                      { required: true, message: "Please select a language" },
                    ]}
                    defaultValue="en"
                  >
                    <Select placeholder="Select a language">
                      {languageOptions.map((languageCode) => (
                        <Option key={languageCode} value={languageCode}>
                          {iso6391.getName(languageCode)}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>
                </Card>
                <Card>
                  <Typography style={{ margin: "0px" }}>
                    Add a 60-character title to your message. Only one variable
                    is supported in the header.
                  </Typography>
                  <Form.Item
                    label="Header"
                    name="headerType"
                    rules={[
                      {
                        required: true,
                        message: "Please select a header type",
                      },
                    ]}
                  >
                    <Select
                      placeholder="Select header type"
                      onChange={(value) => setHeaderType(value)}
                    >
                      <Select.Option value="Text">
                        <Space>
                          <IoPencilOutline />
                          Text
                        </Space>
                      </Select.Option>
                      <Select.Option value="MEDIA">
                        <Space>
                          <MdOutlinePermMedia /> MEDIA
                        </Space>
                      </Select.Option>
                    </Select>
                  </Form.Item>
                  {form.getFieldValue("headerType") === "Text" && (
                    <>
                      <Form.Item
                        label="Header Text"
                        style={{ marginTop: "20px" }}
                        name="headerText"
                        rules={[
                          {
                            required: true,
                            message: "Header text is required",
                          },
                        ]}
                      >
                        <Input
                          maxLength={60}
                          showCount
                          placeholder="Enter header text"
                        />
                      </Form.Item>
                      <Space
                        style={{
                          justifyContent: "space-between",
                          width: "100%",
                        }}
                      >
                        <Flex
                          vertical
                          gap={"small"}
                          style={{
                            margin: "20px",
                            maxHeight: "20vh",
                            overflow: "auto",
                          }}
                        >
                          {hederPlaceholders.map((placeholderObj, index) => (
                            <Space key={index}>
                              <Tag
                                style={{
                                  color: "#fff",
                                  background: " #2d654d",
                                }}
                              >
                                {placeholderObj.placeholder}
                              </Tag>
                              <IoMdRemoveCircle
                                style={{
                                  color: "red",
                                  fontSize: "20px",
                                  paddingTop: "5px",
                                  cursor: "pointer",
                                }}
                                onClick={() =>
                                  removePlaceholder(
                                    placeholderObj.placeholder,
                                    "header"
                                  )
                                }
                              />
                            </Space>
                          ))}
                        </Flex>
                        <Button
                          size="small"
                          type="dashed"
                          style={{ background: " #2d654d", color: "#fff" }}
                          icon={<PlusSquareOutlined />}
                          onClick={addHeaderPlaceholder}
                          disabled={form
                            .getFieldValue("headerText")
                            .includes("{{1}}")}
                        >
                          Add Variable
                        </Button>
                      </Space>
                    </>
                  )}
                  {form.getFieldValue("headerType") === "MEDIA" && (
                    <Form.Item
                      name="mediaType"
                      rules={[
                        {
                          required: true,
                          message: "Please select a category type",
                        },
                      ]}
                    >
                      <GlobalGreenRadioGroup
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          gap: 8,
                        }}
                        options={[
                          {
                            value: "image",
                            label: (
                              <>
                                <Tooltip title={"Image"}>
                                  <Card
                                    onClick={() => {
                                      handleMedia("image");
                                    }}
                                  >
                                    <FaImage size={20} color="#1890ff" />
                                  </Card>
                                </Tooltip>
                              </>
                            ),
                          },
                          {
                            value: "video",
                            label: (
                              <>
                                <Tooltip title={"Video"}>
                                  <Card
                                    onClick={() => {
                                      handleMedia("video");
                                    }}
                                  >
                                    <FaVideo size={20} color="#ff4d4f" />
                                  </Card>
                                </Tooltip>
                              </>
                            ),
                          },
                          {
                            value: "document",
                            label: (
                              <>
                                <Tooltip title={"Document"}>
                                  <Card
                                    onClick={() => {
                                      handleMedia("document");
                                    }}
                                  >
                                    <FaFileAlt size={20} color="#000" />
                                  </Card>
                                </Tooltip>
                              </>
                            ),
                          },
                        ]}
                      />
                    </Form.Item>
                  )}
                  {/* {form.getFieldValue("headerType") === "MEDIA" &&
                    form.getFieldValue("mediaType") === "image" && (
                      <>
                        <Flex vertical justify="left">
                          <Form.Item name={"media"}>
                            <Upload
                              style={{ marginTop: "20px" }}
                              accept="image/*"
                              customRequest={({ file, onSuccess }) => {
                                setTimeout(() => onSuccess(), 0);
                              }}
                              showUploadList={false}
                              maxCount={1}
                              // onChange={handleChange}
                            >
                              <Button
                                style={{ backgroundColor: "orange" }}
                                icon={<UploadOutlined />}
                              >
                                Upload Image
                              </Button>
                            </Upload>
                          </Form.Item>

                          <Typography
                            style={{
                              width: "100%",
                              backgroundColor: "#FFF6E6",
                            }}
                          >
                            Note: Following are the file formats and their
                            respective sizes which are accepted for upload
                            <br />
                            1. Image: JPEG and PNG (Max size 2 MB)
                            <br />
                            2. Video: MP4 (Max size 20 MB)
                            <br />
                            3. Document: (Max size 2 MB)
                            <br />
                          </Typography>
                        </Flex>
                      </>
                    )}
                  {form.getFieldValue("headerType") === "MEDIA" &&
                    form.getFieldValue("mediaType") === "video" && (
                      <>
                        <Flex vertical justify="left">
                          <Form.Item name={"media"}>
                            <Upload
                              style={{ marginTop: "20px" }}
                              accept="video/*,"
                              customRequest={({ file, onSuccess }) => {
                                setTimeout(() => onSuccess(), 0);
                              }}
                              maxCount={1}
                              showUploadList={false}
                              // onChange={handleChange}
                            >
                              <Button
                                style={{ backgroundColor: "orange" }}
                                icon={<UploadOutlined />}
                              >
                                Upload video
                              </Button>
                            </Upload>
                          </Form.Item>

                          <Typography
                            style={{
                              width: "100%",
                              backgroundColor: "#FFF6E6",
                            }}
                          >
                            Note: Following are the file formats and their
                            respective sizes which are accepted for upload
                            <br />
                            1. Image: JPEG and PNG (Max size 2 MB)
                            <br />
                            2. Video: MP4 (Max size 20 MB)
                            <br />
                            3. Document: (Max size 2 MB)
                            <br />
                          </Typography>
                        </Flex>
                      </>
                    )}
                  {form.getFieldValue("headerType") === "MEDIA" &&
                    form.getFieldValue("mediaType") === "document" && (
                      <>
                        <Flex vertical justify="left">
                          <Form.Item name={"media"}>
                            <Upload
                              style={{ marginTop: "20px" }}
                              accept="application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain" // Accepts images, videos, audio, and documents
                              customRequest={({ file, onSuccess }) => {
                                setTimeout(() => onSuccess(), 0);
                              }}
                              maxCount={1}
                              // onChange={handleChange}
                            >
                              <Button
                                style={{ backgroundColor: "orange" }}
                                icon={<UploadOutlined />}
                              >
                                Upload Document
                              </Button>
                            </Upload>
                          </Form.Item>

                          <Typography
                            style={{
                              width: "100%",
                              backgroundColor: "#FFF6E6",
                            }}
                          >
                            Note: Following are the file formats and their
                            respective sizes which are accepted for upload
                            <br />
                            1. Image: JPEG and PNG (Max size 2 MB)
                            <br />
                            2. Video: MP4 (Max size 20 MB)
                            <br />
                            3. Document: (Max size 2 MB)
                            <br />
                          </Typography>
                        </Flex>
                      </>
                    )} */}
                </Card>
                <Card>
                  <Typography style={{ margin: "0px" }}>
                    Enter the text for your message in the language you have
                    selected.
                  </Typography>
                  <Form.Item
                    label="Body"
                    name="body"
                    rules={[
                      { required: true, message: "Body text is required" },
                    ]}
                  >
                    <TextArea
                      id="textArea"
                      showCount
                      maxLength={1024}
                      rows={4}
                      placeholder="Enter message body. Use {{1}}, {{2}}, etc., for placeholders."
                      value={body}
                      onChange={(e) => setBody(e.target.value)}
                    />
                  </Form.Item>
                  <Flex justify="end">
                    <Space size={"large"} style={{ textAlign: "right" }}>
                      <Popover
                        placement="left"
                        content={
                          <EmojiPicker
                            onEmojiClick={handleEmojiSelect}
                            style={{
                              width: "100%",
                              overflow: "auto",
                            }}
                          />
                        }
                        trigger="click"
                        visible={showEmojiPicker}
                        onVisibleChange={() =>
                          setShowEmojiPicker(!showEmojiPicker)
                        }
                      >
                        {/* <Button
                        size="small"
                        style={{ background: "#000", color: "#fff" }}
                        type="dashed"
                      > */}
                        <MdEmojiEmotions
                          style={{
                            color: "orange",
                            fontSize: "22px",
                          }}
                        />
                        {/* </Button> */}
                      </Popover>
                      {/* <Button
                size="small"
                style={{ background: "orange", color: "#fff" }}
                type="dashed"
              >
                <BoldOutlined onClick={handleBold} style={{ color: "#000" }} />
              </Button>
              <Button
                size="small"
                style={{ background: "#d8581c", color: "#fff" }}
                type="dashed"
              >
                <ItalicOutlined
                  onClick={handleItalic}
                  style={{ color: "#000" }}
                />
              </Button> */}
                      <Button
                        size="small"
                        type="dashed"
                        style={{ background: " #2d654d", color: "#fff" }}
                        icon={<PlusSquareOutlined style={{ color: "#fff" }} />}
                        onClick={addPlaceholder}
                      >
                        Add Variable
                      </Button>
                    </Space>
                  </Flex>
                  <Flex
                    vertical
                    gap={"small"}
                    style={{
                      margin: "20px",
                      maxHeight: "20vh",
                      overflow: "auto",
                    }}
                  >
                    {placeholders.map((placeholderObj, index) => (
                      <Space key={index}>
                        <Tag style={{ color: "#fff", background: " #2d654d" }}>
                          {placeholderObj.placeholder}
                        </Tag>
                        <IoMdRemoveCircle
                          style={{
                            color: "red",
                            fontSize: "20px",
                            paddingTop: "5px",
                            cursor: "pointer",
                          }}
                          onClick={() =>
                            removePlaceholder(
                              placeholderObj.placeholder,
                              "body"
                            )
                          }
                        />
                      </Space>
                    ))}
                  </Flex>
                </Card>
                <Card>
                  <Typography style={{ margin: "0px" }}>
                    Add a 60 character footer to your message. Variables are not
                    supported in the footer.
                  </Typography>
                  <Form.Item
                    label="Footer"
                    name="footer"
                    rules={[
                      { required: true, message: "Footer name is required" },
                    ]}
                  >
                    <Input placeholder="Enter footer text " />
                  </Form.Item>
                </Card>
                <Card>
                  <Form.Item
                    label="Button"
                    name="buttonType"
                    // rules={[
                    //   { required: true, message: "Please select button types" },
                    // ]}
                  >
                    <Select
                      disabled={form.getFieldValue("flow")}
                      mode="multiple"
                      placeholder="Select button types"
                    >
                      {renderMenu}
                    </Select>
                  </Form.Item>

                  <Form.Item shouldUpdate noStyle>
                    {({ getFieldValue }) => {
                      const buttonTypes = getFieldValue("buttonType") || [];

                      return (
                        <>
                          {/* Phone Number Button Section */}
                          {buttonTypes.includes("phoneNumber") && (
                    <>
                      <Typography.Title level={5}>
                        Phone Number
                      </Typography.Title>
                      {/* <Space>
                        <Form.Item
                          label="Type Of Action"
                          name={["phoneNumber", 0, "type"]}
                          rules={[
                            {
                              required: true,
                              message: "Please select button type",
                            },
                          ]}
                        >
                          <Select style={{ width: 150 }}>
                            <Option value={"PHONE_NUMBER"}>Phone Number</Option>
                          </Select>
                        </Form.Item>
                        <Form.Item
                          label="Button Text"
                          name={["phoneNumber", 0, "text"]}
                          rules={[
                            {
                              required: true,
                              message: "Please input button text",
                            },
                          ]}
                        >
                          <Input
                            style={{ width: "100%" }}
                            showCount
                            maxLength={30}
                            placeholder="Enter text for the button"
                          />
                        </Form.Item>
                        <Form.Item
                          label="Phone Number"
                          name={["phoneNumber", 0, "phone_number"]}
                          rules={[
                            {
                              required: true,
                              message: "Please Enter Phone Number",
                            },
                          ]}
                        >
                          <PhoneInput
                            defaultCountry="IN"
                            international
                            countryCallingCodeEditable={false}
                          />
                        </Form.Item>
                      </Space> */}
                      <Form.List name="phoneNumber">
                        {(fields, { add, remove }) => (
                          <>
                            {fields.map(({ key, name, ...restField }) => (
                              <Space
                                key={key}
                                style={{ display: "flex", marginBottom: 8 }}
                                align="baseline"
                              >
                                <Form.Item
                                  {...restField}
                                  name={[name, "type"]}
                                  label="Type Of Action"
                                  rules={[
                                    {
                                      required: true,
                                      message: "Missing Type",
                                    },
                                  ]}
                                >
                                  <Select style={{ width: 150 }}>
                                    <Option value={"PHONE_NUMBER"}>
                                      Phone Number
                                    </Option>
                                  </Select>
                                </Form.Item>

                                <Form.Item
                                  {...restField}
                                  name={[name, "text"]}
                                  label="Button Text"
                                  rules={[
                                    {
                                      required: true,
                                      message: "Missing Value",
                                    },
                                  ]}
                                >
                                  <Input
                                    showCount
                                    maxLength={30}
                                    placeholder="Enter text for the button"
                                  />
                                </Form.Item>

                                <Form.Item
                                  label="Phone Number"
                                  name={[name, "phone_number"]}
                                  rules={[
                                    {
                                      required: true,
                                      message: "Please Enter Phone Number",
                                    },
                                  ]}
                                >
                                  <PhoneInput
                                    defaultCountry="IN"
                                    international
                                    countryCallingCodeEditable={false}
                                  />
                                </Form.Item>

                                <MinusCircleOutlined
                                  style={{ color: "red" }}
                                  onClick={() => remove(name)}
                                />
                              </Space>
                            ))}

                            <Form.Item style={{ textAlign: "right" }}>
                              <StyledLoginButton
                                style={{ height: "30px", width: 150 }}
                                onClick={() => {
                                  if (fields.length < 1) {
                                    add();
                                  }
                                }}
                                block
                                icon={<PlusOutlined />}
                              >
                                Add Button
                              </StyledLoginButton>
                            </Form.Item>
                          </>
                        )}
                      </Form.List>
                    </>
                  )}
                  {(form.getFieldValue("buttonType") || "").includes(
                    "VisitWebsite"
                  ) && (
                    <>
                      <Typography.Title level={5}>
                        VisitWebsite
                      </Typography.Title>
                      <Form.List name="VisitWebsite">
                        {(fields, { add, remove }) => (
                          <>
                            {fields.map(({ key, name, ...restField }) => (
                              <Space
                                key={key}
                                style={{ display: "flex", marginBottom: 8 }}
                                align="baseline"
                              >
                                <Form.Item
                                  {...restField}
                                  name={[name, "type"]}
                                  label="Type Of Action"
                                  rules={[
                                    {
                                      required: true,
                                      message: "Missing Type",
                                    },
                                  ]}
                                >
                                  <Select style={{ width: 150 }}>
                                    <Option value={"URL"}>URL</Option>
                                    <Option value={"PHONE_NUMBER"}>
                                      Phone Number
                                    </Option>
                                  </Select>
                                </Form.Item>

                                <Form.Item
                                  {...restField}
                                  name={[name, "text"]}
                                  label="Button Text"
                                  rules={[
                                    {
                                      required: true,
                                      message: "Missing Value",
                                    },
                                  ]}
                                >
                                  <Input
                                    showCount
                                    maxLength={30}
                                    placeholder="Enter text for the button"
                                  />
                                </Form.Item>

                                <Form.Item
                                  shouldUpdate={(prevValues, curValues) =>
                                    prevValues?.VisitWebsite !==
                                    curValues?.VisitWebsite
                                  }
                                  noStyle
                                >
                                  {({ getFieldValue }) => {
                                    const typeValue = getFieldValue([
                                      "VisitWebsite",
                                      name,
                                      "type",
                                    ]);
                                    let label = "Value";

                                    if (typeValue === "URL")
                                      label = "Website URL";
                                    else if (typeValue === "PHONE_NUMBER")
                                      label = "Phone Number";

                                    return (
                                      <Form.Item
                                        {...restField}
                                        label={label}
                                        name={[name, "value"]}
                                        rules={[
                                          {
                                            required: true,
                                            message: `Please enter ${label.toLowerCase()}`,
                                          },
                                        ]}
                                      >
                                        <Input showCount maxLength={2000} />
                                      </Form.Item>
                                    );
                                  }}
                                </Form.Item>

                                <MinusCircleOutlined
                                  style={{ color: "red" }}
                                  onClick={() => remove(name)}
                                />
                              </Space>
                            ))}

                            <Form.Item style={{ textAlign: "right" }}>
                              <StyledLoginButton
                                style={{ height: "30px", width: 150 }}
                                onClick={() => {
                                  if (fields.length < 2) {
                                    add();
                                  }
                                }}
                                block
                                icon={<PlusOutlined />}
                              >
                                Add Button
                              </StyledLoginButton>
                            </Form.Item>
                          </>
                        )}
                      </Form.List>
                    </>
                  )}
                  {(form.getFieldValue("buttonType") || "")?.includes(
                    "Copy Offer Code"
                  ) && (
                    <>
                      <Typography.Title level={5}>Code Button</Typography.Title>
                      <Space>
                        <Form.Item
                          label="Type Of Action"
                          name={["code", 0, "type"]}
                          rules={[
                            {
                              required: true,
                              message: "Please select button type",
                            },
                          ]}
                        >
                          <Select style={{ width: 200 }}>
                            <Option value={"URL"}>URL</Option>
                            <Option value={"PHONE_NUMBER"}>Phone Number</Option>
                            <Option value={"copy_Code"}>Copy Code</Option>
                          </Select>
                        </Form.Item>

                        <Form.Item
                          label="Button Text"
                          name={["code", 0, "text"]}
                          rules={[
                            {
                              required: true,
                              message: "Please input button text",
                            },
                          ]}
                        >
                          <Input
                            style={{ width: "100%" }}
                            // showCount
                            // maxLength={25}
                            placeholder="Enter text for the button"
                          />
                        </Form.Item>

                        <Form.Item
                          label="Offer Code"
                          name={["code", 0, "value"]}
                        >
                          <Input showCount maxLength={15} />
                        </Form.Item>
                      </Space>
                    </>
                  )}
                  {(form.getFieldValue("buttonType") || "").includes(
                    "Custom"
                  ) && (
                    <>
                      <Typography.Title level={5}>
                        Custom Buttons
                      </Typography.Title>
                      <Form.List name="Custom">
                        {(fields, { add, remove }) => (
                          <>
                            {fields.map(({ key, name, ...restField }) => (
                              <Space
                                key={key}
                                style={{
                                  display: "flex",
                                  marginBottom: 8,
                                }}
                                align="baseline"
                              >
                                <Form.Item
                                  {...restField}
                                  name={[name, "type"]}
                                  label="Type"
                                  rules={[
                                    {
                                      required: true,
                                      message: "Missing Type ",
                                    },
                                  ]}
                                >
                                  <Select style={{ width: 150 }}>
                                    <Option value="QUICK_REPLY">
                                      QUICK_REPLY
                                    </Option>
                                    {/* <Option value="PHONE_NUMBER">
                                      Phone Number
                                    </Option> */}
                                  </Select>
                                </Form.Item>
                                <Form.Item
                                  {...restField}
                                  name={[name, "text"]}
                                  label=" Button Text"
                                  rules={[
                                    {
                                      required: true,
                                      message: "Missing Value ",
                                    },
                                  ]}
                                >
                                  <Input placeholder="Enter Value " />
                                </Form.Item>
                                <MinusCircleOutlined
                                  style={{ color: "red" }}
                                  onClick={() => remove(name)}
                                />
                              </Space>
                            ))}
                            <Form.Item style={{ textAlign: "right" }}>
                              <StyledLoginButton
                                style={{ height: "30px", width: 150 }}
                                onClick={() => {
                                  if (totalButons?.length < 10) {
                                    add();
                                  }
                                }}
                                block
                                icon={<PlusOutlined />}
                              >
                                Add Button
                              </StyledLoginButton>
                            </Form.Item>
                          </>
                        )}
                      </Form.List>
                    </>
                  )}
                        </>
                      );
                    }}
                  </Form.Item>
                </Card>
              </Flex>
              <Flex justify="center">
                <Form.Item>
                  <StyledLoginButton
                    icon={<PlusSquareOutlined />}
                    htmlType="submit"
                    style={{
                      background: "green",
                      color: "#fff",
                      marginTop: "20px",
                      height: "30px",
                      width: 150,
                    }}
                  >
                    {id?.id ? "Update" : "ADD"}
                  </StyledLoginButton>
                </Form.Item>
              </Flex>
            </Form>
          </Card>
        </Col>
        <Col span={9} style={{ textAlign: "center" }}>
          <div
            style={{
              position: "sticky",
              top: "20px",
              maxHeight: "calc(100vh - 40px)",
              overflowY: "auto",
            }}
          >
            <View data={data} />
          </div>
        </Col>
      </Row>
      <Modal
        open={openMedia}
        title={
          <Space
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <StyledLoginButton
              type="primary"
              icon={<MdPermMedia />}
              onClick={() => setShowMediaLibrary(true)}
              style={{ height: "30px", fontSize: "12px" }}
            >
              From Media Library
            </StyledLoginButton>
            <StyledLoginButton
              type="default"
              icon={<MdDevices />}
              // onClick={handleFileUpload}
              disabled
              style={{ height: "30px", fontSize: "12px" }}
            >
              From Devices
            </StyledLoginButton>
          </Space>
        }
        onCancel={handleMediaClose}
        centered
        width={650}
        bodyStyle={{
          padding: "20px",
          borderRadius: "8px",
          maxHeight: "300px",
          overflow: "auto",
        }}
        style={{ zIndex: 10001 }}
        footer={null}
      >
        <input type="file" id="fileInput" style={{ display: "none" }} />
        {showMediaLibrary &&
          (loadingMedia ? (
            <Flex justify="center" align="center" style={{ minHeight: "200px" }}>
              <Spin size="large" tip="Loading template media..." />
            </Flex>
          ) : media.length > 0 ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 2fr)",
                height: "100%",
              }}
            >
              {media?.map((media, index) => (
                <Card
                  key={index}
                  style={{
                    border: selectedMedia === index ? "1px solid blue" : "none",
                    cursor: "pointer",
                  }}
                  onClick={() => {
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
          ))}
      </Modal>
      <Modal
        open={showFlow}
        onCancel={handleFlowClose}
        centered
        styles={{
          body: {
            borderRadius: "8px",
            minHeight: "550px",
            overflow: "auto",
          },
        }}
        footer={null}
        closeIcon={null}
      >
        <FlowPreview id={selectedFlow} />
      </Modal>
    </Spin>
  );
};

export default ManageTemplate;
