import React, { useState, useEffect } from "react";
import {
  Button,
  Modal,
  Form,
  Input,
  Card,
  message,
  Tooltip,
  Badge,
  Spin,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  TeamOutlined,
  UserOutlined,
  MoreOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import axios from "axios";

const TeamAssignmentTab = () => {
  const [teamCards, setTeamCards] = useState([]);
  const [selectedTeams, setSelectedTeams] = useState([]);
  const [showCheckboxes, setShowCheckboxes] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTeam, setEditingTeam] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  // Fetch teams from API
  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/teams`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        setTeamCards(response.data.data.teams || []);
      }
    } catch (error) {
      console.error("Error fetching teams:", error);
      message.error("Failed to load teams");
    } finally {
      setLoading(false);
    }
  };

  const isItemSelected = (index) => selectedTeams.includes(index);

  const handleCheckboxChange = (index, checked) => {
    setSelectedTeams((prev) =>
      checked ? [...prev, index] : prev.filter((i) => i !== index)
    );
  };

  const addNewCard = () => {
    setEditingTeam(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleModalOk = () => {
    form.validateFields()?.then((values) => {
      const teamData = {
        ...values,
        members: Math.floor(Math.random() * 15) + 3,
        status: "active",
      };

      if (editingTeam !== null) {
        setTeamCards((prev) =>
          prev.map((team, index) =>
            index === editingTeam ? { ...team, ...teamData } : team
          )
        );
        message.success("Team updated successfully");
      } else {
        setTeamCards((prev) => [...prev, teamData]);
        message.success("Team added successfully");
      }
      setIsModalVisible(false);
      form.resetFields();
    });
  };

  const handleEdit = (index) => {
    setEditingTeam(index);
    form.setFieldsValue(teamCards[index]);
    setIsModalVisible(true);
  };

  const deleteCard = (index) => {
    Modal.confirm({
      title: "Delete Team",
      content:
        "Are you sure you want to delete this team? This action cannot be undone.",
      okText: "Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk: () => {
        setTeamCards((prev) => prev.filter((_, i) => i !== index));
        setSelectedTeams((prev) => prev.filter((i) => i !== index));
        message.success("Team deleted successfully");
      },
    });
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-0">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-2 mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-green-800 to-green-900 rounded-xl shadow-lg">
                <TeamOutlined className="text-gray-100" />
              </div>
              Team Management
            </h2>
            <p className="text-slate-600 mt-1">
              Manage and assign teams to your projects
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={addNewCard}
              className="bg-green-900 hover:bg-green-800 border-none shadow-md hover:shadow-lg transition-all duration-200"
              size="large"
            >
              Add Team
            </Button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}

        {/* Team Cards Grid */}
        {loading ? (
          <div className="flex justify-center items-center p-12">
            <Spin size="large" tip="Loading teams..." />
          </div>
        ) : teamCards.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No teams available yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {teamCards.map((team, index) => (
            <Card
              key={index}
              className={`group relative overflow-hidden transition-all duration-300 hover:shadow-xl border-0 ${
                isItemSelected(index)
                  ? "ring-2 ring-blue-400 shadow-lg transform scale-[1.02]"
                  : "shadow-md hover:shadow-lg hover:transform hover:scale-[1.02]"
              }`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              styles={{ body: { padding: 0 } }}
            >
              {/* Card Header with gradient */}
              <div
                className={`h-2 bg-gradient-to-r ${
                  isItemSelected(index)
                    ? "from-green-400 to-green-600"
                    : "from-slate-300 to-slate-400 group-hover:from-green-700 group-hover:to-green-900"
                } transition-all duration-300`}
              ></div>

              <div className="p-6">
                {/* Checkbox */}
                {showCheckboxes && (
                  <div className="absolute top-4 left-4 z-10">
                    <div
                      className={`w-6 h-6 rounded-full border-2 cursor-pointer transition-all duration-200 flex items-center justify-center ${
                        isItemSelected(index)
                          ? "bg-blue-500 border-blue-500 text-white"
                          : "border-slate-300 bg-white hover:border-blue-400"
                      }`}
                      onClick={() =>
                        handleCheckboxChange(index, !isItemSelected(index))
                      }
                    >
                      {isItemSelected(index) && (
                        <CheckCircleOutlined className="text-xs" />
                      )}
                    </div>
                  </div>
                )}

                {/* Action Buttons - Show on hover */}
                {!showCheckboxes &&
                  (hoveredCard === index || window.innerWidth <= 768) && (
                    <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Tooltip title="Edit Team">
                        <Button
                          icon={<EditOutlined />}
                          onClick={() => handleEdit(index)}
                          className="bg-white shadow-md border-slate-200 text-blue-600 hover:bg-blue-50 hover:border-blue-300 w-8 h-8 flex items-center justify-center p-0"
                          size="small"
                        />
                      </Tooltip>
                      <Tooltip title="Delete Team">
                        <Button
                          icon={<DeleteOutlined />}
                          onClick={() => deleteCard(index)}
                          className="bg-white shadow-md border-slate-200 text-red-600 hover:bg-red-50 hover:border-red-300 w-8 h-8 flex items-center justify-center p-0"
                          size="small"
                        />
                      </Tooltip>
                    </div>
                  )}

                {/* Team Content */}
                <div
                  className={`${
                    showCheckboxes ? "pl-8" : ""
                  } transition-all duration-200`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-slate-800 mb-1 flex items-center gap-2">
                        <TeamOutlined className="text-green-900" />
                        {team.name}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {team.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-slate-600">
                      <UserOutlined className="text-sm" />
                      <span className="text-sm font-medium">
                        {team.members} members
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-sm text-slate-600 capitalize">
                        {team.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
            ))}
          </div>
        )}
      </div>

      {/* Enhanced Modal */}
      <Modal
        title={
          <div className="flex items-center gap-2 text-lg p-3">
            <TeamOutlined />
            {editingTeam !== null ? "Edit Team" : "Create New Team"}
          </div>
        }
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        okText={editingTeam !== null ? "Update Team" : "Create Team"}
        cancelText="Cancel"
        okButtonProps={{
          className: "bg-blue-500 border-none hover:bg-blue-600 px-6 m-2",
          size: "large",
        }}
        cancelButtonProps={{
          size: "large",
          className: "px-6 m-2",
        }}
        width={600}
      >
        <Form form={form} layout="vertical" className="mt-6 p-5">
          <Form.Item
            name="name"
            label={
              <span className="font-medium text-slate-700">Team Name</span>
            }
            rules={[{ required: true, message: "Please enter the team name" }]}
          >
            <Input
              placeholder="e.g., Development Team"
              className="h-10"
              prefix={<TeamOutlined className="text-slate-400" />}
            />
          </Form.Item>
          <Form.Item
            name="description"
            label={
              <span className="font-medium text-slate-700">Description</span>
            }
            rules={[
              { required: true, message: "Please enter the description" },
            ]}
          >
            <Input.TextArea
              placeholder="Describe the team's role and responsibilities..."
              rows={4}
              className="resize-none"
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default TeamAssignmentTab;
