import React, { useState, useEffect, useRef } from "react";
import {
  Form,
  Input,
  Button,
  Space,
  Divider,
  Typography,
  Switch,
  Select,
  InputNumber,
} from "antd";
import {
  DeleteOutlined,
  PlusOutlined,
  MinusCircleOutlined,
  BoldOutlined,
  ItalicOutlined,
  CodeOutlined,
} from "@ant-design/icons";
import Picker from "@emoji-mart/react";
import data from "@emoji-mart/data";
import { GrDocumentUpdate } from "react-icons/gr";
import {
  FileTextOutlined,
  UploadOutlined,
  FormOutlined,
  UserOutlined,
  MessageOutlined,
  FileImageOutlined,
  AudioOutlined,
  VideoCameraOutlined,
  SmileOutlined,
  BarsOutlined,
  AppstoreOutlined,
} from "@ant-design/icons";
import { use } from "react";
const { Title } = Typography;
const { Option, OptGroup } = Select;
const variables = [
  { label: "{{name}}", value: "{{name}}" },
  { label: "{{date}}", value: "{{date}}" },
];

const nodes = {
  "DISPLAY INFO": [
    {
      key: "messageNode",
      title: "Send Message",
      icon: <MessageOutlined />,
      color: "#ff7f50",
    },
    {
      key: "conditionNode",
      title: "Condition Node",
      icon: <MessageOutlined />,
      color: "#ff7f50",
    },
    {
      key: "questionNode",
      title: "Question Node",
      icon: <MessageOutlined />,
      color: "#ff7f50",
    },
    {
      key: "sendCarouselNode",
      title: "Send Carousel",
      icon: <AppstoreOutlined />,
      color: "#ff7f50",
    },
    {
      key: "imageNode",
      title: "Send Image",
      icon: <FileImageOutlined />,
      color: "#ff7f50",
    },
    {
      key: "documentNode",
      title: "Send Document",
      icon: <FileTextOutlined />,
      color: "#ff7f50",
    },
    {
      key: "audioNode",
      title: "Send Audio",
      icon: <AudioOutlined />,
      color: "#ff7f50",
    },
    {
      key: "videoNode",
      title: "Send Video",
      icon: <VideoCameraOutlined />,
      color: "#ff7f50",
    },
  ],
  "DATA INPUT": [
    {
      key: "feedbackNode",
      title: "Feedback",
      icon: <SmileOutlined />,
      color: "#20b2aa",
    },
    {
      key: "uploadFileNode",
      title: "Upload File",
      icon: <UploadOutlined />,
      color: "#20b2aa",
    },
    {
      key: "formNode",
      title: "Form",
      icon: <FormOutlined />,
      color: "#20b2aa",
    },
    {
      key: "identityNode",
      title: "Identity",
      icon: <UserOutlined />,
      color: "#20b2aa",
    },
    {
      key: "sliderNode",
      title: "Slider",
      icon: <UserOutlined />,
      color: "#20b2aa",
    },
  ],
  "PROCESS AND FLOW": [
    {
      key: "buttonNode",
      title: "Button",
      icon: <UserOutlined />,
      color: "#20b2aa",
    },
  ],
  INTEGRATIONS: [],
};
const NodeEditor = ({ nodedetails, onUpdate, onDelete }) => {
  console.log(nodedetails, "nodeeeeeeeeeeeee");
  const [node, setNode] = useState(nodedetails);
  const [form] = Form.useForm();
  const [formSelect] = Form.useForm();
  const editorRef = useRef(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  useEffect(() => {
    if (nodedetails) {
      setNode(nodedetails);
    }
  }, [nodedetails]);
  useEffect(() => {}, []);

  useEffect(() => {
    if (node) {
      formSelect.setFieldsValue({
        nodeType: node.type,
      });
    }
    if (node) {
      form.setFieldsValue({
        label: node.data.label,
        content: node.data.content,
        options: node.data.options || [],
        audioUrl: node.data.audioUrl,
        videoUrl: node.data.videoUrl,
        documentUrl: node.data.documentUrl,
        imageUrl: node.data.imageUrl,
        altText: node.data.altText,
        errorMessage: node.data.errorMessage,
        enableDownload: node.data.enableDownload || false,
        inputType: node.data.inputType || "text",
        validationRegex: node.data.validationRegex,
        buttons: node.data.buttons || [],
        ratingScale: node.data.ratingScale || 5,
        carouselItems: node.data.carouselItems || [],
        buttonText: node.data.buttonText,
        allowedFileTypes: node.data.allowedFileTypes || [],
        maxFileSize: node.data.maxFileSize,
        dataFields: node.data.dataFields || [],
        minValue: node.data.minValue || 0,
        maxValue: node.data.maxValue || 100,
        step: node.data.step || 1,
        identityType: node.data.identityType,
        formFields: node.data.formFields || [],
        optionsType: node.data.optionsType,
        Oplabel: node.data.Oplabel || "",
      });
      setOptionsType(node.data.optionsType || false);
      if (node.type === "messageNode" && editorRef.current) {
        editorRef.current.innerHTML = node.data.content || "";
      }
    }
  }, [node, form]);
  const exec = (command) => {
    document.execCommand(command, false, null);
  };

  const insertAtCursor = (text) => {
    if (!editorRef.current) return;
    editorRef.current.focus();
    setTimeout(() => {
      const selection = window.getSelection();
      if (!selection.rangeCount) return;
      const range = selection.getRangeAt(0);
      range.deleteContents();
      range.insertNode(document.createTextNode(text));
      selection.collapseToEnd();
    }, 0);
  };

  const onEmojiSelect = (emoji) => {
    if (editorRef.current) {
      editorRef.current.focus();
      insertAtCursor(emoji.native);
    }
    setShowEmojiPicker(false);
  };

  const handleSubmit = (values) => {
    const content =
      node.type === "messageNode"
        ? editorRef.current?.innerHTML
        : values.content;
    console.log(values, "values");
    onUpdate({
      ...values,
      ...(values.optionsType === false && {
        Oplabel: "",
        options: [],
      }),
      content,
      nodeType: formSelect.getFieldValue("nodeType"),
    });
  };
  const [optionsType, setOptionsType] = useState(
    node?.data?.optionsType ?? false
  );

  return (
    <>
      <Form form={formSelect} layout="vertical">
        <Form.Item
          name="nodeType"
          label="Select Node Type"
          rules={[{ required: true }]}
        >
          <Select
            placeholder="Choose a node"
            defaultValue={node?.type}
            onChange={(value) => {
              setNode((prevNode) => ({
                ...prevNode,
                type: value,
              }));
            }}
          >
            {Object.entries(nodes).map(([group, items]) => {
              if (items.length === 0) return null;
              return (
                <OptGroup key={group} label={group}>
                  {items.map((item) => (
                    <Option key={item.key} value={item.key}>
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          color: item.color,
                        }}
                      >
                        {item.icon}
                        {item.title}
                      </span>
                    </Option>
                  ))}
                </OptGroup>
              );
            })}
          </Select>
        </Form.Item>
      </Form>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{
          label: node?.data.label || "",
          content: node?.data.content || "",
          options: node?.data.options || [],
          audioUrl: node?.data.audioUrl || "",
          videoUrl: node?.data.videoUrl || "",
          documentUrl: node?.data.documentUrl || "",
          imageUrl: node?.data.imageUrl || "",
          altText: node?.data.altText || "",
          errorMessage: node?.data.errorMessage || "",
          enableDownload: node?.data.enableDownload || false,
          inputType: node?.data.inputType || "text",
          validationRegex: node?.data.validationRegex || "",
          buttons: node?.data.buttons || [],
          ratingScale: node?.data.ratingScale || 5,
          carouselItems: node?.data.carouselItems || [],
          buttonText: node?.data.buttonText || "",
          allowedFileTypes: node?.data.allowedFileTypes || [],
          maxFileSize: node?.data.maxFileSize || 5,
          dataFields: node?.data.dataFields || [],
          minValue: node?.data.minValue || 0,
          maxValue: node?.data.maxValue || 100,
          step: node?.data.step || 1,
          identityType: node?.data.identityType || "",
          formFields: node?.data.formFields || [],
          optionsType: node.data.optionsType,
          Options: node.data.optionsType ? node.data.options || [] : [],
          optionsLabel: node.data.Oplabel || "",
        }}
      >
        <Form.Item
          label={<span>📛 Node Label</span>}
          name="label"
          rules={[{ required: true, message: "Please enter a label" }]}
        >
          <Input
            placeholder="Enter node label"
            className="rounded-md border-gray-300"
          />
        </Form.Item>
        {node.type === "messageNode" && (
          <>
            <Divider orientation="left" className="text-gray-600">
              ✍️ Message Editor
            </Divider>
            <div
              ref={editorRef}
              contentEditable
              className="border border-gray-300 rounded-lg p-3 min-h-[120px] whitespace-pre-wrap mb-4 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex flex-wrap gap-2 mb-4">
              <Button
                icon={<BoldOutlined />}
                onClick={() => exec("bold")}
                className="bg-black text-white hover:bg-blue-600 rounded-md border-none"
              />
              <Button
                icon={<ItalicOutlined />}
                onClick={() => exec("italic")}
                className="bg-black text-white hover:bg-blue-600 rounded-md border-none"
              />
              <Button
                icon={<SmileOutlined />}
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className="bg-orange-500 text-white hover:bg-orange-600 rounded-md border-none"
              />
              {variables.map((v) => (
                <Button
                  key={v.value}
                  icon={<CodeOutlined />}
                  onClick={() => insertAtCursor(v.value)}
                  className="bg-cyan-800 text-white hover:bg-gray-200 rounded-md border border-gray-300"
                >
                  {v.label}
                </Button>
              ))}
            </div>
            {showEmojiPicker && (
              <div className="absolute z-10">
                <Picker data={data} onEmojiSelect={onEmojiSelect} />
              </div>
            )}
          </>
        )}

        {node.type === "questionNode" && (
          <>
            <Form.Item
              label={<span>📝 Question Content</span>}
              name="content"
              rules={[
                { required: true, message: "Please enter question content" },
              ]}
            >
              <Input.TextArea
                rows={4}
                placeholder="Enter question text"
                className="rounded-md border-gray-300"
              />
            </Form.Item>
            {/* <Form.Item
              label="Input Type"
              name="inputType"
              rules={[{ required: true, message: "Please select input type" }]}
            >
              <Select
                placeholder="Select input type"
                className="rounded-md"
                options={[
                  { value: "text", label: "Text" },
                  { value: "number", label: "Number" },
                  { value: "email", label: "Email" },
                  { value: "phone", label: "Phone" },
                ]}
              />
            </Form.Item>
            <Form.Item label="Validation Regex" name="validationRegex">
              <Input placeholder="Enter regex (e.g., ^\d+$ for numbers)" />
            </Form.Item>
            <Form.Item label="Error Message" name="errorMessage">
              <Input placeholder="Invalid input" />
            </Form.Item> */}
          </>
        )}

        {node.type === "buttonNode" && (
          <>
            <Form.Item
              label={<span>📝 Content</span>}
              name="content"
              rules={[{ required: true, message: "Please enter content" }]}
            >
              <Input.TextArea
                rows={4}
                placeholder="Enter content description"
                className="rounded-md border-gray-300"
              />
            </Form.Item>
          </>
        )}

        {node.type === "audioNode" && (
          <>
            <Form.Item
              label="Audio URL"
              name="audioUrl"
              rules={[{ required: true, message: "Please enter an audio URL" }]}
            >
              <Input placeholder="https://example.com/audio.mp3" />
            </Form.Item>
            <Form.Item label="Alt Text" name="altText">
              <Input placeholder="Audio description" />
            </Form.Item>
            <Form.Item label="Default Error Message" name="errorMessage">
              <Input placeholder="Media Not Supported" />
            </Form.Item>
            <Form.Item
              label="Enable Download"
              name="enableDownload"
              valuePropName="checked"
            >
              <Switch />
            </Form.Item>
          </>
        )}

        {node.type === "videoNode" && (
          <>
            <Form.Item
              label="Video URL"
              name="videoUrl"
              rules={[{ required: true, message: "Please enter a video URL" }]}
            >
              <Input placeholder="https://example.com/video.mp4" />
            </Form.Item>
            <Form.Item label="Alt Text" name="altText">
              <Input placeholder="Video description" />
            </Form.Item>
            <Form.Item label="Default Error Message" name="errorMessage">
              <Input placeholder="Media Not Supported" />
            </Form.Item>
            <Form.Item
              label="Enable Download"
              name="enableDownload"
              valuePropName="checked"
            >
              <Switch />
            </Form.Item>
          </>
        )}

        {node.type === "documentNode" && (
          <>
            <Form.Item
              label="Document URL"
              name="documentUrl"
              rules={[
                { required: true, message: "Please enter a document URL" },
              ]}
            >
              <Input placeholder="https://example.com/document.pdf" />
            </Form.Item>
            <Form.Item label="Alt Text" name="altText">
              <Input placeholder="Document description" />
            </Form.Item>
          </>
        )}

        {node.type === "imageNode" && (
          <>
            <Form.Item
              label="Image URL"
              name="imageUrl"
              rules={[{ required: true, message: "Please enter an image URL" }]}
            >
              <Input placeholder="https://example.com/image.jpg" />
            </Form.Item>
            <Form.Item label="Alt Text" name="altText">
              <Input placeholder="Image description" />
            </Form.Item>
          </>
        )}

        {node.type === "feedbackNode" && (
          <>
            <Form.Item
              label={<span>📝 Feedback Prompt</span>}
              name="content"
              rules={[
                { required: true, message: "Please enter feedback prompt" },
              ]}
            >
              <Input.TextArea
                rows={4}
                placeholder="Enter feedback prompt"
                className="rounded-md border-gray-300"
              />
            </Form.Item>
            <Form.Item
              label="Rating Scale"
              name="ratingScale"
              rules={[
                { required: true, message: "Please select rating scale" },
              ]}
            >
              <Select
                placeholder="Select rating scale"
                className="rounded-md"
                options={[
                  { value: 5, label: "1-5" },
                  { value: 10, label: "1-10" },
                ]}
              />
            </Form.Item>
            <Form.Item label="Error Message" name="errorMessage">
              <Input placeholder="Invalid feedback" />
            </Form.Item>
          </>
        )}

        {node.type === "sendCarouselNode" && (
          <>
            <Divider orientation="left" className="text-gray-600">
              🖼️ Carousel Items
            </Divider>
            <Form.List name="carouselItems">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Space
                      key={key}
                      className="flex mb-2 items-center"
                      align="baseline"
                    >
                      <Form.Item
                        {...restField}
                        name={[name, "title"]}
                        rules={[
                          {
                            required: true,
                            message: "Please enter item title",
                          },
                        ]}
                      >
                        <Input
                          placeholder="Item title"
                          className="rounded-md border-gray-300"
                        />
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, "imageUrl"]}
                        rules={[
                          {
                            required: true,
                            message: "Please enter image URL",
                          },
                        ]}
                      >
                        <Input
                          placeholder="Image URL"
                          className="rounded-md border-gray-300"
                        />
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, "buttonText"]}
                        rules={[
                          {
                            required: true,
                            message: "Please enter button text",
                          },
                        ]}
                      >
                        <Input
                          placeholder="Button text"
                          className="rounded-md border-gray-300"
                        />
                      </Form.Item>
                      <MinusCircleOutlined
                        onClick={() => remove(name)}
                        className="text-red-500 hover:text-red-600"
                      />
                    </Space>
                  ))}
                  <Form.Item>
                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<PlusOutlined />}
                      className="border-gray-300 text-gray-600 hover:bg-gray-100 rounded-md"
                    >
                      Add Carousel Item
                    </Button>
                  </Form.Item>
                </>
              )}
            </Form.List>
            <Form.Item
              label={<span>📝 Content</span>}
              name="content"
              rules={[{ required: true, message: "Please enter content" }]}
            >
              <Input.TextArea
                rows={4}
                placeholder="Enter carousel description"
                className="rounded-md border-gray-300"
              />
            </Form.Item>
          </>
        )}

        {node.type === "uploadFileNode" && (
          <>
            <Form.Item
              label={<span>📝 Upload Prompt</span>}
              name="content"
              rules={[
                { required: true, message: "Please enter upload prompt" },
              ]}
            >
              <Input.TextArea
                rows={4}
                placeholder="Enter file upload prompt"
                className="rounded-md border-gray-300"
              />
            </Form.Item>
            <Form.Item
              label="Allowed File Types"
              name="allowedFileTypes"
              rules={[
                { required: true, message: "Please select allowed file types" },
              ]}
            >
              <Select
                mode="multiple"
                placeholder="Select file types"
                className="rounded-md"
                options={[
                  { value: "pdf", label: "PDF" },
                  { value: "jpg", label: "JPG" },
                  { value: "png", label: "PNG" },
                  { value: "doc", label: "DOC" },
                ]}
              />
            </Form.Item>
            <Form.Item
              label="Max File Size (MB)"
              name="maxFileSize"
              rules={[
                { required: true, message: "Please enter max file size" },
              ]}
            >
              <InputNumber
                min={1}
                max={100}
                placeholder="5"
                className="rounded-md w-full"
              />
            </Form.Item>
            <Form.Item label="Error Message" name="errorMessage">
              <Input placeholder="Invalid file type or size" />
            </Form.Item>
          </>
        )}

        {node.type === "userDataNode" && (
          <>
            <Divider orientation="left" className="text-gray-600">
              👤 Data Fields
            </Divider>
            <Form.List name="dataFields">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Space
                      key={key}
                      className="flex mb-2 items-center"
                      align="baseline"
                    >
                      <Form.Item
                        {...restField}
                        name={[name, "fieldName"]}
                        rules={[
                          {
                            required: true,
                            message: "Please enter field name",
                          },
                        ]}
                      >
                        <Input
                          placeholder="Field name (e.g., Email)"
                          className="rounded-md border-gray-300"
                        />
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, "fieldType"]}
                        rules={[
                          {
                            required: true,
                            message: "Please select field type",
                          },
                        ]}
                      >
                        <Select
                          placeholder="Field type"
                          className="rounded-md"
                          options={[
                            { value: "text", label: "Text" },
                            { value: "email", label: "Email" },
                            { value: "phone", label: "Phone" },
                            { value: "number", label: "Number" },
                          ]}
                        />
                      </Form.Item>
                      <MinusCircleOutlined
                        onClick={() => remove(name)}
                        className="text-red-500 hover:text-red-600"
                      />
                    </Space>
                  ))}
                  <Form.Item>
                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<PlusOutlined />}
                      className="border-gray-300 text-gray-600 hover:bg-gray-100 rounded-md"
                    >
                      Add Data Field
                    </Button>
                  </Form.Item>
                </>
              )}
            </Form.List>
            <Form.Item
              label={<span>📝 Content</span>}
              name="content"
              rules={[{ required: true, message: "Please enter content" }]}
            >
              <Input.TextArea
                rows={4}
                placeholder="Enter data collection prompt"
                className="rounded-md border-gray-300"
              />
            </Form.Item>
          </>
        )}

        {node.type === "sliderNode" && (
          <>
            <Form.Item
              label={<span>📝 Slider Prompt</span>}
              name="content"
              rules={[
                { required: true, message: "Please enter slider prompt" },
              ]}
            >
              <Input.TextArea
                rows={4}
                placeholder="Enter slider prompt"
                className="rounded-md border-gray-300"
              />
            </Form.Item>
            <Form.Item
              label="Minimum Value"
              name="minValue"
              rules={[
                { required: true, message: "Please enter minimum value" },
              ]}
            >
              <InputNumber
                min={0}
                placeholder="0"
                className="rounded-md w-full"
              />
            </Form.Item>
            <Form.Item
              label="Maximum Value"
              name="maxValue"
              rules={[
                { required: true, message: "Please enter maximum value" },
              ]}
            >
              <InputNumber
                min={1}
                placeholder="100"
                className="rounded-md w-full"
              />
            </Form.Item>
            <Form.Item
              label="Step"
              name="step"
              rules={[{ required: true, message: "Please enter step value" }]}
            >
              <InputNumber
                min={1}
                placeholder="1"
                className="rounded-md w-full"
              />
            </Form.Item>
            <Form.Item label="Error Message" name="errorMessage">
              <Input placeholder="Invalid selection" />
            </Form.Item>
          </>
        )}

        {node.type === "identityNode" && (
          <>
            <Form.Item
              label={<span>📝 Identity Prompt</span>}
              name="content"
              rules={[
                { required: true, message: "Please enter identity prompt" },
              ]}
            >
              <Input.TextArea
                rows={4}
                placeholder="Enter identity verification prompt"
                className="rounded-md border-gray-300"
              />
            </Form.Item>
            <Form.Item
              label="Identity Type"
              name="identityType"
              rules={[
                { required: true, message: "Please select identity type" },
              ]}
            >
              <Select
                placeholder="Select identity type"
                className="rounded-md"
                options={[
                  { value: "email", label: "Email Verification" },
                  { value: "phone", label: "Phone Verification" },
                  { value: "id_card", label: "ID Card" },
                ]}
              />
            </Form.Item>
            <Form.Item label="Error Message" name="errorMessage">
              <Input placeholder="Verification failed" />
            </Form.Item>
          </>
        )}

        {node.type === "formNode" && (
          <>
            <Divider orientation="left" className="text-gray-600">
              📋 Form Fields
            </Divider>
            <Form.List name="formFields">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Space
                      key={key}
                      className="flex mb-2 items-center"
                      align="baseline"
                    >
                      <Form.Item
                        {...restField}
                        name={[name, "fieldName"]}
                        rules={[
                          {
                            required: true,
                            message: "Please enter field name",
                          },
                        ]}
                      >
                        <Input
                          placeholder="Field name (e.g., Name)"
                          className="rounded-md border-gray-300"
                        />
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, "fieldType"]}
                        rules={[
                          {
                            required: true,
                            message: "Please select field type",
                          },
                        ]}
                      >
                        <Select
                          placeholder="Field type"
                          className="rounded-md"
                          options={[
                            { value: "text", label: "Text" },
                            { value: "email", label: "Email" },
                            { value: "phone", label: "Phone" },
                            { value: "number", label: "Number" },
                            { value: "select", label: "Select" },
                          ]}
                        />
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, "isRequired"]}
                        valuePropName="checked"
                      >
                        <Switch
                          checkedChildren="Required"
                          unCheckedChildren="Optional"
                        />
                      </Form.Item>
                      <MinusCircleOutlined
                        onClick={() => remove(name)}
                        className="text-red-500 hover:text-red-600"
                      />
                    </Space>
                  ))}
                  <Form.Item>
                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<PlusOutlined />}
                      className="border-gray-300 text-gray-600 hover:bg-gray-100 rounded-md"
                    >
                      Add Form Field
                    </Button>
                  </Form.Item>
                </>
              )}
            </Form.List>
            <Form.Item
              label={<span>📝 Form Description</span>}
              name="content"
              rules={[
                { required: true, message: "Please enter form description" },
              ]}
            >
              <Input.TextArea
                rows={4}
                placeholder="Enter form description"
                className="rounded-md border-gray-300"
              />
            </Form.Item>
          </>
        )}

        {(node.type === "conditionNode" ||
          node.type === "audioNode" ||
          node.type === "documentNode" ||
          node.type === "imageNode" ||
          node.type === "startButtonNode" ||
          node.type === "userDataNode" ||
          node.type === "sliderNode" ||
          node.type === "formNode") &&
          node.type !== "messageNode" && (
            <Form.Item
              label={<span>📝 Content</span>}
              name="content"
              rules={[{ required: true, message: "Please enter content" }]}
            >
              <Input.TextArea
                rows={4}
                placeholder="Enter content description"
                className="rounded-md border-gray-300"
              />
            </Form.Item>
          )}
        <Form.Item
          label={"Options"}
          name={"optionsType"}
          valuePropName="checked"
        >
          <Switch
            onChange={(value) => {
              setOptionsType(value);
              if (!value) {
                form.setFieldsValue({ options: [] }); // Explicitly clear options
              }
            }}
            checkedChildren="Required"
            unCheckedChildren="Optional"
          />
        </Form.Item>
        {optionsType === true && (
          <>
            <Form.Item
              label={<span>📝 Options Label</span>}
              name="Oplabel"
              rules={[{ required: true, message: "Please enter Label" }]}
            >
              <Input
                placeholder="Enter Label for options"
                className="rounded-md border-gray-300"
              />
            </Form.Item>
            <Divider orientation="left" className="text-gray-600">
              🔘 Options
            </Divider>

            <Form.List name="options">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Space
                      key={key}
                      className="flex mb-2 items-center"
                      align="baseline"
                    >
                      <Form.Item
                        {...restField}
                        name={name}
                        rules={[
                          {
                            required: true,
                            message: "Please enter button text",
                          },
                        ]}
                      >
                        <Input
                          placeholder="Option text"
                          className="rounded-md border-gray-300"
                        />
                      </Form.Item>
                      <MinusCircleOutlined
                        onClick={() => remove(name)}
                        className="text-red-500 hover:text-red-600"
                      />
                    </Space>
                  ))}

                  {fields.length < 3 && (
                    <Form.Item>
                      <Button
                        type="dashed"
                        onClick={() => add()}
                        block
                        icon={<PlusOutlined />}
                        className="border-gray-300 text-gray-600 hover:bg-gray-100 rounded-md"
                      >
                        Add Button
                      </Button>
                    </Form.Item>
                  )}
                </>
              )}
            </Form.List>
          </>
        )}
        <div className="border-t border-gray-200 p-2 flex justify-end items-center gap-2">
          <Button
            icon={<DeleteOutlined />}
            onClick={onDelete}
            className="bg-red-700 text-white hover:bg-red-600 rounded-md border-none px-2 transition-transform duration-200 ease-in-out transform hover:scale-105 active:scale-95 hover:shadow-md"
          >
            Delete
          </Button>
          <Button
            htmlType="submit"
            onClick={() => form.submit()}
            icon={<GrDocumentUpdate />}
            className="bg-orange-700 text-white hover:bg-blue-700 rounded-md border-none transition-transform duration-200 ease-in-out transform hover:scale-105 active:scale-95 hover:shadow-md"
          >
            Update Node
          </Button>
        </div>
      </Form>
    </>
  );
};

export default NodeEditor;
