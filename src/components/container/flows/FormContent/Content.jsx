import React, { useState, useEffect } from "react";
import {
  Flex,
  Typography,
  Collapse,
  Row,
  Col,
  Form,
  Button,
  Card,
  Input,
  Dropdown,
  Space,
  message,
  notification,
  Badge,
  Tooltip,
  Divider,
  Tag,
} from "antd";
import {
  StyledInput,
  StyledLoginButton,
} from "../../../common/styles/GlobalStyles";
import {
  DownOutlined,
  SaveOutlined,
  PlusOutlined,
  EditOutlined,
  FileTextOutlined,
  InfoCircleOutlined,
} from "@ant-design/icons";
import { FaList } from "react-icons/fa6";
import { PiTextAaDuotone } from "react-icons/pi";
import { MdPermMedia } from "react-icons/md";
import { PiTextAaFill } from "react-icons/pi";
import FormComp from "./FormComp";
import { HiSaveAs } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { startUpdateFlowDetails, startPublishFlowDetails } from "../../../../actions/whatsApp/Flows";
import { useParams } from "react-router-dom";

const { Title, Text } = Typography;

export default function EditContent({
  selectedFlow,
  setSelectedFlow,
  setFlows,
  flows,
  setPreviewData,
  previewData,
}) {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const { id } = useParams();
  const [isUpdating, setIsUpdating] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const { publishLoad } = useSelector((state) => state?.Flows);

  const items = [
    {
      key: "Text",
      label: (
        <div className="flex items-center gap-2 py-1">
          <PiTextAaDuotone className="text-blue-500" />
          <span className="font-medium">Text Elements</span>
        </div>
      ),

      children: [
        {
          key: "TextHeading",
          label: (
            <div className="flex items-center justify-between w-full">
              <span>Text Heading</span>
              <Tag size="small" color="blue">
                H1
              </Tag>
            </div>
          ),
        },
        {
          key: "TextSubheading",
          label: (
            <div className="flex items-center justify-between w-full">
              <span>Text Sub Heading</span>
              <Tag size="small" color="blue" className="ml-2">
                H2
              </Tag>
            </div>
          ),
        },
        {
          key: "TextCaption",
          label: (
            <div className="flex items-center justify-between w-full">
              <span>Caption</span>
              <Tag size="small" color="geekblue" className="ml-2">
                Small
              </Tag>
            </div>
          ),
        },
        {
          key: "TextBody",
          label: (
            <div className="flex items-center justify-between w-full">
              <span>Body Text</span>
              <Tag size="small" color="default">
                P
              </Tag>
            </div>
          ),
        },
      ],
    },
    {
      key: "Media",
      label: (
        <div className="flex items-center gap-2 py-1">
          <MdPermMedia className="text-purple-500" />
          <span className="font-medium">Media Content</span>
        </div>
      ),

      children: [
        {
          key: "Image",
          label: (
            <div className="flex items-center justify-between w-full">
              <span>Image</span>
            </div>
          ),
        },
      ],
    },
    {
      key: "TextAnswer",
      label: (
        <div className="flex items-center gap-2 py-1">
          <PiTextAaFill className="text-green-500" />
          <span className="font-medium">Input Fields</span>
        </div>
      ),

      children: [
        {
          key: "TextInput",
          label: (
            <div className="flex items-center justify-between w-full">
              <span>Text Input</span>
            </div>
          ),
        },
        {
          key: "TextArea",
          label: (
            <div className="flex items-center justify-between w-full">
              <span>Text Area</span>
            </div>
          ),
        },
        {
          key: "Paragraph",
          label: (
            <div className="flex items-center justify-between w-full">
              <span>Paragraph</span>
            </div>
          ),
        },
        {
          key: "DatePicker",
          label: (
            <div className="flex items-center justify-between w-full">
              <span>Date Picker</span>
            </div>
          ),
        },
      ],
    },
    {
      key: "Selection",
      label: (
        <div className="flex items-center gap-2 py-1">
          <FaList className="text-orange-500" />
          <span className="font-medium">Selection Controls</span>
        </div>
      ),

      children: [
        {
          key: "RadioButtonsGroup",
          label: (
            <div className="flex items-center justify-between w-full">
              <span>Radio Group</span>
              <Tag size="small" color="orange">
                RADIO
              </Tag>
            </div>
          ),
        },
        {
          key: "CheckboxGroup",
          label: (
            <div className="flex items-center justify-between w-full">
              <span>Checkbox Group</span>
              <Tag size="small" color="orange">
                CHECK
              </Tag>
            </div>
          ),
        },
        {
          key: "Dropdown",
          label: (
            <div className="flex items-center justify-between w-full">
              <span>Dropdown</span>
              <Tag size="small" color="orange">
                SELECT
              </Tag>
            </div>
          ),
        },
      ],
    },
  ];

  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    setSelectedFlow((prev) => ({ ...prev, name: newTitle }));
    setFlows((prev) =>
      prev.map((flow) =>
        flow.id === selectedFlow?.id ? { ...flow, name: newTitle } : flow
      )
    );
  };

  const handleMenuClick = (e) => {
    setFlows((prev) =>
      prev.map((flow) => {
        if (flow.id === selectedFlow?.id) {
          if ((flow.contant?.length || 0) < 8) {
            if (e.keyPath[1] === "Footer") {
              message.error(
                "Footer is automatically added and cannot be added manually."
              );
              return flow;
            }
            const subTitle = e.keyPath[0];
            const title = e.keyPath[1];

            // Success message with component type
            message.success(`${subTitle} component added successfully!`);

            return {
              ...flow,
              contant: [
                ...(flow.contant || []),
                {
                  id: Date.now(),
                  title,
                  subTitle,
                  values: title === "Text" ? { type: subTitle, text: "" } : {},
                },
              ],
            };
          } else {
            message.error("You can only add up to 8 content items in a flow");
            return flow;
          }
        }
        return flow;
      })
    );
  };

  const onValuesChange = (changedValues, allValues) => {
    setFlows((prev) =>
      prev.map((flow) => {
        if (flow.id === selectedFlow?.id) {
          const updatedContent = (flow.contant || []).map((content, idx) => {
            const contentValues = {};
            const fieldPrefix = `${flow.id}_${idx}`;
            let newSubTitle = content.subTitle;

            Object.keys(allValues).forEach((key) => {
              if (key.startsWith(fieldPrefix)) {
                const fieldName = key.split(`${fieldPrefix}_`)[1];
                contentValues[fieldName] = allValues[key];
                if (fieldName === "type" && content.title === "Text") {
                  newSubTitle = allValues[key];
                }
              }
            });

            return {
              ...content,
              subTitle: newSubTitle,
              values: { ...content.values, ...contentValues },
            };
          });
          return { ...flow, contant: updatedContent };
        }
        return flow;
      })
    );
  };

  const handleDeleteField = (indexToDelete) => {
    setFlows((prev) =>
      prev.map((flow) =>
        flow.id === selectedFlow.id
          ? {
              ...flow,
              contant: (flow.contant || []).filter(
                (_, index) => index !== indexToDelete
              ),
            }
          : flow
      )
    );
    form.setFields(
      Object.keys(form.getFieldsValue())
        .filter((key) => key.includes(`_${indexToDelete}_`))
        .map((key) => ({ name: key, value: undefined }))
    );
  };

  const generateMediaSrc = (upload) => {
    if (upload?.[0]?.status === "done" && upload?.[0]?.response?.url) {
      return upload[0].response.url;
    } else if (upload?.[0]?.originFileObj) {
      return URL.createObjectURL(upload[0].originFileObj);
    }
    return "";
  };

  useEffect(() => {
    const defaultData = {
      version: "7.0",
      screens: flows.map((item, index, arr) => {
        const subData = item.contant || [];
        const screenId = item.name?.trim().replace(/\s+/g, "_").toUpperCase();
        const isLastScreen = index === arr.length - 1;
        const isSingleScreen = arr.length === 1;
        const isTerminal = isSingleScreen || isLastScreen;
        const nextScreenId =
          !isTerminal && arr[index + 1]?.name
            ? arr[index + 1].name.replace(/\s+/g, "_").toUpperCase()
            : null;
        return {
          id: screenId,
          title: item.name,
          terminal: isTerminal,
          ...(isTerminal && { success: true }),
          data: {},
          layout: {
            type: "SingleColumnLayout",
            children: [
              {
                type: "Form",
                name: "form",
                children: subData.map((e) => {
                  if (e.title === "Text") {
                    return {
                      type: e.values?.type || e.subTitle,
                      text: e.values?.text,
                    };
                  }
                  if (e.subTitle === "TextInput") {
                    return {
                      type: "TextInput",
                      required: e.values?.required || false,
                      label: e.values?.label,
                      "input-type": e?.values?.inputType,
                      name: e.values?.label
                        ?.trim()
                        .replace(/\s+/g, "_")
                        .toUpperCase(),
                    };
                  }
                  if (e.subTitle === "TextArea") {
                    return {
                      type: "TextArea",
                      required: e.values?.required || false,
                      label: e.values?.label,
                      name: e.values?.label
                        ?.trim()
                        .replace(/\s+/g, "_")
                        .toUpperCase(),
                    };
                  }
                  if (e.subTitle === "CheckboxGroup") {
                    return {
                      type: "CheckboxGroup",
                      label: e.values?.label,
                      name: e.values?.label?.replace(/\s+/g, "_").toUpperCase(),
                      "data-source": e.values?.options?.map((opt) => ({
                        id: opt,
                        title: opt,
                      })),
                    };
                  }
                  if (e.subTitle === "RadioButtonsGroup") {
                    return {
                      type: "RadioButtonsGroup",
                      label: e.values?.label,
                      name: e.values?.label?.replace(/\s+/g, "_").toUpperCase(),
                      "data-source": e.values?.options?.map((opt) => ({
                        id: opt,
                        title: opt,
                      })),
                    };
                  }
                  if (e.subTitle === "Dropdown") {
                    return {
                      type: "Dropdown",
                      label: e.values?.label,
                      name: e.values?.label?.replace(/\s+/g, "_").toUpperCase(),
                      "data-source": e.values?.options?.map((opt) => ({
                        id: opt,
                        title: opt,
                      })),
                    };
                  }
                  if (e.subTitle === "DatePicker") {
                    return {
                      type: "DatePicker",
                      label: e.values?.label,
                      name: e.values?.label?.replace(/\s+/g, "_").toUpperCase(),
                    };
                  }
                  if (e.subTitle === "Image") {
                    const srcUrl = e.values?.upload?.[0]?.url
                      ? btoa(e.values?.upload?.[0]?.url)
                      : btoa(e.values?.src);
                    return {
                      type: "Image",
                      src: srcUrl,
                      height: Number(e.values?.Height) || 0,
                    };
                  }
                  if (e.subTitle === "Footer") {
                    return {
                      type: "Footer",
                      label: e.values?.label || "Next",
                      "on-click-action": isTerminal
                        ? {
                            name: "complete",
                            payload: {
                              ...(subData.some(
                                (e) => e.subTitle === "TextInput"
                              ) && {
                                field1: `\${screen.${screenId}.form.field1}`,
                              }),
                            },
                          }
                        : {
                            name: "navigate",
                            next: {
                              type: "screen",
                              name: nextScreenId,
                            },
                            payload: {},
                          },
                    };
                  }
                  return {};
                }),
              },
            ],
          },
        };
      }),
    };
    if (defaultData.screens.length > 1) {
      defaultData.routing_model = defaultData.screens.reduce(
        (acc, screen, index, arr) => {
          if (index < arr.length - 1) {
            acc[screen.id] = [arr[index + 1].id];
          }
          return acc;
        },
        {}
      );
    }
    setPreviewData(defaultData);
  }, [flows, form]);

  const handleUpdate = async () => {
    setIsUpdating(true);
    try {
      const jsonString = JSON.stringify(previewData, null, 2);
      const blob = new Blob([jsonString], { type: "application/json" });
      const file = new File([blob], "flow.json", { type: "application/json" });
      const flowData = new FormData();
      flowData.append("file", file);
      flowData.append("flowId", id);

      const res = await dispatch(startUpdateFlowDetails(flowData));

      if (res.meta.requestStatus === "fulfilled") {
        message.success({
          content: "Flow updated successfully!",
          icon: <SaveOutlined className="text-green-500" />,
        });
      } else {
        message.error("Failed to update flow");
      }
    } catch (error) {
      console.error("Error updating flow:", error);
      message.error("Error updating flow");
    } finally {
      setIsUpdating(false);
    }
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    try {
      const res = await dispatch(startPublishFlowDetails({ flowId: id }));

      if (res.meta.requestStatus === "fulfilled") {
        message.success({
          content: "Flow published successfully to Meta!",
          icon: <SaveOutlined className="text-green-500" />,
        });
      } else {
        message.error("Failed to publish flow");
      }
    } catch (error) {
      console.error("Error publishing flow:", error);
      message.error("Error publishing flow");
    } finally {
      setIsPublishing(false);
    }
  };

  const onFinishFailed = (errorInfo) => {
    notification.error({
      message: "Flow Content Update Failed",
      description: "Please check that all required content fields are filled.",
      placement: "topRight",
    });
  };

  const contentCount = selectedFlow?.contant?.length || 0;
  const maxContent = 8;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-green-800 to-emerald-700 p-2 rounded-t-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <EditOutlined className="text-white text-lg" />
            </div>
            <div>
              <Title level={4} className="!text-white !mb-1">
                Edit Content
              </Title>
              <Text className="text-emerald-100 text-sm">
                Customize your flow content and layout
              </Text>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Tooltip title="Enter a descriptive title for this screen">
              <div className="flex items-center gap-2">
                <StyledInput
                  placeholder="Enter Screen Title"
                  value={selectedFlow?.name || ""}
                  onChange={handleTitleChange}
                  className="!bg-white/10 !border-white/20 !text-white placeholder:!text-white/60 hover:!border-white/40 focus:!border-white !w-64"
                  style={{ backdropFilter: "blur(10px)" }}
                />
              </div>
            </Tooltip>
          </div>
        </div>
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/20">
          <div className="flex items-center gap-2">
            <Badge
              count={contentCount}
              style={{ backgroundColor: "#059669" }}
              showZero
            />
            <Text className="text-white/80 text-sm">Content Items</Text>
          </div>
          <div className="flex items-center gap-2">
            <Text className="text-white/60 text-sm">
              {maxContent - contentCount} remaining
            </Text>
          </div>
        </div>
      </div>
      <div className="p-6">
        <Form
          onFinishFailed={onFinishFailed}
          form={form}
          layout="vertical"
          onFinish={handleUpdate}
          onValuesChange={onValuesChange}
          className="space-y-4"
        >
          {/* Update and Publish Buttons */}
          <div className="flex justify-end gap-3 mb-6">
            <Form.Item className="!mb-0">
              <StyledLoginButton
                size="large"
                icon={<SaveOutlined />}
                type="primary"
                htmlType="submit"
                loading={isUpdating}
                className="!bg-emerald-600 hover:!bg-emerald-700 !border-emerald-600 hover:!border-emerald-700 !h-10 !px-6 !rounded-lg !font-medium shadow-lg hover:shadow-xl transition-all duration-200"
              >
                {isUpdating ? "Updating..." : "Update Flow"}
              </StyledLoginButton>
            </Form.Item>
            <Button
              size="large"
              type="default"
              onClick={handlePublish}
              loading={isPublishing || publishLoad}
              className="!bg-blue-600 hover:!bg-blue-700 !text-white !border-blue-600 hover:!border-blue-700 !h-10 !px-6 !rounded-lg !font-medium shadow-lg hover:shadow-xl transition-all duration-200"
            >
              {isPublishing || publishLoad ? "Publishing..." : "Publish to Meta"}
            </Button>
          </div>

          {/* Content Items */}
          <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-2 thin-chat-scrollbar">
            {selectedFlow?.contant?.length === 0 ? (
              <Card className="border-dashed border-2 border-gray-200 bg-gray-50/50">
                <div className="text-center py-8">
                  <PlusOutlined className="text-4xl text-gray-300 mb-4" />
                  <Title level={4} className="!text-gray-400 !mb-2">
                    No content added yet
                  </Title>
                  <Text className="text-gray-400">
                    Start building your flow by adding content components below
                  </Text>
                </div>
              </Card>
            ) : (
              selectedFlow?.contant?.map((e, i) => (
                <div
                  key={e.id || i}
                  className="transform transition-all duration-200 hover:scale-[1.02]"
                >
                  <FormComp
                    onValuesChange={onValuesChange}
                    data={e}
                    index={i}
                    onDelete={handleDeleteField}
                    flowId={selectedFlow.id}
                    form={form}
                  />
                </div>
              ))
            )}
          </div>
        </Form>
      </div>

      <Divider className="!my-0" />

      {/* Add Content Section */}
      <div className="p-6 bg-gray-50/50 rounded-b-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Tooltip title="Add new content components to your flow">
              <InfoCircleOutlined className="text-gray-400" />
            </Tooltip>
            <div>
              <Text className="font-medium text-gray-700">Add Content</Text>
              <br />
              <Text className="text-sm text-gray-500">
                Choose from various content types
              </Text>
            </div>
          </div>

          <Dropdown
            menu={{
              items,
              selectable: true,
              onClick: handleMenuClick,
              className: "!min-w-72",
            }}
            trigger={["click"]}
            placement="topRight"
            disabled={contentCount >= maxContent}
          >
            <Button
              icon={<PlusOutlined />}
              type="primary"
              size="large"
              className={`!bg-emerald-600 hover:!bg-emerald-700 !border-emerald-600 hover:!border-emerald-700 !h-10 !px-6 !rounded-lg !font-medium shadow-lg hover:shadow-xl transition-all duration-200 ${
                contentCount >= maxContent
                  ? "!opacity-50 !cursor-not-allowed"
                  : ""
              }`}
              disabled={contentCount >= maxContent}
            >
              {contentCount >= maxContent ? "Limit Reached" : "Add Component"}
            </Button>
          </Dropdown>
        </div>

        {contentCount >= maxContent && (
          <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
            <Text className="text-orange-600 text-sm">
              <InfoCircleOutlined className="mr-2" />
              You've reached the maximum limit of {maxContent} content items per
              flow.
            </Text>
          </div>
        )}
      </div>
    </div>
  );
}
