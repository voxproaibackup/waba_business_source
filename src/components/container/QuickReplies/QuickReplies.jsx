import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  MessageCircle, 
  Filter,
  MoreVertical,
  Copy,
  Eye
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const QuickReplies = () => {
  const dispatch = useDispatch();
  const [quickReplies, setQuickReplies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedReply, setSelectedReply] = useState(null);
  const [formData, setFormData] = useState({
    reply: '',
    shortcut: ''
  });

  const tenantId = localStorage.getItem('tenantId') || '1';
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchQuickReplies();
  }, []);

  const fetchQuickReplies = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/quick-replies/${tenantId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setQuickReplies(response.data.data || []);
    } catch (error) {
      console.error('Error fetching quick replies:', error);
      toast.error('Failed to load quick replies');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    try {
      if (!formData.reply.trim()) {
        toast.error('Reply content is required');
        return;
      }

      setLoading(true);
      const response = await axios.post('/api/quick-replies', {
        ...formData,
        tenant_id: tenantId
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        toast.success('Quick reply added successfully');
        setShowAddModal(false);
        setFormData({ reply: '', shortcut: '' });
        fetchQuickReplies();
      }
    } catch (error) {
      console.error('Error adding quick reply:', error);
      toast.error('Failed to add quick reply');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async () => {
    try {
      if (!formData.reply.trim()) {
        toast.error('Reply content is required');
        return;
      }

      setLoading(true);
      const response = await axios.put(`/api/quick-replies/${selectedReply.id}`, {
        ...formData,
        tenant_id: tenantId
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        toast.success('Quick reply updated successfully');
        setShowEditModal(false);
        setSelectedReply(null);
        setFormData({ reply: '', shortcut: '' });
        fetchQuickReplies();
      }
    } catch (error) {
      console.error('Error updating quick reply:', error);
      toast.error('Failed to update quick reply');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this quick reply?')) {
      return;
    }

    try {
      setLoading(true);
      const response = await axios.delete(`/api/quick-replies/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        toast.success('Quick reply deleted successfully');
        fetchQuickReplies();
      }
    } catch (error) {
      console.error('Error deleting quick reply:', error);
      toast.error('Failed to delete quick reply');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  const openEditModal = (reply) => {
    setSelectedReply(reply);
    setFormData({
      reply: reply.reply,
      shortcut: reply.shortcut || ''
    });
    setShowEditModal(true);
  };

  const filteredReplies = quickReplies.filter(reply =>
    reply.reply.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (reply.shortcut && reply.shortcut.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-100 rounded-xl">
                <MessageCircle className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Quick Replies</h1>
                <p className="text-gray-600">Manage your predefined response templates</p>
              </div>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-medium transition-colors duration-200 flex items-center gap-2"
            >
              <Plus className="h-5 w-5" />
              Add Quick Reply
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search quick replies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors duration-200">
              <Filter className="h-5 w-5" />
              Filter
            </button>
          </div>
        </div>

        {/* Quick Replies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {loading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-soft p-6 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
                <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))
          ) : filteredReplies.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <MessageCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Quick Replies Found</h3>
              <p className="text-gray-600 mb-4">Get started by creating your first quick reply template</p>
              <button
                onClick={() => setShowAddModal(true)}
                className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-medium transition-colors duration-200"
              >
                Create Quick Reply
              </button>
            </div>
          ) : (
            filteredReplies.map((reply) => (
              <div key={reply.id} className="bg-white rounded-2xl shadow-soft p-6 hover:shadow-medium transition-shadow duration-200">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    {reply.shortcut && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 mb-2">
                        /{reply.shortcut}
                      </span>
                    )}
                    <p className="text-gray-900 text-sm line-clamp-4 leading-relaxed">
                      {reply.reply}
                    </p>
                  </div>
                  <div className="relative ml-4">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200">
                      <MoreVertical className="h-4 w-4 text-gray-400" />
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopy(reply.reply)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                      title="Copy"
                    >
                      <Copy className="h-4 w-4 text-gray-500" />
                    </button>
                    <button
                      onClick={() => openEditModal(reply)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                      title="Edit"
                    >
                      <Edit className="h-4 w-4 text-gray-500" />
                    </button>
                    <button
                      onClick={() => handleDelete(reply.id)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4 text-error-500" />
                    </button>
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(reply.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-hard max-w-md w-full p-6 animate-scale-in">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Add Quick Reply</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Shortcut (Optional)
                </label>
                <input
                  type="text"
                  value={formData.shortcut}
                  onChange={(e) => setFormData({...formData, shortcut: e.target.value})}
                  placeholder="e.g., hello, thanks, etc."
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reply Content *
                </label>
                <textarea
                  value={formData.reply}
                  onChange={(e) => setFormData({...formData, reply: e.target.value})}
                  placeholder="Enter your quick reply message..."
                  rows="4"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setFormData({ reply: '', shortcut: '' });
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleAdd}
                disabled={loading}
                className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-xl hover:bg-primary-700 disabled:opacity-50 transition-colors duration-200"
              >
                {loading ? 'Adding...' : 'Add Reply'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-hard max-w-md w-full p-6 animate-scale-in">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Edit Quick Reply</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Shortcut (Optional)
                </label>
                <input
                  type="text"
                  value={formData.shortcut}
                  onChange={(e) => setFormData({...formData, shortcut: e.target.value})}
                  placeholder="e.g., hello, thanks, etc."
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reply Content *
                </label>
                <textarea
                  value={formData.reply}
                  onChange={(e) => setFormData({...formData, reply: e.target.value})}
                  placeholder="Enter your quick reply message..."
                  rows="4"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedReply(null);
                  setFormData({ reply: '', shortcut: '' });
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleEdit}
                disabled={loading}
                className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-xl hover:bg-primary-700 disabled:opacity-50 transition-colors duration-200"
              >
                {loading ? 'Updating...' : 'Update Reply'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickReplies;