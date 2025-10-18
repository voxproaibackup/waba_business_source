import React, { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Upload,
  Search,
  Filter,
  Download,
  Trash2,
  Image as ImageIcon,
  Video,
  FileText,
  Eye,
  Grid3X3,
  List,
  MoreVertical,
  X,
  Copy,
  ExternalLink,
  Sticker
} from 'lucide-react';
import { WhatsAppAPI } from '../../../services/api/whatsappAPI';
import toast from 'react-hot-toast';

const TemplateMediaLibrary = () => {
  const dispatch = useDispatch();
  const [mediaFiles, setMediaFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [showPreview, setShowPreview] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState(null);
  const fileInputRef = useRef(null);

  const mediaTypes = [
    { value: 'all', label: 'All Files', icon: FileText },
    { value: 'image', label: 'Images', icon: ImageIcon },
    { value: 'video', label: 'Videos', icon: Video },
    { value: 'document', label: 'Documents', icon: FileText },
    { value: 'sticker', label: 'Stickers', icon: Sticker }
  ];

  useEffect(() => {
    fetchTemplateMedia();
  }, []);

  const fetchTemplateMedia = async () => {
    try {
      setLoading(true);
      const response = await WhatsAppAPI.templateMedia.getAll(selectedType === 'all' ? 'all' : selectedType);
      setMediaFiles(response.data?.media || []);
    } catch (error) {
      console.error('Error fetching template media:', error);
      toast.error('Failed to load template media');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (event) => {
    const files = Array.from(event.target.files);
    if (files.length === 0) return;

    try {
      setUploading(true);
      const uploadPromises = files.map(async (file) => {
        return WhatsAppAPI.templateMedia.upload(file, {
          type: getFileType(file.type)
        });
      });

      await Promise.all(uploadPromises);
      toast.success(`${files.length} file(s) uploaded successfully`);
      fetchTemplateMedia();
    } catch (error) {
      console.error('Error uploading files:', error);
      toast.error('Failed to upload files');
    } finally {
      setUploading(false);
    }
  };

  const getFileType = (mimeType) => {
    if (mimeType === 'image/webp' || mimeType.includes('sticker')) return 'sticker';
    if (mimeType.startsWith('image/')) return 'image';
    if (mimeType.startsWith('video/')) return 'video';
    return 'document';
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'image': return ImageIcon;
      case 'video': return Video;
      case 'sticker': return Sticker;
      default: return FileText;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this media file?')) {
      return;
    }

    try {
      setLoading(true);
      await WhatsAppAPI.templateMedia.delete(id);
      toast.success('Media file deleted successfully');
      fetchTemplateMedia();
    } catch (error) {
      console.error('Error deleting media file:', error);
      toast.error('Failed to delete media file');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (media) => {
    try {
      const response = await WhatsAppAPI.templateMedia.download(media.id);

      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement('a');
      link.href = url;
      link.download = media.original_name || 'download';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success('File downloaded successfully');
    } catch (error) {
      console.error('Error downloading file:', error);
      toast.error('Failed to download file');
    }
  };

  const handleCopyUrl = (media) => {
    navigator.clipboard.writeText(media.file_path);
    toast.success('File URL copied to clipboard');
  };

  const openPreview = (media) => {
    setSelectedMedia(media);
    setShowPreview(true);
  };

  const filteredMedia = mediaFiles.filter(media => {
    const matchesSearch = media.original_name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || media.type === selectedType;
    return matchesSearch && matchesType;
  });

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-xl">
                <ImageIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Template Media Library</h1>
                <p className="text-gray-600">Manage media files for your message templates</p>
              </div>
            </div>
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-medium transition-colors duration-200 flex items-center gap-2"
            >
              <Upload className="h-5 w-5" />
              {uploading ? 'Uploading...' : 'Upload Media'}
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              multiple
              accept="image/*,video/*,.webp,.pdf,.doc,.docx"
              className="hidden"
            />
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search media files..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              {mediaTypes.map((type) => {
                const IconComponent = type.icon;
                return (
                  <button
                    key={type.value}
                    onClick={() => setSelectedType(type.value)}
                    className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-colors duration-200 ${
                      selectedType === type.value
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <IconComponent className="h-4 w-4" />
                    {type.label}
                  </button>
                );
              })}
            </div>

            <div className="flex border border-gray-300 rounded-xl overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 ${viewMode === 'grid' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'} transition-colors duration-200`}
              >
                <Grid3X3 className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 ${viewMode === 'list' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'} transition-colors duration-200`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Media Grid/List */}
        <div className="bg-white rounded-2xl shadow-soft p-6">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="aspect-square bg-gray-200 rounded-xl animate-pulse"></div>
              ))}
            </div>
          ) : filteredMedia.length === 0 ? (
            <div className="text-center py-12">
              <ImageIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Media Files Found</h3>
              <p className="text-gray-600 mb-4">Upload your first media file to get started</p>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-medium transition-colors duration-200"
              >
                Upload Media
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMedia.map((media) => {
                const IconComponent = getFileIcon(media.type);
                return (
                  <div key={media.id} className="group relative bg-gray-50 rounded-2xl overflow-hidden hover:shadow-medium transition-all duration-200">
                    <div className="aspect-square bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
                      {media.type === 'image' || media.type === 'sticker' ? (
                        <img
                          src={media.file_path}
                          alt={media.original_name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <IconComponent className="h-12 w-12 text-purple-400" />
                      )}
                    </div>
                    
                    <div className="p-4">
                      <h3 className="font-medium text-gray-900 truncate mb-1">
                        {media.original_name || 'Untitled'}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {formatFileSize(media.file_size)}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          media.type === 'image' ? 'bg-green-100 text-green-800' :
                          media.type === 'video' ? 'bg-blue-100 text-blue-800' :
                          media.type === 'sticker' ? 'bg-purple-100 text-purple-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {media.type}
                        </span>
                        
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => openPreview(media)}
                            className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors duration-200"
                            title="Preview"
                          >
                            <Eye className="h-4 w-4 text-gray-500" />
                          </button>
                          <button
                            onClick={() => handleCopyUrl(media)}
                            className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors duration-200"
                            title="Copy URL"
                          >
                            <Copy className="h-4 w-4 text-gray-500" />
                          </button>
                          <button
                            onClick={() => handleDownload(media)}
                            className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors duration-200"
                            title="Download"
                          >
                            <Download className="h-4 w-4 text-gray-500" />
                          </button>
                          <button
                            onClick={() => handleDelete(media.id)}
                            className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors duration-200"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4 text-error-500" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2">
              {filteredMedia.map((media) => {
                const IconComponent = getFileIcon(media.type);
                return (
                  <div key={media.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors duration-200">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <IconComponent className="h-6 w-6 text-purple-600" />
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-gray-900 truncate">
                        {media.original_name || 'Untitled'}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {media.type} • {formatFileSize(media.file_size)} • {new Date(media.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openPreview(media)}
                        className="p-2 hover:bg-gray-200 rounded-lg transition-colors duration-200"
                        title="Preview"
                      >
                        <Eye className="h-4 w-4 text-gray-500" />
                      </button>
                      <button
                        onClick={() => handleCopyUrl(media)}
                        className="p-2 hover:bg-gray-200 rounded-lg transition-colors duration-200"
                        title="Copy URL"
                      >
                        <Copy className="h-4 w-4 text-gray-500" />
                      </button>
                      <button
                        onClick={() => handleDownload(media)}
                        className="p-2 hover:bg-gray-200 rounded-lg transition-colors duration-200"
                        title="Download"
                      >
                        <Download className="h-4 w-4 text-gray-500" />
                      </button>
                      <button
                        onClick={() => handleDelete(media.id)}
                        className="p-2 hover:bg-gray-200 rounded-lg transition-colors duration-200"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4 text-error-500" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && selectedMedia && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-hard max-w-4xl w-full max-h-full overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900">
                {selectedMedia.original_name || 'Untitled'}
              </h3>
              <button
                onClick={() => setShowPreview(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1">
                  {selectedMedia.type === 'image' || selectedMedia.type === 'sticker' ? (
                    <img
                      src={selectedMedia.file_path}
                      alt={selectedMedia.original_name}
                      className="w-full h-auto max-h-96 object-contain rounded-xl"
                    />
                  ) : selectedMedia.type === 'video' ? (
                    <video
                      src={selectedMedia.file_path}
                      controls
                      className="w-full h-auto max-h-96 rounded-xl"
                    />
                  ) : (
                    <div className="w-full h-64 bg-gray-100 rounded-xl flex items-center justify-center">
                      <FileText className="h-16 w-16 text-gray-400" />
                    </div>
                  )}
                </div>
                
                <div className="lg:w-80">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        File Name
                      </label>
                      <p className="text-sm text-gray-900">{selectedMedia.original_name}</p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Type
                      </label>
                      <p className="text-sm text-gray-900">{selectedMedia.type}</p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Size
                      </label>
                      <p className="text-sm text-gray-900">{formatFileSize(selectedMedia.file_size)}</p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Uploaded
                      </label>
                      <p className="text-sm text-gray-900">{new Date(selectedMedia.created_at).toLocaleString()}</p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        File URL
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={selectedMedia.file_path}
                          readOnly
                          className="flex-1 text-sm px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                        />
                        <button
                          onClick={() => handleCopyUrl(selectedMedia)}
                          className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
                        >
                          <Copy className="h-4 w-4 text-gray-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateMediaLibrary;