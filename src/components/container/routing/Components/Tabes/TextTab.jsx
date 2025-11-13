import React, { useState, useEffect } from "react";
import { Modal, Form, Input, Button, Popconfirm, message, Spin } from "antd";
import { Plus, Edit, Trash2, MessageCircle, Copy } from "lucide-react";
import axios from "axios";

const MessagesTab = ({
  handleCheckboxChange,
  isItemSelected,
  mapping,
  view,
}) => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [editingIndex, setEditingIndex] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  // Fetch quick replies from API
  useEffect(() => {
    fetchQuickReplies();
  }, []);

  const fetchQuickReplies = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/quick-replies`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        const quickReplies = response.data.data.quick_replies.map((qr) => ({
          id: qr.id,
          title: qr.name,
          content: qr.reply,
          type: qr.type,
        }));
        setCards(quickReplies);
      }
    } catch (error) {
      console.error("Error fetching quick replies:", error);
      message.error("Failed to load quick replies");
    } finally {
      setLoading(false);
    }
  };

  const showModal = (index = null) => {
    if (index !== null) {
      form.setFieldsValue(cards[index]);
      setEditingIndex(index);
    } else {
      form.resetFields();
      setEditingIndex(null);
    }
    setIsModalOpen(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      if (editingIndex !== null) {
        // Update existing quick reply
        const card = cards[editingIndex];
        await axios.put(
          `${API_URL}/quick-replies/${card.id}`,
          { name: values.title, reply: values.content, type: "text" },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        message.success("Message updated successfully");
      } else {
        // Create new quick reply
        await axios.post(
          `${API_URL}/quick-replies`,
          { name: values.title, reply: values.content, type: "text" },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        message.success("Message added successfully");
      }

      setIsModalOpen(false);
      form.resetFields();
      fetchQuickReplies(); // Refresh list
    } catch (error) {
      console.error("Error saving message:", error);
      message.error("Failed to save message");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
    setEditingIndex(null);
  };

  const handleDelete = async (index) => {
    try {
      setLoading(true);
      const card = cards[index];
      await axios.delete(`${API_URL}/quick-replies/${card.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      message.success("Message deleted successfully");
      fetchQuickReplies(); // Refresh list
    } catch (error) {
      console.error("Error deleting message:", error);
      message.error("Failed to delete message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen ">
      <div className="max-w-7xl mx-auto">
        {!mapping && (
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8 gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-r from-green-700 to-green-900 rounded-xl shadow-lg">
                <MessageCircle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-green-900">
                  Text Messages
                </h3>
                <p className="text-gray-900 text-sm">
                  Manage your automated text responses
                </p>
              </div>
            </div>
            <Button
              type="primary"
              size="large"
              icon={<Plus size={18} />}
              onClick={() => showModal()}
              className="bg-gradient-to-r from-green-900 to-green-900 border-none hover:from-blue-600 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl h-12 px-6"
            >
              Add Message
            </Button>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center p-12">
            <Spin size="large" tip="Loading quick replies..." />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-h-[calc(100vh-220px)] overflow-y-auto pr-2 thin-chat-scrollbar p-3 ">
            {cards.map((card, index) => (
            <div
              key={index}
              className="group bg-white/100 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-400/50 hover:border-green-900 hover:-translate-y-1"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3 flex-1">
                    {mapping && (
                      <div className="relative">
                        <input
                          type="checkbox"
                          checked={isItemSelected("text", card?.title)}
                          onChange={() =>
                            handleCheckboxChange(
                              "text",
                              card?.title,
                              !isItemSelected("text", card?.title),
                              card?.title  // ← Added title as display name
                            )
                          }
                          className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 transition-all"
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-lg font-semibold text-gray-800 truncate mb-1">
                        {card.title}
                      </h4>
                      <div className="flex items-center gap-2">
                        <span className="inline-block w-2 h-2 bg-green-400 rounded-full"></span>
                        <span className="text-xs text-gray-500">Active</span>
                      </div>
                    </div>
                  </div>

                  {!mapping && (
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Button
                        size="small"
                        icon={<Edit size={14} />}
                        onClick={() => showModal(index)}
                        className="text-blue-600 border-blue-300 hover:bg-blue-50 rounded-lg"
                      />
                      <Popconfirm
                        title="Delete Message"
                        description="Are you sure you want to delete this message?"
                        onConfirm={() => handleDelete(index)}
                        okText="Delete"
                        cancelText="Cancel"
                        okButtonProps={{ danger: true }}
                        placement="topRight"
                      >
                        <Button
                          size="small"
                          icon={<Trash2 size={14} />}
                          className="text-red-600 border-red-300 hover:bg-red-50 rounded-lg"
                        />
                      </Popconfirm>
                    </div>
                  )}
                </div>

                <div className="bg-gray-50/80 rounded-xl p-4 border border-gray-100">
                  <p className="text-sm text-gray-700 whitespace-pre-line line-clamp-4 leading-relaxed">
                    {card.content}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                  <span>{card.content.length} characters</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                    Template
                  </span>
                </div>
              </div>
            </div>
          ))}
          </div>
        )}

        <Modal
          title={
            <div className="flex items-center gap-3 pb-4 border-b border-gray-200 p-4">
              <div className="p-2 bg-gradient-to-r from-green-800 to-green-900 rounded-lg">
                <MessageCircle className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-semibold">
                {editingIndex !== null ? "Edit Message" : "Create New Message"}
              </span>
            </div>
          }
          open={isModalOpen}
          onOk={handleOk}
          onCancel={handleCancel}
          width={600}
          centered
          okText={editingIndex !== null ? "Update Message" : "Create Message"}
          cancelText="Cancel"
          okButtonProps={{
            className:
              "bg-gradient-to-r from-green-800 to-green-900 border-none hover:from-blue-600 hover:to-indigo-700 rounded-lg h-10 px-6 m-2",
            size: "large",
          }}
          cancelButtonProps={{
            className:
              "border-gray-300 hover:border-gray-400 rounded-lg h-10 px-6 m-2",
            size: "large",
          }}
        >
          <Form form={form} layout="vertical" className="mt-6 m-4">
            <Form.Item
              name="title"
              label={
                <span className="text-sm font-medium text-gray-700">
                  Message Title
                </span>
              }
              rules={[{ required: true, message: "Please enter a title" }]}
            >
              <Input
                placeholder="Enter a descriptive title for your message"
                className="rounded-xl h-12 border-gray-300 focus:border-blue-500"
              />
            </Form.Item>
            <Form.Item
              name="content"
              label={
                <span className="text-sm font-medium text-gray-700">
                  Message Content
                </span>
              }
              rules={[
                { required: true, message: "Please enter message content" },
              ]}
            >
              <Input.TextArea
                rows={6}
                placeholder="Write your message content here... Use [name] for personalization"
                className="rounded-xl border-gray-300 focus:border-blue-500 resize-none"
                showCount
                maxLength={1000}
              />
            </Form.Item>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-4">
              <p className="text-sm text-blue-800">
                <strong>💡 Pro Tip:</strong> Use placeholders like [name],
                [company] to personalize your messages automatically.
              </p>
            </div>
          </Form>
        </Modal>
      </div>
    </div>
  );
};

export default MessagesTab;
