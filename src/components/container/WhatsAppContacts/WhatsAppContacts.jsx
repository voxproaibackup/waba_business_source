import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { WhatsAppAPI } from '../../../services/api/whatsappAPI';
import {
  Users,
  UserPlus,
  Search,
  Filter,
  Download,
  Upload,
  MessageSquare,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Tag,
  Eye,
  Edit,
  Trash2,
  MoreVertical,
  Star,
  Clock,
  Activity,
  Building,
  User,
  FileText,
  Send,
  Ban,
  CheckCircle,
  XCircle,
  AlertTriangle,
} from 'lucide-react';

const WhatsAppContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [selectedContacts, setSelectedContacts] = useState([]);
  const [showContactModal, setShowContactModal] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [modalMode, setModalMode] = useState('view'); // view, edit, create

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        setLoading(true);
        const response = await WhatsAppAPI.contacts.getAll();
        setContacts(response.data || []);
      } catch (error) {
        console.error('Error fetching contacts:', error);
        // Show empty state instead of mock data
        setContacts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  const handleViewContact = (contact) => {
    setSelectedContact(contact);
    setModalMode('view');
    setShowContactModal(true);
  };

  const handleEditContact = (contact) => {
    setSelectedContact(contact);
    setModalMode('edit');
    setShowContactModal(true);
  };

  const handleCreateContact = () => {
    setSelectedContact(null);
    setModalMode('create');
    setShowContactModal(true);
  };

  const handleDeleteContact = (id) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      setContacts(contacts.filter(contact => contact.id !== id));
    }
  };

  const handleBulkAction = (action) => {
    if (selectedContacts.length === 0) return;
    
    const contactNames = contacts
      .filter(c => selectedContacts.includes(c.id))
      .map(c => c.display_name)
      .join(', ');
    
    if (window.confirm(`Are you sure you want to ${action} ${selectedContacts.length} contacts: ${contactNames}?`)) {
      // Implement bulk action logic here
      console.log(`Bulk ${action} for contacts:`, selectedContacts);
      setSelectedContacts([]);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'valid':
        return <CheckCircle className="h-4 w-4 text-success-600" />;
      case 'invalid':
        return <XCircle className="h-4 w-4 text-error-600" />;
      case 'blocked':
        return <Ban className="h-4 w-4 text-error-600" />;
      case 'opted_out':
        return <AlertTriangle className="h-4 w-4 text-warning-600" />;
      default:
        return <User className="h-4 w-4 text-secondary-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'valid':
        return 'text-success-600 bg-success-50';
      case 'invalid':
        return 'text-error-600 bg-error-50';
      case 'blocked':
        return 'text-error-600 bg-error-50';
      case 'opted_out':
        return 'text-warning-600 bg-warning-50';
      default:
        return 'text-secondary-600 bg-secondary-50';
    }
  };

  const formatLastSeen = (lastSeen) => {
    if (!lastSeen) return 'Never';

    const now = new Date();
    const lastSeenDate = new Date(lastSeen);

    // Check for invalid date
    if (isNaN(lastSeenDate.getTime())) return 'Unknown';

    const diff = now - lastSeenDate;

    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return `${Math.floor(diff / 86400000)}d ago`;
  };

  const filteredContacts = contacts.filter(contact => {
    const displayName = contact.display_name || '';
    const phoneNumber = contact.phone_number || '';
    const profileName = contact.profile_name || '';

    const matchesSearch =
      displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      phoneNumber.includes(searchTerm) ||
      profileName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = filterStatus === 'all' || contact.status === filterStatus;
    const matchesType = filterType === 'all' ||
      (filterType === 'business' && contact.is_business) ||
      (filterType === 'personal' && !contact.is_business);

    return matchesSearch && matchesStatus && matchesType;
  });

  const contactStats = {
    total: contacts.length,
    valid: contacts.filter(c => c.status === 'valid').length,
    business: contacts.filter(c => c.is_business).length,
    blocked: contacts.filter(c => c.status === 'blocked').length,
    totalMessages: contacts.reduce((sum, c) => sum + (c.total_messages_sent || 0) + (c.total_messages_received || 0), 0)
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-2 text-secondary-600">Loading contacts...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">WhatsApp Contacts</h1>
          <p className="text-secondary-600 mt-1">Manage and organize your WhatsApp contacts</p>
        </div>
        <div className="flex gap-3">
          {selectedContacts.length > 0 && (
            <div className="flex gap-2">
              <button
                onClick={() => handleBulkAction('message')}
                className="btn-primary flex items-center gap-2"
              >
                <Send className="h-4 w-4" />
                Message ({selectedContacts.length})
              </button>
              <button
                onClick={() => handleBulkAction('delete')}
                className="btn-error flex items-center gap-2"
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </button>
            </div>
          )}
          <button className="btn-secondary flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Import
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export
          </button>
          <button
            onClick={handleCreateContact}
            className="btn-primary flex items-center gap-2"
          >
            <UserPlus className="h-4 w-4" />
            Add Contact
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Total</p>
              <p className="text-2xl font-bold text-secondary-900">{contactStats.total}</p>
            </div>
            <div className="h-10 w-10 bg-primary-50 rounded-lg flex items-center justify-center">
              <Users className="h-5 w-5 text-primary-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Valid</p>
              <p className="text-2xl font-bold text-success-900">{contactStats.valid}</p>
            </div>
            <div className="h-10 w-10 bg-success-50 rounded-lg flex items-center justify-center">
              <CheckCircle className="h-5 w-5 text-success-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Business</p>
              <p className="text-2xl font-bold text-blue-900">{contactStats.business}</p>
            </div>
            <div className="h-10 w-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Building className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Blocked</p>
              <p className="text-2xl font-bold text-error-900">{contactStats.blocked}</p>
            </div>
            <div className="h-10 w-10 bg-error-50 rounded-lg flex items-center justify-center">
              <Ban className="h-5 w-5 text-error-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Messages</p>
              <p className="text-2xl font-bold text-secondary-900">{contactStats.totalMessages}</p>
            </div>
            <div className="h-10 w-10 bg-green-50 rounded-lg flex items-center justify-center">
              <MessageSquare className="h-5 w-5 text-green-600" />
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
              placeholder="Search by name or phone number..."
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
              <option value="valid">Valid</option>
              <option value="invalid">Invalid</option>
              <option value="blocked">Blocked</option>
              <option value="opted_out">Opted Out</option>
            </select>
            
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="input-field"
            >
              <option value="all">All Types</option>
              <option value="business">Business</option>
              <option value="personal">Personal</option>
            </select>
          </div>
        </div>
      </div>

      {/* Contacts Table */}
      <div className="bg-white rounded-xl shadow-soft border border-secondary-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary-50 border-b border-secondary-200">
              <tr>
                <th className="px-6 py-4 text-left">
                  <input
                    type="checkbox"
                    checked={selectedContacts.length === filteredContacts.length && filteredContacts.length > 0}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedContacts(filteredContacts.map(c => c.id));
                      } else {
                        setSelectedContacts([]);
                      }
                    }}
                    className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                  />
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Status & Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Messages
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Last Activity
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Assigned To
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-200">
              {filteredContacts.map((contact) => (
                <tr key={contact.id} className="hover:bg-secondary-50 transition-colors">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedContacts.includes(contact.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedContacts([...selectedContacts, contact.id]);
                        } else {
                          setSelectedContacts(selectedContacts.filter(id => id !== contact.id));
                        }
                      }}
                      className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-primary-50 rounded-full flex items-center justify-center overflow-hidden">
                        {contact.profile_picture_url ? (
                          <img
                            src={contact.profile_picture_url}
                            alt={contact.display_name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <User className="h-5 w-5 text-primary-600" />
                        )}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-secondary-900">
                          {contact.display_name || contact.phone_number || 'Unknown Contact'}
                        </div>
                        <div className="text-sm text-secondary-500 flex items-center">
                          <Phone className="h-3 w-3 mr-1" />
                          {contact.phone_number || 'N/A'}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <div className="flex items-center">
                        {getStatusIcon(contact.status)}
                        <span className={`ml-2 inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(contact.status)}`}>
                          {contact.status ? contact.status.replace('_', ' ') : 'unknown'}
                        </span>
                      </div>
                      <div className="flex items-center">
                        {contact.is_business ? (
                          <Building className="h-3 w-3 text-blue-600 mr-1" />
                        ) : (
                          <User className="h-3 w-3 text-secondary-600 mr-1" />
                        )}
                        <span className="text-xs text-secondary-600">
                          {contact.is_business ? 'Business' : 'Personal'}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-secondary-900">
                      <div className="flex items-center text-green-600">
                        <Send className="h-3 w-3 mr-1" />
                        {contact.total_messages_sent || 0}
                      </div>
                      <div className="flex items-center text-blue-600">
                        <MessageSquare className="h-3 w-3 mr-1" />
                        {contact.total_messages_received || 0}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-secondary-900">
                      {formatLastSeen(contact.last_seen)}
                    </div>
                    <div className="text-xs text-secondary-500">
                      Last msg: {formatLastSeen(contact.last_message_at)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {contact.assigned_user_name ? (
                      <div className="text-sm text-secondary-900">
                        {contact.assigned_user_name}
                      </div>
                    ) : (
                      <span className="text-sm text-secondary-500">Unassigned</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleViewContact(contact)}
                        className="text-primary-600 hover:text-primary-700"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleEditContact(contact)}
                        className="text-warning-600 hover:text-warning-700"
                        title="Edit Contact"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        className="text-success-600 hover:text-success-700"
                        title="Send Message"
                      >
                        <MessageSquare className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteContact(contact.id)}
                        className="text-error-600 hover:text-error-700"
                        title="Delete Contact"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredContacts.length === 0 && (
          <div className="text-center py-12">
            <Users className="mx-auto h-12 w-12 text-secondary-400" />
            <h3 className="mt-2 text-sm font-medium text-secondary-900">No contacts found</h3>
            <p className="mt-1 text-sm text-secondary-500">
              {searchTerm || filterStatus !== 'all' || filterType !== 'all'
                ? 'Try adjusting your search or filters'
                : 'Get started by adding your first contact'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WhatsAppContacts;