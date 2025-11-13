// Media Picker - Modal Selection
import React, { useState, useEffect } from "react";
import {
  Modal,
  Button,
  Card,
  Checkbox,
  message,
  Image,
  Spin,
  Typography,
  Input,
  Empty,
} from "antd";
import { SearchOutlined, PictureOutlined } from "@ant-design/icons";
import { Plus, X } from "lucide-react";
import { FaImage } from "react-icons/fa6";
import axios from "axios";

const { Text } = Typography;
const { Search } = Input;

const ImageTab = ({ handleCheckboxChange, isItemSelected, mapping }) => {
  const [allImages, setAllImages] = useState([]); // All images from media library
  const [selectedImages, setSelectedImages] = useState([]); // Only selected images
  const [loading, setLoading] = useState(false);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [tempSelected, setTempSelected] = useState([]); // Temporary selection in picker

  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  // Fetch all images from media library
  useEffect(() => {
    fetchAllImages();
  }, []);

  const fetchAllImages = async () => {
    setLoading(true);
    try {
      console.log("🔍 Fetching images from API...");
      const response = await axios.get(
        `${API_URL}/media`,
        {
          headers: { Authorization: `Bearer ${token}` },
          params: { type: "image" },
        }
      );
      console.log("📦 API Response:", response.data);

      if (response.data.success) {
        const mediaList = response.data.data || [];
        console.log("🖼️ Media List:", mediaList);

        const images = mediaList.map((img) => ({
          id: img.id,
          mediaId: img.mediaId || img.id,
          title: img.title || img.fileName,
          url: img.url || img.link,
          fileName: img.title || img.fileName,
          size: img.size,
          mimeType: img.mimeType,
          type: "image",
        }));
        console.log("✅ Processed images:", images);
        setAllImages(images);
      }
    } catch (error) {
      console.error("❌ Error fetching images:", error);
      message.error("Failed to load images");
    } finally {
      setLoading(false);
    }
  };

  const openPicker = () => {
    console.log("🚀 Opening picker. All images:", allImages.length, allImages);
    setTempSelected(selectedImages.map((img) => img.mediaId));
    setIsPickerOpen(true);
  };

  const handlePickerToggle = (img) => {
    setTempSelected((prev) =>
      prev.includes(img.mediaId)
        ? prev.filter((id) => id !== img.mediaId)
        : [...prev, img.mediaId]
    );
  };

  const handleConfirmSelection = () => {
    const selected = allImages.filter((img) =>
      tempSelected.includes(img.mediaId)
    );
    setSelectedImages(selected);

    // Update parent component checkboxes
    selected.forEach((img) => {
      if (!isItemSelected("image", img.mediaId)) {
        handleCheckboxChange("image", img.mediaId, true, img.title || img.fileName, img.url);  // ← Added image URL for preview
      }
    });

    setIsPickerOpen(false);
    setSearchTerm("");
    message.success(`${selected.length} image(s) selected`);
  };

  const handleRemove = (img) => {
    setSelectedImages((prev) =>
      prev.filter((i) => i.mediaId !== img.mediaId)
    );
    handleCheckboxChange("image", img.mediaId, false);
  };

  const filteredImages = allImages.filter((img) =>
    img.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-sm border border-gray-200">
      {!mapping && (
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-green-800 to-green-900 rounded-xl shadow-lg">
              <FaImage className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-green-800">
                Images Gallery
              </h3>
              <p className="text-gray-600 text-sm">
                Select images from media library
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

      {/* Selected Images Display - Compact Header List */}
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <Text strong className="text-sm text-gray-700">
            Selected Images ({selectedImages.length})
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

        {selectedImages.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <PictureOutlined className="text-2xl mb-2" />
            <p className="text-sm">No images selected</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {selectedImages.map((img) => (
              <div
                key={img.mediaId}
                className="flex items-center justify-between p-2 bg-gray-50 rounded hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  {mapping && (
                    <Checkbox
                      checked={isItemSelected("image", img.mediaId)}
                      onChange={() =>
                        handleCheckboxChange(
                          "image",
                          img.mediaId,
                          !isItemSelected("image", img.mediaId)
                        )
                      }
                    />
                  )}
                  <Text className="text-sm text-gray-700 truncate">
                    image: {img.mediaId}
                  </Text>
                </div>
                {!mapping && (
                  <Button
                    type="text"
                    size="small"
                    icon={<X size={14} />}
                    onClick={() => handleRemove(img)}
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
              <PictureOutlined className="text-white text-xl" />
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-0">
                Select Images from Library
              </h4>
              <p className="text-sm text-gray-500 mb-0">
                {tempSelected.length} selected
              </p>
            </div>
          </div>
        }
        open={isPickerOpen}
        onCancel={() => setIsPickerOpen(false)}
        width={900}
        footer={
          <div className="flex justify-between items-center">
            <Text type="secondary">
              {tempSelected.length} image(s) selected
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
            placeholder="Search images..."
            allowClear
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            prefix={<SearchOutlined />}
            className="w-full"
          />
        </div>

        {/* Images Grid */}
        {loading ? (
          <div className="flex justify-center items-center p-12">
            <Spin size="large" tip="Loading images..." />
          </div>
        ) : filteredImages.length === 0 ? (
          <Empty description="No images found in media library" />
        ) : (
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-h-[500px] overflow-y-auto">
            {filteredImages.map((img) => (
              <Card
                key={img.mediaId}
                className={`cursor-pointer transition-all ${
                  tempSelected.includes(img.mediaId)
                    ? "ring-2 ring-green-500 bg-green-50"
                    : "hover:shadow-md"
                }`}
                onClick={() => handlePickerToggle(img)}
                styles={{ body: { padding: "8px" } }}
              >
                <div className="relative">
                  <Checkbox
                    checked={tempSelected.includes(img.mediaId)}
                    className="absolute top-1 left-1 z-10"
                    onClick={(e) => e.stopPropagation()}
                    onChange={() => handlePickerToggle(img)}
                  />
                  <div className="aspect-square overflow-hidden rounded">
                    <img
                      src={img.url}
                      alt={img.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <Text
                  className="text-xs truncate block mt-2"
                  title={img.title}
                >
                  {img.title}
                </Text>
              </Card>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ImageTab;
