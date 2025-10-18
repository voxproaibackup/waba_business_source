import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Monitor,
  Smartphone,
  Tablet,
  Globe,
  MapPin,
  Clock,
  User,
  Shield,
  Activity,
  AlertTriangle,
  Search,
  Filter,
  Download,
  Eye,
  LogOut,
  RefreshCw,
} from 'lucide-react';

const LoginDetails = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDevice, setFilterDevice] = useState('all');
  const [selectedSessions, setSelectedSessions] = useState([]);

  // Mock data - replace with actual API call
  useEffect(() => {
    const fetchSessions = async () => {
      try {
        setLoading(true);
        // Simulated API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockSessions = [
          {
            id: 1,
            user_id: 101,
            user_name: 'John Doe',
            user_email: 'john@example.com',
            login_time: '2024-01-15T08:30:00Z',
            logout_time: null,
            ip_address: '192.168.1.100',
            user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            device_type: 'desktop',
            browser_info: 'Chrome 120.0.0.0',
            location: 'New York, USA',
            status: 'active',
            session_duration: 7200000, // 2 hours in milliseconds
          },
          {
            id: 2,
            user_id: 102,
            user_name: 'Jane Smith',
            user_email: 'jane@example.com',
            login_time: '2024-01-15T09:15:00Z',
            logout_time: '2024-01-15T11:45:00Z',
            ip_address: '10.0.0.50',
            user_agent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X)',
            device_type: 'mobile',
            browser_info: 'Safari 17.2',
            location: 'California, USA',
            status: 'terminated',
            session_duration: 9000000, // 2.5 hours
          },
          {
            id: 3,
            user_id: 103,
            user_name: 'Bob Wilson',
            user_email: 'bob@example.com',
            login_time: '2024-01-15T07:00:00Z',
            logout_time: null,
            ip_address: '172.16.0.25',
            user_agent: 'Mozilla/5.0 (iPad; CPU OS 17_2 like Mac OS X)',
            device_type: 'tablet',
            browser_info: 'Safari 17.2',
            location: 'Texas, USA',
            status: 'active',
            session_duration: 10800000, // 3 hours
          },
        ];
        
        setSessions(mockSessions);
      } catch (error) {
        console.error('Error fetching sessions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSessions();
  }, []);

  const handleTerminateSession = (sessionId) => {
    if (window.confirm('Are you sure you want to terminate this session?')) {
      setSessions(sessions.map(session => 
        session.id === sessionId 
          ? { ...session, status: 'terminated', logout_time: new Date().toISOString() }
          : session
      ));
    }
  };

  const handleBulkTerminate = () => {
    if (selectedSessions.length === 0) return;
    
    if (window.confirm(`Are you sure you want to terminate ${selectedSessions.length} sessions?`)) {
      setSessions(sessions.map(session => 
        selectedSessions.includes(session.id)
          ? { ...session, status: 'terminated', logout_time: new Date().toISOString() }
          : session
      ));
      setSelectedSessions([]);
    }
  };

  const getDeviceIcon = (deviceType) => {
    switch (deviceType) {
      case 'mobile':
        return <Smartphone className="h-4 w-4" />;
      case 'tablet':
        return <Tablet className="h-4 w-4" />;
      case 'api':
        return <Globe className="h-4 w-4" />;
      default:
        return <Monitor className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-success-600 bg-success-50';
      case 'expired':
        return 'text-warning-600 bg-warning-50';
      case 'terminated':
        return 'text-secondary-600 bg-secondary-50';
      default:
        return 'text-secondary-600 bg-secondary-50';
    }
  };

  const formatDuration = (milliseconds) => {
    const hours = Math.floor(milliseconds / 3600000);
    const minutes = Math.floor((milliseconds % 3600000) / 60000);
    return `${hours}h ${minutes}m`;
  };

  const filteredSessions = sessions.filter(session => {
    const matchesSearch = 
      session.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      session.user_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      session.ip_address.includes(searchTerm);
    
    const matchesStatus = filterStatus === 'all' || session.status === filterStatus;
    const matchesDevice = filterDevice === 'all' || session.device_type === filterDevice;
    
    return matchesSearch && matchesStatus && matchesDevice;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-2 text-secondary-600">Loading session data...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Login Details</h1>
          <p className="text-secondary-600 mt-1">Monitor and manage user sessions</p>
        </div>
        <div className="flex gap-3">
          {selectedSessions.length > 0 && (
            <button
              onClick={handleBulkTerminate}
              className="btn-error flex items-center gap-2"
            >
              <LogOut className="h-4 w-4" />
              Terminate Selected ({selectedSessions.length})
            </button>
          )}
          <button className="btn-secondary flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Active Sessions</p>
              <p className="text-2xl font-bold text-secondary-900">
                {sessions.filter(s => s.status === 'active').length}
              </p>
            </div>
            <div className="h-12 w-12 bg-success-50 rounded-lg flex items-center justify-center">
              <Activity className="h-6 w-6 text-success-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-success-600">Currently online users</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Total Sessions</p>
              <p className="text-2xl font-bold text-secondary-900">{sessions.length}</p>
            </div>
            <div className="h-12 w-12 bg-primary-50 rounded-lg flex items-center justify-center">
              <Shield className="h-6 w-6 text-primary-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-primary-600">All session records</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Mobile Sessions</p>
              <p className="text-2xl font-bold text-secondary-900">
                {sessions.filter(s => s.device_type === 'mobile').length}
              </p>
            </div>
            <div className="h-12 w-12 bg-warning-50 rounded-lg flex items-center justify-center">
              <Smartphone className="h-6 w-6 text-warning-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-warning-600">Mobile device access</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Avg Duration</p>
              <p className="text-2xl font-bold text-secondary-900">2h 45m</p>
            </div>
            <div className="h-12 w-12 bg-secondary-50 rounded-lg flex items-center justify-center">
              <Clock className="h-6 w-6 text-secondary-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-secondary-600">Average session time</p>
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
              placeholder="Search by user name, email, or IP address..."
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
              <option value="active">Active</option>
              <option value="expired">Expired</option>
              <option value="terminated">Terminated</option>
            </select>
            
            <select
              value={filterDevice}
              onChange={(e) => setFilterDevice(e.target.value)}
              className="input-field"
            >
              <option value="all">All Devices</option>
              <option value="desktop">Desktop</option>
              <option value="mobile">Mobile</option>
              <option value="tablet">Tablet</option>
              <option value="api">API</option>
            </select>
          </div>
        </div>
      </div>

      {/* Sessions Table */}
      <div className="bg-white rounded-xl shadow-soft border border-secondary-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary-50 border-b border-secondary-200">
              <tr>
                <th className="px-6 py-4 text-left">
                  <input
                    type="checkbox"
                    checked={selectedSessions.length === filteredSessions.length && filteredSessions.length > 0}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedSessions(filteredSessions.map(s => s.id));
                      } else {
                        setSelectedSessions([]);
                      }
                    }}
                    className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                  />
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Device & Location
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Session Info
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Duration
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-200">
              {filteredSessions.map((session) => (
                <tr key={session.id} className="hover:bg-secondary-50 transition-colors">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedSessions.includes(session.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedSessions([...selectedSessions, session.id]);
                        } else {
                          setSelectedSessions(selectedSessions.filter(id => id !== session.id));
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
                          {session.user_name}
                        </div>
                        <div className="text-sm text-secondary-500">
                          {session.user_email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-secondary-600 mr-2">
                        {getDeviceIcon(session.device_type)}
                      </div>
                      <div>
                        <div className="text-sm text-secondary-900">
                          {session.browser_info}
                        </div>
                        <div className="text-sm text-secondary-500 flex items-center">
                          <MapPin className="h-3 w-3 mr-1" />
                          {session.location}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-secondary-900">
                      IP: {session.ip_address}
                    </div>
                    <div className="text-sm text-secondary-500">
                      Login: {new Date(session.login_time).toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-900">
                    {formatDuration(session.session_duration)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(session.status)}`}>
                      {session.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <button
                        className="text-primary-600 hover:text-primary-700"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      {session.status === 'active' && (
                        <button
                          onClick={() => handleTerminateSession(session.id)}
                          className="text-error-600 hover:text-error-700"
                          title="Terminate Session"
                        >
                          <LogOut className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredSessions.length === 0 && (
          <div className="text-center py-12">
            <Shield className="mx-auto h-12 w-12 text-secondary-400" />
            <h3 className="mt-2 text-sm font-medium text-secondary-900">No sessions found</h3>
            <p className="mt-1 text-sm text-secondary-500">
              {searchTerm || filterStatus !== 'all' || filterDevice !== 'all'
                ? 'Try adjusting your search or filters'
                : 'No active sessions to display'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginDetails;