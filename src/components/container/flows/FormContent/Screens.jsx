import React from "react";
import {
  List,
  Avatar,
  Button,
  Collapse,
  Typography,
  Form,
  Input,
  Card,
  Flex,
  Space,
  Modal,
  Badge,
  Tooltip,
  Divider,
} from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  AppstoreOutlined,
  DragOutlined,
  FileTextOutlined,
  EyeOutlined,
  DeleteFilled,
} from "@ant-design/icons";
import { RxDragHandleDots2 } from "react-icons/rx";
import { HiOutlineDocumentAdd } from "react-icons/hi";
import { styled } from "@stitches/react";

const { Title } = Typography;

// Enhanced styled components with modern design patterns
const StyledButton = styled(Button, {
  borderRadius: "12px",
  padding: "8px 20px",
  fontWeight: 600,
  fontSize: "14px",
  height: "auto",
  minHeight: "40px",
  display: "flex",
  alignItems: "center",
  gap: "8px",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  border: "2px solid transparent",
  position: "relative",
  overflow: "hidden",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: "-100%",
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
    transition: "left 0.5s",
  },

  "&:hover": {
    transform: "translateY(-2px) scale(1.02)",
    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.15)",
    borderColor: "rgba(255, 255, 255, 0.3)",
    "&::before": {
      left: "100%",
    },
  },

  "&:active": {
    transform: "translateY(-1px) scale(1.01)",
  },
});

const StyledCard = styled(Card, {
  borderRadius: "16px",
  border: "1px solid rgba(0, 0, 0, 0.06)",
  // background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05)",
  backdropFilter: "blur(10px)",
  overflow: "hidden",

  "& .ant-card-body": {
    padding: "0",
  },
});

const StyledList = styled(List, {
  maxHeight: "65vh",
  overflowY: "auto",
  marginTop: "0px",
  padding: "1px",
  "& .ant-list": {
    width: "100%",
  },

  "& .ant-list-item": {
    borderRadius: "12px",
    marginBottom: "0px",
    border: "1px solid rgba(0, 0, 0, 0.06)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    position: "relative",
    overflow: "visible",
    padding: "0 !important",
    width: "100%",
    display: "block",

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "3px",
      // background: "linear-gradient(90deg, #667eea, #764ba2, #f093fb, #f5576c)",
      opacity: 0,
      // transition: "opacity 0.3s ease",
      borderRadius: "12px 12px 0 0",
    },

    "&:hover": {
      transform: "translateY(-2px)",
      boxShadow: "0 8px 25px rgba(0, 0, 0, 0.12)",
      borderColor: "rgba(102, 126, 234, 0.3)",

      "&::before": {
        opacity: 1,
      },
    },

    "& .ant-list-item-meta": {
      width: "100%",
      alignItems: "flex-start",
    },

    "& .ant-list-item-action": {
      marginTop: "0",
      marginLeft: "auto",
    },
  },
});

const HeaderContainer = styled("div", {
  background:
    "linear-gradient(135deg,rgb(41, 84, 42) 0%,rgb(30, 65, 47) 25%,rgb(44, 111, 61) 50%,rgb(41, 97, 49) 75%,rgb(38, 90, 51) 100%)",
  padding: "20px",
  borderRadius: "16px",
  position: "relative",
  overflow: "hidden",
  marginBottom: "24px",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background:
      "linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(255,255,255,0.05) 100%)",
    pointerEvents: "none",
  },

  "&::after": {
    content: '""',
    position: "absolute",
    top: "-50%",
    right: "-10%",
    width: "100px",
    height: "200%",
    background: "linear-gradient(45deg, rgba(255,255,255,0.1), transparent)",
    transform: "rotate(15deg)",
    animation: "shimmer 3s infinite",
  },

  "@keyframes shimmer": {
    "0%": { transform: "translateX(-100%) rotate(15deg)" },
    "100%": { transform: "translateX(300%) rotate(15deg)" },
  },
});

