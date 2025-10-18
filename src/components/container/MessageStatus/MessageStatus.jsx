import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  MessageSquare,
  Send,
  Truck,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Search,
  Filter,
  Download,
  RefreshCw,
  Eye,
  BarChart3,
  TrendingUp,
  Phone,
  User,
  Calendar,
} from 'lucide-react';
import { fetchWhatsAppMessages } from '../../../actions/whatsApp/MessageActions';

const MessageStatus = () => {
  const dispatch = useDispatch();
  const { messages: messageStatuses, loading, pagination } = useSelector(state => state.whatsappMessages);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [dateRange, setDateRange] = useState('today');
  const [showDetails, setShowDetails] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);

  // Load real messages from API (NO MOCK DATA)
  useEffect(() => {
    const loadMessages = () => {
      dispatch(fetchWhatsAppMessages({
        page: pagination?.page || 1,
        limit: 20,
        search: searchTerm,
        status: filterStatus !== 'all' ? filterStatus : '',
      }));
    };

    loadMessages();
  }, [dispatch, searchTerm, filterStatus]);

  const handleViewDetails = (message) => {
    setSelectedMessage(message);
    setShowDetails(true);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'sent':
        return <Send className="h-4 w-4 text-primary-600" />;
      case 'delivered':
        return <Truck className="h-4 w-4 text-warning-600" />;
      case 'read':
        return <CheckCircle className="h-4 w-4 text-success-600" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-error-600" />;
      default:
        return <Clock className="h-4 w-4 text-secondary-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'sent':
        return 'text-primary-600 bg-primary-50';
      case 'delivered':
        return 'text-warning-600 bg-warning-50';
      case 'read':
        return 'text-success-600 bg-success-50';
      case 'failed':
        return 'text-error-600 bg-error-50';
      default:
        return 'text-secondary-600 bg-secondary-50';
    }
  };

  const getMessageTypeColor = (type) => {
    switch (type) {
      case 'template':
        return 'text-purple-600 bg-purple-50';
      case 'text':
        return 'text-blue-600 bg-blue-50';
      case 'image':
        return 'text-green-600 bg-green-50';
      case 'video':
        return 'text-red-600 bg-red-50';
      case 'document':
        return 'text-orange-600 bg-orange-50';
      default:
        return 'text-secondary-600 bg-secondary-50';
    }
  };

  const formatTimestamp = (timestamp) => {
    const now = Date.now();
    const diff = now - timestamp;
    
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return `${Math.floor(diff / 86400000)}d ago`;
  };

  // Messages are already filtered by API, just display them
  const filteredStatuses = messageStatuses || [];

  const statusStats = {
    total: pagination?.total || 0,
    sent: messageStatuses.filter(s => s.status === 'SENT' || s.status === 'sent').length,
    delivered: messageStatuses.filter(s => s.status === 'DELIVERED' || s.status === 'delivered').length,
    read: messageStatuses.filter(s => s.status === 'READ' || s.status === 'read').length,
    failed: messageStatuses.filter(s => s.status === 'FAILED' || s.status === 'failed').length,
    totalCost: messageStatuses.reduce((sum, s) => sum + (s.cost || 0), 0)
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-2 text-secondary-600">Loading message statuses...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Message Status</h1>
          <p className="text-secondary-600 mt-1">Track WhatsApp message delivery and read status</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Total</p>
              <p className="text-2xl font-bold text-secondary-900">{statusStats.total}</p>
            </div>
            <div className="h-10 w-10 bg-secondary-50 rounded-lg flex items-center justify-center">
              <MessageSquare className="h-5 w-5 text-secondary-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Sent</p>
              <p className="text-2xl font-bold text-primary-900">{statusStats.sent}</p>
            </div>
            <div className="h-10 w-10 bg-primary-50 rounded-lg flex items-center justify-center">
              <Send className="h-5 w-5 text-primary-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Delivered</p>
              <p className="text-2xl font-bold text-warning-900">{statusStats.delivered}</p>
            </div>
            <div className="h-10 w-10 bg-warning-50 rounded-lg flex items-center justify-center">
              <Truck className="h-5 w-5 text-warning-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Read</p>
              <p className="text-2xl font-bold text-success-900">{statusStats.read}</p>
            </div>
            <div className="h-10 w-10 bg-success-50 rounded-lg flex items-center justify-center">
              <CheckCircle className="h-5 w-5 text-success-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Failed</p>
              <p className="text-2xl font-bold text-error-900">{statusStats.failed}</p>
            </div>
            <div className="h-10 w-10 bg-error-50 rounded-lg flex items-center justify-center">
              <XCircle className="h-5 w-5 text-error-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Cost</p>
              <p className="text-2xl font-bold text-secondary-900">${statusStats.totalCost.toFixed(4)}</p>
            </div>
            <div className="h-10 w-10 bg-green-50 rounded-lg flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-secondary-400" />
            <input
              type="text"
              placeholder="Search by recipient name, phone, or message ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 input-field"
            />
          </div>
          
          <div className="flex gap-3">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input-field"
            >
              <option value="all">All Status</option>
              <option value="sent">Sent</option>
              <option value="delivered">Delivered</option>
              <option value="read">Read</option>
              <option value="failed">Failed</option>
            </select>
            
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="input-field"
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>
        </div>
      </div>

      {/* Message Status Table */}
      <div className="bg-white rounded-xl shadow-soft border border-secondary-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary-50 border-b border-secondary-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Recipient
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Message
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Timestamp
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Cost
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-200">
              {filteredStatuses.map((status) => (
                <tr key={status.id} className="hover:bg-secondary-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-primary-50 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-primary-600" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-secondary-900">
                          {status.recipient_name}
                        </div>
                        <div className="text-sm text-secondary-500 flex items-center">
                          <Phone className="h-3 w-3 mr-1" />
                          {status.recipient_phone}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getMessageTypeColor(status.message_type)}`}>
                        {status.message_type}
                      </span>
                      {status.template_name && (
                        <div className="text-sm text-secondary-600">
                          {status.template_name}
                        </div>
                      )}
                      <div className="text-xs text-secondary-500 font-mono">
                        ID: {status.wamid.substring(0, 20)}...
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getStatusIcon(status.status)}
                      <span className={`ml-2 inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(status.status)}`}>
                        {status.status}
                      </span>
                    </div>
                    {status.error_message && (
                      <div className="text-xs text-error-600 mt-1 flex items-center">
                        <AlertTriangle className="h-3 w-3 mr-1" />
                        {status.error_code}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-secondary-900">
                      {formatTimestamp(status.timestamp)}
                    </div>
                    <div className="text-xs text-secondary-500">
                      {new Date(status.created_at).toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-secondary-900">
                      ${status.cost.toFixed(4)}
                    </div>
                    {status.conversation && (
                      <div className="text-xs text-secondary-500">
                        {status.conversation.category}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleViewDetails(status)}
                      className="text-primary-600 hover:text-primary-700"
                      title="View Details"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredStatuses.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="mx-auto h-12 w-12 text-secondary-400" />
            <h3 className="mt-2 text-sm font-medium text-secondary-900">No message statuses found</h3>
            <p className="mt-1 text-sm text-secondary-500">
              {searchTerm || filterStatus !== 'all'
                ? 'Try adjusting your search or filters'
                : 'No message status records to display'
              }
            </p>
          </div>
        )}
      </div>

      {/* Message Details Modal */}
      {showDetails && selectedMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-secondary-900">Message Details</h3>
              <button
                onClick={() => setShowDetails(false)}
                className="text-secondary-400 hover:text-secondary-600"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-secondary-600">Message ID</label>
                  <div className="text-sm font-mono text-secondary-900 bg-secondary-50 p-2 rounded">
                    {selectedMessage.wamid}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-secondary-600">Status</label>
                  <div className="flex items-center mt-1">
                    {getStatusIcon(selectedMessage.status)}
                    <span className="ml-2 text-sm text-secondary-900 capitalize">
                      {selectedMessage.status}
                    </span>
                  </div>
                </div>
              </div>
              
              {selectedMessage.error_message && (
                <div>
                  <label className="text-sm font-medium text-error-600">Error Details</label>
                  <div className="text-sm text-error-900 bg-error-50 p-3 rounded mt-1">
                    <div className="font-medium">Code: {selectedMessage.error_code}</div>
                    <div>{selectedMessage.error_message}</div>
                  </div>
                </div>
              )}
              
              {selectedMessage.conversation && (
                <div>
                  <label className="text-sm font-medium text-secondary-600">Conversation Info</label>
                  <div className="bg-secondary-50 p-3 rounded mt-1">
                    <div className="text-sm text-secondary-900">
                      <strong>ID:</strong> {selectedMessage.conversation.id}
                    </div>
                    <div className="text-sm text-secondary-900">
                      <strong>Category:</strong> {selectedMessage.conversation.category}
                    </div>
                    <div className="text-sm text-secondary-900">
                      <strong>Billable:</strong> {selectedMessage.conversation.is_billable ? 'Yes' : 'No'}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessageStatus;