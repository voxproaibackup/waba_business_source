import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  BarChart3,
  MessageSquare,
  Users,
  Send,
  TrendingUp,
  TrendingDown,
  Activity,
  Clock,
  CheckCircle,
  AlertTriangle,
  Filter,
  Calendar,
  Download,
  RefreshCw,
  Eye,
  EyeOff,
  Zap,
  Globe,
  Phone,
  Mail,
  Star,
} from 'lucide-react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const EnhancedDashboard = () => {
  const [dateRange, setDateRange] = useState('today');
  const [showDetails, setShowDetails] = useState(true);
  const [loading, setLoading] = useState(false);
  const [dashboardData, setDashboardData] = useState({
    overview: {
      totalMessages: 15847,
      activeContacts: 2341,
      deliveryRate: 98.5,
      responseRate: 76.3,
      totalCost: 245.67
    },
    messageStats: {
      sent: 8943,
      delivered: 8809,
      read: 6847,
      failed: 134
    },
    recentActivity: [
      { id: 1, type: 'message', description: 'Bulk message sent to 500 contacts', time: '2 minutes ago', status: 'success' },
      { id: 2, type: 'template', description: 'New template "order_confirmation" approved', time: '15 minutes ago', status: 'info' },
      { id: 3, type: 'error', description: 'Failed to deliver 12 messages', time: '1 hour ago', status: 'error' },
      { id: 4, type: 'user', description: 'New user agent joined', time: '2 hours ago', status: 'success' },
    ]
  });

  // Mock data for charts
  const messageFlowData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Messages Sent',
        data: [1200, 1900, 3000, 2500, 2200, 1800, 2400],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Messages Delivered',
        data: [1180, 1850, 2940, 2450, 2150, 1750, 2350],
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        fill: true,
        tension: 0.4,
      }
    ]
  };

  const messageTypeData = {
    labels: ['Text', 'Image', 'Document', 'Template', 'Audio', 'Video'],
    datasets: [
      {
        data: [4200, 2800, 1900, 3400, 800, 600],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(251, 191, 36, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(156, 163, 175, 0.8)',
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(34, 197, 94)',
          'rgb(251, 191, 36)',
          'rgb(168, 85, 247)',
          'rgb(239, 68, 68)',
          'rgb(156, 163, 175)',
        ],
        borderWidth: 2,
      }
    ]
  };

  const hourlyActivityData = {
    labels: Array.from({ length: 24 }, (_, i) => `${i}:00`),
    datasets: [
      {
        label: 'Messages per Hour',
        data: [45, 23, 12, 8, 15, 34, 67, 89, 156, 198, 234, 267, 298, 276, 245, 198, 167, 145, 123, 98, 87, 76, 65, 54],
        backgroundColor: 'rgba(59, 130, 246, 0.6)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const StatCard = ({ title, value, change, changeType, icon: Icon, color = 'primary' }) => (
    <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200 hover:shadow-medium transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-secondary-600">{title}</p>
          <p className={`text-3xl font-bold text-${color}-900 mt-2`}>{value}</p>
          {change && (
            <div className={`flex items-center mt-2 ${changeType === 'increase' ? 'text-success-600' : 'text-error-600'}`}>
              {changeType === 'increase' ? (
                <TrendingUp className="h-4 w-4 mr-1" />
              ) : (
                <TrendingDown className="h-4 w-4 mr-1" />
              )}
              <span className="text-sm font-medium">{change}</span>
            </div>
          )}
        </div>
        <div className={`h-16 w-16 bg-${color}-50 rounded-xl flex items-center justify-center`}>
          <Icon className={`h-8 w-8 text-${color}-600`} />
        </div>
      </div>
    </div>
  );

  const ActivityItem = ({ activity }) => {
    const getActivityIcon = (type) => {
      switch (type) {
        case 'message': return <MessageSquare className="h-4 w-4 text-blue-600" />;
        case 'template': return <Star className="h-4 w-4 text-purple-600" />;
        case 'error': return <AlertTriangle className="h-4 w-4 text-error-600" />;
        case 'user': return <Users className="h-4 w-4 text-green-600" />;
        default: return <Activity className="h-4 w-4 text-secondary-600" />;
      }
    };

    const getStatusColor = (status) => {
      switch (status) {
        case 'success': return 'bg-success-50 border-success-200';
        case 'error': return 'bg-error-50 border-error-200';
        case 'info': return 'bg-primary-50 border-primary-200';
        default: return 'bg-secondary-50 border-secondary-200';
      }
    };

    return (
      <div className={`flex items-center p-4 rounded-lg border ${getStatusColor(activity.status)} transition-colors hover:bg-opacity-80`}>
        <div className="flex-shrink-0 mr-3">
          {getActivityIcon(activity.type)}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-secondary-900 truncate">{activity.description}</p>
          <p className="text-xs text-secondary-500 mt-1">{activity.time}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900">Dashboard</h1>
          <p className="text-secondary-600 mt-1">Welcome back! Here's what's happening with your WhatsApp Business.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="btn-secondary flex items-center gap-2"
          >
            {showDetails ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {showDetails ? 'Hide Details' : 'Show Details'}
          </button>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="input-field"
          >
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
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

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <StatCard
          title="Total Messages"
          value={dashboardData.overview.totalMessages.toLocaleString()}
          change="+12.5%"
          changeType="increase"
          icon={MessageSquare}
          color="primary"
        />
        <StatCard
          title="Active Contacts"
          value={dashboardData.overview.activeContacts.toLocaleString()}
          change="+8.2%"
          changeType="increase"
          icon={Users}
          color="success"
        />
        <StatCard
          title="Delivery Rate"
          value={`${dashboardData.overview.deliveryRate}%`}
          change="+1.3%"
          changeType="increase"
          icon={CheckCircle}
          color="success"
        />
        <StatCard
          title="Response Rate"
          value={`${dashboardData.overview.responseRate}%`}
          change="-2.1%"
          changeType="decrease"
          icon={Activity}
          color="warning"
        />
        <StatCard
          title="Total Cost"
          value={`$${dashboardData.overview.totalCost}`}
          change="+15.7%"
          changeType="increase"
          icon={BarChart3}
          color="secondary"
        />
      </div>

      {/* Message Status Overview */}
      <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
        <h3 className="text-lg font-semibold text-secondary-900 mb-4">Message Status Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center mr-4">
              <Send className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-secondary-600">Sent</p>
              <p className="text-2xl font-bold text-secondary-900">{dashboardData.messageStats.sent.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center">
            <div className="h-12 w-12 bg-green-50 rounded-lg flex items-center justify-center mr-4">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-secondary-600">Delivered</p>
              <p className="text-2xl font-bold text-secondary-900">{dashboardData.messageStats.delivered.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center">
            <div className="h-12 w-12 bg-success-50 rounded-lg flex items-center justify-center mr-4">
              <Eye className="h-6 w-6 text-success-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-secondary-600">Read</p>
              <p className="text-2xl font-bold text-secondary-900">{dashboardData.messageStats.read.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center">
            <div className="h-12 w-12 bg-error-50 rounded-lg flex items-center justify-center mr-4">
              <AlertTriangle className="h-6 w-6 text-error-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-secondary-600">Failed</p>
              <p className="text-2xl font-bold text-secondary-900">{dashboardData.messageStats.failed.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Message Flow Chart */}
        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-secondary-900">Message Flow Trends</h3>
            <Zap className="h-5 w-5 text-primary-600" />
          </div>
          <div className="h-80">
            <Line data={messageFlowData} options={chartOptions} />
          </div>
        </div>

        {/* Message Types Distribution */}
        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-secondary-900">Message Types</h3>
            <BarChart3 className="h-5 w-5 text-success-600" />
          </div>
          <div className="h-80">
            <Doughnut data={messageTypeData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>

      {/* Hourly Activity and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hourly Activity */}
        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-secondary-900">24-Hour Activity</h3>
            <Clock className="h-5 w-5 text-warning-600" />
          </div>
          <div className="h-80">
            <Bar data={hourlyActivityData} options={chartOptions} />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-secondary-900">Recent Activity</h3>
            <Activity className="h-5 w-5 text-secondary-600" />
          </div>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {dashboardData.recentActivity.map((activity) => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-secondary-200">
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All Activity →
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-soft border border-secondary-200">
        <h3 className="text-lg font-semibold text-secondary-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="flex items-center justify-center p-4 bg-primary-50 hover:bg-primary-100 rounded-lg border border-primary-200 transition-colors group">
            <MessageSquare className="h-5 w-5 text-primary-600 mr-2" />
            <span className="text-primary-700 font-medium">Send Message</span>
          </button>
          <button className="flex items-center justify-center p-4 bg-success-50 hover:bg-success-100 rounded-lg border border-success-200 transition-colors group">
            <Users className="h-5 w-5 text-success-600 mr-2" />
            <span className="text-success-700 font-medium">Manage Contacts</span>
          </button>
          <button className="flex items-center justify-center p-4 bg-warning-50 hover:bg-warning-100 rounded-lg border border-warning-200 transition-colors group">
            <Star className="h-5 w-5 text-warning-600 mr-2" />
            <span className="text-warning-700 font-medium">Create Template</span>
          </button>
          <button className="flex items-center justify-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg border border-purple-200 transition-colors group">
            <BarChart3 className="h-5 w-5 text-purple-600 mr-2" />
            <span className="text-purple-700 font-medium">View Reports</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EnhancedDashboard;