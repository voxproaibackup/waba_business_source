// Media Picker - Modal Selection
import React, { useEffect, useState } from "react";
import {
  Modal,
  Button,
  Card,
  Checkbox,
  Typography,
  Tag,
  Spin,
  message,
  Input,
  Empty,
} from "antd";
import { SearchOutlined, FileTextOutlined } from "@ant-design/icons";
import { Plus, FileText, X } from "lucide-react";
import axios from "axios";

const { Text } = Typography;
const { Search } = Input;

const DocumentTab = ({ handleCheckboxChange, isItemSelected, mapping }) => {
  const [allDocuments, setAllDocuments] = useState([]); // All documents from media library
  const [selectedDocuments, setSelectedDocuments] = useState([]); // Only selected documents
  const [loading, setLoading] = useState(false);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [tempSelected, setTempSelected] = useState([]); // Temporary selection in picker

  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  // Fetch all documents from media library
  useEffect(() => {
    fetchAllDocuments();
  }, []);

  const fetchAllDocuments = async () => {
    setLoading(true);
    try {
      console.log("🔍 Fetching documents from API...");
      const response = await axios.get(
        `${API_URL}/media`,
        {
          headers: { Authorization: `Bearer ${token}` },
          params: { type: "document" },
        }
      );
      console.log("📦 API Response:", response.data);

      if (response.data.success) {
        const mediaList = response.data.data || [];
        console.log("📄 Media List:", mediaList);

        const documents = mediaList.map((doc) => ({
          id: doc.id,
          mediaId: doc.mediaId || doc.id,
          title: doc.title || doc.fileName,
          link: doc.url || doc.link,
          fileName: doc.title || doc.fileName,
          size: doc.size,
          mimeType: doc.mimeType,
          type: "document",
        }));
        console.log("✅ Processed documents:", documents);
        setAllDocuments(documents);
      }
    } catch (error) {
      console.error("❌ Error fetching documents:", error);
      message.error("Failed to load documents");
    } finally {
      setLoading(false);
    }
  };

  const openPicker = () => {
    console.log("🚀 Opening picker. All documents:", allDocuments.length, allDocuments);
    setTempSelected(selectedDocuments.map((d) => d.mediaId));
    setIsPickerOpen(true);
  };

  const handlePickerToggle = (doc) => {
    setTempSelected((prev) =>
      prev.includes(doc.mediaId)
        ? prev.filter((id) => id !== doc.mediaId)
        : [...prev, doc.mediaId]
    );
  };

  const handleConfirmSelection = () => {
    const selected = allDocuments.filter((doc) =>
      tempSelected.includes(doc.mediaId)
    );
    console.log("📄 Documents selected:", selected.length, selected);
    setSelectedDocuments(selected);

    // Update parent component checkboxes
    selected.forEach((doc) => {
      if (!isItemSelected("doc", doc.mediaId)) {
        handleCheckboxChange("doc", doc.mediaId, true, doc.title || doc.fileName, doc.link);  // ← Added document link for preview
      }
    });

    setIsPickerOpen(false);
    setSearchTerm("");
    message.success(`${selected.length} document(s) selected`);
  };

  const handleRemove = (doc) => {
    setSelectedDocuments((prev) =>
      prev.filter((d) => d.mediaId !== doc.mediaId)
    );
    handleCheckboxChange("doc", doc.mediaId, false);
  };

  const filteredDocuments = allDocuments.filter((doc) =>
    doc.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 rounded-xl">
      {!mapping && (
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-green-800 to-green-900 rounded-xl shadow-lg">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-green-800">
                Documents
              </h3>
              <p className="text-gray-600 text-sm">
                Select documents from media library
              </p>
            </div>
          </div>
          <Button
            type="primary"
            size="large"
            icon={<Plus size={18} />}
            onClick={openPicker}
            className="bg-gradient-to-r from-green-800 to-green-900 border-none hover:from-green-600 hover:to-green-700 shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl h-12 px-6"
          >
            Select from Library
          </Button>
        </div>
      )}

      {/* Selected Documents Display - Compact Header List */}
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <Text strong className="text-sm text-gray-700">
            Selected Documents ({selectedDocuments.length})
          </Text>
          <Button
            type="primary"
            size="small"
            icon={<Plus size={14} />}
            onClick={openPicker}
            className="bg-green-900"
          >
            Add More
          </Button>
        </div>

        {selectedDocuments.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <FileTextOutlined className="text-2xl mb-2" />
            <p className="text-sm">No documents selected</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {selectedDocuments.map((doc) => (
              <div
                key={doc.mediaId}
                className="flex items-center justify-between p-2 bg-gray-50 rounded hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  {mapping && (
                    <Checkbox
                      checked={isItemSelected("doc", doc.mediaId)}
                      onChange={() =>
                        handleCheckboxChange(
                          "doc",
                          doc.mediaId,
                          !isItemSelected("doc", doc.mediaId)
                        )
                      }
                    />
                  )}
                  <Text className="text-sm text-gray-700 truncate">
                    doc: {doc.mediaId}
                  </Text>
                </div>
                {!mapping && (
                  <Button
                    type="text"
                    size="small"
                    icon={<X size={14} />}
                    onClick={() => handleRemove(doc)}
                    className="text-red-500 hover:text-red-700"
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Media Library Picker Modal */}
      <Modal
        title={
          <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
            <div className="p-2 bg-gradient-to-r from-green-900 to-green-800 rounded-lg">
              <FileTextOutlined className="text-white text-xl" />
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-0">
                Select Documents from Library
              </h4>
              <p className="text-sm text-gray-500 mb-0">
                {tempSelected.length} selected
              </p>
            </div>
          </div>
        }
        open={isPickerOpen}
        onCancel={() => setIsPickerOpen(false)}
        width={800}
        footer={
          <div className="flex justify-between items-center">
            <Text type="secondary">
              {tempSelected.length} document(s) selected
            </Text>
            <div className="flex gap-2">
              <Button onClick={() => setIsPickerOpen(false)}>Cancel</Button>
              <Button
                type="primary"
                onClick={handleConfirmSelection}
                className="bg-green-900"
              >
                Confirm Selection
              </Button>
            </div>
          </div>
        }
      >
        {/* Search */}
        <div className="mb-4">
          <Search
            placeholder="Search documents..."
            allowClear
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            prefix={<SearchOutlined />}
            className="w-full"
          />
        </div>

        {/* Documents Grid */}
        {loading ? (
          <div className="flex justify-center items-center p-12">
            <Spin size="large" tip="Loading documents..." />
          </div>
        ) : filteredDocuments.length === 0 ? (
          <Empty description="No documents found in media library" />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-[400px] overflow-y-auto">
            {filteredDocuments.map((doc) => (
              <Card
                key={doc.mediaId}
                className={`cursor-pointer transition-all ${
                  tempSelected.includes(doc.mediaId)
                    ? "border-2 border-green-500 bg-green-50"
                    : "hover:border-gray-400"
                }`}
                onClick={() => handlePickerToggle(doc)}
                styles={{ body: { padding: "12px" } }}
              >
                <div className="flex items-start gap-2">
                  <Checkbox
                    checked={tempSelected.includes(doc.mediaId)}
                    onClick={(e) => e.stopPropagation()}
                    onChange={() => handlePickerToggle(doc)}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <FileTextOutlined className="text-green-900" />
                      <Text
                        strong
                        className="text-sm truncate"
                        title={doc.title}
                      >
                        {doc.title}
                      </Text>
                    </div>
                    <Text type="secondary" className="text-xs">
                      {doc.size || "N/A"}
                    </Text>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default DocumentTab;
