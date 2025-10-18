import React, { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  Shield,
  Megaphone,
  Wrench,
  Download,
  CheckCheck,
  Book,
  Send,
  Clock,
  AlertCircle,
  List,
  TrendingUp,
  Activity,
  ChevronDown,
  RefreshCw,
} from "lucide-react";

const AdvancedDashboard = ({ filterForm = [] }) => {
  const [selectedAgent, setSelectedAgent] = useState("All");
  const [isDownload, setIsDownload] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(false);

  // Mock data with agent-specific counts
  const agentData = {
    All: {
      sentCount: 1250,
      readCount: 980,
      deliveredCount: 1180,
      failedCount: 70,
      pendingCount: 45,
      TOTAL: 1295,
    },
    "Agent A": {
      sentCount: 400,
      readCount: 320,
      deliveredCount: 380,
      failedCount: 20,
      pendingCount: 15,
      TOTAL: 415,
    },
    "Agent B": {
      sentCount: 350,
      readCount: 270,
      deliveredCount: 330,
      failedCount: 15,
      pendingCount: 12,
      TOTAL: 362,
    },
    "Agent C": {
      sentCount: 300,
      readCount: 230,
      deliveredCount: 280,
      failedCount: 18,
      pendingCount: 10,
      TOTAL: 310,
    },
    "Agent D": {
      sentCount: 200,
      readCount: 160,
      deliveredCount: 190,
      failedCount: 17,
      pendingCount: 8,
      TOTAL: 208,
    },
  };

  const TotalCount = [agentData[selectedAgent]];

  const data = [
    { name: "Agent A", value: 400, color: "#3B82F6" },
    { name: "Agent B", value: 300, color: "#10B981" },
    { name: "Agent C", value: 300, color: "#F59E0B" },
    { name: "Agent D", value: 200, color: "#EF4444" },
  ];

  const trendData = [
    { day: "Mon", sent: 120, delivered: 115, read: 98 },
    { day: "Tue", sent: 150, delivered: 145, read: 132 },
    { day: "Wed", sent: 180, delivered: 175, read: 156 },
    { day: "Thu", sent: 200, delivered: 195, read: 178 },
    { day: "Fri", sent: 220, delivered: 210, read: 189 },
    { day: "Sat", sent: 190, delivered: 185, read: 167 },
    { day: "Sun", sent: 160, delivered: 155, read: 143 },
  ].map((day) => ({
    ...day,
    sent:
      selectedAgent === "All"
        ? day.sent
        : Math.round(
            day.sent *
              (agentData[selectedAgent].sentCount / agentData["All"].sentCount)
          ),
    delivered:
      selectedAgent === "All"
        ? day.delivered
        : Math.round(
            day.delivered *
              (agentData[selectedAgent].deliveredCount /
                agentData["All"].deliveredCount)
          ),
    read:
      selectedAgent === "All"
        ? day.read
        : Math.round(
            day.read *
              (agentData[selectedAgent].readCount / agentData["All"].readCount)
          ),
  }));

  const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444"];

  const filteredData =
    selectedAgent === "All"
      ? data
      : data.filter((item) => item.name === selectedAgent);

  const cardData = [
    {
      title: "Authentication",
      icon: Shield,
      count:
        selectedAgent === "All" ? 1200 : agentData[selectedAgent].TOTAL * 0.9,
      change: "+12%",
      isPositive: true,
      gradient: "from-blue-500 to-blue-600",
      bgGradient: "from-blue-50 to-blue-100",
    },
    {
      title: "Marketing",
      icon: Megaphone,
      count:
        selectedAgent === "All" ? 850 : agentData[selectedAgent].TOTAL * 0.65,
      change: "+8%",
      isPositive: true,
      gradient: "from-pink-500 to-pink-600",
      bgGradient: "from-pink-50 to-pink-100",
    },
    {
      title: "Utilities",
      icon: Wrench,
      count:
        selectedAgent === "All" ? 450 : agentData[selectedAgent].TOTAL * 0.35,
      change: "-3%",
      isPositive: false,
      gradient: "from-green-500 to-green-600",
      bgGradient: "from-green-50 to-green-100",
    },
  ];

  const {
    sentCount,
    readCount,
    deliveredCount,
    failedCount,
    pendingCount,
    TOTAL,
  } = TotalCount?.[0] || {};

  const countData = [
    {
      title: "Total",
      count: TOTAL || 0,
      icon: List,
      gradient: "from-gray-500 to-gray-600",
      bgColor: "bg-gradient-to-br from-gray-50 to-gray-100",
      iconColor: "text-gray-600",
      description: "Total messages processed",
    },
    {
      title: "Pending",
      count: pendingCount || 0,
      icon: Clock,
      gradient: "from-yellow-500 to-yellow-600",
      bgColor: "bg-gradient-to-br from-yellow-50 to-yellow-100",
      iconColor: "text-yellow-600",
      description: "Messages awaiting processing",
    },
    {
      title: "Sent",
      count: sentCount || 0,
      icon: Send,
      gradient: "from-blue-500 to-blue-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-blue-100",
      iconColor: "text-blue-600",
      description: "Messages successfully sent",
    },
    {
      title: "Delivered",
      count: deliveredCount || 0,
      icon: CheckCheck,
      gradient: "from-cyan-500 to-cyan-600",
      bgColor: "bg-gradient-to-br from-cyan-50 to-cyan-100",
      iconColor: "text-cyan-600",
      description: "Messages delivered to recipients",
    },
    {
      title: "Read",
      count: readCount || 0,
      icon: Book,
      gradient: "from-green-500 to-green-600",
      bgColor: "bg-gradient-to-br from-green-50 to-green-100",
      iconColor: "text-green-600",
      description: "Messages read by recipients",
    },
    {
      title: "Failed",
      count: failedCount || 0,
      icon: AlertCircle,
      gradient: "from-red-500 to-red-600",
      bgColor: "bg-gradient-to-br from-red-50 to-red-100",
      iconColor: "text-red-600",
      description: "Messages failed to deliver",
    },
  ];

  const handleDownLoad = () => {
    setIsDownload(true);
    setTimeout(() => setIsDownload(false), 2000);
  };

  const StatCard = ({ item, index }) => {
    const IconComponent = item.icon;
    return (
      <div className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
        <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 opacity-50"></div>
        <div className="relative p-6">
          <div className="flex items-center justify-between mb-4">
            <div
              className={`p-3 rounded-xl ${item.bgColor} group-hover:scale-110 transition-transform duration-300`}
            >
              <IconComponent className={`w-6 h-6 ${item.iconColor}`} />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-800">
                {item.count?.toLocaleString()}
              </div>
              <div className="text-sm font-medium text-gray-600">
                {item.title}
              </div>
              <div className="text-xs text-gray-400">{item.description}</div>
            </div>
          </div>
          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${item.gradient} rounded-full transition-all duration-1000 ease-out`}
              style={{
                width: `${Math.min(
                  (item.count / Math.max(...countData.map((d) => d.count))) *
                    100,
                  100
                )}%`,
              }}
            ></div>
          </div>
        </div>
      </div>
    );
  };

  const CategoryCard = ({ item, index }) => {
    const IconComponent = item.icon;
    return (
      <div className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${item.bgGradient} opacity-20`}
        ></div>
        <div className="relative p-6 text-center">
          <div
            className={`inline-flex p-4 rounded-full bg-gradient-to-r ${item.gradient} shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}
          >
            <IconComponent className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
          <div className="text-3xl font-bold text-gray-900 mb-2">
            {Math.round(item.count)?.toLocaleString()}
          </div>
          <div
            className={`inline-flex items-center px-2 py-1 rounded-full text-sm font-medium ${
              item.isPositive
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            <TrendingUp
              className={`w-4 h-4 mr-1 ${
                item.isPositive ? "rotate-0" : "rotate-180"
              }`}
            />
            {item.change}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Template Dashboard
            </h1>
            <p className="text-gray-600">
              Monitor your messaging campaigns and analytics
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setLoading(!loading)}
              className="flex items-center px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 rounded-lg shadow-sm hover:shadow-md transition-all duration-300"
            >
              <RefreshCw
                className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <div className="flex bg-white rounded-lg shadow-sm overflow-hidden">
              {["overview", "analytics", "reports"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 text-sm font-medium transition-all duration-300 ${
                    activeTab === tab
                      ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-inner"
                      : "bg-white text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Message Statistics Grid */}
      <div className="mb-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Message Statistics
            </h2>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <Activity className="w-4 h-4" />
                <span>Real-time data</span>
              </div>
              <div className="relative">
                <select
                  value={selectedAgent}
                  onChange={(e) => setSelectedAgent(e.target.value)}
                  className="appearance-none bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="All">All Agents</option>
                  {data.map((agent) => (
                    <option key={agent.name} value={agent.name}>
                      {agent.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {countData.map((item, index) => (
              <StatCard key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cardData.map((item, index) => (
          <CategoryCard key={index} item={item} index={index} />
        ))}

        {/* Download Card */}
        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
          <div className="absolute inset-0 bg-white opacity-10"></div>
          <div className="relative p-6 text-center text-white">
            <div className="inline-flex p-4 rounded-full bg-white bg-opacity-20 mb-4 group-hover:scale-110 transition-transform duration-300">
              <Download className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-4">Export Data</h3>
            <button
              onClick={handleDownLoad}
              disabled={isDownload}
              className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isDownload ? (
                <>
                  <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                  Downloading...
                </>
              ) : (
                <>
                  <Download className="w-5 h-5 mr-2" />
                  Download CSV
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pie Chart */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Agent Distribution
            </h2>
            <div className="relative">
              <select
                value={selectedAgent}
                onChange={(e) => setSelectedAgent(e.target.value)}
                className="appearance-none bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="All">All Agents</option>
                {data.map((agent) => (
                  <option key={agent.name} value={agent.name}>
                    {agent.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={filteredData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {filteredData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trend Chart */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Weekly Trends</h2>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <TrendingUp className="w-4 h-4" />
              <span>Last 7 days</span>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="sent"
                  stroke="#3B82F6"
                  strokeWidth={3}
                  dot={{ r: 6 }}
                  activeDot={{ r: 8 }}
                />
                <Line
                  type="monotone"
                  dataKey="delivered"
                  stroke="#10B981"
                  strokeWidth={3}
                  dot={{ r: 6 }}
                  activeDot={{ r: 8 }}
                />
                <Line
                  type="monotone"
                  dataKey="read"
                  stroke="#F59E0B"
                  strokeWidth={3}
                  dot={{ r: 6 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedDashboard;
