import React, { useState, useEffect, useCallback } from "react";
import { WhatsAppAPI } from "../../../services/api/whatsappAPI";
import { useDispatch, useSelector } from "react-redux";
import { startgetFiles } from "../../../actions/TemplateMedia/TemplateMedia";
import View from "./list/View";
import {
  Card,
  Row,
  Col,
  Button,
  Typography,
  Space,
  Tabs,
  List,
  Avatar,
  Badge,
  Input,
  Select,
  Tag,
  Dropdown,
  Modal,
  Form,
  Divider,
  Statistic,
  Progress,
  Image,
  Tooltip,
  Rate,
  Empty,
  message,
  Pagination,
  Spin,
} from "antd";
import {
  FileTextOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  CopyOutlined,
  SearchOutlined,
  FilterOutlined,
  DownloadOutlined,
  EyeOutlined,
  SendOutlined,
  MoreOutlined,
  StarOutlined,
  MessageOutlined,
  PictureOutlined,
  VideoCameraOutlined,
  FileOutlined,
  LinkOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  ThunderboltOutlined,
  HeartOutlined,
  ShareAltOutlined,
  FolderOpenOutlined,
} from "@ant-design/icons";
import styled from "styled-components";
import TemplatePreviewModel from "./TemplatePreview";

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { Search } = Input;

// Professional Container - WATI/DoubleTick Style
const ModernContainer = styled.div`
  background: #f8f9fa;
  padding: 24px;
  min-height: calc(100vh - 120px);
`;

const StyledCard = styled(Card)`
  border-radius: 12px !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06) !important;
  border: 1px solid #e8e8e8 !important;

  .ant-card-head {
    border-bottom: 1px solid #f0f0f0 !important;
    background: #fafafa !important;
    border-radius: 12px 12px 0 0 !important;
  }

  .ant-card-head-title {
    color: #2c3e50 !important;
    font-weight: 600 !important;
  }
`;

const HeaderSection = styled.div`
  background: white;
  padding: 24px;
  border-radius: 12px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  border: 1px solid #e8e8e8;
`;

const TemplateCard = styled(Card)`
  border-radius: 12px !important;
  transition: all 0.3s ease !important;
  cursor: pointer;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1) !important;
    transform: translateY(-2px);
  }

  .ant-card-meta-title {
    color: #2c3e50 !important;
    font-weight: 600 !important;
  }

  .ant-card-meta-description {
    color: #6b7280 !important;
  }
`;

const MetricCard = styled(Card)`
  text-align: center;
  border-radius: 12px !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06) !important;
  border: 1px solid #e8e8e8 !important;

  .ant-statistic-title {
    color: #6b7280 !important;
    font-size: 14px !important;
  }

  .ant-statistic-content {
    color: #2c3e50 !important;
  }
`;

const ActionButton = styled(Button)`
  border-radius: 8px !important;

  &.ant-btn-primary {
    background: #25d366 !important;
    border-color: #25d366 !important;
  }
`;

const TemplatePreview = styled.div`
  background: #f8f9fa;
  border-radius: 8px;
  padding: 16px;
  margin: 12px 0;
  border-left: 4px solid #25d366;

  .template-header {
    font-weight: 600;
    color: #2c3e50;
    margin-bottom: 8px;
  }

  .template-body {
    color: #374151;
    line-height: 1.5;
  }

  .template-footer {
    color: #6b7280;
    font-size: 12px;
    margin-top: 8px;
  }
`;

