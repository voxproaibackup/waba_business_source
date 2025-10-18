import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Activity,
  AlertTriangle,
  AlertCircle,
  Info,
  Bug,
  Zap,
  Search,
  Filter,
  Download,
  RefreshCw,
  Eye,
  Trash2,
  Calendar,
  Clock,
  User,
  Globe,
  Server,
  Database,
  MessageSquare,
  Phone,
  Settings,
  FileText,
  BarChart3,
} from 'lucide-react';

const SystemLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterLevel, setFilterLevel] = useState('all');
  const [dateRange, setDateRange] = useState('today');
  const [selectedLogs, setSelectedLogs] = useState([]);
  const [showLogModal, setShowLogModal] = useState(false);
  const [selectedLog, setSelectedLog] = useState(null);
  const [autoRefresh, setAutoRefresh] = useState(false);

  // Mock data - replace with actual API call
  useEffect(() => {
    const fetchLogs = async () => {
      try {
        setLoading(true);
        // Simulated API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockLogs = [
          {
            id: 1,
            tenant_id: 1,
            user_id: 101,
            user_name: 'John Doe',
            phone_number_id: 1,
            log_type: 'outgoing_message',
            log_level: 'info',
            message: 'WhatsApp message sent successfully',
            request_data: {
              to: '+1234567890',
              type: 'template',
              template: { name: 'welcome_message', language: { code: 'en' } }
            },
            response_data: {
              messaging_product: 'whatsapp',
              messages: [{ id: 'wamid.HBgNMTIzNDU2Nzg5MAIQGhJDRkY5NDIzNzAyNEZGOTQ1AA==' }]
            },
            error_details: null,
            ip_address: '192.168.1.100',
            user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            execution_time: 245.5,
            memory_usage: 15728640,
            context: {
              endpoint: '/api/messages/send',
              method: 'POST',
              tenant: 'acme_corp'
            },
            created_at: '2024-01-15T11:30:00Z',
          },
          {
            id: 2,
            tenant_id: 1,
            user_id: null,
            user_name: null,
            phone_number_id: null,
            log_type: 'webhook',
            log_level: 'info',
            message: 'WhatsApp webhook received - message delivered',
            request_data: {
              entry: [{
                changes: [{
                  value: {
                    statuses: [{
                      id: 'wamid.HBgNMTIzNDU2Nzg5MAIQGhJDRkY5NDIzNzAyNEZGOTQ1AA==',
                      status: 'delivered',
                      timestamp: '1642253400'
                    }]
                  }
                }]
              }]
            },
            response_data: { success: true },
            error_details: null,
            ip_address: '31.13.84.51',
            user_agent: 'WhatsApp/1.0',
            execution_time: 12.3,
            memory_usage: 8388608,
            context: {
              endpoint: '/webhook/whatsapp',
              method: 'POST',
              source: 'meta_api'
            },
            created_at: '2024-01-15T11:28:00Z',
          },
          {
            id: 3,
            tenant_id: 1,
            user_id: 102,
            user_name: 'Jane Smith',
            phone_number_id: 2,
            log_type: 'error',
            log_level: 'error',
            message: 'Failed to send WhatsApp message - Invalid template',
            request_data: {
              to: '+0987654321',
              type: 'template',
              template: { name: 'invalid_template', language: { code: 'en' } }
            },
            response_data: null,
            error_details: {
              error: {
                code: 132000,
                title: 'Parameter format error',
                message: 'Template name is invalid',
                error_data: {
                  messaging_product: 'whatsapp'
                }
              }
            },
            ip_address: '192.168.1.101',
            user_agent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X)',
            execution_time: 1205.8,
            memory_usage: 12582912,
            context: {
              endpoint: '/api/messages/send',
              method: 'POST',
              tenant: 'acme_corp'
            },
            created_at: '2024-01-15T11:25:00Z',
          },
          {
            id: 4,
            tenant_id: 1,
            user_id: null,
            user_name: null,
            phone_number_id: null,
            log_type: 'system',
            log_level: 'warning',
            message: 'High memory usage detected',
            request_data: null,
            response_data: null,
            error_details: {
              memory_usage: '85%',
              threshold: '80%',
              recommendation: 'Consider scaling server resources'
            },
            ip_address: '127.0.0.1',
            user_agent: 'System Monitor',
            execution_time: null,
            memory_usage: 419430400,
            context: {
              service: 'memory_monitor',
              server: 'web-01',
              pid: 12345
            },
            created_at: '2024-01-15T11:20:00Z',
          },
          {
            id: 5,
            tenant_id: 1,
            user_id: 103,
            user_name: 'Bob Wilson',
            phone_number_id: null,
            log_type: 'api_call',
            log_level: 'debug',
            message: 'API call to fetch contact list',
            request_data: {
              limit: 50,
              offset: 0,
              filter: { status: 'active' }
            },
            response_data: {
              total: 127,
              count: 50,
              contacts: []
            },
            error_details: null,
            ip_address: '192.168.1.102',
            user_agent: 'PostmanRuntime/7.36.0',
            execution_time: 89.2,
            memory_usage: 6291456,
            context: {
              endpoint: '/api/contacts',
              method: 'GET',
              tenant: 'acme_corp'
            },
            created_at: '2024-01-15T11:15:00Z',
          }
        ];
        
        setLogs(mockLogs);
      } catch (error) {
        console.error('Error fetching logs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
    
    // Auto-refresh setup
    let interval;
    if (autoRefresh) {
      interval = setInterval(fetchLogs, 30000); // Refresh every 30 seconds
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoRefresh]);

  const handleViewLog = (log) => {
    setSelectedLog(log);
    setShowLogModal(true);
  };

  const handleClearLogs = () => {
    if (window.confirm('Are you sure you want to clear all logs? This action cannot be undone.')) {
      setLogs([]);
    }
  };

  const handleBulkDelete = () => {
    if (selectedLogs.length === 0) return;
    
    if (window.confirm(`Are you sure you want to delete ${selectedLogs.length} log entries?`)) {
      setLogs(logs.filter(log => !selectedLogs.includes(log.id)));
      setSelectedLogs([]);
    }
  };

  const getLevelIcon = (level) => {
    switch (level) {
      case 'error':
        return <AlertCircle className="h-4 w-4 text-error-600" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-warning-600" />;
      case 'info':
        return <Info className="h-4 w-4 text-primary-600" />;
      case 'debug':
        return <Bug className="h-4 w-4 text-secondary-600" />;
      case 'critical':
        return <Zap className="h-4 w-4 text-error-700" />;
      default:
        return <Info className="h-4 w-4 text-secondary-600" />;
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'error':
        return 'text-error-600 bg-error-50';
      case 'warning':
        return 'text-warning-600 bg-warning-50';
      case 'info':
        return 'text-primary-600 bg-primary-50';
      case 'debug':
        return 'text-secondary-600 bg-secondary-50';
      case 'critical':
        return 'text-error-700 bg-error-100';
      default:
        return 'text-secondary-600 bg-secondary-50';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'incoming_message':
        return <MessageSquare className="h-4 w-4 text-blue-600" />;
      case 'outgoing_message':
        return <MessageSquare className="h-4 w-4 text-green-600" />;
      case 'webhook':
        return <Globe className="h-4 w-4 text-purple-600" />;
      case 'api_call':
        return <Server className="h-4 w-4 text-orange-600" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-error-600" />;
      case 'system':
        return <Settings className="h-4 w-4 text-secondary-600" />;
      default:
        return <FileText className="h-4 w-4 text-secondary-600" />;
    }
  };

  const formatExecutionTime = (time) => {
    if (!time) return 'N/A';
    return `${time.toFixed(1)}ms`;
  };

  const formatMemoryUsage = (bytes) => {
    if (!bytes) return 'N/A';
    const mb = bytes / 1024 / 1024;
    return `${mb.toFixed(1)}MB`;
  };

  const filteredLogs = logs.filter(log => {
    const matchesSearch = 
      log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (log.user_name && log.user_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      log.ip_address.includes(searchTerm);
    
    const matchesType = filterType === 'all' || log.log_type === filterType;
    const matchesLevel = filterLevel === 'all' || log.log_level === filterLevel;
    
    return matchesSearch && matchesType && matchesLevel;
  });

  const logStats = {
    total: logs.length,
    errors: logs.filter(l => l.log_level === 'error' || l.log_level === 'critical').length,
    warnings: logs.filter(l => l.log_level === 'warning').length,
    info: logs.filter(l => l.log_level === 'info').length,
    debug: logs.filter(l => l.log_level === 'debug').length
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-2 text-secondary-600">Loading system logs...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">System Logs</h1>
          <p className="text-secondary-600 mt-1">Monitor system activities and troubleshoot issues</p>
        </div>
        <div className="flex gap-3">
          {selectedLogs.length > 0 && (
            <button
              onClick={handleBulkDelete}
              className="btn-error flex items-center gap-2"
            >
              <Trash2 className="h-4 w-4" />
              Delete Selected ({selectedLogs.length})
            </button>
          )}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="autoRefresh"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
              className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
            />
            <label htmlFor="autoRefresh" className="text-sm text-secondary-700">
              Auto refresh
            </label>
          </div>
          <button className="btn-secondary flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export
          </button>
          <button
            onClick={handleClearLogs}
            className="btn-error flex items-center gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Clear All
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Total</p>
              <p className="text-2xl font-bold text-secondary-900">{logStats.total}</p>
            </div>
            <div className="h-10 w-10 bg-secondary-50 rounded-lg flex items-center justify-center">
              <Activity className="h-5 w-5 text-secondary-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Errors</p>
              <p className="text-2xl font-bold text-error-900">{logStats.errors}</p>
            </div>
            <div className="h-10 w-10 bg-error-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="h-5 w-5 text-error-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Warnings</p>
              <p className="text-2xl font-bold text-warning-900">{logStats.warnings}</p>
            </div>
            <div className="h-10 w-10 bg-warning-50 rounded-lg flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-warning-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Info</p>
              <p className="text-2xl font-bold text-primary-900">{logStats.info}</p>
            </div>
            <div className="h-10 w-10 bg-primary-50 rounded-lg flex items-center justify-center">
              <Info className="h-5 w-5 text-primary-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-600">Debug</p>
              <p className="text-2xl font-bold text-secondary-900">{logStats.debug}</p>
            </div>
            <div className="h-10 w-10 bg-secondary-50 rounded-lg flex items-center justify-center">
              <Bug className="h-5 w-5 text-secondary-600" />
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
              placeholder="Search logs by message, user, or IP address..."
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
              <option value="incoming_message">Incoming Message</option>
              <option value="outgoing_message">Outgoing Message</option>
              <option value="webhook">Webhook</option>
              <option value="api_call">API Call</option>
              <option value="error">Error</option>
              <option value="system">System</option>
            </select>
            
            <select
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
              className="input-field"
            >
              <option value="all">All Levels</option>
              <option value="debug">Debug</option>
              <option value="info">Info</option>
              <option value="warning">Warning</option>
              <option value="error">Error</option>
              <option value="critical">Critical</option>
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

      {/* Logs Table */}
      <div className="bg-white rounded-xl shadow-soft border border-secondary-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary-50 border-b border-secondary-200">
              <tr>
                <th className="px-6 py-4 text-left">
                  <input
                    type="checkbox"
                    checked={selectedLogs.length === filteredLogs.length && filteredLogs.length > 0}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedLogs(filteredLogs.map(l => l.id));
                      } else {
                        setSelectedLogs([]);
                      }
                    }}
                    className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                  />
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Level & Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Message
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  User & Source
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Performance
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Timestamp
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-200">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-secondary-50 transition-colors">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedLogs.includes(log.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedLogs([...selectedLogs, log.id]);
                        } else {
                          setSelectedLogs(selectedLogs.filter(id => id !== log.id));
                        }
                      }}
                      className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <div className="flex items-center">
                        {getLevelIcon(log.log_level)}
                        <span className={`ml-2 inline-flex px-2 py-1 text-xs font-medium rounded-full ${getLevelColor(log.log_level)}`}>
                          {log.log_level}
                        </span>
                      </div>
                      <div className="flex items-center text-sm text-secondary-600">
                        {getTypeIcon(log.log_type)}
                        <span className="ml-1 capitalize">
                          {log.log_type.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-secondary-900 max-w-xs truncate">
                      {log.message}
                    </div>
                    {log.context?.endpoint && (
                      <div className="text-xs text-secondary-500 font-mono">
                        {log.context.method} {log.context.endpoint}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-secondary-900">
                      {log.user_name || 'System'}
                    </div>
                    <div className="text-xs text-secondary-500">
                      {log.ip_address}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-secondary-900">
                      {formatExecutionTime(log.execution_time)}
                    </div>
                    <div className="text-xs text-secondary-500">
                      {formatMemoryUsage(log.memory_usage)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-secondary-900">
                      {new Date(log.created_at).toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleViewLog(log)}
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
        
        {filteredLogs.length === 0 && (
          <div className="text-center py-12">
            <Activity className="mx-auto h-12 w-12 text-secondary-400" />
            <h3 className="mt-2 text-sm font-medium text-secondary-900">No logs found</h3>
            <p className="mt-1 text-sm text-secondary-500">
              {searchTerm || filterType !== 'all' || filterLevel !== 'all'
                ? 'Try adjusting your search or filters'
                : 'No system activity to display'
              }
            </p>
          </div>
        )}
      </div>

      {/* Log Details Modal */}
      {showLogModal && selectedLog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-secondary-900">Log Details</h3>
              <button
                onClick={() => setShowLogModal(false)}
                className="text-secondary-400 hover:text-secondary-600"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-secondary-600">Level & Type</label>
                  <div className="flex items-center gap-2 mt-1">
                    {getLevelIcon(selectedLog.log_level)}
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getLevelColor(selectedLog.log_level)}`}>
                      {selectedLog.log_level}
                    </span>
                    {getTypeIcon(selectedLog.log_type)}
                    <span className="text-sm text-secondary-900 capitalize">
                      {selectedLog.log_type.replace('_', ' ')}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-secondary-600">Timestamp</label>
                  <div className="text-sm text-secondary-900 mt-1">
                    {new Date(selectedLog.created_at).toLocaleString()}
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-secondary-600">Message</label>
                <div className="text-sm text-secondary-900 bg-secondary-50 p-3 rounded mt-1">
                  {selectedLog.message}
                </div>
              </div>

              {selectedLog.request_data && (
                <div>
                  <label className="text-sm font-medium text-secondary-600">Request Data</label>
                  <pre className="text-xs text-secondary-900 bg-secondary-50 p-3 rounded mt-1 overflow-x-auto">
                    {JSON.stringify(selectedLog.request_data, null, 2)}
                  </pre>
                </div>
              )}

              {selectedLog.response_data && (
                <div>
                  <label className="text-sm font-medium text-secondary-600">Response Data</label>
                  <pre className="text-xs text-secondary-900 bg-secondary-50 p-3 rounded mt-1 overflow-x-auto">
                    {JSON.stringify(selectedLog.response_data, null, 2)}
                  </pre>
                </div>
              )}

              {selectedLog.error_details && (
                <div>
                  <label className="text-sm font-medium text-error-600">Error Details</label>
                  <pre className="text-xs text-error-900 bg-error-50 p-3 rounded mt-1 overflow-x-auto">
                    {JSON.stringify(selectedLog.error_details, null, 2)}
                  </pre>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-secondary-600">Performance</label>
                  <div className="bg-secondary-50 p-3 rounded mt-1">
                    <div className="text-sm text-secondary-900">
                      <strong>Execution Time:</strong> {formatExecutionTime(selectedLog.execution_time)}
                    </div>
                    <div className="text-sm text-secondary-900">
                      <strong>Memory Usage:</strong> {formatMemoryUsage(selectedLog.memory_usage)}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-secondary-600">Context</label>
                  <div className="bg-secondary-50 p-3 rounded mt-1">
                    {selectedLog.context && Object.entries(selectedLog.context).map(([key, value]) => (
                      <div key={key} className="text-sm text-secondary-900">
                        <strong>{key}:</strong> {value}
                      </div>
                    ))}
                    <div className="text-sm text-secondary-900">
                      <strong>IP:</strong> {selectedLog.ip_address}
                    </div>
                    {selectedLog.user_agent && (
                      <div className="text-sm text-secondary-900">
                        <strong>User Agent:</strong> {selectedLog.user_agent}
                      </div>
                    )}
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

export default SystemLogs;