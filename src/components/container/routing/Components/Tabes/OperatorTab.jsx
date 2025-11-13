import React, { useState, useEffect } from "react";
import {
  Modal,
  Form,
  Input,
  Button,
  Popconfirm,
  Checkbox,
  Card,
  message,
  Avatar,
  Badge,
  Tooltip,
  Space,
  Spin,
} from "antd";
import { Plus, Edit, Trash2, User, UserCheck, Mail, Phone } from "lucide-react";
import axios from "axios";

const OperatorAssignment = ({
  handleCheckboxChange = () => {},
  isItemSelected = () => false,
  mapping = false,
}) => {
  const [form] = Form.useForm();
  const [operatorCards, setOperatorCards] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  // Fetch operators from API
  useEffect(() => {
    fetchOperators();
  }, []);

  const fetchOperators = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        const users = response.data.data.map((user) => ({
          id: user.id,
          name: `${user.first_name} ${user.last_name}`,
          role: user.designation || user.role,
          email: user.email,
          phone: user.phone || "N/A",
          status: user.status,
        }));
        setOperatorCards(users);
      }
    } catch (error) {
      console.error("Error fetching operators:", error);
      message.error("Failed to load operators");
    } finally {
      setLoading(false);
    }
  };

  const addNewCard = () => {
    setEditingIndex(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    form.setFieldsValue(operatorCards[index]);
    setIsModalOpen(true);
  };

  // FIXED: Issue #34 - Delete operator via API
  const deleteCard = async (index) => {
    const operator = operatorCards[index];
    if (!operator || !operator.id) {
      message.error("Cannot delete operator - invalid ID");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.delete(`${API_URL}/users/${operator.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data.success) {
        message.success("Operator deleted successfully");
        fetchOperators(); // Refresh list
      } else {
        message.error(response.data.message || "Failed to delete operator");
      }
    } catch (error) {
      console.error("Error deleting operator:", error);
      message.error("Failed to delete operator");
    } finally {
      setLoading(false);
    }
  };

  // FIXED: Issue #34 - Create/Update operator via API
  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      const operatorData = {
        first_name: values.name?.split(' ')[0] || values.name,
        last_name: values.name?.split(' ').slice(1).join(' ') || '',
        email: values.email,
        phone: values.phone || '',
        designation: values.role,
        role: values.role,
        status: values.status || "active",
      };

      if (editingIndex !== null) {
        // Update existing operator
        const operator = operatorCards[editingIndex];
        const response = await axios.put(
          `${API_URL}/users/${operator.id}`,
          operatorData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        );

        if (response.data.success) {
          message.success("Operator updated successfully");
          fetchOperators(); // Refresh list
        } else {
          message.error(response.data.message || "Failed to update operator");
        }
      } else {
        // Create new operator
        const response = await axios.post(
          `${API_URL}/users`,
          operatorData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        );

        if (response.data.success) {
          message.success("Operator added successfully");
          fetchOperators(); // Refresh list
        } else {
          message.error(response.data.message || "Failed to add operator");
        }
      }

      setIsModalOpen(false);
      form.resetFields();
      setEditingIndex(null);
    } catch (error) {
      console.error("Error saving operator:", error);
      message.error("Failed to save operator. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };
  const getStatusColor = (status) => {
    return status === "active" ? "#52c41a" : "#faad14";
  };

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex-row">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-gradient-to-r from-green-800 to-green-900 rounded-xl shadow-lg">
              <UserCheck className="text-gray-100" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              Operator Assignment
            </h2>
          </div>
          <p className="text-gray-600">Manage and assign operators to tasks</p>
        </div>
        <Button
          type="primary"
          icon={<Plus size={18} />}
          onClick={addNewCard}
          size="large"
          className="bg-gradient-to-r from-green-800 to-green-900 hover:from-blue-600 hover:to-blue-700 border-none shadow-md hover:shadow-lg transition-all duration-200"
        >
          Add New Operator
        </Button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center p-12">
          <Spin size="large" tip="Loading operators..." />
        </div>
      ) : operatorCards.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No operators available yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-h-[600px] overflow-y-auto thin-scrollbar p-3">
          {operatorCards.map((operator, index) => (
          <Card
            key={operator.id || index}
            className={`relative group hover:shadow-xl transition-all duration-300 border-0 shadow-md ${
              isItemSelected("operator", operator.id)
                ? "ring-2 ring-green-900 bg-blue-50"
                : "hover:bg-white"
            }`}
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Checkbox */}
            <div className="absolute top-4 left-4 z-10">
              <Checkbox
                checked={isItemSelected("operator", operator.id)}
                onChange={() =>
                  handleCheckboxChange(
                    "operator",
                    operator.id,
                    !isItemSelected("operator", operator.id),
                    operator.name  // ← Added operator name for display
                  )
                }
                className="scale-110"
              />
            </div>

            {/* Action Icons - Show on hover */}
            <div
              className={`absolute top-4 right-4 z-10 flex gap-2 transition-all duration-300 ${
                hoveredCard === index
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-2"
              }`}
            >
              <Tooltip title="Edit Operator">
                <Button
                  type="text"
                  icon={<Edit size={16} />}
                  onClick={() => handleEdit(index)}
                  className="text-blue-500 hover:text-blue-700 hover:bg-blue-100 border-0 shadow-sm"
                  size="small"
                />
              </Tooltip>
              <Popconfirm
                title="Delete Operator"
                description="Are you sure you want to delete this operator?"
                onConfirm={() => deleteCard(index)}
                okText="Yes"
                cancelText="No"
                okButtonProps={{ danger: true }}
              >
                <Tooltip title="Delete Operator">
                  <Button
                    type="text"
                    icon={<Trash2 size={16} />}
                    className="text-red-500 hover:text-red-700 hover:bg-red-100 border-0 shadow-sm"
                    size="small"
                  />
                </Tooltip>
              </Popconfirm>
            </div>

            {/* Card Content */}
            <div className="pt-8 pb-4">
              {/* Profile Section */}
              <div className="flex flex-col items-center text-center mb-4">
                <Badge
                  dot
                  color={getStatusColor(operator.status)}
                  offset={[-8, 8]}
                >
                  <Avatar
                    size={64}
                    className="bg-gradient-to-r from-green-800 to-green-900 text-white font-semibold mb-3"
                  >
                    {getInitials(operator.name)}
                  </Avatar>
                </Badge>
                <h4 className="font-semibold text-lg text-gray-800 mb-1">
                  {operator.name}
                </h4>
                <p className="text-sm text-gray-500 mb-3 px-3 py-1 bg-gray-100 rounded-full">
                  {operator.role}
                </p>
              </div>

              {/* Status */}
              <div className="mt-3 flex justify-center">
                <Badge
                  status={operator.status === "active" ? "success" : "warning"}
                  text={operator.status === "active" ? "Active" : "Inactive"}
                  className="text-sm font-medium"
                />
              </div>
            </div>
          </Card>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        title={
          <div className="flex items-center gap-2 p-3">
            <User size={20} className="text-blue-500" />
            <span>
              {editingIndex !== null ? "Edit Operator" : "Add New Operator"}
            </span>
          </div>
        }
        open={isModalOpen}
        onOk={handleModalOk}
        onCancel={() => setIsModalOpen(false)}
        okText={editingIndex !== null ? "Update Operator" : "Add Operator"}
        cancelText="Cancel"
        className="max-w-md"
        okButtonProps={{
          className: "bg-blue-500 hover:bg-blue-600 m-3",
        }}
      >
        <Form form={form} layout="vertical" className="mt-4 p-4">
          {/* Full Name Field */}
          <Form.Item
            name="name"
            label="Full Name"
            rules={[{ required: true, message: "Please enter operator name" }]}
          >
            <Input
              placeholder="Enter full name"
              prefix={<User size={16} className="text-gray-400" />}
            />
          </Form.Item>

          {/* Role Field */}
          <Form.Item
            name="role"
            label="Role"
            rules={[{ required: true, message: "Please enter operator role" }]}
          >
            <Input
              placeholder="Enter job role"
              prefix={<UserCheck size={16} className="text-gray-400" />}
            />
          </Form.Item>

          {/* Email Address Field */}
          <Form.Item
            name="email"
            label="Email Address"
            rules={[
              { required: true, message: "Please enter email address" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input
              placeholder="Enter email address"
              prefix={<Mail size={16} className="text-gray-400" />}
            />
          </Form.Item>

          {/* Phone Number Field */}
          <Form.Item
            name="phone"
            label="Phone Number"
            rules={[{ required: true, message: "Please enter phone number" }]}
          >
            <Input
              placeholder="Enter phone number"
              prefix={<Phone size={16} className="text-gray-400" />}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default OperatorAssignment;
