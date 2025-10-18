import React, { useEffect, useState } from "react";
import {
  List as AntdList,
  Card,
  Row,
  Col,
  Typography,
  Button,
  Input,
  Tag,
  Avatar,
  Checkbox,
  Tooltip,
  Badge,
  Empty,
  Spin,
  message,
} from "antd";
const { Search } = Input;
const { Title, Text } = Typography;
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Plus,
  Edit3,
  Search as SearchIcon,
  Filter,
  MoreVertical,
  Calendar,
  Tag as TagIcon,
  Workflow,
  Clock,
} from "lucide-react";

const FlowsTab = ({ handleCheckboxChange, isItemSelected, mapping }) => {
  const navigate = useNavigate();
  const [selectedFlowId, setSelectedFlowId] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({
    selectedFlowType: "all",
    listData: [],
    searchQuery: "",
  });

  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  // Fetch flows from API
  useEffect(() => {
    fetchFlows();
  }, []);

  const fetchFlows = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/communication/whatsapp/flows`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        // Filter to show only PUBLISHED flows for routing
        const allFlows = response.data.data || [];
        const publishedFlows = allFlows.filter(flow => flow.status === 'PUBLISHED');
        setData(publishedFlows);
        setFormData((prev) => ({ ...prev, listData: publishedFlows }));
      }
    } catch (error) {
      console.error("Error fetching flows:", error);
      message.error("Failed to load flows");
    } finally {
      setLoading(false);
    }
  };

  const createLoad = false;
  const getLoad = loading;
  const publishLoad = false;

  useEffect(() => {
    const filteredData = data?.filter((e) => {
      const matchesSearch =
        (e.flow_name && e.flow_name.toLowerCase().includes(formData.searchQuery.toLowerCase())) ||
        (e.categories && e.categories.toLowerCase().includes(formData.searchQuery.toLowerCase()));
      return matchesSearch;
    });
    setFormData((prev) => ({ ...prev, listData: filteredData }));
  }, [formData?.selectedFlowType, formData?.searchQuery, data]);

  const handleSearch = (value) => {
    setFormData((prev) => ({ ...prev, searchQuery: value }));
  };

  const handleCardClick = (item) => {
    setSelectedFlowId(selectedFlowId === item?.id ? null : item?.id);
  };

  const handleCheckboxClick = (e, item) => {
    e.stopPropagation();
    const isSelected = selectedItems.includes(item.id);
    if (isSelected) {
      setSelectedItems(selectedItems.filter((id) => id !== item.id));
    } else {
      setSelectedItems([...selectedItems, item.id]);
    }
    if (handleCheckboxChange) {
      handleCheckboxChange(item.id, !isSelected);
    }
  };

  const handleEditClick = (e, item) => {
    e.stopPropagation();
    console.log("Edit flow:", item);
    navigate("/screens/1104406411451165");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "PUBLISHED":
        return "success";
      case "DRAFT":
        return "warning";
      case "INACTIVE":
        return "error";
      default:
        return "default";
    }
  };

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case "PUBLISHED":
        return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "DRAFT":
        return "bg-amber-100 text-amber-700 border-amber-200";
      case "INACTIVE":
        return "bg-rose-100 text-rose-700 border-rose-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const truncateFlowName = (name) => {
    return name.length > 20 ? `${name.slice(0, 17)}...` : name;
  };
  console.log(formData, "formData");
  return (
    <div className="min-h-screen p-4">
      {/* Header Section */}
      {!mapping && (
        <div className="bg-white/90 backdrop-blur-lg border border-white/60 rounded-2xl p-4 mb-6 shadow-lg shadow-purple-100/30">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            {/* Title Section */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-purple-600 rounded-2xl blur-md opacity-20"></div>
                <div className="relative p-2 bg-gradient-to-r from-green-800 to-green-900 rounded-2xl shadow-lg">
                  <Workflow className="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-800 via-green-700 to-indigo-700 bg-clip-text text-transparent">
                  Flow Management
                </h1>
                <p className="text-gray-600 text-sm mt-1 flex items-center gap-2">
                  <TagIcon size={14} className="text-green-900" />
                  Design and manage your automated workflows
                </p>
              </div>
            </div>

            {/* Actions Section */}
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
              {/* Search */}
              <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                  <SearchIcon size={18} className="text-gray-400" />
                </div>
                <Input
                  placeholder="Search flows and categories..."
                  value={formData.searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10 pr-4 w-64 h-10 rounded-xl border-gray-200 bg-white/80 backdrop-blur-sm hover:border-green-900 focus:border-green-500 transition-all duration-300 shadow-sm"
                  size="middle"
                />
              </div>

              {/* Add Flow Button */}
              <Button
                type="primary"
                icon={<Plus size={18} />}
                className="bg-gradient-to-r from-green-800 to-green-900 border-none hover:from-green-600 hover:to-green-700 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 rounded-xl h-10 px-6 font-medium text-sm"
              >
                Create New Flow
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Flows Grid */}
      <div className="bg-white/70 backdrop-blur-lg rounded-2xl border border-white/60 shadow-lg shadow-green-100/20">
        <div className="p-6">
          {getLoad ? (
            <div className="flex flex-col justify-center items-center py-16">
              <Spin size="large" className="text-violet-500" />
              <p className="text-gray-500 mt-3 text-base">
                Loading your flows...
              </p>
            </div>
          ) : formData?.listData?.length === 0 ? (
            <div className="py-16">
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={
                  <div className="text-center">
                    <p className="text-gray-500 text-base mb-1">
                      {formData.searchQuery
                        ? "No flows match your search criteria"
                        : "No flows available yet"}
                    </p>
                    <p className="text-gray-400 text-sm">
                      Create your first flow to get started
                    </p>
                  </div>
                }
              />
            </div>
          ) : (
            <Row
              gutter={[16, 16]}
              className="max-h-[60vh] overflow-y-auto custom-scrollbar "
            >
              {formData?.listData?.map((item, index) => (
                <Col xs={24} sm={12} lg={8} key={item.id || index}>
                  <Card
                    className="bg-gray-100"
                    onClick={() => handleCardClick(item)}
                    onMouseEnter={() => setHoveredCard(item.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div
                      className={`
        absolute top-3 right-3 transition-all duration-300 z-10
        ${
          hoveredCard === item.id || selectedItems.includes(item.id)
            ? "opacity-100 scale-100"
            : "opacity-0 scale-75"
        }
      `}
                    >
                      <Tooltip title="Edit Flow" placement="left">
                        <Button
                          type="text"
                          size="small"
                          icon={<Edit3 size={16} />}
                          onClick={(e) => handleEditClick(e, item)}
                          className={`
            rounded-lg transition-all duration-300 shadow-md hover:shadow-lg
            ${
              selectedItems.includes(item.id)
                ? "text-white bg-white/20 hover:bg-white/30 border-white/30"
                : "text-violet-600 bg-white hover:bg-violet-50 border-violet-200"
            }
            w-8 h-8 flex items-center justify-center
          `}
                        />
                      </Tooltip>
                    </div>

                    {/* Checkbox */}
                    {mapping && (
                      <>
                        <Checkbox
                          checked={isItemSelected("flow", index)}
                          onChange={() =>
                            handleCheckboxChange(
                              "flow",
                              index,
                              !isItemSelected("flow", index)
                            )
                          }
                          className={`
          transition-all duration-300 scale-110
          ${selectedItems.includes(item.id) ? "text-white" : "text-violet-500"}
        `}
                        />
                      </>
                    )}

                    <div className="pt-6">
                      {/* Flow Icon */}
                      <div className="flex justify-center mb-4">
                        <div
                          className={`
            p-3 rounded-xl transition-all duration-300
            ${
              selectedItems.includes(item.id)
                ? "bg-gray-200"
                : "bg-gradient-to-br from-green-100 to-green-100"
            }
          `}
                        >
                          <Workflow
                            size={28}
                            className={
                              selectedItems.includes(item.id)
                                ? "text-green-900"
                                : "text-green-900"
                            }
                          />
                        </div>
                      </div>

                      {/* Flow Name */}
                      <div className="text-center mb-3">
                        <div className="flex justify-center items-center gap-1">
                          <h3
                            className={`
              text-lg font-semibold line-clamp-1
              ${
                selectedItems.includes(item.id) ? "text-white" : "text-gray-800"
              }
            `}
                          >
                            {truncateFlowName(item?.flow_name)}
                          </h3>
                          {item?.flow_name && item?.flow_name.length > 18 && (
                            <Tooltip title={item?.flow_name} placement="top">
                              <MoreVertical
                                size={16}
                                className={
                                  selectedItems.includes(item.id)
                                    ? "text-white"
                                    : "text-gray-500"
                                }
                              />
                            </Tooltip>
                          )}
                        </div>

                        {/* Status Badge */}
                        <div className="flex justify-center mt-1">
                          <span
                            className={`
              px-2 py-0.5 rounded-full text-xs font-medium border
              ${
                selectedItems.includes(item.id)
                  ? "bg-white/20 text-white border-white/30"
                  : getStatusBadgeStyle(item?.status)
              }
            `}
                          >
                            {item?.status}
                          </span>
                        </div>
                      </div>

                      {/* Categories */}
                      <div className="flex flex-wrap gap-1.5 justify-center mb-3">
                        {Array.isArray(item?.categories) ? (
                          item.categories.slice(0, 2).map((category, idx) => (
                            <Tag
                              key={idx}
                              className={`
                rounded-full text-xs border-0 px-2 py-0.5
                ${
                  selectedItems.includes(item.id)
                    ? "bg-white/20 text-white"
                    : "bg-violet-50 text-violet-700 hover:bg-violet-100"
                }
              `}
                            >
                              {category}
                            </Tag>
                          ))
                        ) : (
                          <Tag
                            className={`
              rounded-full text-xs border-0 px-2 py-0.5
              ${
                selectedItems.includes(item.id)
                  ? "bg-white/20 text-white"
                  : "bg-violet-50 text-violet-700"
              }
            `}
                          >
                            {item?.categories}
                          </Tag>
                        )}
                        {Array.isArray(item?.categories) &&
                          item.categories.length > 2 && (
                            <Tag
                              className={`
                rounded-full text-xs border-0 px-2 py-0.5
                ${
                  selectedItems.includes(item.id)
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 text-gray-600"
                }
              `}
                            >
                              +{item.categories.length - 2}
                            </Tag>
                          )}
                      </div>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </div>
      </div>
    </div>
  );
};

export default FlowsTab;