const ModernTemplates = () => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState("templates");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [previewVisible, setPreviewVisible] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [importModalVisible, setImportModalVisible] = useState(false);
  const [builderModalVisible, setBuilderModalVisible] = useState(false);
  const [mediaLibraryVisible, setMediaLibraryVisible] = useState(false);
  const [createForm] = Form.useForm();
  const [editForm] = Form.useForm();
  const [categories, setCategories] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [importFile, setImportFile] = useState(null);
  const [libraryTemplates, setLibraryTemplates] = useState([]);
  const [libraryCategories, setLibraryCategories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  const [libraryLoading, setLibraryLoading] = useState(false);
  const [selectedLibraryCategory, setSelectedLibraryCategory] = useState("all");
  const [libraryInitialized, setLibraryInitialized] = useState(false);
  const [librarySearch, setLibrarySearch] = useState("");
  const [metrics, setMetrics] = useState({
    total: 0,
    approved: 0,
    pending: 0,
    usage: 0,
  });
  // FIXED: Add Advanced Filter modal state
  const [advancedFilterVisible, setAdvancedFilterVisible] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState({
    dateRange: null,
    language: "all",
    hasButtons: "all",
    hasMedia: "all",
  });

  // Button Builder State
  const [templateButtons, setTemplateButtons] = useState([]);
  const [showButtonBuilder, setShowButtonBuilder] = useState(false);

  // Template Media Library State
  const templateMediaList = useSelector((state) => {
    const mediaData = state.TemplateMediaUploading?.getList?.data?.media;
    if (!mediaData) return [];

    // Flatten the grouped media (image, video, document) into a single array
    const allMedia = [
      ...(mediaData.image || []),
      ...(mediaData.video || []),
      ...(mediaData.document || []),
    ];

    // Map to the expected format with 'link' property
    return allMedia.map((item) => ({
      id: item.id,
      type: item.type,
      link: item.file_path || item.actual_path,
      created_at: item.created_at,
    }));
  });
  const templateMediaLoading = useSelector(
    (state) => state.TemplateMediaUploading?.getLoad || false
  );

  // FIXED: Only fetch essential data on mount, fetch tab-specific data on tab activation
  useEffect(() => {
    fetchTemplates();
    fetchTemplateMetrics();
    fetchCategories();
    // Analytics and Library data fetched only when their tabs are activated (see tab activation effects below)
  }, []);

  // FIXED: Fetch analytics data only when Analytics tab is activated
  useEffect(() => {
    if (activeTab === "analytics" && !analytics) {
      console.log("📊 Analytics tab activated, fetching analytics data...");
      fetchAnalytics();
    }
  }, [activeTab]);

  const fetchTemplates = async () => {
    try {
      setLoading(true);
      console.log("Fetching templates...");
      // Add cache-busting timestamp to force fresh data
      const response = await WhatsAppAPI.templates.getAll({ _t: Date.now() });
      console.log("Templates API response:", response);

      // Handle the API response structure correctly
      const templatesData = response.data?.data || response.data || {};
      console.log("Extracted templates:", templatesData);

      // Extract templates array from the response
      const templates = templatesData.templates || templatesData || [];
      console.log(
        "Final templates array:",
        Array.isArray(templates) ? templates.length : 0,
        "templates"
      );
      setTemplates(Array.isArray(templates) ? templates : []);
    } catch (error) {
      console.error("Error fetching templates:", error);
      setTemplates([]); // Keep templates empty on error, will show empty state
    } finally {
      setLoading(false);
    }
  };

  const fetchTemplateMetrics = async () => {
    try {
      const response = await WhatsAppAPI.templates.getMetrics();
      console.log("Template metrics response:", response);

      // Handle the API response structure correctly
      const metricsData = response.data?.data || response.data || {};
      console.log("Extracted metrics:", metricsData);

      if (metricsData) {
        setMetrics({
          total: metricsData.total_templates || metricsData.total || 0,
          approved:
            metricsData.templates_by_status?.approved ||
            metricsData.approved ||
            0,
          pending:
            metricsData.templates_by_status?.pending ||
            metricsData.pending ||
            0,
          usage: metricsData.usage || 0,
        });
      }
    } catch (error) {
      console.error("Error fetching template metrics:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await WhatsAppAPI.templates.getCategories();
      console.log("Categories response:", response);

      // Handle the API response structure correctly
      const categoriesData = response.data?.data || response.data || [];
      console.log("Extracted categories:", categoriesData);

      if (response.data?.success !== false) {
        setCategories(categoriesData);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const response = await WhatsAppAPI.templates.getAnalytics();
      console.log("Analytics response:", response);

      // Handle the API response structure correctly
      const analyticsData = response.data?.data || response.data || null;
      console.log("Extracted analytics:", analyticsData);

      if (response.data?.success !== false) {
        setAnalytics(analyticsData);
      }
    } catch (error) {
      console.error("Error fetching analytics:", error);
    }
  };

  const fetchLibraryCategories = useCallback(async () => {
    try {
      console.log("🔄 Fetching library categories...");
      const response = await WhatsAppAPI.templates.library.getCategories();
      console.log("✅ Library categories response:", response);

      const categoriesData = response.data || [];
      console.log("📂 Categories data:", categoriesData);
      setLibraryCategories(categoriesData);
    } catch (error) {
      console.error("❌ Error fetching library categories:", error);
      console.error("Error details:", error.response?.data || error.message);
    }
  }, []);

  const fetchLibraryTemplates = useCallback(async () => {
    try {
      setLibraryLoading(true);
      const params = {};

      if (selectedLibraryCategory && selectedLibraryCategory !== "all") {
        params.category = selectedLibraryCategory;
      }

      if (librarySearch) {
        params.search = librarySearch;
      }

      console.log("🔍 Fetching library templates with params:", params);
      const response = await WhatsAppAPI.templates.library.getTemplates(params);
      console.log("📚 Library templates response:", response);

      const templatesData = response.data || [];
      console.log(
        "📝 Templates data:",
        templatesData.length,
        "templates found"
      );
      setLibraryTemplates(templatesData);
    } catch (error) {
      console.error("❌ Error fetching library templates:", error);
      console.error("Error details:", error.response?.data || error.message);
      setLibraryTemplates([]);
    } finally {
      setLibraryLoading(false);
    }
  }, [selectedLibraryCategory, librarySearch]);

  const handleImportFromLibrary = async (
    libraryTemplate,
    customizations = {}
  ) => {
    try {
      setLoading(true);
      const importData = {
        library_template_id: libraryTemplate.id,
        customize_name: customizations.name || libraryTemplate.name,
        customize_content: customizations.content || libraryTemplate.body_text,
      };

      const response = await WhatsAppAPI.templates.library.import(importData);

      if (response.success) {
        // Show success with imported template details
        const importedTemplate = response.data.template;

        Modal.success({
          title: (
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <CheckCircleOutlined style={{ color: "#52c41a" }} />
              <span>Template Imported Successfully!</span>
            </div>
          ),
          width: 500,
          content: (
            <div style={{ padding: "16px 0" }}>
              <div style={{ marginBottom: 16 }}>
                <Text strong>Template Name: </Text>
                <Text style={{ color: "#25D366" }}>
                  {importedTemplate.name}
                </Text>
              </div>
              <div style={{ marginBottom: 16 }}>
                <Text strong>Status: </Text>
                <Tag color="orange">{importedTemplate.status}</Tag>
              </div>
              <div
                style={{
                  background: "#f6ffed",
                  border: "1px solid #b7eb8f",
                  borderRadius: 6,
                  padding: 12,
                  marginBottom: 16,
                }}
              >
                <Text style={{ fontSize: "13px" }}>
                  {importedTemplate.body_text}
                </Text>
              </div>
              <Text type="secondary" style={{ fontSize: "12px" }}>
                Your template has been submitted to WhatsApp for approval. You
                can edit it in the "My Templates" section.
              </Text>
            </div>
          ),
          okText: "View My Templates",
          onOk: () => {
            setActiveTab("templates"); // Switch to My Templates tab
            fetchTemplates(); // Refresh user templates
            fetchTemplateMetrics();
          },
        });

        // Auto-refresh templates after a short delay
        setTimeout(() => {
          fetchTemplates();
          fetchTemplateMetrics();
        }, 1000);
      } else {
        message.error(
          response.message || "Failed to import template from library"
        );
      }
    } catch (error) {
      console.error("Error importing template from library:", error);

      // Enhanced error handling with retry option
      Modal.error({
        title: "Import Failed",
        content: (
          <div>
            <Text>Failed to import template from library.</Text>
            <br />
            <Text type="secondary" style={{ fontSize: "12px" }}>
              Error:{" "}
              {error.response?.data?.message ||
                error.message ||
                "Unknown error"}
            </Text>
          </div>
        ),
        okText: "Try Again",
        onOk: () => {
          // Offer to retry with customization
          showCustomizationModal(libraryTemplate);
        },
      });
    } finally {
      setLoading(false);
    }
  };

  // FIXED: Fetch library categories and templates when library tab is activated
  useEffect(() => {
    if (activeTab === "library") {
      console.log("📚 Library tab activated, ensuring category is set to all");
      if (selectedLibraryCategory !== "all") {
        setSelectedLibraryCategory("all");
      }
      if (!libraryInitialized) {
        setLibraryInitialized(true);
        // FIXED: Fetch both categories and templates
        fetchLibraryCategories();
        fetchLibraryTemplates();
      }
    }
  }, [activeTab]);

  // Reset current page when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedLibraryCategory, librarySearch]);

  // Update library templates when filters change - DEBOUNCED VERSION
  useEffect(() => {
    let timeoutId;
    if (libraryInitialized && activeTab === "library") {
      console.log(
        "🔄 Filter change detected, refetching library templates after delay"
      );
      timeoutId = setTimeout(() => {
        fetchLibraryTemplates();
      }, 300); // 300ms debounce
    }
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [selectedLibraryCategory, librarySearch, libraryInitialized, activeTab]);

  const showCustomizationModal = (template) => {
    Modal.confirm({
      title: (
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <EditOutlined style={{ color: "#25D366" }} />
          <span>Customize Template</span>
        </div>
      ),
      width: 600,
      content: (
        <div style={{ padding: "16px 0" }}>
          <div style={{ marginBottom: 16 }}>
            <Text strong>Original Template: </Text>
            <Text type="secondary">{template.name}</Text>
          </div>
          <Form layout="vertical">
            <Form.Item label="Template Name" style={{ marginBottom: 12 }}>
              <Input
                placeholder="Enter custom template name"
                defaultValue={template.name}
                onChange={(e) => (template.customName = e.target.value)}
              />
            </Form.Item>
            <Form.Item label="Template Content" style={{ marginBottom: 12 }}>
              <Input.TextArea
                placeholder="Customize your template content"
                defaultValue={template.body_text}
                rows={6}
                onChange={(e) => (template.customContent = e.target.value)}
                showCount
                maxLength={1024}
              />
            </Form.Item>
            <div
              style={{
                background: "#f6ffed",
                border: "1px solid #b7eb8f",
                borderRadius: 6,
                padding: 12,
                marginTop: 8,
              }}
            >
              <Text strong style={{ color: "#389e0d", fontSize: "12px" }}>
                💡 Variables Available:
              </Text>
              <div style={{ marginTop: 4 }}>
                {template.variables?.map((variable) => (
                  <Tag
                    key={variable}
                    size="small"
                    color="green"
                    style={{ margin: "2px" }}
                  >
                    {`{{${variable}}}`}
                  </Tag>
                ))}
              </div>
            </div>
          </Form>
        </div>
      ),
      okText: "Import Customized Template",
      cancelText: "Cancel",
      okButtonProps: {
        type: "primary",
        style: { background: "#25D366", borderColor: "#25D366" },
      },
      onOk: () =>
        handleImportFromLibrary(template, {
          name: template.customName || template.name,
          content: template.customContent || template.body_text,
        }),
    });
  };

  const handleImportFile = async () => {
    if (!importFile) {
      message.error("Please select a file to import");
      return;
    }

    try {
      setLoading(true);
      const response = await WhatsAppAPI.templates.importTemplates(importFile);
      if (response.success) {
        message.success(
          `Successfully imported ${response.data.imported} templates`
        );
        setImportModalVisible(false);
        setImportFile(null);
        fetchTemplates();
        fetchAnalytics();
      }
    } catch (error) {
      console.error("Error importing templates:", error);
      message.error("Failed to import templates. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleExportTemplates = async (format = "json") => {
    try {
      const response = await WhatsAppAPI.templates.exportTemplates({
        format,
        category: selectedCategory !== "all" ? selectedCategory : undefined,
      });

      if (format === "csv") {
        // Handle CSV blob download
        const url = window.URL.createObjectURL(new Blob([response]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "templates_export.csv");
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else {
        // Handle JSON download
        const dataStr = JSON.stringify(response, null, 2);
        const dataUri =
          "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
        const exportFileDefaultName = "templates_export.json";
        const linkElement = document.createElement("a");
        linkElement.setAttribute("href", dataUri);
        linkElement.setAttribute("download", exportFileDefaultName);
        linkElement.click();
      }

      message.success("Templates exported successfully!");
    } catch (error) {
      console.error("Error exporting templates:", error);
      message.error("Failed to export templates. Please try again.");
    }
  };

  const handleCreateTemplate = async (templateData) => {
    try {
      setLoading(true);

      // Check for duplicate template names
      const duplicateTemplate = templates.find(
        (t) =>
          t.name && t.name.toLowerCase() === templateData.name.toLowerCase()
      );

      if (duplicateTemplate) {
        Modal.error({
          title: "Duplicate Template Name",
          content: `A template with the name "${templateData.name}" already exists. Please choose a different name for your template.`,
        });
        setLoading(false);
        return;
      }

      // Explicitly include templateButtons in the submission
      const dataWithButtons = {
        ...templateData,
        buttons: templateButtons.length > 0 ? templateButtons : undefined,
      };

      console.log("📤 Submitting template:", templateData.name || "Unnamed");
      const response = await WhatsAppAPI.templates.create(dataWithButtons);

      if (response.success) {
        const createdTemplate = response.data;

        // Show detailed success modal
        Modal.success({
          title: (
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <CheckCircleOutlined style={{ color: "#52c41a" }} />
              <span>Template Created Successfully!</span>
            </div>
          ),
          width: 500,
          content: (
            <div style={{ padding: "16px 0" }}>
              <div style={{ marginBottom: 16 }}>
                <Text strong>Template Name: </Text>
                <Text style={{ color: "#25D366" }}>
                  {createdTemplate.name || templateData.name}
                </Text>
              </div>
              <div style={{ marginBottom: 16 }}>
                <Text strong>Category: </Text>
                <Tag color="blue">
                  {createdTemplate.category || templateData.category}
                </Tag>
              </div>
              <div
                style={{
                  background: "#f6ffed",
                  border: "1px solid #b7eb8f",
                  borderRadius: 6,
                  padding: 12,
                  marginBottom: 16,
                }}
              >
                <Text style={{ fontSize: "13px" }}>
                  {createdTemplate.body_text || templateData.body_text}
                </Text>
              </div>
              <Text type="secondary" style={{ fontSize: "12px" }}>
                Your template has been submitted to WhatsApp for approval. You
                can view and manage it in your templates.
              </Text>
            </div>
          ),
          okText: "View My Templates",
          onOk: () => {
            setActiveTab("templates"); // Switch to My Templates tab
          },
        });

        // Clear form and close modal
        setCreateModalVisible(false);
        setSelectedTemplate(null);
        setTemplateButtons([]);
        createForm.resetFields();

        // Refresh templates
        fetchTemplates();
        fetchTemplateMetrics();
      } else {
        message.error(response.message || "Failed to create template");
      }
    } catch (error) {
      console.error("Error creating template:", error);

      Modal.error({
        title: "Template Creation Failed",
        content: (
          <div>
            <Text>
              Failed to create template. Please check your input and try again.
            </Text>
            <br />
            <Text type="secondary" style={{ fontSize: "12px" }}>
              Error:{" "}
              {error.response?.data?.message ||
                error.message ||
                "Unknown error"}
            </Text>
          </div>
        ),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEditTemplate = async (templateData) => {
    try {
      setLoading(true);

      // Explicitly include templateButtons in the submission if they were modified
      const dataWithButtons = {
        ...templateData,
        buttons:
          templateButtons.length > 0
            ? templateButtons
            : selectedTemplate.buttons || [],
      };

      console.log("📤 Updating template with data:", dataWithButtons);
      const response = await WhatsAppAPI.templates.update(
        selectedTemplate.id,
        dataWithButtons
      );

      if (response.success) {
        message.success("Template updated successfully!");
        setEditModalVisible(false);
        setSelectedTemplate(null);
        setTemplateButtons([]);

        // FIXED: Force refresh with cache-busting and wait for completion
        console.log("🔄 Refreshing templates after edit...");
        await fetchTemplates();
        await fetchTemplateMetrics();

        // Force a small delay to ensure backend cache is cleared
        setTimeout(async () => {
          await fetchTemplates();
        }, 500);
      }
    } catch (error) {
      console.error("Error updating template:", error);
      message.error("Failed to update template. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTemplate = async (templateId) => {
    try {
      console.log("🗑️ Deleting template with ID:", templateId);
      console.log("Current templates count:", templates.length);
      setLoading(true);

      const response = await WhatsAppAPI.templates.delete(templateId);
      console.log("Delete response:", response);

      if (response.success) {
        message.success("Template deleted successfully!");

        // FIXED: Multiple refresh attempts to ensure UI updates
        console.log("🔄 Refreshing templates from server immediately...");
        await fetchTemplates();
        await fetchTemplateMetrics();

        // Force a small delay to ensure backend processes deletion
        setTimeout(async () => {
          console.log("🔄 Second refresh after delay...");
          await fetchTemplates();
        }, 500);
      } else {
        message.error(response.message || "Failed to delete template");
      }
    } catch (error) {
      console.error("❌ Error deleting template:", error);
      console.error("Error response:", error.response?.data);
      message.error(
        error.response?.data?.message ||
          "Failed to delete template. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleImportTemplate = async (importData) => {
    try {
      setLoading(true);
      // Implement import logic - could be from file or another system
      message.success("Template imported successfully!");
      setImportModalVisible(false);
      fetchTemplates(); // Refresh the list
    } catch (error) {
      console.error("Error importing template:", error);
      message.error("Failed to import template. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // FIXED: Issue #4 - Favorite toggle handler
  const handleToggleFavorite = async (template) => {
    try {
      const templateId = template.id;
      const currentFavoriteStatus = template.is_favorite || false;

      console.log(
        `⭐ Toggling favorite for template: ${template.name} (ID: ${templateId})`
      );

      const response = await WhatsAppAPI.templates.toggleFavorite(templateId);

      if (response.success) {
        const newStatus = !currentFavoriteStatus;
        message.success(
          newStatus ? "Added to favorites" : "Removed from favorites"
        );

        // Refresh templates to show updated favorite status
        await fetchTemplates();
      } else {
        message.error(response.message || "Failed to update favorite status");
      }
    } catch (error) {
      console.error("Error toggling favorite:", error);
      message.error("Failed to update favorite status. Please try again.");
    }
  };

  // Template Media Library Functions
  const handleOpenMediaLibrary = () => {
    setMediaLibraryVisible(true);
    // Fetch template media when opening modal
    dispatch(startgetFiles());
  };

  const handleSelectMedia = (media) => {
    // Set the selected media URL in the form - handle multiple path formats
    const mediaUrl =
      media.link || media.url || media.file_path || media.path || "";

    if (!mediaUrl) {
      message.error(
        "Selected media has no valid URL. Please try another media file."
      );
      return;
    }

    // Update the appropriate form based on which modal is open
    if (editModalVisible) {
      editForm.setFieldsValue({ header_url: mediaUrl });
    } else {
      createForm.setFieldsValue({ header_url: mediaUrl });
    }

    setMediaLibraryVisible(false);
    message.success(
      `Media selected: ${media.original_name || media.type || "Media"}`
    );
  };

  // Button Management Handlers
  const handleAddButton = () => {
    if (templateButtons.length >= 3) {
      message.warning("Maximum 3 buttons allowed per template");
      return;
    }
    setTemplateButtons([...templateButtons, { type: "QUICK_REPLY", text: "" }]);
  };

  const handleRemoveButton = (index) => {
    const newButtons = templateButtons.filter((_, i) => i !== index);
    setTemplateButtons(newButtons);
    // Update form field
    createForm.setFieldsValue({ buttons: newButtons });
  };

  const handleButtonChange = (index, field, value) => {
    const newButtons = [...templateButtons];
    newButtons[index] = { ...newButtons[index], [field]: value };

    // Clear type-specific fields when type changes
    if (field === "type") {
      if (value === "QUICK_REPLY") {
        delete newButtons[index].phone_number;
        delete newButtons[index].url;
      } else if (value === "PHONE_NUMBER") {
        delete newButtons[index].url;
      } else if (value === "URL") {
        delete newButtons[index].phone_number;
      }
    }

    setTemplateButtons(newButtons);
    // Update form field
    createForm.setFieldsValue({ buttons: newButtons });
  };

  // Dynamic categories from API with 'All' option
  const dynamicCategories = [
    {
      key: "all",
      name: "All Templates",
      count: analytics?.overview?.total_templates || 0,
      color: "#1677ff",
      icon: "AppstoreOutlined",
    },
    ...categories,
  ];

  // FIXED: Template categories for My Templates dropdown (not library categories)
  const templateCategoriesForDropdown = [
    { value: "all", label: "All Categories", count: templates.length },
    ...categories.map((cat) => ({
      value: cat.value || cat.key || cat.name?.toLowerCase(),
      label: cat.label || cat.name,
      count:
        cat.count ||
        templates.filter(
          (t) =>
            t.category?.toLowerCase() ===
            (cat.value || cat.key || cat.name)?.toLowerCase()
        ).length,
    })),
  ];

  const overviewMetrics = analytics
    ? [
        {
          title: "Total Templates",
          value: analytics.overview.total_templates,
          icon: <FileTextOutlined />,
          color: "#1890ff",
        },
        {
          title: "Approved",
          value: analytics.overview.approved,
          icon: <CheckCircleOutlined />,
          color: "#52c41a",
        },
        {
          title: "Pending Review",
          value: analytics.overview.pending,
          icon: <ClockCircleOutlined />,
          color: "#fa8c16",
        },
        {
          title: "Rejected",
          value: analytics.overview.rejected,
          icon: <ExclamationCircleOutlined />,
          color: "#ff4d4f",
        },
      ]
    : [
        {
          title: "Total Templates",
          value: 0,
          icon: <FileTextOutlined />,
          color: "#1890ff",
        },
        {
          title: "Approved",
          value: 0,
          icon: <CheckCircleOutlined />,
          color: "#52c41a",
        },
        {
          title: "Pending Review",
          value: 0,
          icon: <ClockCircleOutlined />,
          color: "#fa8c16",
        },
        {
          title: "Rejected",
          value: 0,
          icon: <ExclamationCircleOutlined />,
          color: "#ff4d4f",
        },
      ];

  // FIXED: Filter templates based on all filters (category, status, search, advanced)
  const displayTemplates = templates.filter((template) => {
    // Filter by category
    if (
      selectedCategory !== "all" &&
      template.category?.toLowerCase() !== selectedCategory.toLowerCase()
    ) {
      return false;
    }

    // Filter by status
    if (
      selectedStatus !== "all" &&
      template.status?.toLowerCase() !== selectedStatus.toLowerCase()
    ) {
      return false;
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesName = template.name?.toLowerCase().includes(query);
      const matchesContent = template.body_text?.toLowerCase().includes(query);
      const matchesCategory = template.category?.toLowerCase().includes(query);
      if (!(matchesName || matchesContent || matchesCategory)) {
        return false;
      }
    }

    // FIXED: Apply advanced filters
    if (
      advancedFilters.language !== "all" &&
      template.language !== advancedFilters.language
    ) {
      return false;
    }

    if (advancedFilters.hasButtons !== "all") {
      const hasButtons = template.buttons && template.buttons.length > 0;
      if (advancedFilters.hasButtons === "yes" && !hasButtons) return false;
      if (advancedFilters.hasButtons === "no" && hasButtons) return false;
    }

    if (advancedFilters.hasMedia !== "all") {
      const hasMedia = template.header_url || template.media;
      if (advancedFilters.hasMedia === "yes" && !hasMedia) return false;
      if (advancedFilters.hasMedia === "no" && hasMedia) return false;
    }

    return true;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "success";
      case "pending":
        return "warning";
      case "rejected":
        return "error";
      default:
        return "default";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "text":
        return <MessageOutlined />;
      case "media":
        return <PictureOutlined />;
      case "interactive":
        return <ThunderboltOutlined />;
      default:
        return <FileTextOutlined />;
    }
  };

  const tabItems = [
    // {
    //   key: "overview",
    //   label: "Overview",
    //   children: (
    //     <Row gutter={[24, 24]}>
    //       {overviewMetrics.map((metric, index) => (
    //         <Col xs={24} sm={12} lg={6} key={index}>
    //           <MetricCard>
    //             <Statistic
    //               title={metric.title}
    //               value={metric.value}
    //               prefix={
    //                 <div style={{ color: metric.color }}>{metric.icon}</div>
    //               }
    //             />
    //           </MetricCard>
    //         </Col>
    //       ))}

    //       <Col xs={24} lg={16}>
    //         <StyledCard title="📈 Template Performance">
    //           {analytics &&
    //           analytics.most_used &&
    //           analytics.most_used.length > 0 ? (
    //             <div>
    //               <Title level={5} style={{ marginBottom: 16 }}>
    //                 Top Performing Templates
    //               </Title>
    //               <List
    //                 dataSource={analytics.most_used.slice(0, 5)}
    //                 renderItem={(template, index) => (
    //                   <List.Item
    //                     key={template.id || index}
    //                     style={{
    //                       padding: "12px 16px",
    //                       background: index === 0 ? "#f6ffed" : "transparent",
    //                       borderRadius: 8,
    //                       marginBottom: 8,
    //                     }}
    //                   >
    //                     <List.Item.Meta
    //                       avatar={
    //                         <div
    //                           style={{
    //                             width: 40,
    //                             height: 40,
    //                             borderRadius: "50%",
    //                             background: index === 0 ? "#52c41a" : "#1890ff",
    //                             color: "white",
    //                             display: "flex",
    //                             alignItems: "center",
    //                             justifyContent: "center",
    //                             fontWeight: "bold",
    //                           }}
    //                         >
    //                           #{index + 1}
    //                         </div>
    //                       }
    //                       title={
    //                         <Space>
    //                           <Text strong>{template.name}</Text>
    //                           {index === 0 && (
    //                             <Badge
    //                               count="Top"
    //                               style={{ backgroundColor: "#52c41a" }}
    //                             />
    //                           )}
    //                         </Space>
    //                       }
    //                       description={
    //                         <Space split={<Divider type="vertical" />}>
    //                           <Text type="secondary">
    //                             <SendOutlined />{" "}
    //                             {template.sent_count ||
    //                               template.usage_count ||
    //                               0}{" "}
    //                             sent
    //                           </Text>
    //                           <Text type="secondary">
    //                             <CheckCircleOutlined
    //                               style={{ color: "#52c41a" }}
    //                             />{" "}
    //                             {template.delivery_rate || 0}% delivered
    //                           </Text>
    //                           <Tag color={getStatusColor(template.status)}>
    //                             {template.status}
    //                           </Tag>
    //                         </Space>
    //                       }
    //                     />
    //                     <Progress
    //                       percent={template.delivery_rate || 0}
    //                       strokeColor="#52c41a"
    //                       style={{ width: 100 }}
    //                     />
    //                   </List.Item>
    //                 )}
    //               />

    //               {analytics.recent_activity &&
    //                 analytics.recent_activity.length > 0 && (
    //                   <>
    //                     <Divider />
    //                     <Title
    //                       level={5}
    //                       style={{ marginTop: 16, marginBottom: 16 }}
    //                     >
    //                       Recent Activity
    //                     </Title>
    //                     <List
    //                       size="small"
    //                       dataSource={analytics.recent_activity.slice(0, 5)}
    //                       renderItem={(activity) => (
    //                         <List.Item key={activity.id}>
    //                           <Text type="secondary" style={{ fontSize: 12 }}>
    //                             <ClockCircleOutlined />{" "}
    //                             {activity.timestamp || "Recently"}
    //                           </Text>
    //                           <Text>{activity.template_name}</Text>
    //                           <Tag
    //                             color={
    //                               activity.action === "created"
    //                                 ? "blue"
    //                                 : activity.action === "approved"
    //                                 ? "green"
    //                                 : "orange"
    //                             }
    //                           >
    //                             {activity.action}
    //                           </Tag>
    //                         </List.Item>
    //                       )}
    //                     />
    //                   </>
    //                 )}
    //             </div>
    //           ) : (
    //             <div
    //               style={{ textAlign: "center", padding: 40, color: "#999" }}
    //             >
    //               <MessageOutlined style={{ fontSize: 48, marginBottom: 16 }} />
    //               <br />
    //               <Title level={4} style={{ color: "#999" }}>
    //                 Template Analytics
    //               </Title>
    //               <Paragraph style={{ color: "#999" }}>
    //                 {loading
    //                   ? "Loading analytics data..."
    //                   : "No performance data available yet. Start using templates to see analytics."}
    //               </Paragraph>
    //             </div>
    //           )}
    //         </StyledCard>
    //       </Col>

    //       <Col xs={24} lg={8}>
    //         <StyledCard title="📂 Popular Categories">
    //           <Space direction="vertical" style={{ width: "100%" }}>
    //             {dynamicCategories.slice(1).map((category, index) => (
    //               <div
    //                 key={category.key}
    //                 style={{
    //                   marginBottom: 16,
    //                   padding: 12,
    //                   background:
    //                     selectedCategory === category.key
    //                       ? "#f0f9ff"
    //                       : "transparent",
    //                   borderRadius: 8,
    //                   cursor: "pointer",
    //                   border:
    //                     selectedCategory === category.key
    //                       ? "1px solid #1677ff"
    //                       : "1px solid transparent",
    //                 }}
    //                 onClick={() => setSelectedCategory(category.key)}
    //               >
    //                 <div
    //                   style={{
    //                     display: "flex",
    //                     justifyContent: "space-between",
    //                     alignItems: "center",
    //                     marginBottom: 8,
    //                   }}
    //                 >
    //                   <Space>
    //                     <span style={{ color: category.color }}>
    //                       {category.icon === "SmileOutlined"
    //                         ? "😊"
    //                         : category.icon === "RocketOutlined"
    //                         ? "🚀"
    //                         : category.icon === "SafetyOutlined"
    //                         ? "🔐"
    //                         : category.icon === "CustomerServiceOutlined"
    //                         ? "💬"
    //                         : category.icon === "DollarOutlined"
    //                         ? "💳"
    //                         : "📋"}
    //                     </span>
    //                     <Text strong={selectedCategory === category.key}>
    //                       {category.name}
    //                     </Text>
    //                   </Space>
    //                   <Badge
    //                     count={category.count}
    //                     style={{ backgroundColor: category.color }}
    //                   />
    //                 </div>
    //                 {category.count > 0 && analytics && (
    //                   <Progress
    //                     percent={
    //                       (category.count /
    //                         analytics.overview.total_templates) *
    //                       100
    //                     }
    //                     strokeColor={category.color}
    //                     showInfo={false}
    //                     size="small"
    //                   />
    //                 )}
    //               </div>
    //             ))}
    //           </Space>
    //         </StyledCard>
    //       </Col>
    //     </Row>
    //   ),
    // },
    {
      key: "templates",
      label: "My Templates",
      children: (
        <div>
          <div
            style={{
              marginBottom: 24,
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <Space wrap>
              <Search
                placeholder="Search templates..."
                style={{ width: 300 }}
                enterButton={<SearchOutlined />}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onSearch={(value) => setSearchQuery(value)}
                allowClear
              />
              <Select
                value={selectedCategory}
                onChange={setSelectedCategory}
                style={{ width: 200 }}
              >
                {templateCategoriesForDropdown.map((cat) => (
                  <Option key={cat.value} value={cat.value}>
                    {cat.label} ({cat.count})
                  </Option>
                ))}
              </Select>
              <Select
                value={selectedStatus}
                onChange={setSelectedStatus}
                style={{ width: 120 }}
              >
                <Option value="all">All Status</Option>
                <Option value="approved">Approved</Option>
                <Option value="pending">Pending</Option>
                <Option value="rejected">Rejected</Option>
              </Select>
            </Space>
            <Space>
              <Button
                icon={<FilterOutlined />}
                onClick={() => setAdvancedFilterVisible(true)}
              >
                Advanced Filter
              </Button>
              <Dropdown
                menu={{
                  items: [
                    {
                      key: "export-json",
                      label: "Export as JSON",
                      icon: <FileOutlined />,
                      onClick: () => handleExportTemplates("json"),
                    },
                    {
                      key: "export-csv",
                      label: "Export as CSV",
                      icon: <FileOutlined />,
                      onClick: () => handleExportTemplates("csv"),
                    },
                  ],
                }}
                trigger={["click"]}
              >
                <Button icon={<DownloadOutlined />}>Export</Button>
              </Dropdown>
              <Button
                icon={<DownloadOutlined />}
                onClick={() => setImportModalVisible(true)}
              >
                📥 Import Template
              </Button>
              <Button
                icon={<ThunderboltOutlined />}
                onClick={() => setBuilderModalVisible(true)}
              >
                🛠️ Template Builder
              </Button>
              <ActionButton
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setCreateModalVisible(true)}
              >
                ✏️ Create Template
              </ActionButton>
            </Space>
          </div>

          <Row gutter={[24, 24]}>
            {(() => {
              // Calculate pagination for templates
              const startIndex = (currentPage - 1) * pageSize;
              const endIndex = startIndex + pageSize;
              const paginatedTemplates = displayTemplates.slice(
                startIndex,
                endIndex
              );

              return paginatedTemplates.map((template) => (
                <Col xs={24} lg={8} key={template.id}>
                  <TemplateCard
                    actions={[
                      <Tooltip title="Preview">
                        <Button
                          type="text"
                          icon={<EyeOutlined />}
                          onClick={() => {
                            setSelectedTemplate(template);
                            setPreviewVisible(true);
                          }}
                        />
                      </Tooltip>,
                      <Tooltip title="Edit">
                        <Button
                          type="text"
                          icon={<EditOutlined />}
                          onClick={() => {
                            setSelectedTemplate(template);
                            setTemplateButtons(template.buttons || []);
                            setEditModalVisible(true);
                          }}
                        />
                      </Tooltip>,
                      <Tooltip title="Copy">
                        <Button
                          type="text"
                          icon={<CopyOutlined />}
                          onClick={() => {
                            navigator.clipboard.writeText(template.body_text);
                            message.success(
                              "Template content copied to clipboard!"
                            );
                          }}
                        />
                      </Tooltip>,
                      <Tooltip title="Delete">
                        <Button
                          type="text"
                          danger
                          icon={<DeleteOutlined />}
                          onClick={() => {
                            Modal.confirm({
                              title: "Delete Template",
                              content: `Are you sure you want to delete "${template.name}"?`,
                              okText: "Delete",
                              okType: "danger",
                              onOk: async () => {
                                try {
                                  const response =
                                    await WhatsAppAPI.templates.delete(
                                      template.id
                                    );

                                  if (response.success) {
                                    message.success(
                                      "Template deleted successfully!"
                                    );

                                    // Immediately refresh templates from server (no local state manipulation)
                                    await Promise.all([
                                      fetchTemplates(),
                                      fetchTemplateMetrics(),
                                    ]);
                                  } else {
                                    message.error(
                                      response.message ||
                                        "Failed to delete template"
                                    );
                                  }
                                } catch (error) {
                                  console.error("Delete error:", error);
                                  message.error(
                                    error.response?.data?.message ||
                                      "Failed to delete template"
                                  );
                                }
                              },
                            });
                          }}
                        />
                      </Tooltip>,
                      <Dropdown
                        menu={{
                          items: [
                            {
                              key: "duplicate",
                              label: "Copy & Create New Template",
                              icon: <CopyOutlined />,
                              onClick: () => {
                                const duplicatedTemplate = {
                                  ...template,
                                  name: template.name + "_copy",
                                  id: null, // Remove ID to create new instead of edit
                                };
                                setSelectedTemplate(duplicatedTemplate);
                                setCreateModalVisible(true);

                                // Show success message
                                message.success(
                                  `Template "${template.name}" copied to create new template`
                                );
                              },
                            },
                            {
                              key: "share",
                              label: "Share",
                              icon: <ShareAltOutlined />,
                              onClick: () =>
                                message.info(
                                  "Share functionality coming soon!"
                                ),
                            },
                            {
                              key: "delete",
                              label: "Delete",
                              icon: <DeleteOutlined />,
                              danger: true,
                              onClick: () => {
                                console.log(
                                  "🗑️ Delete menu clicked for template:",
                                  template
                                );
                                Modal.confirm({
                                  title: "Delete Template",
                                  content: `Are you sure you want to delete "${template.name}"?`,
                                  okText: "Delete",
                                  okType: "danger",
                                  onOk: async () => {
                                    console.log(
                                      "✅ Delete confirmed for ID:",
                                      template.id
                                    );
                                    await handleDeleteTemplate(template.id);
                                  },
                                });
                              },
                            },
                          ],
                        }}
                      >
                        <Button type="text" icon={<MoreOutlined />} />
                      </Dropdown>,
                    ]}
                  >
                    <Card.Meta
                      avatar={
                        <Avatar
                          icon={getTypeIcon(template.type)}
                          style={{ background: "#25D366" }}
                        />
                      }
                      title={
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <span>{template.name}</span>
                          <Tooltip
                            title={
                              template.is_favorite
                                ? "Remove from favorites"
                                : "Add to favorites"
                            }
                          >
                            <StarOutlined
                              style={{
                                fontSize: "18px",
                                color: template.is_favorite
                                  ? "#faad14"
                                  : "#d9d9d9",
                                cursor: "pointer",
                                transition: "all 0.3s ease",
                              }}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleFavorite(template);
                              }}
                              onMouseEnter={(e) => {
                                e.target.style.transform = "scale(1.2)";
                              }}
                              onMouseLeave={(e) => {
                                e.target.style.transform = "scale(1)";
                              }}
                            />
                          </Tooltip>
                        </div>
                      }
                      description={
                        <div>
                          <Tag color={getStatusColor(template.status)}>
                            {template.status.toUpperCase()}
                          </Tag>
                          <Tag>{template.category}</Tag>
                          <Tag>{template.language.toUpperCase()}</Tag>
                        </div>
                      }
                    />

                    <div style={{ marginTop: 16 }}>
                      <Row gutter={16}>
                        <Col span={12}>
                          <Statistic
                            title="Usage"
                            value={template.usage || 0}
                            valueStyle={{ fontSize: 16 }}
                          />
                        </Col>
                        <Col span={12}>
                          <Statistic
                            title="Rating"
                            value={template.rating || 0}
                            precision={1}
                            suffix="/5.0"
                            valueStyle={{ fontSize: 16, color: "#fa8c16" }}
                          />
                        </Col>
                      </Row>

                      {template.media && (
                        <div style={{ marginTop: 12 }}>
                          <Image
                            src={template.media}
                            width="100%"
                            height={100}
                            style={{ borderRadius: 8, objectFit: "cover" }}
                            preview={false}
                          />
                        </div>
                      )}

                      <div style={{ marginTop: 12 }}>
                        <Text type="secondary" style={{ fontSize: "12px" }}>
                          Created:{" "}
                          {new Date(template.created).toLocaleDateString()}
                        </Text>
                      </div>
                    </div>
                  </TemplateCard>
                </Col>
              ));
            })()}
          </Row>

          {/* Professional Pagination for Templates */}
          {displayTemplates.length > 0 && (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 32,
                padding: "16px 0",
                borderTop: "1px solid #f0f0f0",
              }}
            >
              <div>
                <Text type="secondary" style={{ fontSize: 14 }}>
                  Showing {(currentPage - 1) * pageSize + 1}-
                  {Math.min(currentPage * pageSize, displayTemplates.length)} of{" "}
                  {displayTemplates.length} templates
                </Text>
              </div>
              <Pagination
                current={currentPage}
                total={displayTemplates.length}
                pageSize={pageSize}
                onChange={(page, newPageSize) => {
                  setCurrentPage(page);
                  if (newPageSize !== pageSize) {
                    setPageSize(newPageSize);
                    setCurrentPage(1); // Reset to first page when page size changes
                  }
                }}
                showSizeChanger
                showQuickJumper
                pageSizeOptions={["6", "12", "24", "48"]}
                showTotal={(total, range) =>
                  `${range[0]}-${range[1]} of ${total} templates`
                }
              />
            </div>
          )}
        </div>
      ),
    },
    // {
    //   key: "builder",
    //   label: "Template Builder",
    //   children: (
    //     <Row gutter={[24, 24]}>
    //       <Col span={24}>
    //         <StyledCard
    //           title="Create New Template"
    //           extra={
    //             <ActionButton type="primary" icon={<PlusOutlined />}>
    //               Start Building
    //             </ActionButton>
    //           }
    //         >
    //           <div style={{ textAlign: "center", padding: 60, color: "#999" }}>
    //             <FileTextOutlined style={{ fontSize: 64, marginBottom: 24 }} />
    //             <br />
    //             <Title level={3} style={{ color: "#999" }}>
    //               Template Builder
    //             </Title>
    //             <Paragraph
    //               style={{
    //                 color: "#999",
    //                 maxWidth: 400,
    //                 margin: "0 auto 24px",
    //               }}
    //             >
    //               Create professional WhatsApp Business templates with our
    //               drag-and-drop builder. Add text, media, buttons, and
    //               interactive elements.
    //             </Paragraph>

    //             <Space size="large">
    //               <div style={{ textAlign: "center" }}>
    //                 <Avatar
    //                   size={48}
    //                   icon={<MessageOutlined />}
    //                   style={{ background: "#1890ff" }}
    //                 />
    //                 <br />
    //                 <Text strong>Text Template</Text>
    //               </div>
    //               <div style={{ textAlign: "center" }}>
    //                 <Avatar
    //                   size={48}
    //                   icon={<PictureOutlined />}
    //                   style={{ background: "#52c41a" }}
    //                 />
    //                 <br />
    //                 <Text strong>Media Template</Text>
    //               </div>
    //               <div style={{ textAlign: "center" }}>
    //                 <Avatar
    //                   size={48}
    //                   icon={<ThunderboltOutlined />}
    //                   style={{ background: "#fa8c16" }}
    //                 />
    //                 <br />
    //                 <Text strong>Interactive Template</Text>
    //               </div>
    //             </Space>
    //           </div>
    //         </StyledCard>
    //       </Col>
    //     </Row>
    //   ),
    // },
    {
      key: "library",
      label: "📚 Template Library",
      children: (
        <div
          style={{ background: "#f8f9fa", minHeight: "100vh", display: "flex" }}
        >
          {/* Left Sidebar - Categories */}
          <div
            style={{
              width: "320px",
              background: "white",
              borderRight: "1px solid #e8e8e8",
              height: "100vh",
              overflow: "auto",
            }}
          >
            {/* Sidebar Header */}
            <div
              style={{
                padding: "20px",
                borderBottom: "1px solid #f0f0f0",
                position: "sticky",
                top: 0,
                background: "white",
                zIndex: 10,
              }}
            >
              <Title
                level={4}
                style={{ margin: 0, color: "#1890ff", fontSize: "18px" }}
              >
                📚 Template Library
              </Title>
              <Text
                type="secondary"
                style={{ fontSize: "13px", display: "block", marginTop: 4 }}
              >
                Browse professional templates
              </Text>

              {/* Search in Sidebar */}
              <Search
                placeholder="Search templates..."
                style={{ width: "100%", marginTop: 16 }}
                value={librarySearch}
                onChange={(e) => setLibrarySearch(e.target.value)}
                allowClear
                size="small"
              />
            </div>

            {/* Categories Sidebar Navigation */}
            <div style={{ padding: "16px 0" }}>
              {/* All Templates */}
              <div
                style={{
                  padding: "12px 20px",
                  cursor: "pointer",
                  background:
                    selectedLibraryCategory === "all"
                      ? "linear-gradient(135deg, #e6f7ff 0%, #f6ffed 100%)"
                      : "transparent",
                  borderLeft:
                    selectedLibraryCategory === "all"
                      ? "4px solid #25D366"
                      : "4px solid transparent",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transition: "all 0.3s ease",
                }}
                onClick={() => {
                  console.log("🌟 All categories selected");
                  setSelectedLibraryCategory("all");
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: "16px" }}>🌟</span>
                  <Text
                    strong
                    style={{
                      color:
                        selectedLibraryCategory === "all"
                          ? "#25D366"
                          : "#2c3e50",
                      fontSize: "14px",
                    }}
                  >
                    All Templates
                  </Text>
                </div>
                <Badge
                  count={libraryTemplates.length}
                  style={{
                    backgroundColor:
                      selectedLibraryCategory === "all" ? "#25D366" : "#1890ff",
                    fontSize: "10px",
                  }}
                />
              </div>

              {/* Category Sections */}
              {libraryCategories.map((section, sectionIndex) => (
                <div key={sectionIndex} style={{ marginBottom: 16 }}>
                  {/* Section Header */}
                  <div
                    style={{
                      padding: "8px 20px",
                      background: "#fafafa",
                      borderTop: "1px solid #f0f0f0",
                      borderBottom: "1px solid #f0f0f0",
                    }}
                  >
                    <Text
                      type="secondary"
                      style={{
                        fontSize: "12px",
                        fontWeight: 600,
                        textTransform: "uppercase",
                      }}
                    >
                      {section.section}
                    </Text>
                  </div>

                  {/* Categories */}
                  {section.categories.map((category) => (
                    <div
                      key={category.id}
                      style={{
                        padding: "10px 20px",
                        cursor: "pointer",
                        background:
                          selectedLibraryCategory === category.id
                            ? "linear-gradient(135deg, #e6f7ff 0%, #f6ffed 100%)"
                            : "transparent",
                        borderLeft:
                          selectedLibraryCategory === category.id
                            ? "4px solid #25D366"
                            : "4px solid transparent",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        transition: "all 0.3s ease",
                      }}
                      onClick={() => {
                        console.log("🏷️ Category selected:", category.id);
                        setSelectedLibraryCategory(category.id);
                      }}
                      onMouseEnter={(e) => {
                        if (selectedLibraryCategory !== category.id) {
                          e.target.style.background = "#f8f9fa";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (selectedLibraryCategory !== category.id) {
                          e.target.style.background = "transparent";
                        }
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <Text
                          style={{
                            color:
                              selectedLibraryCategory === category.id
                                ? "#25D366"
                                : "#2c3e50",
                            fontSize: "13px",
                            fontWeight:
                              selectedLibraryCategory === category.id
                                ? 600
                                : 400,
                            display: "block",
                            lineHeight: "1.3",
                          }}
                        >
                          {category.name}
                        </Text>
                        {category.description && (
                          <Text
                            type="secondary"
                            style={{
                              fontSize: "11px",
                              lineHeight: "1.2",
                              display: "block",
                              marginTop: 2,
                            }}
                          >
                            {category.description.length > 35
                              ? category.description.substring(0, 35) + "..."
                              : category.description}
                          </Text>
                        )}
                      </div>
                      <Badge
                        count={category.template_count}
                        style={{
                          backgroundColor:
                            selectedLibraryCategory === category.id
                              ? "#25D366"
                              : "#1890ff",
                          fontSize: "10px",
                        }}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Right Content Area - Templates */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            {/* Header */}
            <div
              style={{
                background: "white",
                padding: "20px 24px",
                borderBottom: "1px solid #e8e8e8",
                position: "sticky",
                top: 0,
                zIndex: 10,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  {selectedLibraryCategory &&
                  selectedLibraryCategory !== "all" ? (
                    <>
                      <Title
                        level={3}
                        style={{
                          margin: 0,
                          color: "#25D366",
                          fontSize: "22px",
                        }}
                      >
                        📋{" "}
                        {selectedLibraryCategory
                          .replace(/_/g, " ")
                          .replace(/\b\w/g, (l) => l.toUpperCase())}{" "}
                        Templates
                      </Title>
                      <Text type="secondary" style={{ fontSize: "14px" }}>
                        Professional templates ready to import and customize
                      </Text>
                    </>
                  ) : (
                    <>
                      <Title
                        level={3}
                        style={{
                          margin: 0,
                          color: "#1890ff",
                          fontSize: "22px",
                        }}
                      >
                        🌟 All Professional Templates
                      </Title>
                      <Text type="secondary" style={{ fontSize: "14px" }}>
                        Browse our complete collection of WhatsApp Business
                        templates
                      </Text>
                    </>
                  )}
                </div>
                <Space>
                  {/* <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={() => setCreateModalVisible(true)}
                    style={{ background: "#25D366", borderColor: "#25D366" }}
                  >
                    Create Custom Template
                  </Button> */}
                  <Button
                    size="default"
                    icon={<FileTextOutlined />}
                    onClick={() => {
                      // Export visible templates
                      const exportData = libraryTemplates.map((t) => ({
                        name: t.name,
                        category: t.category,
                        body_text: t.body_text,
                        language: t.language,
                      }));
                      const blob = new Blob(
                        [JSON.stringify(exportData, null, 2)],
                        { type: "application/json" }
                      );
                      const url = URL.createObjectURL(blob);
                      const link = document.createElement("a");
                      link.href = url;
                      link.download = `templates_${selectedLibraryCategory}.json`;
                      link.click();
                      message.success("Templates exported successfully!");
                    }}
                  >
                    Export ({libraryTemplates.length})
                  </Button>
                </Space>
              </div>
            </div>

            {/* Templates Content Area */}
            <div
              style={{
                flex: 1,
                padding: "24px",
                overflow: "auto",
                background: "#f8f9fa",
              }}
            >
              {/* Meta-Style Template Grid */}
              {(() => {
                // Calculate pagination
                const startIndex = (currentPage - 1) * pageSize;
                const endIndex = startIndex + pageSize;
                const paginatedTemplates = libraryTemplates.slice(
                  startIndex,
                  endIndex
                );

                return (
                  <>
                    <Row gutter={[16, 20]}>
                      {paginatedTemplates.map((template) => (
                        <Col xs={24} sm={12} lg={8} xl={6} key={template.id}>
                          <TemplateCard
                            loading={libraryLoading}
                            hoverable
                            style={{
                              height: "100%",
                              border: "1px solid #e8e8e8",
                              borderRadius: "12px",
                              overflow: "hidden",
                              transition: "all 0.3s ease",
                              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
                            }}
                            cover={
                              <div
                                style={{
                                  background:
                                    "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
                                  padding: "16px",
                                  color: "white",
                                  position: "relative",
                                  minHeight: "100px",
                                }}
                              >
                                <div
                                  style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "flex-start",
                                    marginBottom: 12,
                                  }}
                                >
                                  <div style={{ flex: 1 }}>
                                    <Text
                                      strong
                                      style={{
                                        color: "white",
                                        fontSize: "15px",
                                        display: "block",
                                        lineHeight: "1.3",
                                      }}
                                    >
                                      {template.name}
                                    </Text>
                                    <Text
                                      style={{
                                        color: "rgba(255,255,255,0.85)",
                                        fontSize: "12px",
                                        marginTop: 4,
                                      }}
                                    >
                                      {template.category
                                        .replace(/_/g, " ")
                                        .toUpperCase()}
                                    </Text>
                                  </div>
                                  <div
                                    style={{
                                      display: "flex",
                                      flexDirection: "column",
                                      alignItems: "center",
                                    }}
                                  >
                                    <Rate
                                      disabled
                                      value={template.rating}
                                      count={5}
                                      style={{
                                        fontSize: "11px",
                                        color: "#FFD700",
                                      }}
                                    />
                                    <Text
                                      style={{
                                        color: "rgba(255,255,255,0.9)",
                                        fontSize: "10px",
                                        marginTop: 2,
                                      }}
                                    >
                                      {template.rating}/5.0
                                    </Text>
                                  </div>
                                </div>

                                {/* Professional Status Badges */}
                                <div
                                  style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "flex-end",
                                  }}
                                >
                                  <Space size={4}>
                                    <div
                                      style={{
                                        background: "rgba(255,255,255,0.2)",
                                        borderRadius: "12px",
                                        padding: "2px 8px",
                                        fontSize: "10px",
                                        color: "white",
                                      }}
                                    >
                                      {template.language.toUpperCase()}
                                    </div>
                                    <div
                                      style={{
                                        background: "rgba(255,255,255,0.2)",
                                        borderRadius: "12px",
                                        padding: "2px 8px",
                                        fontSize: "10px",
                                        color: "white",
                                      }}
                                    >
                                      {template.meta_category}
                                    </div>
                                  </Space>
                                  <div
                                    style={{
                                      background: "rgba(0,0,0,0.3)",
                                      borderRadius: "8px",
                                      padding: "4px 8px",
                                      fontSize: "10px",
                                      color: "white",
                                    }}
                                  >
                                    🔥{" "}
                                    {template.usage_count?.toLocaleString() ||
                                      "0"}{" "}
                                    uses
                                  </div>
                                </div>
                              </div>
                            }
                            actions={[
                              <Tooltip title="Preview Template" key="preview">
                                <Button
                                  type="text"
                                  icon={<EyeOutlined />}
                                  onClick={() => {
                                    setSelectedTemplate(template);
                                    setPreviewVisible(true);
                                  }}
                                  style={{ color: "#1890ff" }}
                                />
                              </Tooltip>,
                              <Tooltip title="Quick Import" key="import">
                                <Button
                                  type="text"
                                  icon={<DownloadOutlined />}
                                  onClick={() =>
                                    handleImportFromLibrary(template)
                                  }
                                  loading={loading}
                                  style={{ color: "#52c41a" }}
                                />
                              </Tooltip>,
                              <Tooltip
                                title="Customize & Import"
                                key="customize"
                              >
                                <Button
                                  type="text"
                                  icon={<EditOutlined />}
                                  onClick={() =>
                                    showCustomizationModal(template)
                                  }
                                  style={{ color: "#fa8c16" }}
                                />
                              </Tooltip>,
                              // <Dropdown
                              //   key="more"
                              //   menu={{
                              //     items: [
                              //       // {
                              //       //   key: "duplicate",
                              //       //   label: "Duplicate Template",
                              //       //   icon: <CopyOutlined />,
                              //       //   onClick: () => {
                              //       //     const duplicated = {
                              //       //       ...template,
                              //       //       name: template.name + " (Copy)",
                              //       //     };
                              //       //     showCustomizationModal(duplicated);
                              //       //   },
                              //       // },
                              //       // {
                              //       //   key: "create-similar",
                              //       //   label: "Create Similar Template",
                              //       //   icon: <PlusOutlined />,
                              //       //   onClick: () => {
                              //       //     // Pre-fill create modal with template data
                              //       //     const newTemplate = {
                              //       //       name: `Custom_${template.name.replace(
                              //       //         /\s+/g,
                              //       //         "_"
                              //       //       )}`,
                              //       //       category: template.meta_category,
                              //       //       language: template.language,
                              //       //       body_text: template.body_text,
                              //       //     };
                              //       //     setSelectedTemplate(newTemplate);
                              //       //     setCreateModalVisible(true);
                              //       //     message.info(
                              //       //       `Creating new template based on "${template.name}"`
                              //       //     );
                              //       //   },
                              //       // },
                              //       {
                              //         key: "details",
                              //         label: "View Details",
                              //         icon: <FileTextOutlined />,
                              //         onClick: () => {
                              //           setSelectedTemplate(template);
                              //           setPreviewVisible(true);
                              //         },
                              //       },
                              //     ],
                              //   }}
                              // >
                              //   <Button
                              //     type="text"
                              //     icon={<MoreOutlined />}
                              //     style={{ color: "#666" }}
                              //   />
                              // </Dropdown>,
                            ]}
                          >
                            <div style={{ padding: "16px" }}>
                              {/* Template Description */}
                              <Paragraph
                                ellipsis={{ rows: 2, expandable: false }}
                                style={{
                                  margin: "0 0 12px 0",
                                  fontSize: "13px",
                                  color: "#666",
                                  lineHeight: "1.4",
                                }}
                              >
                                {template.description}
                              </Paragraph>

                              {/* Template Preview */}
                              <div
                                style={{
                                  background: "#f8f9fa",
                                  border: "1px solid #e8e8e8",
                                  borderRadius: "8px",
                                  padding: "12px",
                                  marginBottom: "12px",
                                }}
                              >
                                <Text
                                  style={{
                                    fontSize: "12px",
                                    fontFamily: "monospace",
                                    color: "#333",
                                  }}
                                >
                                  {template.body_text.substring(0, 100)}
                                  {template.body_text.length > 100 && "..."}
                                </Text>
                              </div>

                              {/* Variables Display */}
                              {template.variables &&
                                template.variables.length > 0 && (
                                  <div style={{ marginBottom: 12 }}>
                                    <Text
                                      type="secondary"
                                      style={{
                                        fontSize: "11px",
                                        display: "block",
                                        marginBottom: 4,
                                      }}
                                    >
                                      Variables:
                                    </Text>
                                    <Space wrap size={[4, 4]}>
                                      {template.variables
                                        .slice(0, 3)
                                        .map((variable) => (
                                          <Tag
                                            key={variable}
                                            size="small"
                                            color="blue"
                                            style={{ fontSize: "10px" }}
                                          >
                                            {`{{${variable}}}`}
                                          </Tag>
                                        ))}
                                      {template.variables.length > 3 && (
                                        <Tag
                                          size="small"
                                          style={{ fontSize: "10px" }}
                                        >
                                          +{template.variables.length - 3} more
                                        </Tag>
                                      )}
                                    </Space>
                                  </div>
                                )}

                              {/* Tags */}
                              <div style={{ marginBottom: 12 }}>
                                <Space wrap size={[4, 4]}>
                                  {template.tags?.slice(0, 2).map((tag) => (
                                    <Tag
                                      key={tag}
                                      size="small"
                                      color="processing"
                                      style={{ fontSize: "9px" }}
                                    >
                                      {tag}
                                    </Tag>
                                  ))}
                                </Space>
                              </div>

                              {/* Stats */}
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  paddingTop: "8px",
                                  borderTop: "1px solid #f0f0f0",
                                }}
                              >
                                <div style={{ textAlign: "center", flex: 1 }}>
                                  <Text
                                    type="secondary"
                                    style={{
                                      fontSize: "10px",
                                      display: "block",
                                    }}
                                  >
                                    Language
                                  </Text>
                                  <Text strong style={{ fontSize: "11px" }}>
                                    {template.language.toUpperCase()}
                                  </Text>
                                </div>
                                <div style={{ textAlign: "center", flex: 1 }}>
                                  <Text
                                    type="secondary"
                                    style={{
                                      fontSize: "10px",
                                      display: "block",
                                    }}
                                  >
                                    Category
                                  </Text>
                                  <Text strong style={{ fontSize: "11px" }}>
                                    {template.meta_category}
                                  </Text>
                                </div>
                              </div>
                            </div>
                          </TemplateCard>
                        </Col>
                      ))}
                    </Row>

                    {/* Professional Pagination */}
                    {libraryTemplates.length > 0 && (
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginTop: 32,
                          padding: "20px 0",
                          borderTop: "1px solid #f0f0f0",
                        }}
                      >
                        <div>
                          <Text type="secondary" style={{ fontSize: "14px" }}>
                            Showing {startIndex + 1}-
                            {Math.min(endIndex, libraryTemplates.length)} of{" "}
                            {libraryTemplates.length} templates
                          </Text>
                        </div>
                        <Pagination
                          current={currentPage}
                          total={libraryTemplates.length}
                          pageSize={pageSize}
                          onChange={(page, size) => {
                            setCurrentPage(page);
                            if (size !== pageSize) {
                              setPageSize(size);
                            }
                          }}
                          showSizeChanger
                          showQuickJumper
                          pageSizeOptions={["8", "12", "16", "24", "32"]}
                          showTotal={(total, range) =>
                            `${range[0]}-${range[1]} of ${total} professional templates`
                          }
                          style={{
                            fontSize: "14px",
                          }}
                        />
                      </div>
                    )}

                    {/* Empty State */}
                    {libraryTemplates.length === 0 && !libraryLoading && (
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          minHeight: "400px",
                          background: "white",
                          borderRadius: "12px",
                          padding: "40px",
                          margin: "20px 0",
                        }}
                      >
                        <Empty
                          image={Empty.PRESENTED_IMAGE_SIMPLE}
                          description={
                            <span style={{ color: "#666", fontSize: "16px" }}>
                              {selectedLibraryCategory === "all"
                                ? "No templates available in the library"
                                : `No templates found for "${selectedLibraryCategory.replace(
                                    /_/g,
                                    " "
                                  )}"`}
                            </span>
                          }
                        />
                        <div style={{ marginTop: 24 }}>
                          <Space>
                            {selectedLibraryCategory !== "all" && (
                              <Button
                                icon={<FileTextOutlined />}
                                onClick={() =>
                                  setSelectedLibraryCategory("all")
                                }
                              >
                                View All Categories
                              </Button>
                            )}
                            <Button
                              type="primary"
                              icon={<PlusOutlined />}
                              onClick={() => setCreateModalVisible(true)}
                              style={{
                                background: "#25D366",
                                borderColor: "#25D366",
                              }}
                            >
                              Create Your Own Template
                            </Button>
                          </Space>
                        </div>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "analytics",
      label: "Analytics",
      children: (
        <Row gutter={[24, 24]}>
          <Col xs={24} lg={16}>
            <StyledCard title="📊 Template Performance Metrics">
              {analytics &&
              analytics.most_used &&
              analytics.most_used.length > 0 ? (
                <div>
                  <Title level={5} style={{ marginBottom: 16 }}>
                    Template Usage Statistics
                  </Title>
                  <List
                    dataSource={analytics.most_used.slice(0, 10)}
                    renderItem={(template, index) => (
                      <List.Item
                        key={template.id || index}
                        style={{
                          padding: "12px 16px",
                          borderRadius: 8,
                          background:
                            index % 2 === 0 ? "#fafafa" : "transparent",
                          marginBottom: 4,
                        }}
                      >
                        <List.Item.Meta
                          title={
                            <Space>
                              <Text strong>#{index + 1}</Text>
                              <Text>{template.name}</Text>
                            </Space>
                          }
                          description={
                            <Space split={<Divider type="vertical" />} wrap>
                              <Text type="secondary">
                                <SendOutlined />{" "}
                                {template.sent_count ||
                                  template.usage_count ||
                                  0}{" "}
                                messages
                              </Text>
                              <Text type="secondary">
                                <CheckCircleOutlined
                                  style={{ color: "#52c41a" }}
                                />{" "}
                                {template.delivered_count || 0} delivered
                              </Text>
                              <Text type="secondary">
                                <EyeOutlined style={{ color: "#1890ff" }} />{" "}
                                {template.read_count || 0} read
                              </Text>
                              {template.response_rate && (
                                <Text type="secondary">
                                  <MessageOutlined
                                    style={{ color: "#722ed1" }}
                                  />{" "}
                                  {template.response_rate}% response
                                </Text>
                              )}
                            </Space>
                          }
                        />
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                          }}
                        >
                          {template.delivery_rate !== undefined && (
                            <Progress
                              type="circle"
                              percent={template.delivery_rate}
                              width={50}
                              strokeColor="#52c41a"
                            />
                          )}
                        </div>
                      </List.Item>
                    )}
                  />

                  {analytics.by_category &&
                    Object.keys(analytics.by_category).length > 0 && (
                      <>
                        <Divider />
                        <Title
                          level={5}
                          style={{ marginTop: 16, marginBottom: 16 }}
                        >
                          Usage by Category
                        </Title>
                        <Row gutter={[16, 16]}>
                          {Object.entries(analytics.by_category).map(
                            ([category, count]) => (
                              <Col xs={12} sm={8} key={category}>
                                <div
                                  style={{
                                    padding: 16,
                                    background: "#fafafa",
                                    borderRadius: 8,
                                    textAlign: "center",
                                    border: "1px solid #f0f0f0",
                                  }}
                                >
                                  <Text
                                    strong
                                    style={{
                                      display: "block",
                                      marginBottom: 8,
                                    }}
                                  >
                                    {category}
                                  </Text>
                                  <Statistic
                                    value={count}
                                    valueStyle={{ fontSize: 24 }}
                                  />
                                </div>
                              </Col>
                            )
                          )}
                        </Row>
                      </>
                    )}
                </div>
              ) : (
                <div
                  style={{ textAlign: "center", padding: 40, color: "#999" }}
                >
                  <MessageOutlined style={{ fontSize: 48, marginBottom: 16 }} />
                  <br />
                  <Title level={4} style={{ color: "#999" }}>
                    Performance Dashboard
                  </Title>
                  <Paragraph style={{ color: "#999" }}>
                    {loading
                      ? "Loading performance metrics..."
                      : "No analytics data available yet. Start sending templates to see performance metrics."}
                  </Paragraph>
                </div>
              )}
            </StyledCard>
          </Col>

          <Col xs={24} lg={8}>
            <Space direction="vertical" style={{ width: "100%" }}>
              <MetricCard>
                <Statistic
                  title="Avg. Delivery Rate"
                  value={
                    analytics?.metrics?.delivery_rate ||
                    analytics?.overview?.delivery_rate ||
                    0
                  }
                  suffix="%"
                  prefix={<CheckCircleOutlined style={{ color: "#52c41a" }} />}
                  valueStyle={{ color: "#52c41a" }}
                />
              </MetricCard>

              <MetricCard>
                <Statistic
                  title="Avg. Read Rate"
                  value={
                    analytics?.metrics?.read_rate ||
                    analytics?.overview?.read_rate ||
                    0
                  }
                  suffix="%"
                  prefix={<EyeOutlined style={{ color: "#1890ff" }} />}
                  valueStyle={{ color: "#1890ff" }}
                />
              </MetricCard>

              <MetricCard>
                <Statistic
                  title="Avg. Response Rate"
                  value={
                    analytics?.metrics?.response_rate ||
                    analytics?.overview?.response_rate ||
                    0
                  }
                  suffix="%"
                  prefix={<MessageOutlined style={{ color: "#722ed1" }} />}
                  valueStyle={{ color: "#722ed1" }}
                />
              </MetricCard>

              {analytics?.overview && (
                <>
                  <Divider style={{ margin: "12px 0" }} />
                  <MetricCard>
                    <Statistic
                      title="Total Messages Sent"
                      value={analytics.overview.total_sent || 0}
                      prefix={<SendOutlined />}
                    />
                  </MetricCard>

                  <MetricCard>
                    <Statistic
                      title="Active Templates"
                      value={analytics.overview.approved || 0}
                      prefix={
                        <CheckCircleOutlined style={{ color: "#52c41a" }} />
                      }
                      valueStyle={{ color: "#52c41a" }}
                    />
                  </MetricCard>
                </>
              )}
            </Space>
          </Col>
        </Row>
      ),
    },
  ];

  return (
    <ModernContainer>
      <HeaderSection>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <Title level={2} style={{ margin: 0, color: "#2c3e50" }}>
              <FileTextOutlined style={{ marginRight: 12 }} />
              Message Templates
            </Title>
            <Paragraph style={{ margin: "8px 0 0", color: "#6b7280" }}>
              Create, manage, and optimize your WhatsApp Business message
              templates
            </Paragraph>
          </div>
          {/* 
          <Space>
            <Button
              icon={<DownloadOutlined />}
              onClick={() => setImportModalVisible(true)}
            >
              Import Templates
            </Button>
            <Button
              icon={<FileTextOutlined />}
              onClick={() => {
                console.log(
                  "🚨 LIBRARY BUTTON CLICKED - This should work now!"
                );
                setActiveTab("library");
              }}
              style={{
                background: "#f6ffed",
                borderColor: "#25D366",
                color: "#25D366",
                fontWeight: "bold",
              }}
              data-testid="template-library-button"
            >
              📚 Template Library
            </Button>
            <ActionButton
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setCreateModalVisible(true)}
            >
              Create Template
            </ActionButton>
          </Space> */}
        </div>
      </HeaderSection>

      <StyledCard>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={tabItems}
          size="large"
        />
      </StyledCard>

      {/* Meta-Style Template Preview Modal */}
      <Modal
        title={
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <EyeOutlined style={{ color: "white", fontSize: "18px" }} />
            </div>
            <div>
              <div
                style={{ fontSize: "18px", fontWeight: 600, color: "#2c3e50" }}
              >
                Template Preview
              </div>
              <div style={{ fontSize: "12px", color: "#666", marginTop: 2 }}>
                Professional WhatsApp Business template
              </div>
            </div>
          </div>
        }
        open={previewVisible}
        onCancel={() => setPreviewVisible(false)}
        footer={[
          <Button
            key="close"
            onClick={() => setPreviewVisible(false)}
            style={{ borderRadius: "8px" }}
          >
            Close
          </Button>,
          selectedTemplate?.id ? (
            ""
          ) : (
            // <ActionButton
            //   key="edit"
            //   type="primary"
            //   icon={<EditOutlined />}
            //   onClick={() => {
            //     setTemplateButtons(selectedTemplate?.buttons || []);
            //     setEditModalVisible(true);
            //     setPreviewVisible(false);
            //   }}
            //   style={{ borderRadius: "8px" }}
            // >
            //   Edit Template
            // </ActionButton>
            <ActionButton
              key="import"
              type="primary"
              icon={<DownloadOutlined />}
              onClick={() => {
                handleImportFromLibrary(selectedTemplate);
                setPreviewVisible(false);
              }}
              style={{
                borderRadius: "8px",
                background: "#25D366",
                borderColor: "#25D366",
              }}
            >
              Import Template
            </ActionButton>
          ),
        ]}
        width={800}
        style={{ maxWidth: "90vw" }}
      >
        <TemplatePreviewModel selectedTemplate={selectedTemplate} />
      </Modal>

      {/* Create Template Modal */}
      <Modal
        title={
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <PlusOutlined style={{ color: "#25D366" }} />
            <span>
              {selectedTemplate?.id ? "Edit Template" : "Create New Template"}
            </span>
          </div>
        }
        open={createModalVisible}
        onCancel={() => {
          setCreateModalVisible(false);
          setSelectedTemplate(null);
          setTemplateButtons([]);
          createForm.resetFields();
        }}
        footer={null}
        width={800}
      >
        <div className="grid grid-cols-2">
          <div>
            <Form
              form={createForm}
              layout="vertical"
              onFinish={handleCreateTemplate}
              initialValues={
                selectedTemplate
                  ? {
                      name: selectedTemplate.name,
                      category: selectedTemplate.category,
                      language: selectedTemplate.language || "en",
                      body_text:
                        selectedTemplate.body_text || selectedTemplate.content,
                    }
                  : {}
              }
              key={selectedTemplate?.id || "new"} // Force re-render when template changes
            >
              {selectedTemplate && selectedTemplate.id === null && (
                <div
                  style={{
                    background: "#e6f7ff",
                    border: "1px solid #91d5ff",
                    borderRadius: 6,
                    padding: 12,
                    marginBottom: 16,
                  }}
                >
                  <Text style={{ fontSize: "12px", color: "#0958d9" }}>
                    💡 <Text strong>Template Pre-filled:</Text> This form has
                    been pre-filled with data from a library template or copied
                    template. You can modify any field before creating.
                  </Text>
                </div>
              )}

              <Form.Item
                name="name"
                label="Template Name"
                rules={[
                  { required: true, message: "Please enter template name" },
                ]}
              >
                <Input placeholder="Enter template name" />
              </Form.Item>

              <Form.Item
                name="category"
                label="Category"
                rules={[{ required: true, message: "Please select category" }]}
              >
                <Select placeholder="Select category">
                  <Select.Option key="UTILITY" value="UTILITY">
                    UTILITY
                  </Select.Option>
                  <Select.Option key="MARKETING" value="MARKETING">
                    MARKETING
                  </Select.Option>
                  <Select.Option key="AUTHENTICATION" value="AUTHENTICATION">
                    AUTHENTICATION
                  </Select.Option>
                  <Select.Option key="OTP" value="OTP">
                    OTP
                  </Select.Option>
                </Select>
              </Form.Item>

              <Form.Item
                name="language"
                label="Language"
                rules={[{ required: true, message: "Please select language" }]}
                initialValue="en"
              >
                <Select>
                  <Select.Option key="en" value="en">
                    English
                  </Select.Option>
                  <Select.Option key="es" value="es">
                    Spanish
                  </Select.Option>
                  <Select.Option key="fr" value="fr">
                    French
                  </Select.Option>
                  <Select.Option key="de" value="de">
                    German
                  </Select.Option>
                </Select>
              </Form.Item>

              <Form.Item
                name="header_type"
                label="Header Type"
                initialValue="NONE"
              >
                <Select placeholder="Select header type">
                  <Select.Option key="NONE" value="NONE">
                    None
                  </Select.Option>
                  <Select.Option key="TEXT" value="TEXT">
                    Text
                  </Select.Option>
                  <Select.Option key="IMAGE" value="IMAGE">
                    Image
                  </Select.Option>
                  <Select.Option key="DOCUMENT" value="DOCUMENT">
                    Document
                  </Select.Option>
                  <Select.Option key="VIDEO" value="VIDEO">
                    Video
                  </Select.Option>
                </Select>
              </Form.Item>

              <Form.Item
                noStyle
                shouldUpdate={(prevValues, currentValues) =>
                  prevValues.header_type !== currentValues.header_type
                }
              >
                {({ getFieldValue }) => {
                  const headerType = getFieldValue("header_type");
                  if (
                    headerType === "IMAGE" ||
                    headerType === "DOCUMENT" ||
                    headerType === "VIDEO"
                  ) {
                    return (
                      <Form.Item
                        name="header_url"
                        label={`${
                          headerType.charAt(0) +
                          headerType.slice(1).toLowerCase()
                        } URL`}
                        rules={[
                          {
                            required: true,
                            message: `Please enter ${headerType.toLowerCase()} URL`,
                          },
                        ]}
                      >
                        <Input.Group compact style={{ display: "flex" }}>
                          <Input
                            placeholder={`Enter ${headerType.toLowerCase()} URL or browse media library`}
                            style={{ flex: 1 }}
                          />
                          <Button
                            type="primary"
                            icon={<FolderOpenOutlined />}
                            onClick={handleOpenMediaLibrary}
                            style={{
                              background: "#1890ff",
                              borderColor: "#1890ff",
                            }}
                          >
                            Browse Media
                          </Button>
                        </Input.Group>
                      </Form.Item>
                    );
                  }
                  if (headerType === "TEXT") {
                    return (
                      <Form.Item
                        name="header_text"
                        label="Header Text"
                        rules={[
                          {
                            required: true,
                            message: "Please enter header text",
                          },
                          {
                            max: 60,
                            message: "Header text cannot exceed 60 characters",
                          },
                        ]}
                      >
                        <Input
                          placeholder="Enter header text (max 60 characters)"
                          maxLength={60}
                        />
                      </Form.Item>
                    );
                  }
                  return null;
                }}
              </Form.Item>

              <Form.Item
                name="body_text"
                label="Template Content"
                rules={[
                  { required: true, message: "Please enter template content" },
                ]}
              >
                <Input.TextArea
                  rows={6}
                  placeholder="Enter your template message content here..."
                />
              </Form.Item>

              <Form.Item
                name="footer_text"
                label="Footer Text (Optional)"
                rules={[
                  { max: 60, message: "Footer cannot exceed 60 characters" },
                ]}
              >
                <Input
                  placeholder="Enter footer text (max 60 characters)"
                  maxLength={60}
                />
              </Form.Item>

              <Divider orientation="left">📝 Variables & Buttons</Divider>

              <div
                style={{
                  background: "#f6ffed",
                  border: "1px solid #b7eb8f",
                  borderRadius: 8,
                  padding: 16,
                  marginBottom: 16,
                }}
              >
                <Title
                  level={5}
                  style={{ margin: "0 0 8px 0", color: "#389e0d" }}
                >
                  💡 Using Variables (Placeholders)
                </Title>
                <Text
                  style={{
                    fontSize: "13px",
                    display: "block",
                    marginBottom: 8,
                  }}
                >
                  Add variables to your template using double curly braces:{" "}
                  <Tag color="green">{"{{1}}"}</Tag>{" "}
                  <Tag color="green">{"{{2}}"}</Tag>
                </Text>
                <Text style={{ fontSize: "12px", color: "#666" }}>
                  Example: "Hello {"{{1}}"}, your order {"{{2}}"} is ready for
                  delivery."
                </Text>
              </div>

              {/* Button Builder Section */}
              <Form.Item
                name="buttons"
                label="Buttons (Optional)"
                help="Add interactive buttons to your template (max 3)"
              >
                <div
                  style={{
                    background: "#f8f9fa",
                    border: "1px dashed #d9d9d9",
                    borderRadius: 8,
                    padding: 16,
                  }}
                >
                  {templateButtons.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "20px 0" }}>
                      <Text type="secondary">No buttons added yet</Text>
                      <br />
                      <Button
                        type="dashed"
                        icon={<PlusOutlined />}
                        onClick={handleAddButton}
                        style={{ marginTop: 12 }}
                      >
                        Add Button
                      </Button>
                    </div>
                  ) : (
                    <Space
                      direction="vertical"
                      style={{ width: "100%" }}
                      size={16}
                    >
                      {templateButtons.map((button, index) => (
                        <div
                          key={index}
                          style={{
                            background: "white",
                            padding: 16,
                            borderRadius: 8,
                            border: "1px solid #e8e8e8",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              marginBottom: 12,
                            }}
                          >
                            <Text strong>Button {index + 1}</Text>
                            <Button
                              type="text"
                              danger
                              size="small"
                              icon={<DeleteOutlined />}
                              onClick={() => handleRemoveButton(index)}
                            >
                              Remove
                            </Button>
                          </div>

                          <Space
                            direction="vertical"
                            style={{ width: "100%" }}
                            size={12}
                          >
                            <div>
                              <Text
                                strong
                                style={{
                                  fontSize: "13px",
                                  display: "block",
                                  marginBottom: 4,
                                }}
                              >
                                Button Type
                              </Text>
                              <Select
                                value={button.type}
                                onChange={(value) =>
                                  handleButtonChange(index, "type", value)
                                }
                                style={{ width: "100%" }}
                              >
                                <Select.Option value="QUICK_REPLY">
                                  Quick Reply
                                </Select.Option>
                                <Select.Option value="PHONE_NUMBER">
                                  Phone Number
                                </Select.Option>
                                <Select.Option value="URL">URL</Select.Option>
                              </Select>
                            </div>

                            <div>
                              <Text
                                strong
                                style={{
                                  fontSize: "13px",
                                  display: "block",
                                  marginBottom: 4,
                                }}
                              >
                                Button Text
                              </Text>
                              <Input
                                value={button.text}
                                onChange={(e) =>
                                  handleButtonChange(
                                    index,
                                    "text",
                                    e.target.value
                                  )
                                }
                                placeholder="Enter button text"
                                maxLength={20}
                                showCount
                              />
                            </div>

                            {button.type === "PHONE_NUMBER" && (
                              <div>
                                <Text
                                  strong
                                  style={{
                                    fontSize: "13px",
                                    display: "block",
                                    marginBottom: 4,
                                  }}
                                >
                                  Phone Number
                                </Text>
                                <Input
                                  value={button.phone_number || ""}
                                  onChange={(e) =>
                                    handleButtonChange(
                                      index,
                                      "phone_number",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Enter phone number (e.g., +1234567890)"
                                  prefix="📞"
                                />
                              </div>
                            )}

                            {button.type === "URL" && (
                              <div>
                                <Text
                                  strong
                                  style={{
                                    fontSize: "13px",
                                    display: "block",
                                    marginBottom: 4,
                                  }}
                                >
                                  Website URL
                                </Text>
                                <Input
                                  value={button.url || ""}
                                  onChange={(e) =>
                                    handleButtonChange(
                                      index,
                                      "url",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Enter URL (e.g., https://example.com)"
                                  prefix="🔗"
                                />
                              </div>
                            )}
                          </Space>
                        </div>
                      ))}

                      {templateButtons.length < 3 && (
                        <Button
                          type="dashed"
                          icon={<PlusOutlined />}
                          onClick={handleAddButton}
                          block
                        >
                          Add Another Button ({templateButtons.length}/3)
                        </Button>
                      )}
                    </Space>
                  )}
                </div>
              </Form.Item>

              <Form.Item>
                <Space style={{ width: "100%", justifyContent: "flex-end" }}>
                  <Button onClick={() => setCreateModalVisible(false)}>
                    Cancel
                  </Button>
                  <Button type="primary" htmlType="submit" loading={loading}>
                    Create Template
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          </div>
          <div>
            <TemplatePreviewModel selectedTemplate={selectedTemplate} />
          </div>
        </div>
      </Modal>

      <Modal
        title="✏️ Edit Template"
        open={editModalVisible}
        onCancel={() => {
          setEditModalVisible(false);
          setSelectedTemplate(null);
          setTemplateButtons([]);
          editForm.resetFields();
        }}
        footer={null}
        width={800}
      >
        <Form
          form={editForm}
          layout="vertical"
          onFinish={handleEditTemplate}
          initialValues={
            selectedTemplate
              ? {
                  name: selectedTemplate.name,
                  category: selectedTemplate.category,
                  language: selectedTemplate.language,
                  header_type: selectedTemplate.header_type || "NONE",
                  header_text: selectedTemplate.header_text || "",
                  header_url: selectedTemplate.header_url || "",
                  body_text:
                    selectedTemplate.body_text || selectedTemplate.content,
                  footer_text: selectedTemplate.footer_text || "",
                  buttons: selectedTemplate.buttons || [],
                }
              : {}
          }
          key={selectedTemplate?.id} // Force re-render when template changes
        >
          <Form.Item
            name="name"
            label="Template Name"
            rules={[{ required: true, message: "Please enter template name" }]}
          >
            <Input placeholder="e.g., welcome_message" />
          </Form.Item>

          <Form.Item
            name="category"
            label="Category"
            rules={[{ required: true, message: "Please select a category" }]}
          >
            <Select placeholder="Select category">
              <Select.Option key="UTILITY" value="UTILITY">
                Utility
              </Select.Option>
              <Select.Option key="MARKETING" value="MARKETING">
                Marketing
              </Select.Option>
              <Select.Option key="AUTHENTICATION" value="AUTHENTICATION">
                Authentication
              </Select.Option>
              <Select.Option key="OTP" value="OTP">
                OTP
              </Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="language"
            label="Language"
            rules={[{ required: true, message: "Please select a language" }]}
          >
            <Select placeholder="Select language">
              <Select.Option key="en" value="en">
                English
              </Select.Option>
              <Select.Option key="es" value="es">
                Spanish
              </Select.Option>
              <Select.Option key="fr" value="fr">
                French
              </Select.Option>
              <Select.Option key="de" value="de">
                German
              </Select.Option>
            </Select>
          </Form.Item>

          <Form.Item name="header_type" label="Header Type" initialValue="NONE">
            <Select placeholder="Select header type">
              <Select.Option key="NONE" value="NONE">
                None
              </Select.Option>
              <Select.Option key="TEXT" value="TEXT">
                Text
              </Select.Option>
              <Select.Option key="IMAGE" value="IMAGE">
                Image
              </Select.Option>
              <Select.Option key="DOCUMENT" value="DOCUMENT">
                Document
              </Select.Option>
              <Select.Option key="VIDEO" value="VIDEO">
                Video
              </Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            noStyle
            shouldUpdate={(prevValues, currentValues) =>
              prevValues.header_type !== currentValues.header_type
            }
          >
            {({ getFieldValue }) => {
              const headerType = getFieldValue("header_type");
              if (
                headerType === "IMAGE" ||
                headerType === "DOCUMENT" ||
                headerType === "VIDEO"
              ) {
                return (
                  <Form.Item
                    name="header_url"
                    label={`${
                      headerType.charAt(0) + headerType.slice(1).toLowerCase()
                    } URL`}
                    rules={[
                      {
                        required: true,
                        message: `Please enter ${headerType.toLowerCase()} URL`,
                      },
                    ]}
                  >
                    <Input.Group compact style={{ display: "flex" }}>
                      <Input
                        placeholder={`Enter ${headerType.toLowerCase()} URL or browse media library`}
                        style={{ flex: 1 }}
                      />
                      <Button
                        type="primary"
                        icon={<FolderOpenOutlined />}
                        onClick={handleOpenMediaLibrary}
                        style={{
                          background: "#1890ff",
                          borderColor: "#1890ff",
                        }}
                      >
                        Browse Media
                      </Button>
                    </Input.Group>
                  </Form.Item>
                );
              }
              if (headerType === "TEXT") {
                return (
                  <Form.Item
                    name="header_text"
                    label="Header Text"
                    rules={[
                      { required: true, message: "Please enter header text" },
                      {
                        max: 60,
                        message: "Header text cannot exceed 60 characters",
                      },
                    ]}
                  >
                    <Input
                      placeholder="Enter header text (max 60 characters)"
                      maxLength={60}
                    />
                  </Form.Item>
                );
              }
              return null;
            }}
          </Form.Item>

          <Form.Item
            name="body_text"
            label="Template Content"
            rules={[
              { required: true, message: "Please enter template content" },
            ]}
          >
            <Input.TextArea
              rows={6}
              placeholder="Enter your template message content here..."
            />
          </Form.Item>

          <Form.Item
            name="footer_text"
            label="Footer Text (Optional)"
            rules={[{ max: 60, message: "Footer cannot exceed 60 characters" }]}
          >
            <Input
              placeholder="Enter footer text (max 60 characters)"
              maxLength={60}
            />
          </Form.Item>

          <Form.Item name="buttons" label="Buttons (Optional)">
            <Select
              mode="tags"
              placeholder="Add button labels (Press Enter after each)"
              style={{ width: "100%" }}
              tokenSeparators={[","]}
              maxCount={3}
            >
              <Select.Option key="Call Us" value="Call Us">
                Call Us
              </Select.Option>
              <Select.Option key="Visit Website" value="Visit Website">
                Visit Website
              </Select.Option>
              <Select.Option key="Get Directions" value="Get Directions">
                Get Directions
              </Select.Option>
              <Select.Option key="Contact Support" value="Contact Support">
                Contact Support
              </Select.Option>
            </Select>
          </Form.Item>

          <Form.Item>
            <Space style={{ width: "100%", justifyContent: "flex-end" }}>
              <Button
                onClick={() => {
                  setEditModalVisible(false);
                  setSelectedTemplate(null);
                }}
              >
                Cancel
              </Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                Update Template
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Import Template Modal */}
      <Modal
        title="📥 Import Templates"
        open={importModalVisible}
        onCancel={() => {
          setImportModalVisible(false);
          setImportFile(null);
        }}
        footer={null}
        width={600}
      >
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <div style={{ marginBottom: 20 }}>
            <Typography.Title level={4}>Select File to Import</Typography.Title>
            <Typography.Text type="secondary">
              Supported formats: JSON, CSV
            </Typography.Text>
          </div>

          <div
            style={{
              border: "2px dashed #d9d9d9",
              borderRadius: 8,
              padding: 40,
              marginBottom: 20,
              background: "#fafafa",
            }}
          >
            <input
              type="file"
              accept=".json,.csv"
              onChange={(e) => setImportFile(e.target.files[0])}
              style={{ display: "none" }}
              id="import-file-input"
            />
            <label htmlFor="import-file-input" style={{ cursor: "pointer" }}>
              <div>
                <DownloadOutlined
                  style={{ fontSize: 48, color: "#1677ff", marginBottom: 16 }}
                />
                <div>
                  <Typography.Text strong>
                    {importFile
                      ? importFile.name
                      : "Click to select file or drag and drop"}
                  </Typography.Text>
                </div>
                <div style={{ marginTop: 8 }}>
                  <Typography.Text type="secondary">
                    JSON or CSV files up to 10MB
                  </Typography.Text>
                </div>
              </div>
            </label>
          </div>

          <Space style={{ width: "100%", justifyContent: "flex-end" }}>
            <Button
              onClick={() => {
                setImportModalVisible(false);
                setImportFile(null);
              }}
            >
              Cancel
            </Button>
            <Button
              type="primary"
              onClick={handleImportFile}
              loading={loading}
              disabled={!importFile}
            >
              Import Templates
            </Button>
          </Space>
        </div>
      </Modal>

      {/* Template Builder Modal */}
      <Modal
        title="🛠️ Template Builder"
        open={builderModalVisible}
        onCancel={() => setBuilderModalVisible(false)}
        footer={null}
        width={800}
        style={{ minHeight: 600 }}
      >
        <div style={{ padding: "20px 0" }}>
          <Typography.Title level={4}>Build Your Template</Typography.Title>
          <Typography.Text
            type="secondary"
            style={{ display: "block", marginBottom: 20 }}
          >
            Create professional WhatsApp message templates with our visual
            builder
          </Typography.Text>

          <Tabs
            defaultActiveKey="components"
            items={[
              {
                key: "components",
                label: "Components",
                children: (
                  <div>
                    <Row gutter={[16, 16]}>
                      <Col span={8}>
                        <Card
                          size="small"
                          hoverable
                          style={{ textAlign: "center" }}
                        >
                          <MessageOutlined
                            style={{
                              fontSize: 24,
                              color: "#1677ff",
                              marginBottom: 8,
                            }}
                          />
                          <div>Header</div>
                          <Typography.Text
                            type="secondary"
                            style={{ fontSize: 12 }}
                          >
                            Text, Image, Video
                          </Typography.Text>
                        </Card>
                      </Col>
                      <Col span={8}>
                        <Card
                          size="small"
                          hoverable
                          style={{ textAlign: "center" }}
                        >
                          <FileTextOutlined
                            style={{
                              fontSize: 24,
                              color: "#52c41a",
                              marginBottom: 8,
                            }}
                          />
                          <div>Body</div>
                          <Typography.Text
                            type="secondary"
                            style={{ fontSize: 12 }}
                          >
                            Main message content
                          </Typography.Text>
                        </Card>
                      </Col>
                      <Col span={8}>
                        <Card
                          size="small"
                          hoverable
                          style={{ textAlign: "center" }}
                        >
                          <ThunderboltOutlined
                            style={{
                              fontSize: 24,
                              color: "#fa8c16",
                              marginBottom: 8,
                            }}
                          />
                          <div>Buttons</div>
                          <Typography.Text
                            type="secondary"
                            style={{ fontSize: 12 }}
                          >
                            Call-to-action buttons
                          </Typography.Text>
                        </Card>
                      </Col>
                    </Row>
                    <div style={{ marginTop: 20, textAlign: "center" }}>
                      <Button
                        type="primary"
                        size="large"
                        onClick={() => {
                          setBuilderModalVisible(false);
                          setCreateModalVisible(true);
                        }}
                      >
                        Start Building
                      </Button>
                      <Typography.Text
                        type="secondary"
                        style={{
                          display: "block",
                          marginTop: 12,
                          fontSize: 12,
                        }}
                      >
                        Opens the template creation form with all components
                      </Typography.Text>
                    </div>
                  </div>
                ),
              },
              {
                key: "preview",
                label: "Preview",
                children: (
                  <div style={{ padding: 20 }}>
                    <Form.Item noStyle shouldUpdate>
                      {() => {
                        const formValues = createForm.getFieldsValue();
                        const previewData = {
                          name: formValues.name || "Template Preview",
                          category: formValues.category || "MARKETING",
                          language: formValues.language || "en",
                          body:
                            formValues.body_text ||
                            "Your message will appear here...",
                          body_text:
                            formValues.body_text ||
                            "Your message will appear here...",
                          components: [
                            formValues.header_text && {
                              type: "HEADER",
                              format: "TEXT",
                              text: formValues.header_text,
                            },
                            {
                              type: "BODY",
                              text:
                                formValues.body_text ||
                                "Your message will appear here...",
                            },
                            formValues.footer_text && {
                              type: "FOOTER",
                              text: formValues.footer_text,
                            },
                            templateButtons.length > 0 && {
                              type: "BUTTONS",
                              buttons: templateButtons,
                            },
                          ].filter(Boolean),
                        };

                        return <View data={previewData} />;
                      }}
                    </Form.Item>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </Modal>

      {/* FIXED: Advanced Filter Modal */}
      <Modal
        title={
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <FilterOutlined style={{ color: "#1890ff", fontSize: "20px" }} />
            <span>Advanced Filters</span>
          </div>
        }
        open={advancedFilterVisible}
        onCancel={() => setAdvancedFilterVisible(false)}
        onOk={() => {
          setAdvancedFilterVisible(false);
          message.success("Filters applied successfully!");
        }}
        okText="Apply Filters"
        cancelText="Cancel"
        width={600}
      >
        <div style={{ padding: "16px 0" }}>
          <Form layout="vertical">
            <Form.Item label="Language">
              <Select
                value={advancedFilters.language}
                onChange={(value) =>
                  setAdvancedFilters({ ...advancedFilters, language: value })
                }
                style={{ width: "100%" }}
              >
                <Option value="all">All Languages</Option>
                <Option value="en">English</Option>
                <Option value="es">Spanish</Option>
                <Option value="pt">Portuguese</Option>
                <Option value="fr">French</Option>
                <Option value="de">German</Option>
                <Option value="it">Italian</Option>
                <Option value="hi">Hindi</Option>
                <Option value="ar">Arabic</Option>
              </Select>
            </Form.Item>

            <Form.Item label="Has Buttons">
              <Select
                value={advancedFilters.hasButtons}
                onChange={(value) =>
                  setAdvancedFilters({ ...advancedFilters, hasButtons: value })
                }
                style={{ width: "100%" }}
              >
                <Option value="all">All Templates</Option>
                <Option value="yes">With Buttons</Option>
                <Option value="no">Without Buttons</Option>
              </Select>
            </Form.Item>

            <Form.Item label="Has Media (Images/Videos)">
              <Select
                value={advancedFilters.hasMedia}
                onChange={(value) =>
                  setAdvancedFilters({ ...advancedFilters, hasMedia: value })
                }
                style={{ width: "100%" }}
              >
                <Option value="all">All Templates</Option>
                <Option value="yes">With Media</Option>
                <Option value="no">Without Media</Option>
              </Select>
            </Form.Item>

            <div
              style={{
                background: "#f6ffed",
                border: "1px solid #b7eb8f",
                borderRadius: 6,
                padding: 12,
                marginTop: 16,
              }}
            >
              <Text strong style={{ color: "#389e0d", fontSize: "12px" }}>
                💡 Active Filters Summary:
              </Text>
              <div style={{ marginTop: 8 }}>
                {advancedFilters.language !== "all" && (
                  <Tag color="blue">
                    Language: {advancedFilters.language.toUpperCase()}
                  </Tag>
                )}
                {advancedFilters.hasButtons !== "all" && (
                  <Tag color="green">
                    Buttons:{" "}
                    {advancedFilters.hasButtons === "yes" ? "Yes" : "No"}
                  </Tag>
                )}
                {advancedFilters.hasMedia !== "all" && (
                  <Tag color="orange">
                    Media: {advancedFilters.hasMedia === "yes" ? "Yes" : "No"}
                  </Tag>
                )}
                {advancedFilters.language === "all" &&
                  advancedFilters.hasButtons === "all" &&
                  advancedFilters.hasMedia === "all" && (
                    <Text type="secondary">No advanced filters applied</Text>
                  )}
              </div>
            </div>
          </Form>
        </div>
      </Modal>

      {/* Template Media Library Selector Modal */}
      <Modal
        title={
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <FolderOpenOutlined
              style={{ color: "#1890ff", fontSize: "20px" }}
            />
            <span>Select Media from Template Library</span>
          </div>
        }
        open={mediaLibraryVisible}
        onCancel={() => setMediaLibraryVisible(false)}
        footer={null}
        width={900}
        style={{ top: 20 }}
      >
        <div style={{ padding: "16px 0" }}>
          <Text type="secondary" style={{ display: "block", marginBottom: 16 }}>
            Choose a media file from your template media library. These are
            media files specifically uploaded for WhatsApp templates.
          </Text>

          {templateMediaLoading ? (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <Spin size="large" />
              <div style={{ marginTop: 16 }}>
                <Text>Loading template media library...</Text>
              </div>
            </div>
          ) : templateMediaList && templateMediaList.length > 0 ? (
            <Row gutter={[16, 16]}>
              {templateMediaList.map((media) => (
                <Col xs={24} sm={12} md={8} lg={6} key={media.id}>
                  <Card
                    hoverable
                    style={{
                      borderRadius: "8px",
                      overflow: "hidden",
                      height: "100%",
                    }}
                    cover={
                      <div
                        style={{
                          height: "120px",
                          background: "#f0f0f0",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          overflow: "hidden",
                        }}
                      >
                        {media.type === "image" && (
                          <img
                            src={media.link}
                            alt={media.type}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                          />
                        )}
                        {media.type === "video" && (
                          <VideoCameraOutlined
                            style={{ fontSize: "48px", color: "#862e9c" }}
                          />
                        )}
                        {media.type === "document" && (
                          <FileOutlined
                            style={{ fontSize: "48px", color: "#f03e3e" }}
                          />
                        )}
                      </div>
                    }
                    onClick={() => handleSelectMedia(media)}
                  >
                    <Card.Meta
                      title={
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            justifyContent: "space-between",
                          }}
                        >
                          <Tag
                            color={
                              media.type === "image"
                                ? "blue"
                                : media.type === "video"
                                ? "purple"
                                : media.type === "document"
                                ? "red"
                                : "default"
                            }
                          >
                            {media.type?.toUpperCase()}
                          </Tag>
                        </div>
                      }
                      description={
                        <Tooltip title={media.link}>
                          <Text ellipsis style={{ fontSize: "11px" }}>
                            {media.link?.substring(0, 30)}...
                          </Text>
                        </Tooltip>
                      }
                    />
                  </Card>
                </Col>
              ))}
            </Row>
          ) : (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={
                <div>
                  <Text>No media files in template library</Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: "12px" }}>
                    Upload media files to your template library first to use
                    them in templates
                  </Text>
                </div>
              }
            >
              <Button
                type="primary"
                onClick={() => {
                  setMediaLibraryVisible(false);
                  window.open("/app/template-media-library", "_blank");
                }}
              >
                Go to Template Media Library
              </Button>
            </Empty>
          )}
        </div>
      </Modal>
    </ModernContainer>
  );
};

export default ModernTemplates;
