// import React, { useEffect, useState } from "react";
// import {
//   Col,
//   Form,
//   Button,
//   Card,
//   Input,
//   Select,
//   Switch,
//   Space,
//   Typography,
//   Collapse,
//   Upload,
//   message,
//   InputNumber,
//   Modal,
//   Flex,
//   Tooltip,
//   Image,
// } from "antd";
// import {
//   MinusCircleOutlined,
//   PlusOutlined,
//   DeleteFilled,
//   InboxOutlined,
//   DeleteOutlined,
// } from "@ant-design/icons";
// import { FaImage } from "react-icons/fa";
// import { RxDragHandleDots2 } from "react-icons/rx";
// import { startgetFiles } from "../../../../actions/TemplateMedia/TemplateMedia";
// import { useDispatch, useSelector } from "react-redux";
// import EmptyPage from "../../../common/pages/Empty";
// import MediaComponent from "../../Template/mediaComp";
// const { Dragger } = Upload;
// const { Option } = Select;
// export default function FormComp({
//   data,
//   index,
//   onDelete,
//   flowId,
//   form,
//   onValuesChange,
// }) {
//   const dispatch = useDispatch();
//   const [activeCollapses, setActiveCollapses] = useState([]);
//   const handleCollapseChange = (activeKeys) => {
//     setActiveCollapses(activeKeys);
//   };
//   const isActive = activeCollapses.includes("1");
//   const getList = useSelector(
//     (state) => state.TemplateMediaUploading?.getList || []
//   );