const EmptyStateContainer = styled("div", {
  padding: "60px 20px",
  textAlign: "center",
  background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
  borderRadius: "16px",
  border: "2px dashed #cbd5e1",
  position: "relative",

  "&::before": {
    content: '""',
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "100px",
    height: "100px",
    background:
      "radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%)",
    borderRadius: "50%",
    animation: "pulse 2s infinite",
  },

  "@keyframes pulse": {
    "0%, 100%": { transform: "translate(-50%, -50%) scale(1)", opacity: 0.7 },
    "50%": { transform: "translate(-50%, -50%) scale(1.1)", opacity: 0.4 },
  },
});

const ListItemContainer = styled("div", {
  padding: "20px 24px",
  background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
  borderRadius: "12px",
  position: "relative",
  width: "100%",
  minHeight: "80px",
  display: "flex",
  alignItems: "center",

  "&.selected": {
    background:
      "linear-gradient(135deg,rgb(197, 197, 198) 0%,rgb(157, 159, 162) 50%,rgb(164, 167, 170) 100%)",

    "&::before": {
      opacity: 1,
    },
  },
});

export default function Screens({ flows, setFlows, setSelectedFlow }) {
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const handleSelect = (item) => {
    setSelectedFlow(item);
    setFlows((prev) =>
      prev.map((flow) => ({
        ...flow,
        selected: flow.id === item.id,
      }))
    );
  };

  const handleRemove = (itemId) => {
    setFlows((prev) => {
      const updatedFlows = prev.filter((flow) => flow.id !== itemId);
      if (
        updatedFlows.length > 0 &&
        !updatedFlows.some((flow) => flow.selected)
      ) {
        setSelectedFlow(updatedFlows[0]);
        return updatedFlows.map((flow, index) => ({
          ...flow,
          selected: index === 0,
        }));
      }
      if (updatedFlows.length === 0) {
        setSelectedFlow(null);
      }
      return updatedFlows;
    });
  };

  const handleAddNew = (values) => {
    const newFlow = {
      id: Date.now(),
      name: values.flowName || `New Flow ${flows.length + 1}`,
      contant: [
        {
          id: Date.now() + 1,
          title: "Footer",
          subTitle: "Footer",
          values: { label: "Next" },
        },
      ],
      selected: true,
    };
    setFlows((prev) =>
      prev.map((flow) => ({ ...flow, selected: false })).concat(newFlow)
    );
    setSelectedFlow(newFlow);
    form.resetFields();
    setIsModalOpen(false);
  };

  const showAddModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full">
      {/* Clean Header */}
      <div className="bg-white border-b-2 border-gray-200 p-4">
        <Flex justify="space-between" align="center" className="mb-3">
          <div className="flex items-center gap-3">
            <div className="bg-purple-50 p-2.5 rounded-lg border border-purple-200">
              <AppstoreOutlined className="text-purple-700 text-lg" />
            </div>
            <div>
              <Title level={4} className="!text-gray-800 !mb-0 !text-lg !font-semibold">
                Screens
              </Title>
              <Typography.Text className="text-gray-500 text-xs">
                {flows.length} {flows.length === 1 ? "screen" : "screens"} configured
              </Typography.Text>
            </div>
          </div>
        </Flex>

        <Button
          type="primary"
          size="large"
          block
          icon={<PlusOutlined />}
          onClick={showAddModal}
          className="!bg-purple-600 hover:!bg-purple-700 !border-purple-600 hover:!border-purple-700 !h-10 !rounded-lg !font-semibold !text-sm shadow-md hover:shadow-lg transition-all"
        >
          Add New Screen
        </Button>
      </div>

      {/* Screens List */}
      <div className="bg-white p-2">
        <div className="space-y-2 max-h-[calc(100vh-280px)] overflow-y-auto thin-chat-scrollbar pr-1">
          {flows.length === 0 ? (
            <div className="text-center py-12 px-4">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center border-2 border-purple-200">
                <FileTextOutlined className="text-4xl text-purple-600" />
              </div>
              <Title level={5} className="!text-gray-700 !mb-2 !font-semibold">
                No Screens Yet
              </Title>
              <Typography.Text className="text-gray-500 text-sm block">
                Click "Add New Screen" to get started
              </Typography.Text>
            </div>
          ) : (
            flows.map((item, index) => (
              <div
                key={item.id}
                onClick={() => handleSelect(item)}
                className={`group cursor-pointer rounded-lg border-2 transition-all duration-200 ${
                  item.selected
                    ? "border-purple-400 bg-purple-50 shadow-md"
                    : "border-gray-200 bg-white hover:border-purple-300 hover:shadow-sm"
                }`}
              >
                <div className="flex items-center gap-3 p-3">
                  {/* Number Badge */}
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-sm flex-shrink-0 ${
                      item.selected
                        ? "bg-purple-600 text-white"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    <Typography.Text className="font-bold text-sm" style={{ color: "inherit" }}>
                      {index + 1}
                    </Typography.Text>
                  </div>

                  {/* Screen Name */}
                  <div className="flex-1 min-w-0">
                    <Typography.Text
                      strong
                      className={`text-sm block truncate ${
                        item.selected ? "text-purple-900" : "text-gray-800"
                      }`}
                      title={item.name}
                    >
                      {item.name}
                    </Typography.Text>
                    {item.selected && (
                      <Badge
                        count="Active"
                        style={{
                          backgroundColor: "#9333ea",
                          fontSize: "10px",
                          fontWeight: 600,
                          padding: "0 6px",
                          height: "18px",
                          lineHeight: "18px",
                          marginTop: "4px",
                        }}
                      />
                    )}
                  </div>

                  {/* Delete Button */}
                  <Tooltip title="Delete Screen">
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemove(item.id);
                      }}
                      className="w-8 h-8 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center hover:bg-red-100 hover:scale-110 transition-all duration-200 opacity-0 group-hover:opacity-100"
                    >
                      <DeleteFilled className="text-red-600 text-sm" />
                    </div>
                  </Tooltip>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <Modal
        title={
          <Flex align="center" gap="12px" className="py-2">
            <div className="p-2 bg-blue-50 rounded-lg">
              <HiOutlineDocumentAdd className="text-blue-600 text-lg" />
            </div>
            <div>
              <Typography.Text className="text-lg font-semibold text-slate-800">
                Create New Screen
              </Typography.Text>
              <br />
              <Typography.Text className="text-sm text-slate-500">
                Add a new screen to your flow
              </Typography.Text>
            </div>
          </Flex>
        }
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        centered
        width={480}
        className="modern-modal"
        styles={{
          content: {
            borderRadius: "20px",
            overflow: "hidden",
          },
          header: {
            borderBottom: "1px solid #f0f0f0",
            padding: "24px 32px 20px 32px",
          },
          body: {
            padding: "32px",
          },
        }}
      >
        <Form
          form={form}
          onFinish={handleAddNew}
          layout="vertical"
          size="large"
        >
          <Form.Item
            name="flowName"
            label={
              <Typography.Text className="text-base font-semibold text-slate-700">
                Screen Name
              </Typography.Text>
            }
            rules={[
              { required: true, message: "Please enter a screen name" },
              { min: 2, message: "Screen name must be at least 2 characters" },
            ]}
          >
            <Input
              placeholder="Enter a descriptive screen name"
              className="!rounded-xl !border-slate-200 !py-3 !px-4 hover:!border-blue-400 focus:!border-blue-500 focus:!shadow-lg focus:!shadow-blue-100 transition-all"
              prefix={<FileTextOutlined className="text-slate-400" />}
            />
          </Form.Item>

          <Divider className="!my-6" />

          <Form.Item className="!mb-0">
            <Flex justify="end" gap="12px">
              <StyledButton
                onClick={handleCancel}
                size="large"
                className="!bg-slate-100 !text-slate-600 !border-slate-200 hover:!bg-slate-200 hover:!border-slate-300"
              >
                Cancel
              </StyledButton>
              <StyledButton
                type="primary"
                htmlType="submit"
                size="large"
                icon={<HiOutlineDocumentAdd />}
                className="!bg-gradient-to-r !from-blue-500 !to-purple-600 !border-none hover:!from-purple-600 hover:!to-blue-500 !shadow-lg hover:!shadow-xl"
              >
                Create Screen
              </StyledButton>
            </Flex>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
