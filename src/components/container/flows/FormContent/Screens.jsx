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

const { Text, Title } = Typography;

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
    <div className="p-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 rounded-2xl shadow-2xl border border-white/20 backdrop-blur-sm">
      <HeaderContainer>
        <Flex justify="space-between" align="center" className="relative z-10">
          <Flex align="center" gap="12px">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <AppstoreOutlined className="text-white text-xl" />
            </div>
            <div>
              <Title
                level={2}
                className="!text-white !mb-1 !text-2xl font-bold tracking-tight"
              >
                Screen Manager
              </Title>
              <Text className="text-blue-100 text-sm font-medium">
                {flows.length} {flows.length === 1 ? "screen" : "screens"}{" "}
                available
              </Text>
            </div>
          </Flex>

          <StyledButton
            type="primary"
            size="large"
            icon={<PlusOutlined />}
            onClick={showAddModal}
            className="!bg-white/20 !border-white/30 !text-white hover:!bg-white/30 hover:!border-white/50 backdrop-blur-sm shadow-lg"
          >
            Add New Screen
          </StyledButton>
        </Flex>
      </HeaderContainer>

      <StyledCard>
        <StyledList
          className="thin-chat-scrollbar"
          locale={{
            emptyText: (
              <EmptyStateContainer>
                <div className="relative z-10">
                  <div className="mb-6">
                    <FileTextOutlined className="text-6xl text-slate-400 mb-4" />
                  </div>
                  <Title level={3} className="!text-slate-600 !mb-2">
                    No Screens Available
                  </Title>
                  <Text className="text-slate-500 text-base mb-6 block">
                    Create your first screen to start building your flow
                  </Text>
                  <StyledButton
                    type="primary"
                    size="large"
                    icon={<PlusOutlined />}
                    onClick={showAddModal}
                    className="!bg-gradient-to-r !from-blue-500 !to-purple-600 !border-none hover:!from-purple-600 hover:!to-blue-500 shadow-xl"
                  >
                    Create First Screen
                  </StyledButton>
                </div>
              </EmptyStateContainer>
            ),
          }}
          dataSource={flows}
          renderItem={(item, index) => (
            <List.Item
              onClick={() => handleSelect(item)}
              className="!border-0 !p-0 cursor-pointer group !block"
              style={{ width: "100%", marginBottom: "0px" }}
            >
              <ListItemContainer className={item.selected ? "selected" : ""}>
                <div className="flex items-center gap-4 w-full">
                  {/* Left side - Drag handle and number */}
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-900 to-green-700 flex items-center justify-center shadow-lg flex-shrink-0">
                      <Text className="text-white font-bold text-sm">
                        {index + 1}
                      </Text>
                    </div>
                  </div>

                  {/* Middle - Content */}
                  <div className="flex-1 min-w-0">
                    <Flex
                      align="center"
                      justify="space-between"
                      className="w-full mb-2"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <Text
                          strong
                          className={`text-lg ${
                            item.selected ? "text-green-900" : "text-slate-700"
                          } transition-colors truncate`}
                          title={item.name}
                        >
                          {item.name}
                        </Text>
                        {item.selected && (
                          <Badge
                            count="Active"
                            style={{
                              backgroundColor: "#22c55e",
                              fontSize: "11px",
                              fontWeight: 600,
                              padding: "0 8px",
                              height: "20px",
                              lineHeight: "20px",
                              flexShrink: 0,
                            }}
                          />
                        )}
                      </div>
                    </Flex>
                  </div>

                  {/* Right side - Delete button */}
                  <div className="flex-shrink-0 ml-4">
                    <Tooltip title="Delete Screen">
                      <Avatar
                        size="small"
                        type="text"
                        icon={<DeleteFilled className="text-red-800" />}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemove(item.id);
                        }}
                        className="!w-9 !h-9 !rounded-full !flex !items-center !justify-center transition-all duration-300 hover:!bg-red-100 hover:!scale-110 hover:!shadow-lg group-hover:!opacity-100 !opacity-70 bg-red-50"
                      />
                    </Tooltip>
                  </div>
                </div>
              </ListItemContainer>
            </List.Item>
          )}
        />
      </StyledCard>

      <Modal
        title={
          <Flex align="center" gap="12px" className="py-2">
            <div className="p-2 bg-blue-50 rounded-lg">
              <HiOutlineDocumentAdd className="text-blue-600 text-lg" />
            </div>
            <div>
              <Text className="text-lg font-semibold text-slate-800">
                Create New Screen
              </Text>
              <br />
              <Text className="text-sm text-slate-500">
                Add a new screen to your flow
              </Text>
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
              <Text className="text-base font-semibold text-slate-700">
                Screen Name
              </Text>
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
