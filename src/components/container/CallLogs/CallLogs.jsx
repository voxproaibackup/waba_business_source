import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Phone,
  PhoneCall,
  PhoneIncoming,
  PhoneOutgoing,
  Search,
  Filter,
  Download,
  Calendar,
  Clock,
  Play,
  Pause,
  Volume2,
  MessageSquare,
  User,
  MoreVertical,
  FileText,
} from 'lucide-react';

const CallLogs = () => {
  const [callLogs, setCallLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDirection, setFilterDirection] = useState('all');
  const [selectedDateRange, setSelectedDateRange] = useState('today');
  const [selectedCalls, setSelectedCalls] = useState([]);
  const [playingCall, setPlayingCall] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  // Mock data - replace with actual API call
  useEffect(() => {
    const fetchCallLogs = async () => {
      try {
        setLoading(true);
        // Simulated API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockCallLogs = [
          {
            id: 1,
            phone_number: '+1234567890',
            contact_name: 'John Doe',
            direction: 'outbound',
            duration: 180,
            status: 'completed',
            call_start: '2024-01-15T10:30:00Z',
            call_end: '2024-01-15T10:33:00Z',
            recording_url: '/recordings/call_1.mp3',
            notes: 'Customer inquiry about product features'
          },
          {
            id: 2,
            phone_number: '+0987654321',
            contact_name: 'Jane Smith',
            direction: 'inbound',
            duration: 0,
            status: 'missed',
            call_start: '2024-01-15T09:15:00Z',
            call_end: null,
            recording_url: null,
            notes: ''
          },
          {
            id: 3,
            phone_number: '+1122334455',
            contact_name: 'Bob Wilson',
            direction: 'outbound',
            duration: 300,
            status: 'completed',
            call_start: '2024-01-15T08:45:00Z',
            call_end: '2024-01-15T08:50:00Z',
            recording_url: '/recordings/call_3.mp3',
            notes: 'Follow-up on previous conversation'
          }
        ];
        
        setCallLogs(mockCallLogs);
      } catch (error) {
        console.error('Error fetching call logs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCallLogs();
  }, []);

  const handlePlayRecording = (callId, recordingUrl) => {
    if (playingCall === callId) {
      setPlayingCall(null);
    } else {
      setPlayingCall(callId);
      // Implement audio playback logic here
    }
  };

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-success-600 bg-success-50';
      case 'missed':
        return 'text-error-600 bg-error-50';
      case 'failed':
        return 'text-error-600 bg-error-50';
      case 'busy':
        return 'text-warning-600 bg-warning-50';
      default:
        return 'text-secondary-600 bg-secondary-50';
    }
  };

  const filteredCallLogs = callLogs.filter(call => {
    const matchesSearch = 
      call.contact_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      call.phone_number.includes(searchTerm);
    
    const matchesStatus = filterStatus === 'all' || call.status === filterStatus;
    const matchesDirection = filterDirection === 'all' || call.direction === filterDirection;
    
    return matchesSearch && matchesStatus && matchesDirection;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-2 text-secondary-600">Loading call logs...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Call Logs</h1>
          <p className="text-secondary-600 mt-1">Track and manage all voice call activities</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Download className="h-4 w-4" />
          Export Logs
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Total Calls</p>
              <p className="text-2xl font-bold text-secondary-900">1,234</p>
            </div>
            <div className="h-12 w-12 bg-primary-50 rounded-lg flex items-center justify-center">
              <Phone className="h-6 w-6 text-primary-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-success-600">+12% from last month</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Completed</p>
              <p className="text-2xl font-bold text-secondary-900">987</p>
            </div>
            <div className="h-12 w-12 bg-success-50 rounded-lg flex items-center justify-center">
              <PhoneCall className="h-6 w-6 text-success-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-success-600">80% success rate</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Missed</p>
              <p className="text-2xl font-bold text-secondary-900">123</p>
            </div>
            <div className="h-12 w-12 bg-error-50 rounded-lg flex items-center justify-center">
              <PhoneIncoming className="h-6 w-6 text-error-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-error-600">10% missed rate</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Avg Duration</p>
              <p className="text-2xl font-bold text-secondary-900">4:32</p>
            </div>
            <div className="h-12 w-12 bg-warning-50 rounded-lg flex items-center justify-center">
              <Clock className="h-6 w-6 text-warning-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-warning-600">-5% from last month</p>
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
              placeholder="Search by contact name or phone number..."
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
              <option value="completed">Completed</option>
              <option value="missed">Missed</option>
              <option value="failed">Failed</option>
              <option value="busy">Busy</option>
            </select>
            
            <select
              value={filterDirection}
              onChange={(e) => setFilterDirection(e.target.value)}
              className="input-field"
            >
              <option value="all">All Directions</option>
              <option value="inbound">Inbound</option>
              <option value="outbound">Outbound</option>
            </select>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary flex items-center gap-2"
            >
              <Filter className="h-4 w-4" />
              More Filters
            </button>
          </div>
        </div>
      </div>

      {/* Call Logs Table */}
      <div className="bg-white rounded-xl shadow-soft border border-secondary-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary-50 border-b border-secondary-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Direction
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Duration
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Time
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Recording
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-200">
              {filteredCallLogs.map((call) => (
                <tr key={call.id} className="hover:bg-secondary-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-primary-50 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-primary-600" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-secondary-900">
                          {call.contact_name}
                        </div>
                        <div className="text-sm text-secondary-500">
                          {call.phone_number}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {call.direction === 'inbound' ? (
                        <PhoneIncoming className="h-4 w-4 text-success-600 mr-2" />
                      ) : (
                        <PhoneOutgoing className="h-4 w-4 text-primary-600 mr-2" />
                      )}
                      <span className="text-sm text-secondary-900 capitalize">
                        {call.direction}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-900">
                    {call.duration > 0 ? formatDuration(call.duration) : '--'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(call.status)}`}>
                      {call.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-900">
                    {new Date(call.call_start).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {call.recording_url ? (
                      <button
                        onClick={() => handlePlayRecording(call.id, call.recording_url)}
                        className="flex items-center text-primary-600 hover:text-primary-700"
                      >
                        {playingCall === call.id ? (
                          <Pause className="h-4 w-4 mr-1" />
                        ) : (
                          <Play className="h-4 w-4 mr-1" />
                        )}
                        <Volume2 className="h-4 w-4" />
                      </button>
                    ) : (
                      <span className="text-secondary-400 text-sm">No recording</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <button
                        className="text-primary-600 hover:text-primary-700"
                        title="Add Note"
                      >
                        <FileText className="h-4 w-4" />
                      </button>
                      <button
                        className="text-success-600 hover:text-success-700"
                        title="Send Message"
                      >
                        <MessageSquare className="h-4 w-4" />
                      </button>
                      <button
                        className="text-secondary-600 hover:text-secondary-700"
                        title="More Actions"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredCallLogs.length === 0 && (
          <div className="text-center py-12">
            <Phone className="mx-auto h-12 w-12 text-secondary-400" />
            <h3 className="mt-2 text-sm font-medium text-secondary-900">No call logs found</h3>
            <p className="mt-1 text-sm text-secondary-500">
              {searchTerm || filterStatus !== 'all' || filterDirection !== 'all'
                ? 'Try adjusting your search or filters'
                : 'Start making calls to see them appear here'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CallLogs;