//   const [media, setMedia] = useState([]);
//   const [selectedMedia, setSelectedMedia] = useState({
//     index: null,
//     link: null,
//   });
//   const [isModalVisible, setIsModalVisible] = useState(false);
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const showModal = () => {
//     setIsModalVisible(true);
//   };

//   const handleModalCancel = () => {
//     setIsModalVisible(false);
//   };
//   const selectMedia = (link, index) => {
//     setSelectedMedia({ link, index });
//     form.setFieldsValue({
//       [getFieldName("upload")]: [{ url: link }],
//     });
//   };
//   useEffect(() => {
//     dispatch(startgetFiles());
//   }, []);
//   useEffect(() => {
//     const data = getList?.filter((item) => {
//       return item?.type?.toUpperCase() === "IMAGE";
//     });
//     setMedia(data);
//   }, [getList]);
//   const getFieldName = (name) => `${flowId}_${index}_${name}`;
//   const fieldConfigs = {
//     Media: {
//       Image: [
//         { name: getFieldName("upload"), label: "Image Upload", type: "upload" },
//         {
//           name: getFieldName("Height"),
//           label: "Height",
//           type: "InputNumber",
//           defaultValue: 400,
//         },
//         {
//           name: getFieldName("controls"),
//           label: "",
//           type: "controls",
//           defaultValue: false,
//         },
//       ],
//     },
//     TextAnswer: {
//       ShortAnswer: [
//         {
//           name: getFieldName("inputType"),
//           label: "Input Type",
//           type: "select",
//           options: ["text", "password", "email", "number", "passcode", "phone"],
//         },
//         {
//           name: getFieldName("label"),
//           label: "Label",
//           type: "input",
//           maxLength: 20,
//           required: true,
//         },
//         {
//           name: getFieldName("instructions"),
//           label: "Instructions",
//           type: "input",
//           maxLength: 80,
//         },
//         {
//           name: getFieldName("controls"),
//           label: "",
//           type: "controls",
//           defaultValue: false,
//         },
//       ],
//       Paragraph: [
//         {
//           name: getFieldName("label"),
//           label: "Label",
//           type: "input",
//           maxLength: 20,
//           required: true,
//         },
//         {
//           name: getFieldName("instructions"),
//           label: "Instructions",
//           type: "input",
//           maxLength: 80,
//         },
//         {
//           name: getFieldName("controls"),
//           label: "",
//           type: "controls",
//           defaultValue: false,
//         },
//       ],
//       DatePicker: [
//         {
//           name: getFieldName("label"),
//           label: "Label",
//           type: "input",
//           maxLength: 20,
//           required: true,
//         },
//         {
//           name: getFieldName("instructions"),
//           label: "Instructions",
//           type: "input",
//           maxLength: 80,
//         },
//         {
//           name: getFieldName("controls"),
//           label: "",
//           type: "controls",
//           defaultValue: false,
//         },
//       ],
//       TextInput: [
//         {
//           name: getFieldName("label"),
//           label: "Label",
//           type: "input",
//           maxLength: 20,
//           required: true,
//         },
//         {
//           name: getFieldName("inputType"),
//           label: "Input Type",
//           type: "select",
//           options: ["text", "password", "email", "number", "passcode", "phone"],
//           required: true,
//         },
//         {
//           name: getFieldName("controls"),
//           label: "",
//           type: "controls",
//           defaultValue: false,
//         },
//       ],
//       TextArea: [
//         {
//           name: getFieldName("label"),
//           label: "Label",
//           type: "input",
//           maxLength: 20,
//           required: true,
//         },
//         {
//           name: getFieldName("controls"),
//           label: "",
//           type: "controls",
//           defaultValue: false,
//         },
//       ],
//     },
//     Text: {
//       TextHeading: [
//         {
//           name: getFieldName("type"),
//           label: "Text Type",
//           type: "select",
//           options: ["TextHeading", "TextSubheading", "TextBody", "TextCaption"],
//         },
//         {
//           name: getFieldName("text"),
//           label: "Content",
//           type: "textarea",
//           maxLength: 80,
//           required: true,
//         },
//         {
//           name: getFieldName("controls"),
//           label: "",
//           type: "controls",
//           defaultValue: false,
//         },
//       ],
//       TextSubheading: [
//         {
//           name: getFieldName("type"),
//           label: "Text Type",
//           type: "select",
//           options: ["TextHeading", "TextSubheading", "TextBody", "TextCaption"],
//         },
//         {
//           name: getFieldName("text"),
//           label: "Content",
//           type: "textarea",
//           maxLength: 80,
//           required: true,
//         },
//         {
//           name: getFieldName("controls"),
//           label: "",
//           type: "controls",
//           defaultValue: false,
//         },
//       ],
//       TextBody: [
//         {
//           name: getFieldName("type"),
//           label: "Text Type",
//           type: "select",
//           options: ["TextHeading", "TextSubheading", "TextBody", "TextCaption"],
//         },
//         {
//           name: getFieldName("text"),
//           label: "Content",
//           type: "textarea",
//           maxLength: 4096,
//           required: true,
//         },
//         {
//           name: getFieldName("controls"),
//           label: "",
//           type: "controls",
//           defaultValue: false,
//         },
//       ],
//       TextCaption: [
//         {
//           name: getFieldName("type"),
//           label: "Text Type",
//           type: "select",
//           options: ["TextHeading", "TextSubheading", "TextBody", "TextCaption"],
//         },
//         {
//           name: getFieldName("text"),
//           label: "Content",
//           type: "textarea",
//           maxLength: 4096,
//           required: true,
//         },
//         {
//           name: getFieldName("controls"),
//           label: "",
//           type: "controls",
//           defaultValue: false,
//         },
//       ],
//     },
//     Selection: {
//       RadioButtonsGroup: [
//         {
//           name: getFieldName("label"),
//           label: "Label",
//           type: "textarea",
//           maxLength: 30,
//           required: true,
//         },
//         { name: getFieldName("options"), label: "Options", type: "list" },
//         {
//           name: getFieldName("controls"),
//           label: "",
//           type: "controls",
//           defaultValue: false,
//         },
//       ],
//       CheckboxGroup: [
//         {
//           name: getFieldName("label"),
//           label: "Label",
//           type: "textarea",
//           maxLength: 30,
//           required: true,
//         },
//         { name: getFieldName("options"), label: "Options", type: "list" },
//         {
//           name: getFieldName("controls"),
//           label: "",
//           type: "controls",
//           defaultValue: false,
//         },
//       ],
//       Dropdown: [
//         {
//           name: getFieldName("label"),
//           label: "Label",
//           type: "textarea",
//           maxLength: 30,
//           required: true,
//         },
//         { name: getFieldName("options"), label: "Options", type: "list" },
//         {
//           name: getFieldName("controls"),
//           label: "",
//           type: "controls",
//           defaultValue: false,
//         },
//       ],
//     },
//     Footer: {
//       Footer: [
//         {
//           name: getFieldName("label"),
//           label: "Button Label",
//           type: "input",
//           maxLength: 30,
//           required: true,
//         },
//       ],
//     },
//   };
//   const currentConfig = fieldConfigs[data?.title]?.[data?.subTitle] || [];
//   const renderField = (field) => {
//     const baseFieldName = field.name.split("_").pop();
//     const handleDelete = () => {
//       setSelectedMedia({ link: "", index: null });
//       form.setFieldsValue({
//         [getFieldName("upload")]: [{ url: "" }],
//       });
//     };
//     switch (field.type) {
//       case "select":
//         return (
//           <Form.Item
//             name={field.name}
//             label={field.label}
//             rules={
//               field.required
//                 ? [{ required: true, message: "This field cannot be empty" }]
//                 : []
//             }
//             initialValue={data.values?.[baseFieldName] || field.options?.[0]}
//           >
//             <Select>
//               {field.options.map((opt) => (
//                 <Option key={opt} value={opt}>
//                   {opt}
//                 </Option>
//               ))}
//             </Select>
//           </Form.Item>
//         );
//       case "input":
//         return (
//           <Form.Item
//             name={field.name}
//             label={field.label}
//             rules={
//               field.required
//                 ? [{ required: true, message: "This field cannot be empty" }]
//                 : []
//             }
//             initialValue={data.values?.[baseFieldName] || ""}
//           >
//             <Input showCount maxLength={field.maxLength} />
//           </Form.Item>
//         );
//       case "textarea":
//         return (
//           <Form.Item
//             name={field.name}
//             label={field.label}
//             rules={
//               field.required
//                 ? [{ required: true, message: "This field cannot be empty" }]
//                 : []
//             }
//             initialValue={data.values?.[baseFieldName] || ""}
//           >
//             <Input.TextArea showCount maxLength={field.maxLength} />
//           </Form.Item>
//         );
//       case "list":
//         return (
//           <Form.List
//             name={field.name}
//             initialValue={data.values?.[baseFieldName] || ["", ""]}
//             rules={[
//               {
//                 validator: (_, value) =>
//                   value && value.length >= 2
//                     ? Promise.resolve()
//                     : Promise.reject(new Error("At least 2 options required")),
//               },
//             ]}
//           >
//             {(fields, { add, remove }) => (
//               <>
//                 {fields.map((fieldItem, idx) => (
//                   <Form.Item
//                     label={idx === 0 ? "Options" : ""}
//                     required={false}
//                     key={fieldItem.key}
//                   >
//                     <Form.Item
//                       {...fieldItem}
//                       validateTrigger={["onChange", "onBlur"]}
//                       rules={[
//                         {
//                           required: true,
//                           whitespace: true,
//                           message: "Please input option or delete this field",
//                         },
//                       ]}
//                       noStyle
//                     >
//                       <Input
//                         placeholder={idx > 1 ? "Option" : `Option ${idx + 1}`}
//                         style={{ width: "90%" }}
//                       />
//                     </Form.Item>
//                     {idx > 1 && (
//                       <Button
//                         type="link"
//                         onClick={() => remove(fieldItem.name)}
//                         style={{ padding: 0, marginLeft: 8 }}
//                       >
//                         <MinusCircleOutlined />
//                       </Button>
//                     )}
//                   </Form.Item>
//                 ))}
//                 <Form.Item>
//                   <Button
//                     type="dashed"
//                     onClick={() => add()}
//                     style={{ width: "60%" }}
//                     icon={<PlusOutlined />}
//                   >
//                     Add option
//                   </Button>
//                 </Form.Item>
//               </>
//             )}
//           </Form.List>
//         );
//       case "InputNumber":
//         return (
//           <Form.Item
//             name={field.name}
//             label={field.label}
//             rules={
//               field.required
//                 ? [{ required: true, message: "This field cannot be empty" }]
//                 : []
//             }
//             initialValue={data.values?.[baseFieldName] || field.defaultValue}
//           >
//             <InputNumber
//               showCount
//               defaultValue={field.defaultValue}
//               style={{ width: 300 }}
//             />
//           </Form.Item>
//         );
//       case "upload":
//         return (
//           <Form.Item
//             name={field.name}
//             rules={
//               field.required
//                 ? [{ required: true, message: "Please select an image" }]
//                 : []
//             }
//             initialValue={data.values?.[baseFieldName] || []}
//           >
//             <Flex
//               justify="center"
//               align="center"
//               direction="column"
//               width="100%"
//             >
//               {/* {data?.values?.src ? (
//                 <>
//                   <Image
//                     style={{ maxHeight: 100 }}
//                     preview={{
//                       visible: previewOpen,
//                       onVisibleChange: setPreviewOpen,
//                       afterOpenChange: (visible) =>
//                         console.log("Preview opened:", visible),
//                     }}
//                     src={data?.values?.src}
//                     alt="Selected media"
//                     onError={() => console.error("Failed to load image")}
//                   />
//                   <Button
//                     type="text"
//                     icon={<DeleteOutlined />}
//                     onClick={handleDelete}
//                     style={{
//                       position: "absolute",
//                       top: 0,
//                       right: 0,
//                       color: "red",
//                     }}
//                   />
//                 </>
//               ) : */}
//               {selectedMedia.link ? (
//                 <>
//                   <Image
//                     style={{ maxHeight: 100 }}
//                     preview={{
//                       visible: previewOpen,
//                       onVisibleChange: setPreviewOpen,
//                       afterOpenChange: (visible) =>
//                         console.log("Preview opened:", visible),
//                     }}
//                     src={selectedMedia.link}
//                     alt="Selected media"
//                     onError={() => console.error("Failed to load image")}
//                   />
//                   <Button
//                     type="text"
//                     icon={<DeleteOutlined />}
//                     onClick={handleDelete}
//                     style={{
//                       position: "absolute",
//                       top: 0,
//                       right: 0,
//                       color: "red",
//                     }}
//                   />
//                 </>
//               ) : (
//                 <Tooltip title="Select Image">
//                   <Card
//                     hoverable
//                     onClick={showModal}
//                     style={{ width: 100, textAlign: "center" }}
//                   >
//                     <FaImage size={30} color="#1890ff" />
//                   </Card>
//                   <Typography style={{ marginTop: 5 }}>
//                     Choose an image from your media library
//                   </Typography>
//                 </Tooltip>
//               )}
//             </Flex>
//           </Form.Item>
//         );
//       case "controls":
//         return (
//           <Form.Item style={{ textAlign: "end" }}>
//             <Space>
//               <Space size={2}>
//                 <Typography>Required</Typography>
//                 <Form.Item
//                   name={getFieldName("required")}
//                   valuePropName="checked"
//                   initialValue={data.values?.required || field.defaultValue}
//                   noStyle
//                 >
//                   <Switch />
//                 </Form.Item>
//               </Space>
//               <Button
//                 type="link"
//                 onClick={() => {
//                   if (data.subTitle === "Footer") {
//                     message.error("Footer cannot be deleted.");
//                     return;
//                   }
//                   onDelete(index);
//                 }}
//                 style={{ padding: 0 }}
//               >
//                 <DeleteFilled style={{ color: "red" }} />
//               </Button>
//             </Space>
//           </Form.Item>
//         );
//       default:
//         return null;
//     }
//   };
//   useEffect(() => {
//     const data = form.getFieldsValue();
//     onValuesChange({}, data);
//   }, [form.getFieldValue(getFieldName("upload"))]);
//   return (
//     <Col span={24} key={data?.id} className="thin-chat-scrollbar">
//       <Collapse
//         size="small"
//         onChange={handleCollapseChange}
//         style={{
//           cursor: "pointer",
//           backgroundColor: isActive ? "#d3f9d8" : "transparent",
//         }}
//         collapsible="header"
//         bordered={false}
//         expandIconPosition="end"
//         items={[
//           {
//             key: "1",
//             label: (
//               <Space>
//                 <RxDragHandleDots2 />
//                 {data.subTitle === "Footer" ? "Button" : data.subTitle}
//               </Space>
//             ),
//             children: (
//               <Card size="small">
//                 {currentConfig.length > 0 ? (
//                   currentConfig.map((field, i) => (
//                     <div key={i}>{renderField(field)}</div>
//                   ))
//                 ) : (
//                   <Typography.Text>No fields</Typography.Text>
//                 )}
//               </Card>
//             ),
//           },
//         ]}
//       />
//       <Modal
//         open={isModalVisible}
//         onCancel={handleModalCancel}
//         centered
//         width={650}
//         styles={{
//           body: {
//             padding: "20px",
//             borderRadius: "8px",
//             maxHeight: "300px",
//             overflow: "auto",
//           },
//         }}
//         style={{ zIndex: 10001 }}
//         footer={null}
//       >
//         <input type="file" id="fileInput" style={{ display: "none" }} />
//         {media?.length > 0 ? (
//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(3, 2fr)",
//               height: "100%",
//             }}
//           >
//             {media?.map((media, index) => (
//               <Card
//                 key={index}
//                 style={{
//                   border:
//                     selectedMedia?.index === index ? "1px solid blue" : "none",
//                   cursor: "pointer",
//                 }}
//                 onClick={() => {
//                   selectMedia(media?.link, index);
//                 }}
//               >
//                 <MediaComponent type={media?.type} source={media?.link} />
//               </Card>
//             ))}
//           </div>
//         ) : (
//           <Flex justify="center">
//             <EmptyPage />
//           </Flex>
//         )}
//       </Modal>
//     </Col>
//   );
// }
import React, { useEffect, useState } from "react";
import {
  Col,
  Form,
  Button,
  Card,
  Input,
  Select,
  Switch,
  Space,
  Typography,
  Collapse,
  Upload,
  message,
  InputNumber,
  Modal,
  Flex,
  Tooltip,
  Image,
  Badge,
  Divider,
} from "antd";
import {
  MinusCircleOutlined,
  PlusOutlined,
  DeleteFilled,
  InboxOutlined,
  DeleteOutlined,
  SettingOutlined,
  EyeOutlined,
  EditOutlined,
  DragOutlined,
} from "@ant-design/icons";
import { FaImage, FaRegImage } from "react-icons/fa";
import { RxDragHandleDots2 } from "react-icons/rx";
import { startgetFiles } from "../../../../actions/TemplateMedia/TemplateMedia";
import { useDispatch, useSelector } from "react-redux";
import EmptyPage from "../../../common/pages/Empty";
import MediaComponent from "../../Template/mediaComp";

const { Dragger } = Upload;
const { Option } = Select;
const { Text } = Typography;

export default function FormComp({
  data,
  index,
  onDelete,
  flowId,
  form,
  onValuesChange,
}) {
  const dispatch = useDispatch();
  const [activeCollapses, setActiveCollapses] = useState([]);
  const [hoveredCard, setHoveredCard] = useState(false);

  const handleCollapseChange = (activeKeys) => {
    setActiveCollapses(activeKeys);
  };

  const isActive = activeCollapses.includes("1");

  const getList = useSelector(
    (state) => {
      const list = state.TemplateMediaUploading?.getList;
      // Handle both array and object with data property
      if (Array.isArray(list)) return list;
      if (list?.data && Array.isArray(list.data)) return list.data;
      return [];
    }
  );

  const [media, setMedia] = useState([]);
  const [selectedMedia, setSelectedMedia] = useState({
    index: null,
    link: null,
  });
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
  };

  const selectMedia = (link, index) => {
    setSelectedMedia({ link, index });
    form.setFieldsValue({
      [getFieldName("upload")]: [{ url: link }],
    });
  };

  useEffect(() => {
    dispatch(startgetFiles());
  }, []);

  useEffect(() => {
    if (Array.isArray(getList)) {
      const data = getList.filter((item) => {
        return item?.type?.toUpperCase() === "IMAGE";
      });
      setMedia(data);
    }
  }, [getList]);

  const getFieldName = (name) => `${flowId}_${index}_${name}`;

  const fieldConfigs = {
    Media: {
      Image: [
        { name: getFieldName("upload"), label: "Image Upload", type: "upload" },
        {
          name: getFieldName("Height"),
          label: "Height",
          type: "InputNumber",
          defaultValue: 400,
        },
        {
          name: getFieldName("controls"),
          label: "",
          type: "controls",
          defaultValue: false,
        },
      ],
    },
    TextAnswer: {
      ShortAnswer: [
        {
          name: getFieldName("inputType"),
          label: "Input Type",
          type: "select",
          options: ["text", "password", "email", "number", "passcode", "phone"],
        },
        {
          name: getFieldName("label"),
          label: "Label",
          type: "input",
          maxLength: 20,
          required: true,
        },
        {
          name: getFieldName("instructions"),
          label: "Instructions",
          type: "input",
          maxLength: 80,
        },
        {
          name: getFieldName("controls"),
          label: "",
          type: "controls",
          defaultValue: false,
        },
      ],
      Paragraph: [
        {
          name: getFieldName("label"),
          label: "Label",
          type: "input",
          maxLength: 20,
          required: true,
        },
        {
          name: getFieldName("instructions"),
          label: "Instructions",
          type: "input",
          maxLength: 80,
        },
        {
          name: getFieldName("controls"),
          label: "",
          type: "controls",
          defaultValue: false,
        },
      ],
      DatePicker: [
        {
          name: getFieldName("label"),
          label: "Label",
          type: "input",
          maxLength: 20,
          required: true,
        },
        {
          name: getFieldName("instructions"),
          label: "Instructions",
          type: "input",
          maxLength: 80,
        },
        {
          name: getFieldName("controls"),
          label: "",
          type: "controls",
          defaultValue: false,
        },
      ],
      TextInput: [
        {
          name: getFieldName("label"),
          label: "Label",
          type: "input",
          maxLength: 20,
          required: true,
        },
        {
          name: getFieldName("inputType"),
          label: "Input Type",
          type: "select",
          options: ["text", "password", "email", "number", "passcode", "phone"],
          required: true,
        },
        {
          name: getFieldName("controls"),
          label: "",
          type: "controls",
          defaultValue: false,
        },
      ],
      TextArea: [
        {
          name: getFieldName("label"),
          label: "Label",
          type: "input",
          maxLength: 20,
          required: true,
        },
        {
          name: getFieldName("controls"),
          label: "",
          type: "controls",
          defaultValue: false,
        },
      ],
    },
    Text: {
      TextHeading: [
        {
          name: getFieldName("type"),
          label: "Text Type",
          type: "select",
          options: ["TextHeading", "TextSubheading", "TextBody", "TextCaption"],
        },
        {
          name: getFieldName("text"),
          label: "Content",
          type: "textarea",
          maxLength: 80,
          required: true,
        },
        {
          name: getFieldName("controls"),
          label: "",
          type: "controls",
          defaultValue: false,
        },
      ],
      TextSubheading: [
        {
          name: getFieldName("type"),
          label: "Text Type",
          type: "select",
          options: ["TextHeading", "TextSubheading", "TextBody", "TextCaption"],
        },
        {
          name: getFieldName("text"),
          label: "Content",
          type: "textarea",
          maxLength: 80,
          required: true,
        },
        {
          name: getFieldName("controls"),
          label: "",
          type: "controls",
          defaultValue: false,
        },
      ],
      TextBody: [
        {
          name: getFieldName("type"),
          label: "Text Type",
          type: "select",
          options: ["TextHeading", "TextSubheading", "TextBody", "TextCaption"],
        },
        {
          name: getFieldName("text"),
          label: "Content",
          type: "textarea",
          maxLength: 4096,
          required: true,
        },
        {
          name: getFieldName("controls"),
          label: "",
          type: "controls",
          defaultValue: false,
        },
      ],
      TextCaption: [
        {
          name: getFieldName("type"),
          label: "Text Type",
          type: "select",
          options: ["TextHeading", "TextSubheading", "TextBody", "TextCaption"],
        },
        {
          name: getFieldName("text"),
          label: "Content",
          type: "textarea",
          maxLength: 4096,
          required: true,
        },
        {
          name: getFieldName("controls"),
          label: "",
          type: "controls",
          defaultValue: false,
        },
      ],
    },
    Selection: {
      RadioButtonsGroup: [
        {
          name: getFieldName("label"),
          label: "Label",
          type: "textarea",
          maxLength: 30,
          required: true,
        },
        { name: getFieldName("options"), label: "Options", type: "list" },
        {
          name: getFieldName("controls"),
          label: "",
          type: "controls",
          defaultValue: false,
        },
      ],
      CheckboxGroup: [
        {
          name: getFieldName("label"),
          label: "Label",
          type: "textarea",
          maxLength: 30,
          required: true,
        },
        { name: getFieldName("options"), label: "Options", type: "list" },
        {
          name: getFieldName("controls"),
          label: "",
          type: "controls",
          defaultValue: false,
        },
      ],
      Dropdown: [
        {
          name: getFieldName("label"),
          label: "Label",
          type: "textarea",
          maxLength: 30,
          required: true,
        },
        { name: getFieldName("options"), label: "Options", type: "list" },
        {
          name: getFieldName("controls"),
          label: "",
          type: "controls",
          defaultValue: false,
        },
      ],
    },
    Footer: {
      Footer: [
        {
          name: getFieldName("label"),
          label: "Button Label",
          type: "input",
          maxLength: 30,
          required: true,
        },
      ],
    },
  };

  const currentConfig = fieldConfigs[data?.title]?.[data?.subTitle] || [];

  const getComponentIcon = (subTitle) => {
    const iconMap = {
      Image: <FaImage className="text-blue-500" />,
      ShortAnswer: <EditOutlined className="text-green-500" />,
      Paragraph: <EditOutlined className="text-green-600" />,
      DatePicker: <EditOutlined className="text-purple-500" />,
      TextInput: <EditOutlined className="text-teal-500" />,
      TextArea: <EditOutlined className="text-indigo-500" />,
      TextHeading: <EditOutlined className="text-orange-500" />,
      TextSubheading: <EditOutlined className="text-yellow-600" />,
      TextBody: <EditOutlined className="text-gray-600" />,
      TextCaption: <EditOutlined className="text-gray-500" />,
      RadioButtonsGroup: <SettingOutlined className="text-pink-500" />,
      CheckboxGroup: <SettingOutlined className="text-red-500" />,
      Dropdown: <SettingOutlined className="text-cyan-500" />,
      Footer: <SettingOutlined className="text-slate-600" />,
    };
    return iconMap[subTitle] || <SettingOutlined />;
  };

  const renderField = (field) => {
    const baseFieldName = field.name.split("_").pop();

    const handleDelete = () => {
      setSelectedMedia({ link: "", index: null });
      form.setFieldsValue({
        [getFieldName("upload")]: [{ url: "" }],
      });
    };

    switch (field.type) {
      case "select":
        return (
          <div className="mb-4">
            <Form.Item
              name={field.name}
              label={
                <Text strong className="text-gray-700">
                  {field.label}
                </Text>
              }
              rules={
                field.required
                  ? [{ required: true, message: "This field cannot be empty" }]
                  : []
              }
              initialValue={data.values?.[baseFieldName] || field.options?.[0]}
              className="mb-3"
            >
              <Select
                className="w-full"
                size="large"
                placeholder={`Select ${field.label.toLowerCase()}`}
              >
                {field.options.map((opt) => (
                  <Option key={opt} value={opt}>
                    <Text className="capitalize">{opt}</Text>
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </div>
        );

      case "input":
        return (
          <div className="mb-4">
            <Form.Item
              name={field.name}
              label={
                <Text strong className="text-gray-700">
                  {field.label}
                </Text>
              }
              rules={
                field.required
                  ? [{ required: true, message: "This field cannot be empty" }]
                  : []
              }
              initialValue={data.values?.[baseFieldName] || ""}
              className="mb-3"
            >
              <Input
                showCount
                maxLength={field.maxLength}
                size="large"
                placeholder={`Enter ${field.label.toLowerCase()}`}
                className="rounded-lg border-gray-300 focus:border-blue-500 focus:shadow-lg transition-all duration-200"
              />
            </Form.Item>
          </div>
        );

      case "textarea":
        return (
          <div className="mb-4">
            <Form.Item
              name={field.name}
              label={
                <Text strong className="text-gray-700">
                  {field.label}
                </Text>
              }
              rules={
                field.required
                  ? [{ required: true, message: "This field cannot be empty" }]
                  : []
              }
              initialValue={data.values?.[baseFieldName] || ""}
              className="mb-3"
            >
              <Input.TextArea
                showCount
                maxLength={field.maxLength}
                rows={4}
                placeholder={`Enter ${field.label.toLowerCase()}`}
                className="rounded-lg border-gray-300 focus:border-blue-500 focus:shadow-lg transition-all duration-200"
              />
            </Form.Item>
          </div>
        );

      case "list":
        return (
          <div className="mb-4">
            <Form.List
              name={field.name}
              initialValue={data.values?.[baseFieldName] || ["", ""]}
              rules={[
                {
                  validator: (_, value) =>
                    value && value.length >= 2
                      ? Promise.resolve()
                      : Promise.reject(
                          new Error("At least 2 options required")
                        ),
                },
              ]}
            >
              {(fields, { add, remove }) => (
                <div className="space-y-3">
                  {fields.map((fieldItem, idx) => (
                    <Form.Item
                      label={
                        idx === 0 ? (
                          <Text strong className="text-gray-700">
                            Options
                          </Text>
                        ) : (
                          ""
                        )
                      }
                      required={false}
                      key={fieldItem.key}
                      className="mb-2"
                    >
                      <div className="flex items-center gap-2">
                        <Form.Item
                          {...fieldItem}
                          validateTrigger={["onChange", "onBlur"]}
                          rules={[
                            {
                              required: true,
                              whitespace: true,
                              message:
                                "Please input option or delete this field",
                            },
                          ]}
                          noStyle
                        >
                          <Input
                            placeholder={
                              idx > 1 ? "Option" : `Option ${idx + 1}`
                            }
                            size="large"
                            className="flex-1 rounded-lg border-gray-300 focus:border-blue-500 transition-all duration-200"
                          />
                        </Form.Item>
                        {idx > 1 && (
                          <Button
                            type="text"
                            danger
                            onClick={() => remove(fieldItem.name)}
                            icon={<MinusCircleOutlined />}
                            className="flex-shrink-0 hover:bg-red-50 rounded-lg transition-colors duration-200"
                          />
                        )}
                      </div>
                    </Form.Item>
                  ))}
                  <Form.Item>
                    <Button
                      type="dashed"
                      onClick={() => add()}
                      icon={<PlusOutlined />}
                      className="w-full h-10 rounded-lg border-dashed border-blue-300 text-blue-600 hover:border-blue-500 hover:text-blue-700 transition-all duration-200"
                    >
                      Add option
                    </Button>
                  </Form.Item>
                </div>
              )}
            </Form.List>
          </div>
        );

      case "InputNumber":
        return (
          <div className="mb-4">
            <Form.Item
              name={field.name}
              label={
                <Text strong className="text-gray-700">
                  {field.label}
                </Text>
              }
              rules={
                field.required
                  ? [{ required: true, message: "This field cannot be empty" }]
                  : []
              }
              initialValue={data.values?.[baseFieldName] || field.defaultValue}
              className="mb-3"
            >
              <InputNumber
                defaultValue={field.defaultValue}
                size="large"
                className="w-full rounded-lg border-gray-300 focus:border-blue-500 transition-all duration-200"
                min={0}
                max={1000}
                placeholder="Enter height in pixels"
              />
            </Form.Item>
          </div>
        );

      case "upload":
        return (
          <div className="mb-4">
            <Form.Item
              name={field.name}
              label={
                <Text strong className="text-gray-700">
                  {field.label}
                </Text>
              }
              rules={
                field.required
                  ? [{ required: true, message: "Please select an image" }]
                  : []
              }
              initialValue={data.values?.[baseFieldName] || []}
              className="mb-3"
            >
              <div className="flex justify-center items-center w-full">
                {selectedMedia.link ? (
                  <div className="relative group">
                    <div className="relative overflow-hidden rounded-xl border-2 border-gray-200 hover:border-blue-400 transition-all duration-300">
                      <Image
                        src={selectedMedia.link}
                        alt="Selected media"
                        className="max-h-32 object-cover"
                        preview={{
                          visible: previewOpen,
                          onVisibleChange: setPreviewOpen,
                        }}
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2">
                          <Button
                            type="primary"
                            ghost
                            icon={<EyeOutlined />}
                            onClick={() => setPreviewOpen(true)}
                            className="border-white text-white hover:bg-white hover:text-blue-600"
                          />
                          <Button
                            type="primary"
                            danger
                            ghost
                            icon={<DeleteOutlined />}
                            onClick={handleDelete}
                            className="border-white text-white hover:bg-white hover:text-red-600"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Tooltip title="Select Image from Media Library">
                    <div
                      onClick={showModal}
                      className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition-all duration-300 group"
                    >
                      <FaRegImage
                        size={32}
                        className="text-gray-400 group-hover:text-blue-500 transition-colors duration-300 mb-2"
                      />
                      <Text className="text-gray-500 text-center group-hover:text-blue-600 transition-colors duration-300">
                        Choose an image from your media library
                      </Text>
                    </div>
                  </Tooltip>
                )}
              </div>
            </Form.Item>
          </div>
        );

      case "controls":
        return (
          <div className="flex justify-between items-center pt-4 border-t border-gray-100">
            <div className="flex items-center gap-3">
              <Text className="text-gray-600 font-medium">Required Field</Text>
              <Form.Item
                name={getFieldName("required")}
                valuePropName="checked"
                initialValue={data.values?.required || field.defaultValue}
                noStyle
              >
                <Switch size="small" className="bg-gray-300" />
              </Form.Item>
            </div>
            <Button
              type="text"
              danger
              onClick={() => {
                if (data.subTitle === "Footer") {
                  message.error("Footer cannot be deleted.");
                  return;
                }
                onDelete(index);
              }}
              icon={<DeleteFilled />}
              className="hover:bg-red-50 rounded-lg transition-colors duration-200"
            >
              Delete
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  // REMOVED: This useEffect was causing infinite loop
  // The form's onValuesChange is already handled by the parent Form component
  // useEffect(() => {
  //   const data = form.getFieldsValue();
  //   onValuesChange({}, data);
  // }, [form.getFieldValue(getFieldName("upload"))]);

  return (
    <Col span={24} key={data?.id} className="mb-4">
      <div
        className={`transition-all duration-300 rounded-xl ${
          isActive
            ? "shadow-lg ring-2 ring-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50"
            : "shadow-sm hover:shadow-md bg-gray-200"
        }`}
        onMouseEnter={() => setHoveredCard(true)}
        onMouseLeave={() => setHoveredCard(false)}
      >
        <Collapse
          size="large"
          onChange={handleCollapseChange}
          className="border-0 bg-transparent"
          collapsible="header"
          bordered={false}
          expandIconPosition="end"
          items={[
            {
              key: "1",
              label: (
                <div className="flex items-center gap-3 py-2">
                  <div
                    className={`p-2 rounded-lg bg-gray-100 transition-all duration-300 ${
                      hoveredCard ? "bg-blue-100" : ""
                    }`}
                  >
                    {getComponentIcon(data.subTitle)}
                  </div>
                  <div className="flex-1">
                    <Text
                      className={`font-semibold text-lg transition-colors duration-300 ${
                        isActive ? "text-blue-700" : "text-gray-800"
                      }`}
                    >
                      {data.subTitle === "Footer" ? "Button" : data.subTitle}
                    </Text>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge
                        count={data.title}
                        className="text-xs"
                        style={{
                          backgroundColor: isActive ? "#3b82f6" : "#6b7280",
                          color: "white",
                        }}
                      />
                      {currentConfig.some((field) => field.required) && (
                        <Badge
                          count="Required"
                          className="text-xs"
                          style={{ backgroundColor: "#ef4444" }}
                        />
                      )}
                    </div>
                  </div>
                  <div
                    className={`transition-all duration-300 ${
                      hoveredCard ? "text-blue-500" : "text-gray-400"
                    }`}
                  >
                    <DragOutlined className="text-lg" />
                  </div>
                </div>
              ),
              children: (
                <div className="px-6 pb-6">
                  <Divider className="my-4" />
                  <div className="space-y-4">
                    {currentConfig.length > 0 ? (
                      currentConfig.map((field, i) => (
                        <div key={i} className="transition-all duration-200">
                          {renderField(field)}
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8">
                        <Text type="secondary" className="text-base">
                          No configuration fields available
                        </Text>
                      </div>
                    )}
                  </div>
                </div>
              ),
            },
          ]}
        />
      </div>

      {/* Enhanced Media Selection Modal */}
      <Modal
        open={isModalVisible}
        onCancel={handleModalCancel}
        centered
        width={750}
        title={
          <div className="flex items-center gap-3 pb-2">
            <FaImage className="text-blue-500" />
            <Text className="text-xl font-semibold text-gray-800">
              Select Image from Media Library
            </Text>
          </div>
        }
        footer={null}
        className="rounded-xl"
        styles={{
          body: {
            padding: "24px",
            borderRadius: "12px",
            maxHeight: "500px",
            overflow: "auto",
          },
        }}
      >
        {media?.length > 0 ? (
          <div className="grid grid-cols-3 gap-4 h-full">
            {media?.map((mediaItem, index) => (
              <div
                key={index}
                className={`relative group cursor-pointer transition-all duration-300 rounded-xl overflow-hidden ${
                  selectedMedia?.index === index
                    ? "ring-4 ring-blue-400 shadow-lg scale-105"
                    : "hover:shadow-md hover:scale-102"
                }`}
                onClick={() => selectMedia(mediaItem?.link, index)}
              >
                <div className="relative overflow-hidden rounded-xl bg-gray-50 aspect-square">
                  <MediaComponent
                    type={mediaItem?.type}
                    source={mediaItem?.link}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                    {selectedMedia?.index === index && (
                      <div className="absolute top-2 right-2">
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex justify-center items-center py-12">
            <EmptyPage />
          </div>
        )}
      </Modal>
    </Col>
  );
}
