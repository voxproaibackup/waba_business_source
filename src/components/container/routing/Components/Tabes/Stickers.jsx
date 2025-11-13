// Media Picker - Modal Selection
import React, { useState, useEffect } from "react";
import {
  Modal,
  Button,
  Card,
  Checkbox,
  message,
  Spin,
  Typography,
  Input,
  Empty,
} from "antd";
import { SearchOutlined, SmileOutlined } from "@ant-design/icons";
import { Plus, X, Sticker } from "lucide-react";
import axios from "axios";

const { Text } = Typography;
const { Search } = Input;

const StickerTab = ({ handleCheckboxChange, isItemSelected, mapping }) => {
  const [allStickers, setAllStickers] = useState([]); // All stickers from media library
  const [selectedStickers, setSelectedStickers] = useState([]); // Only selected stickers
  const [loading, setLoading] = useState(false);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [tempSelected, setTempSelected] = useState([]); // Temporary selection in picker

  const API_URL = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("token");

  // Fetch all stickers from media library
  useEffect(() => {
    fetchAllStickers();
  }, []);

  const fetchAllStickers = async () => {
    setLoading(true);
    try {
      console.log("🔍 Fetching stickers from API...");
      const response = await axios.get(
        `${API_URL}/media`,
        {
          headers: { Authorization: `Bearer ${token}` },
          params: { type: "sticker" },
        }
      );
      console.log("📦 API Response:", response.data);

      if (response.data.success) {
        const mediaList = response.data.data || [];
        console.log("😊 Media List:", mediaList);

        const stickers = mediaList.map((sticker) => ({
          id: sticker.id,
          mediaId: sticker.mediaId || sticker.id,
          title: sticker.title || sticker.fileName,
          url: sticker.url || sticker.link,
          fileName: sticker.title || sticker.fileName,
          size: sticker.size,
          mimeType: sticker.mimeType,
          type: "sticker",
        }));
        console.log("✅ Processed stickers:", stickers);
        setAllStickers(stickers);
      }
    } catch (error) {
      console.error("❌ Error fetching stickers:", error);
      message.error("Failed to load stickers");
    } finally {
      setLoading(false);
    }
  };

  const openPicker = () => {
    console.log("🚀 Opening picker. All stickers:", allStickers.length, allStickers);
    setTempSelected(selectedStickers.map((s) => s.mediaId));
    setIsPickerOpen(true);
  };

  const handlePickerToggle = (sticker) => {
    setTempSelected((prev) =>
      prev.includes(sticker.mediaId)
        ? prev.filter((id) => id !== sticker.mediaId)
        : [...prev, sticker.mediaId]
    );
  };

  const handleConfirmSelection = () => {
    const selected = allStickers.filter((sticker) =>
      tempSelected.includes(sticker.mediaId)
    );
    setSelectedStickers(selected);

    // Update parent component checkboxes
    selected.forEach((sticker) => {
      if (!isItemSelected("sticker", sticker.mediaId)) {
        handleCheckboxChange("sticker", sticker.mediaId, true, sticker.title || sticker.fileName, sticker.url);  // ← Added sticker URL for preview
      }
    });

    setIsPickerOpen(false);
    setSearchTerm("");
    message.success(`${selected.length} sticker(s) selected`);
  };

  const handleRemove = (sticker) => {
    setSelectedStickers((prev) =>
      prev.filter((s) => s.mediaId !== sticker.mediaId)
    );
    handleCheckboxChange("sticker", sticker.mediaId, false);
  };

  const filteredStickers = allStickers.filter((sticker) =>
    sticker.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-sm border border-gray-200">
      {!mapping && (
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-green-800 to-green-900 rounded-xl shadow-lg">
              <Sticker className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-green-800">
                Stickers Gallery
              </h3>
              <p className="text-gray-600 text-sm">
                Select stickers from media library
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

      {/* Selected Stickers Display - Compact Header List */}
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <Text strong className="text-sm text-gray-700">
            Selected Stickers ({selectedStickers.length})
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

        {selectedStickers.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <SmileOutlined className="text-2xl mb-2" />
            <p className="text-sm">No stickers selected</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {selectedStickers.map((sticker) => (
              <div
                key={sticker.mediaId}
                className="flex items-center justify-between p-2 bg-gray-50 rounded hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  {mapping && (
                    <Checkbox
                      checked={isItemSelected("sticker", sticker.mediaId)}
                      onChange={() =>
                        handleCheckboxChange(
                          "sticker",
                          sticker.mediaId,
                          !isItemSelected("sticker", sticker.mediaId)
                        )
                      }
                    />
                  )}
                  <Text className="text-sm text-gray-700 truncate">
                    sticker: {sticker.mediaId}
                  </Text>
                </div>
                {!mapping && (
                  <Button
                    type="text"
                    size="small"
                    icon={<X size={14} />}
                    onClick={() => handleRemove(sticker)}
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
              <SmileOutlined className="text-white text-xl" />
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-0">
                Select Stickers from Library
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
              {tempSelected.length} sticker(s) selected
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
            placeholder="Search stickers..."
            allowClear
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            prefix={<SearchOutlined />}
            className="w-full"
          />
        </div>

        {/* Stickers Grid */}
        {loading ? (
          <div className="flex justify-center items-center p-12">
            <Spin size="large" tip="Loading stickers..." />
          </div>
        ) : filteredStickers.length === 0 ? (
          <Empty description="No stickers found in media library" />
        ) : (
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 max-h-[500px] overflow-y-auto">
            {filteredStickers.map((sticker) => (
              <Card
                key={sticker.mediaId}
                className={`cursor-pointer transition-all ${
                  tempSelected.includes(sticker.mediaId)
                    ? "ring-2 ring-green-500 bg-green-50"
                    : "hover:shadow-md"
                }`}
                onClick={() => handlePickerToggle(sticker)}
                styles={{ body: { padding: "8px" } }}
              >
                <div className="relative">
                  <Checkbox
                    checked={tempSelected.includes(sticker.mediaId)}
                    className="absolute top-1 left-1 z-10 scale-75"
                    onClick={(e) => e.stopPropagation()}
                    onChange={() => handlePickerToggle(sticker)}
                  />
                  <div className="aspect-square overflow-hidden rounded">
                    <img
                      src={sticker.url}
                      alt={sticker.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <Text
                  className="text-xs truncate block mt-1 text-center"
                  title={sticker.title}
                >
                  {sticker.title}
                </Text>
              </Card>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default StickerTab;
