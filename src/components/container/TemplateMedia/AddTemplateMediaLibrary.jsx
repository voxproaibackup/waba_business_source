import React, { useEffect, useState } from "react";
import {
  Form,
  Row,
  Col,
  Upload,
  Select,
  Button,
  Space,
  Divider,
  Typography,
} from "antd";

const { Option } = Select;
import { UploadOutlined } from "@ant-design/icons";
import showNotification from "../../common/SuccessSnac/Notification";
import { RxReset } from "react-icons/rx";
import { AiOutlineSelect } from "react-icons/ai";
import {
  SubmitButton,
  StyledLoginButton,
} from "../../common/styles/GlobalStyles";
import WhatsAppAPI from "../../../services/api/whatsappAPI";
import {
  FileImageOutlined,
  VideoCameraOutlined,
  AudioOutlined,
  FileTextOutlined,
  PushpinOutlined,
} from "@ant-design/icons";

export default function AddTemplateMedia({ close, onUploadSuccess }) {
  const [form] = Form.useForm();
  const [selectedOption, setSelectedOption] = useState("");
  const [loading, setLoading] = useState(false);
  const handleOptionChange = (value) => {
    setSelectedOption(value);
    form.resetFields(["file"]);
  };
  const normFile = (e) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };
  // const onFinish = (values) => {
  //   const formData = new FormData();
  //   formData.append("attachment", values?.file[0]?.originFileObj);
  //   formData.append("attachment", values?.file[0]?.originFileObj);

  //   if (values?.option === "image") {
  //     dispatch(startAddImage(formData)).then((res) => {
  //       if (res.meta.requestStatus === "fulfilled") {
  //         showNotification({
  //           type: "success",
  //           message: "Success",
  //           description: "Image Uploaded Successfully",
  //         });
  //         form.resetFields();
  //         close();
  //       }
  //     });
  //   }
  //   if (values?.option === "sticker") {
  //     dispatch(startAddSticker(formData)).then((res) => {
  //       if (res.meta.requestStatus === "fulfilled") {
  //         showNotification({
  //           type: "success",
  //           message: "Success",
  //           description: "Sticker Uploaded Successfully",
  //         });
  //         form.resetFields();
  //         close();
  //       }
  //     });
  //   }
  //   if (values?.option === "audio") {
  //     dispatch(startAddAudio(formData)).then((res) => {
  //       if (res.meta.requestStatus === "fulfilled") {
  //         showNotification({
  //           type: "success",
  //           message: "Success",
  //           description: "Audio Uploaded Successfully",
  //         });
  //         form.resetFields();
  //         close();
  //       }
  //     });
  //   }
  //   if (values?.option === "document") {
  //     dispatch(startAddDocument(formData)).then((res) => {
  //       if (res.meta.requestStatus === "fulfilled") {
  //         showNotification({
  //           type: "success",
  //           message: "Success",
  //           description: "Audio Uploaded Successfully",
  //         });
  //         form.resetFields();
  //         close();
  //       }
  //     });
  //   }
  //   if (values?.option === "video") {
  //     dispatch(startAddVideo(formData)).then((res) => {
  //       if (res.meta.requestStatus === "fulfilled") {
  //         showNotification({
  //           type: "success",
  //           message: "Success",
  //           description: "Video Uploaded Successfully",
  //         });
  //         form.resetFields();
  //         close();
  //       }
  //     });
  //   }
  // };
  const onFinish = (values) => {
    const file = values?.file[0]?.originFileObj;
    const fileSize = file.size / 1024 / 1024;
    const fileExtension = file.name.split(".").pop().toLowerCase();
    const isImage = values?.option === "image";
    const isSticker = values?.option === "sticker";
    const isAudio = values?.option === "audio";
    const isDocument = values?.option === "document";
    const isVideo = values?.option === "video";
    if (isImage) {
      if (!["jpeg", "jpg"].includes(fileExtension)) {
        showNotification({
          type: "error",
          message: "Invalid Format",
          description: "Only JPEG, JPG formats are allowed",
        });
        return;
      }
      if (fileSize > 5) {
        showNotification({
          type: "error",
          message: "File Too Large",
          description: "Max size is 5MB for images",
        });
        return;
      }
    } else if (isAudio) {
      if (
        !["mp3", "ogg", "amr", "aac", "m4a", "opus"].includes(fileExtension)
      ) {
        showNotification({
          type: "error",
          message: "Invalid Format",
          description: "Only MP3, OGG, AMR, AAC, M4A, OPUS formats are allowed",
        });
        return;
      }
      if (fileSize > 16) {
        showNotification({
          type: "error",
          message: "File Too Large",
          description: "Max size is 16MB for audio files",
        });
        return;
      }
    } else if (isDocument) {
      if (
        !["doc", "docx", "xls", "xlsx", "pdf", "ppt", "pptx"].includes(
          fileExtension
        )
      ) {
        showNotification({
          type: "error",
          message: "Invalid Format",
          description:
            "Only DOC, DOCX, XLS, XLSX, PDF, PPT, PPTX formats are allowed",
        });
        return;
      }
      if (fileSize > 100) {
        showNotification({
          type: "error",
          message: "File Too Large",
          description: "Max size is 100MB for documents",
        });
        return;
      }
    } else if (isVideo) {
      if (!["mp4", "video/3sp"].includes(fileExtension)) {
        showNotification({
          type: "error",
          message: "Invalid Format",
          description: "Only MP4,video/3sp formats are allowed",
        });
        return;
      }
      if (fileSize > 16) {
        showNotification({
          type: "error",
          message: "File Too Large",
          description: "Max size is 16MB for video files",
        });
        return;
      }
    }
    if (file) {
      const formData = new FormData();
      formData.append("file", file);

      setLoading(true);
      console.log('📤 Uploading template media:', file.name);

      WhatsAppAPI.templateMedia
        .upload(formData)
        .then((response) => {
          console.log('✅ Upload response:', response);

          if (response.success) {
            showNotification({
              type: "success",
              message: "Success",
              description: "File Uploaded Successfully",
            });
            form.resetFields();
            close();
            // Trigger refresh in parent component
            if (onUploadSuccess) {
              onUploadSuccess();
            }
          } else {
            throw new Error(response.message || "Upload failed");
          }
        })
        .catch((error) => {
          console.error('❌ Upload error:', error);
          showNotification({
            type: "error",
            message: "Upload Failed",
            description: error.response?.data?.message || error.message || "Failed to upload file",
          });
        })
        .finally(() => {
          setLoading(false);
        });
    }
  };
  console.log(loading, "lo");
  return (
    <>
      <Form onFinish={onFinish} form={form} layout="vertical">
        <Form.Item
          label="Options"
          name={"option"}
          rules={[
            {
              required: true,
              message: "Please Select upload Type",
            },
          ]}
        >
          <Select placeholder="Select Option" onChange={handleOptionChange}>
            <Option value="image">
              <FileImageOutlined style={{ marginRight: 8, color: "#4dabf7" }} />
              Image
            </Option>
            <Option value="video">
              <VideoCameraOutlined
                style={{ marginRight: 8, color: "#862e9c" }}
              />
              Video
            </Option>
            <Option value="audio">
              <AudioOutlined style={{ marginRight: 8 }} />
              Audio
            </Option>
            <Option value="document">
              <FileTextOutlined style={{ marginRight: 8, color: "#f03e3e" }} />
              Document
            </Option>
            {/* <Option value="sticker">
              <PushpinOutlined style={{ marginRight: 8, color: "#e67700" }} />
              Sticker
            </Option> */}
          </Select>
        </Form.Item>
        <Form.Item
          name="file"
          label="Upload"
          valuePropName="fileList"
          getValueFromEvent={normFile}
          rules={[
            {
              required: true,
              message: `Please upload ${selectedOption || "a file"}`,
            },
          ]}
          style={{ textAlign: "left" }}
        >
          <Upload
            disabled={!form.getFieldValue("option")}
            maxCount={1}
            accept={
              selectedOption === "image"
                ? "image/jpeg,image/jpg"
                : selectedOption === "video"
                ? "video/3gp,video/mp4"
                : selectedOption === "sticker"
                ? "image/webp"
                : selectedOption === "document"
                ? "application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/pdf,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation"
                : "audio/aac,audio/mp4,audio/mpeg,audio/amr,audio/ogg"
            }
          >
            <Button
              style={{
                backgroundColor: "#0b7285",
                borderRadius: "50px",
                color: "#fff",
              }}
              icon={<AiOutlineSelect />}
            >
              Click to Select
            </Button>
          </Upload>
        </Form.Item>
        <Form.Item>
          <Typography
            style={{
              width: "100%",
              backgroundColor: "#FFF6E6",
              padding: "5px",
            }}
          >
            Note: Following are the file formats and their respective sizes
            which are accepted for upload
            <br />
            1. Image: JPEG,JPG (Max size 5MB)
            <br />
            2. Video: MP4,3gp (Max size 16MB)
            <br />
            3. Document: DOC, DOCX, XLS, XLSX, PDF, PPT, PPTX (Max size 100MB)
            <br />
            4. Audio:MP3, OGG, AMR, AAC, M4A, OPUS (Max size 16MB)
            {/* <br />
            5. sticker:webp (Max size 100KB) */}
          </Typography>
        </Form.Item>
        <Form.Item style={{ textAlign: "right" }}>
          <Space>
            <StyledLoginButton
              loading={loading}
              icon={<UploadOutlined style={{ fontSize: "18px" }} />}
              type="primary"
              htmlType="submit"
              style={{ height: "30px" }}
            >
              Submit
            </StyledLoginButton>
            <Button
              icon={<RxReset style={{ fontSize: "18px" }} />}
              type="primary"
              htmlType="reset"
              style={{
                backgroundColor: "#fd7e14",
                color: "#fff",
                borderRadius: "50px",
                marginTop: "8px",
              }}
            >
              Reset
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </>
  );
}
