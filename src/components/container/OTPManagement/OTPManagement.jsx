import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { WhatsAppAPI } from '../../../services/api/whatsappAPI';
import {
  Key,
  Shield,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Search,
  Filter,
  RefreshCw,
  Send,
  Phone,
  Mail,
  User,
  Eye,
  RotateCcw,
  Ban,
} from 'lucide-react';

const OTPManagement = () => {
  const [otpRecords, setOtpRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedRecords, setSelectedRecords] = useState([]);
  const [showResendModal, setShowResendModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);

  useEffect(() => {
    const fetchOTPRecords = async () => {
      try {
        setLoading(true);
        const response = await WhatsAppAPI.otp.getAll();
        setOtpRecords(response.data || []);
      } catch (error) {
        console.error('Error fetching OTP records:', error);
        // Fallback to mock data
        const mockOTPRecords = [
          {
            id: 1,
            user_id: 101,
            user_name: 'John Doe',
            phone_number: '+1234567890',
            email: 'john@example.com',
            otp_code: '123456',
            otp_type: 'login',
            status: 'verified',
            expires_at: '2024-01-15T10:35:00Z',
            verified_at: '2024-01-15T10:32:00Z',
            attempts: 1,
            max_attempts: 3,
            created_at: '2024-01-15T10:30:00Z',
          },
          {
            id: 2,
            user_id: 102,
            user_name: 'Jane Smith',
            phone_number: '+0987654321',
            email: 'jane@example.com',
            otp_code: '789012',
            otp_type: '2fa',
            status: 'pending',
            expires_at: '2024-01-15T11:05:00Z',
            verified_at: null,
            attempts: 2,
            max_attempts: 3,
            created_at: '2024-01-15T11:00:00Z',
          },
          {
            id: 3,
            user_id: 103,
            user_name: 'Bob Wilson',
            phone_number: '+1122334455',
            email: 'bob@example.com',
            otp_code: '345678',
            otp_type: 'password_reset',
            status: 'expired',
            expires_at: '2024-01-15T09:35:00Z',
            verified_at: null,
            attempts: 3,
            max_attempts: 3,
            created_at: '2024-01-15T09:30:00Z',
          },
          {
            id: 4,
            user_id: 104,
            user_name: 'Alice Johnson',
            phone_number: null,
            email: 'alice@example.com',
            otp_code: '901234',
            otp_type: 'registration',
            status: 'blocked',
            expires_at: '2024-01-15T08:35:00Z',
            verified_at: null,
            attempts: 5,
            max_attempts: 3,
            created_at: '2024-01-15T08:30:00Z',
          }
        ];

        setOtpRecords(mockOTPRecords);
      } finally {
        setLoading(false);
      }
  };

    fetchOTPRecords();
  }, []);

  const handleResendOTP = (record) => {
    setSelectedRecord(record);
    setShowResendModal(true);
  };

  const handleBulkResend = () => {
    if (selectedRecords.length === 0) return;
    
    if (window.confirm(`Are you sure you want to resend OTP for ${selectedRecords.length} records?`)) {
      // Implement bulk resend logic here
      console.log('Bulk resending OTP for records:', selectedRecords);
      setSelectedRecords([]);
    }
  };

  const handleUnblockOTP = (id) => {
    if (window.confirm('Are you sure you want to unblock this OTP record?')) {
      setOtpRecords(otpRecords.map(record => 
        record.id === id 
          ? { ...record, status: 'pending', attempts: 0 }
          : record
      ));
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified':
        return 'text-success-600 bg-success-50';
      case 'pending':
        return 'text-warning-600 bg-warning-50';
      case 'expired':
        return 'text-secondary-600 bg-secondary-50';
      case 'blocked':
        return 'text-error-600 bg-error-50';
      default:
        return 'text-secondary-600 bg-secondary-50';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'login':
        return <Key className="h-4 w-4" />;
      case '2fa':
        return <Shield className="h-4 w-4" />;
      case 'password_reset':
        return <RotateCcw className="h-4 w-4" />;
      case 'registration':
        return <User className="h-4 w-4" />;
      default:
        return <Key className="h-4 w-4" />;
    }
  };

  const isExpired = (expiresAt) => {
    return new Date(expiresAt) < new Date();
  };

  const getTimeRemaining = (expiresAt) => {
    const now = new Date();
    const expiry = new Date(expiresAt);
    const diff = expiry - now;
    
    if (diff <= 0) return 'Expired';
    
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const filteredRecords = otpRecords.filter(record => {
    const matchesSearch = 
      record.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (record.phone_number && record.phone_number.includes(searchTerm)) ||
      (record.email && record.email.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesType = filterType === 'all' || record.otp_type === filterType;
    const matchesStatus = filterStatus === 'all' || record.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-2 text-secondary-600">Loading OTP records...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">OTP Management</h1>
          <p className="text-secondary-600 mt-1">Monitor and manage OTP verification codes</p>
        </div>
        <div className="flex gap-3">
          {selectedRecords.length > 0 && (
            <button
              onClick={handleBulkResend}
              className="btn-primary flex items-center gap-2"
            >
              <Send className="h-4 w-4" />
              Resend Selected ({selectedRecords.length})
            </button>
          )}
          <button className="btn-secondary flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Total OTPs</p>
              <p className="text-2xl font-bold text-secondary-900">{otpRecords.length}</p>
            </div>
            <div className="h-12 w-12 bg-primary-50 rounded-lg flex items-center justify-center">
              <Key className="h-6 w-6 text-primary-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-primary-600">All time records</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Verified</p>
              <p className="text-2xl font-bold text-secondary-900">
                {otpRecords.filter(r => r.status === 'verified').length}
              </p>
            </div>
            <div className="h-12 w-12 bg-success-50 rounded-lg flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-success-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-success-600">Successfully verified</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Pending</p>
              <p className="text-2xl font-bold text-secondary-900">
                {otpRecords.filter(r => r.status === 'pending').length}
              </p>
            </div>
            <div className="h-12 w-12 bg-warning-50 rounded-lg flex items-center justify-center">
              <Clock className="h-6 w-6 text-warning-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-warning-600">Awaiting verification</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Blocked</p>
              <p className="text-2xl font-bold text-secondary-900">
                {otpRecords.filter(r => r.status === 'blocked').length}
              </p>
            </div>
            <div className="h-12 w-12 bg-error-50 rounded-lg flex items-center justify-center">
              <Ban className="h-6 w-6 text-error-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-error-600">Too many attempts</p>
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
              placeholder="Search by user name, phone, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 input-field"
            />
          </div>
          
          <div className="flex gap-3">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="input-field"
            >
              <option value="all">All Types</option>
              <option value="login">Login</option>
              <option value="2fa">2FA</option>
              <option value="password_reset">Password Reset</option>
              <option value="registration">Registration</option>
            </select>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input-field"
            >
              <option value="all">All Status</option>
              <option value="verified">Verified</option>
              <option value="pending">Pending</option>
              <option value="expired">Expired</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>
        </div>
      </div>

      {/* OTP Records Table */}
      <div className="bg-white rounded-xl shadow-soft border border-secondary-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary-50 border-b border-secondary-200">
              <tr>
                <th className="px-6 py-4 text-left">
                  <input
                    type="checkbox"
                    checked={selectedRecords.length === filteredRecords.length && filteredRecords.length > 0}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedRecords(filteredRecords.map(r => r.id));
                      } else {
                        setSelectedRecords([]);
                      }
                    }}
                    className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                  />
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Contact Info
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  OTP Details
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Attempts
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Expires
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-200">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-secondary-50 transition-colors">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedRecords.includes(record.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedRecords([...selectedRecords, record.id]);
                        } else {
                          setSelectedRecords(selectedRecords.filter(id => id !== record.id));
                        }
                      }}
                      className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-primary-50 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-primary-600" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-secondary-900">
                          {record.user_name}
                        </div>
                        <div className="text-sm text-secondary-500">
                          ID: {record.user_id}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      {record.phone_number && (
                        <div className="flex items-center text-sm text-secondary-900">
                          <Phone className="h-3 w-3 mr-1" />
                          {record.phone_number}
                        </div>
                      )}
                      {record.email && (
                        <div className="flex items-center text-sm text-secondary-500">
                          <Mail className="h-3 w-3 mr-1" />
                          {record.email}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-secondary-600 mr-2">
                        {getTypeIcon(record.otp_type)}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-secondary-900">
                          {record.otp_code}
                        </div>
                        <div className="text-sm text-secondary-500 capitalize">
                          {record.otp_type.replace('_', ' ')}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(record.status)}`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-secondary-900">
                      {record.attempts}/{record.max_attempts}
                    </div>
                    {record.attempts >= record.max_attempts && (
                      <div className="text-xs text-error-600">Max reached</div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`text-sm ${isExpired(record.expires_at) ? 'text-error-600' : 'text-secondary-900'}`}>
                      {getTimeRemaining(record.expires_at)}
                    </div>
                    <div className="text-xs text-secondary-500">
                      {new Date(record.expires_at).toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <button
                        className="text-primary-600 hover:text-primary-700"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      {(record.status === 'expired' || record.status === 'pending') && (
                        <button
                          onClick={() => handleResendOTP(record)}
                          className="text-success-600 hover:text-success-700"
                          title="Resend OTP"
                        >
                          <Send className="h-4 w-4" />
                        </button>
                      )}
                      {record.status === 'blocked' && (
                        <button
                          onClick={() => handleUnblockOTP(record.id)}
                          className="text-warning-600 hover:text-warning-700"
                          title="Unblock OTP"
                        >
                          <RotateCcw className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredRecords.length === 0 && (
          <div className="text-center py-12">
            <Key className="mx-auto h-12 w-12 text-secondary-400" />
            <h3 className="mt-2 text-sm font-medium text-secondary-900">No OTP records found</h3>
            <p className="mt-1 text-sm text-secondary-500">
              {searchTerm || filterType !== 'all' || filterStatus !== 'all'
                ? 'Try adjusting your search or filters'
                : 'No OTP records to display'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OTPManagement;