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
  ArrowUpOutlined,
  ArrowDownOutlined,
} from "@ant-design/icons";
import { FaList } from "react-icons/fa6";
import { PiTextAaDuotone } from "react-icons/pi";
import { MdPermMedia } from "react-icons/md";
import { PiTextAaFill } from "react-icons/pi";
import FormComp from "./FormComp";
import { HiSaveAs } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import {
  startUpdateFlowDetails,
  startPublishFlowDetails,
} from "../../../../actions/whatsApp/Flows";
import { useParams } from "react-router-dom";

const { Title } = Typography;

export default function EditContent({
  selectedFlow,
  setSelectedFlow,
  setFlows,
  flows,
  setPreviewData,
  previewData,
}) {
  console.log("Selected Flow in flows:", flows);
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

  const handleMoveUp = (index) => {
    if (index === 0) return;

    setFlows((prev) =>
      prev.map((flow) => {
        if (flow.id === selectedFlow.id) {
          const newContant = [...(flow.contant || [])];
          [newContant[index - 1], newContant[index]] = [
            newContant[index],
            newContant[index - 1],
          ];
          return { ...flow, contant: newContant };
        }
        return flow;
      })
    );
    message.success("Component moved up");
  };

  const handleMoveDown = (index) => {
    if (index === (selectedFlow?.contant?.length || 0) - 1) return;

    setFlows((prev) =>
      prev.map((flow) => {
        if (flow.id === selectedFlow.id) {
          const newContant = [...(flow.contant || [])];
          [newContant[index], newContant[index + 1]] = [
            newContant[index + 1],
            newContant[index],
          ];
          return { ...flow, contant: newContant };
        }
        return flow;
      })
    );
    message.success("Component moved down");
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
    console.log(previewData, "previewData");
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
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full">
      {/* Header Section - Clean and Professional */}
      <div className="bg-white border-b-2 border-gray-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="bg-green-50 p-2.5 rounded-lg border border-green-200">
              <EditOutlined className="text-green-700 text-lg" />
            </div>
            <div>
              <Title
                level={4}
                className="!text-gray-800 !mb-0 !text-lg !font-semibold"
              >
                Edit Content
              </Title>
              <Typography.Text className="text-gray-500 text-xs">
                Customize your flow content and layout
              </Typography.Text>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge
              count={contentCount}
              style={{
                backgroundColor: "#16a34a",
                boxShadow: "0 2px 4px rgba(22, 163, 74, 0.3)",
                fontWeight: 600,
              }}
              showZero
            />
            <Typography.Text className="text-gray-600 text-sm font-medium">
              of {maxContent} items
            </Typography.Text>
          </div>
        </div>

        {/* Screen Title Input */}
        <div className="mt-3">
          <Tooltip title="Enter a descriptive title for this screen">
            <Input
              prefix={<FileTextOutlined className="text-gray-400" />}
              placeholder="Enter Screen Title"
              value={selectedFlow?.name || ""}
              onChange={handleTitleChange}
              className="!bg-gray-50 !border-gray-300 !text-gray-800 hover:!border-green-500 focus:!border-green-600 !rounded-lg !h-10 transition-all"
              style={{ fontSize: "14px" }}
            />
          </Tooltip>
        </div>
      </div>
      {/* Action Buttons Section - Fixed at Top */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <Form
          onFinishFailed={onFinishFailed}
          form={form}
          layout="vertical"
          onFinish={handleUpdate}
          onValuesChange={onValuesChange}
        >
          <Flex justify="space-between" align="center" className="mb-3">
            <Typography.Text className="text-gray-700 font-medium text-sm">
              Flow Actions
            </Typography.Text>
            <div className="flex gap-3">
              <Form.Item className="!mb-0">
                <Button
                  size="large"
                  icon={<SaveOutlined />}
                  type="primary"
                  htmlType="submit"
                  loading={isUpdating}
                  className="!bg-green-600 hover:!bg-green-700 !border-green-600 hover:!border-green-700 !h-10 !px-5 !rounded-lg !font-semibold !text-sm shadow-md hover:shadow-lg transition-all duration-200"
                >
                  {isUpdating ? "Saving..." : "Save Flow"}
                </Button>
              </Form.Item>
              <Button
                size="large"
                icon={<SaveOutlined />}
                onClick={handlePublish}
                loading={isPublishing || publishLoad}
                className="!bg-blue-600 hover:!bg-blue-700 !text-white !border-blue-600 hover:!border-blue-700 !h-10 !px-5 !rounded-lg !font-semibold !text-sm shadow-md hover:shadow-lg transition-all duration-200"
              >
                {isPublishing || publishLoad
                  ? "Publishing..."
                  : "Publish to Meta"}
              </Button>
            </div>
          </Flex>

          {/* Content Items - Scrollable White Background Area */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3 max-h-[48vh] overflow-y-auto thin-chat-scrollbar">
            {selectedFlow?.contant?.length === 0 ? (
              <div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 p-8">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-green-100 to-green-50 flex items-center justify-center border-2 border-green-200">
                    <PlusOutlined className="text-2xl text-green-600" />
                  </div>
                  <Title
                    level={5}
                    className="!text-gray-700 !mb-2 !font-semibold"
                  >
                    No Content Added
                  </Title>
                  <Typography.Text className="text-gray-500 text-sm block mb-4">
                    Start building your WhatsApp Flow by adding content
                    components
                  </Typography.Text>
                  <Typography.Text className="text-gray-400 text-xs">
                    Click "Add Component" button below to get started
                  </Typography.Text>
                </div>
              </div>
            ) : (
              selectedFlow?.contant?.map((e, i) => (
                <div
                  key={e.id || i}
                  className="bg-white border border-gray-200 rounded-lg p-3 hover:border-green-400 hover:shadow-sm transition-all duration-200"
                >
                  <div className="flex items-start gap-2">
                    {/* Reorder Buttons */}
                    <div className="flex flex-col gap-1 pt-2">
                      <Tooltip title="Move up">
                        <Button
                          size="small"
                          icon={<ArrowUpOutlined />}
                          disabled={i === 0}
                          onClick={() => handleMoveUp(i)}
                          className="!h-7 !w-7 !p-0 !flex !items-center !justify-center"
                        />
                      </Tooltip>
                      <Tooltip title="Move down">
                        <Button
                          size="small"
                          icon={<ArrowDownOutlined />}
                          disabled={
                            i === (selectedFlow?.contant?.length || 0) - 1
                          }
                          onClick={() => handleMoveDown(i)}
                          className="!h-7 !w-7 !p-0 !flex !items-center !justify-center"
                        />
                      </Tooltip>
                    </div>

                    {/* Form Component */}
                    <div className="flex-1">
                      <FormComp
                        onValuesChange={onValuesChange}
                        data={e}
                        index={i}
                        onDelete={handleDeleteField}
                        onMoveUp={handleMoveUp}
                        onMoveDown={handleMoveDown}
                        flowId={selectedFlow.id}
                        form={form}
                        totalItems={selectedFlow?.contant?.length || 0}
                      />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Form>
      </div>

      {/* Add Content Section - Fixed at Bottom */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-t-2 border-gray-200 p-4 rounded-b-lg">
        <Flex justify="space-between" align="center">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-white border-2 border-green-300 flex items-center justify-center shadow-sm">
              <PlusOutlined className="text-green-600 text-lg font-bold" />
            </div>
            <div>
              <Typography.Text className="font-semibold text-gray-800 text-sm block leading-tight">
                Add Component
              </Typography.Text>
              <Typography.Text className="text-xs text-gray-500 leading-tight">
                {maxContent - contentCount} of {maxContent} slots available
              </Typography.Text>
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
              className={`!bg-green-600 hover:!bg-green-700 !border-green-600 hover:!border-green-700 !h-10 !px-6 !rounded-lg !font-semibold !text-sm shadow-md hover:shadow-lg transition-all duration-200 ${
                contentCount >= maxContent
                  ? "!opacity-50 !cursor-not-allowed !bg-gray-400 !border-gray-400"
                  : ""
              }`}
              disabled={contentCount >= maxContent}
            >
              {contentCount >= maxContent ? "Limit Reached" : "Add Component"}
            </Button>
          </Dropdown>
        </Flex>

        {contentCount >= maxContent && (
          <div className="mt-3 p-3 bg-orange-50 border-l-4 border-orange-400 rounded-r-lg shadow-sm">
            <Flex align="center" gap={8}>
              <InfoCircleOutlined className="text-orange-600 text-lg" />
              <Typography.Text className="text-orange-700 text-xs font-medium">
                Maximum limit of {maxContent} components reached. Remove
                existing items to add new ones.
              </Typography.Text>
            </Flex>
          </div>
        )}
      </div>
    </div>
  );
}
