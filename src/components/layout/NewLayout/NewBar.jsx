// // import React, { useState } from "react";
// // import {
// //   Home,
// //   User,
// //   Settings,
// //   FileText,
// //   BarChart3,
// //   ShoppingCart,
// //   Users,
// //   CreditCard,
// //   Bell,
// //   Shield,
// //   Palette,
// //   Database,
// //   TrendingUp,
// //   PieChart,
// //   ChevronRight,
// //   ArrowLeft,
// //   Moon,
// //   Sun,
// // } from "lucide-react";

// // const menuData = [
// //   {
// //     id: "dashboard",
// //     label: "Dashboard",
// //     icon: Home,
// //     content:
// //       "Welcome to the Dashboard! Here you can see an overview of your system metrics and key performance indicators.",
// //   },
// //   {
// //     id: "analytics",
// //     label: "Analytics",
// //     icon: BarChart3,
// //     submenu: [
// //       {
// //         id: "reports",
// //         label: "Reports",
// //         icon: FileText,
// //         content:
// //           "Generate and view detailed reports about your business performance, user engagement, and system metrics.",
// //       },
// //       {
// //         id: "charts",
// //         label: "Charts",
// //         icon: PieChart,
// //         content:
// //           "Interactive charts and visualizations to help you understand your data better with various chart types.",
// //       },
// //       {
// //         id: "trends",
// //         label: "Trends",
// //         icon: TrendingUp,
// //         content:
// //           "Analyze trends over time and identify patterns in your data to make informed business decisions.",
// //       },
// //     ],
// //   },
// //   {
// //     id: "users",
// //     label: "User Management",
// //     icon: Users,
// //     submenu: [
// //       {
// //         id: "all-users",
// //         label: "All Users",
// //         icon: User,
// //         content:
// //           "View and manage all registered users in your system. Edit profiles, manage permissions, and track user activity.",
// //       },
// //       {
// //         id: "permissions",
// //         label: "Permissions",
// //         icon: Shield,
// //         content:
// //           "Configure user roles and permissions. Set up access controls and security policies for different user groups.",
// //       },
// //     ],
// //   },
// //   {
// //     id: "ecommerce",
// //     label: "E-Commerce",
// //     icon: ShoppingCart,
// //     content:
// //       "Manage your online store, view orders, track inventory, and analyze sales performance in one place.",
// //   },
// //   {
// //     id: "settings",
// //     label: "Settings",
// //     icon: Settings,
// //     submenu: [
// //       {
// //         id: "general",
// //         label: "General",
// //         icon: Settings,
// //         content:
// //           "Configure general application settings, preferences, and basic system configurations.",
// //       },
// //       {
// //         id: "appearance",
// //         label: "Appearance",
// //         icon: Palette,
// //         content:
// //           "Customize the look and feel of your application. Change themes, colors, and layout preferences.",
// //       },
// //       {
// //         id: "notifications",
// //         label: "Notifications",
// //         icon: Bell,
// //         content:
// //           "Manage notification settings, email preferences, and alert configurations for your account.",
// //       },
// //       {
// //         id: "database",
// //         label: "Database",
// //         icon: Database,
// //         content:
// //           "Database management tools, backup settings, and data migration utilities for system administrators.",
// //       },
// //     ],
// //   },
// // ];

// // export default function CollapsibleSidebar() {
// //   const [selectedItem, setSelectedItem] = useState("dashboard");
// //   const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
// //   const [activeParent, setActiveParent] = useState(null);
// //   const [darkMode, setDarkMode] = useState(true);

// //   const effectiveExpanded = isSidebarExpanded || !!activeParent;

// //   const handleMenuItemClick = (itemId, isSub = false) => {
// //     if (isSub) {
// //       setSelectedItem(itemId);
// //       return;
// //     }

// //     const item = menuData.find((i) => i.id === itemId);
// //     if (item.submenu) {
// //       const newActive = activeParent === itemId ? null : itemId;
// //       setActiveParent(newActive);
// //       if (newActive) {
// //         const subs = item.submenu.map((s) => s.id);
// //         if (!subs.includes(selectedItem)) {
// //           setSelectedItem(item.submenu[0].id);
// //         }
// //       }
// //     } else {
// //       setSelectedItem(itemId);
// //       setActiveParent(null);
// //     }
// //   };

// //   const getSelectedContent = () => {
// //     for (const item of menuData) {
// //       if (item.id === selectedItem) {
// //         return item.content;
// //       }
// //       if (item.submenu) {
// //         const subItem = item.submenu.find((sub) => sub.id === selectedItem);
// //         if (subItem) {
// //           return subItem.content;
// //         }
// //       }
// //     }
// //     return "Content not found";
// //   };

// //   const getSelectedTitle = () => {
// //     for (const item of menuData) {
// //       if (item.id === selectedItem) {
// //         return item.label;
// //       }
// //       if (item.submenu) {
// //         const subItem = item.submenu.find((sub) => sub.id === selectedItem);
// //         if (subItem) {
// //           return subItem.label;
// //         }
// //       }
// //     }
// //     return "Dashboard";
// //   };

// //   const themeClasses = {
// //     bg: darkMode
// //       ? "bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900"
// //       : "bg-gradient-to-br from-gray-50 via-white to-gray-100",
// //     sidebarBg: darkMode
// //       ? "bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 border-r border-gray-700/50"
// //       : "bg-gradient-to-b from-white via-gray-50 to-white border-r border-gray-200/50",
// //     sidebarText: darkMode ? "text-gray-100" : "text-gray-700",
// //     sidebarTextSecondary: darkMode ? "text-gray-400" : "text-gray-500",
// //     headerBg: darkMode
// //       ? "bg-gray-900/80 backdrop-blur-xl border-b border-gray-700/50"
// //       : "bg-white/80 backdrop-blur-xl border-b border-gray-200/50",
// //     headerText: darkMode ? "text-gray-100" : "text-gray-900",
// //     contentBg: darkMode ? "bg-gray-800/50" : "bg-white",
// //     cardBg: darkMode
// //       ? "bg-gray-800/60 border-gray-700/50"
// //       : "bg-white border-gray-200/50",
// //     accent: darkMode
// //       ? "from-purple-600 to-violet-600"
// //       : "from-purple-500 to-violet-500",
// //   };

// //   return (
// //     <div
// //       className={`flex h-screen transition-all duration-500 ${themeClasses.bg}`}
// //     >
// //       <div
// //         className="flex"
// //         onMouseEnter={() => setIsSidebarExpanded(true)}
// //         onMouseLeave={() => setIsSidebarExpanded(false)}
// //       >
// //         {/* Main Sidebar */}
// //         <div
// //           className={`relative ${themeClasses.sidebarBg} ${
// //             themeClasses.sidebarText
// //           } transition-all duration-500 ease-out ${
// //             effectiveExpanded ? "w-64" : "w-16"
// //           } flex-shrink-0 shadow-2xl shadow-gray-900/20 backdrop-blur-xl`}
// //         >
// //           {/* Animated background overlay */}
// //           <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-violet-500/5 opacity-0 hover:opacity-100 transition-opacity duration-700"></div>

// //           {/* Logo/Brand Area */}
// //           <div className="relative p-4 border-b border-gray-700/30 backdrop-blur-sm">
// //             <div className="flex items-center">
// //               <div className="relative w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/25 transform hover:scale-105 transition-transform duration-300">
// //                 <span className="text-white font-bold text-sm">A</span>
// //                 <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-violet-500 rounded-xl opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
// //               </div>
// //               <span
// //                 className={`ml-3 font-bold text-lg transition-all duration-500 ${
// //                   effectiveExpanded
// //                     ? "opacity-100 translate-x-0"
// //                     : "opacity-0 -translate-x-4"
// //                 }`}
// //               >
// //                 <span className="bg-gradient-to-r from-purple-400 to-violet-400 bg-clip-text text-transparent">
// //                   Admin Panel
// //                 </span>
// //               </span>
// //             </div>
// //           </div>

// //           {/* Menu Items */}
// //           <nav className="mt-6 px-3 space-y-1">
// //             {menuData.map((item, index) => {
// //               const Icon = item.icon;
// //               const hasSubmenu = item.submenu && item.submenu.length > 0;
// //               const isActive =
// //                 selectedItem === item.id ||
// //                 (item.submenu &&
// //                   item.submenu.some((sub) => sub.id === selectedItem));

// //               return (
// //                 <div
// //                   key={item.id}
// //                   className="relative"
// //                   style={{ animationDelay: `${index * 50}ms` }}
// //                 >
// //                   <button
// //                     onClick={() => handleMenuItemClick(item.id)}
// //                     className={`relative w-full flex items-center px-3 py-3 rounded-xl transition-all duration-300 group overflow-hidden ${
// //                       isActive
// //                         ? `bg-gradient-to-r ${themeClasses.accent} text-white shadow-lg shadow-purple-500/25 scale-105`
// //                         : `${themeClasses.sidebarTextSecondary} hover:bg-gray-700/30 hover:text-gray-100 hover:scale-105`
// //                     }`}
// //                   >
// //                     {/* Animated background */}
// //                     <div
// //                       className={`absolute inset-0 bg-gradient-to-r ${themeClasses.accent} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-xl`}
// //                     ></div>

// //                     {/* Glow effect */}
// //                     <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-400/20 to-violet-400/20 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500"></div>

// //                     <Icon className="relative w-5 h-5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
// //                     <span
// //                       className={`relative ml-3 font-medium transition-all duration-500 ${
// //                         effectiveExpanded
// //                           ? "opacity-100 translate-x-0"
// //                           : "opacity-0 -translate-x-4"
// //                       }`}
// //                     >
// //                       {item.label}
// //                     </span>
// //                     {hasSubmenu && effectiveExpanded && (
// //                       <ChevronRight className="relative ml-auto w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
// //                     )}

// //                     {/* Ripple effect */}
// //                     <div className="absolute inset-0 rounded-xl opacity-0 group-active:opacity-30 bg-white transition-opacity duration-150"></div>
// //                   </button>
// //                 </div>
// //               );
// //             })}
// //           </nav>

// //           {/* Bottom section */}
// //           <div className="absolute bottom-4 left-0 right-0 px-3">
// //             <div
// //               className={`flex items-center px-3 py-2 ${
// //                 themeClasses.sidebarTextSecondary
// //               } text-sm transition-all duration-500 ${
// //                 effectiveExpanded ? "opacity-100" : "opacity-0"
// //               }`}
// //             >
// //               <div className="relative w-6 h-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex-shrink-0">
// //                 <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-75"></div>
// //                 <div className="relative w-full h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full"></div>
// //               </div>
// //               <div className="ml-2">
// //                 <div className="font-medium text-xs">Online</div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Secondary Sidebar */}
// //         {activeParent && (
// //           <div
// //             className={`relative ${themeClasses.sidebarBg} ${themeClasses.sidebarText} w-64 flex-shrink-0 shadow-2xl shadow-gray-900/20 backdrop-blur-xl transform transition-transform duration-300 translate-x-0`}
// //           >
// //             {/* Header */}
// //             <div className="p-4 border-b border-gray-700/30 flex items-center backdrop-blur-sm">
// //               <button
// //                 onClick={() => {
// //                   setIsSidebarExpanded(false);
// //                   setActiveParent(null);
// //                 }}
// //                 className={`mr-3 ${themeClasses.sidebarTextSecondary} hover:text-gray-100 p-1 rounded-lg hover:bg-gray-700/30 transition-all duration-300 hover:scale-110`}
// //               >
// //                 <ArrowLeft className="w-5 h-5" />
// //               </button>
// //               <span className="font-bold text-lg bg-gradient-to-r from-purple-400 to-violet-400 bg-clip-text text-transparent">
// //                 {menuData.find((i) => i.id === activeParent).label}
// //               </span>
// //             </div>

// //             {/* Submenu Items */}
// //             <nav className="mt-6 px-3 space-y-1">
// //               {menuData
// //                 .find((i) => i.id === activeParent)
// //                 .submenu.map((subItem, index) => {
// //                   const SubIcon = subItem.icon;
// //                   return (
// //                     <button
// //                       key={subItem.id}
// //                       onClick={() => handleMenuItemClick(subItem.id, true)}
// //                       className={`relative w-full flex items-center px-3 py-3 rounded-xl transition-all duration-300 group overflow-hidden ${
// //                         selectedItem === subItem.id
// //                           ? `bg-gradient-to-r ${themeClasses.accent} text-white shadow-lg shadow-purple-500/25 scale-105`
// //                           : `${themeClasses.sidebarTextSecondary} hover:bg-gray-700/30 hover:text-gray-100 hover:scale-105`
// //                       }`}
// //                       style={{ animationDelay: `${index * 75}ms` }}
// //                     >
// //                       <div
// //                         className={`absolute inset-0 bg-gradient-to-r ${themeClasses.accent} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-xl`}
// //                       ></div>
// //                       <SubIcon className="relative w-5 h-5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
// //                       <span className="relative ml-3 font-medium">
// //                         {subItem.label}
// //                       </span>
// //                       <div className="absolute inset-0 rounded-xl opacity-0 group-active:opacity-30 bg-white transition-opacity duration-150"></div>
// //                     </button>
// //                   );
// //                 })}
// //             </nav>
// //           </div>
// //         )}
// //       </div>

// //       {/* Main Content Area */}
// //       <div className="flex-1 flex flex-col overflow-hidden">
// //         {/* Header */}
// //         <header
// //           className={`${themeClasses.headerBg} shadow-xl px-6 py-4 sticky top-0 z-40`}
// //         >
// //           <div className="flex items-center justify-between">
// //             <div>
// //               <h1
// //                 className={`text-2xl font-bold ${themeClasses.headerText} bg-gradient-to-r ${themeClasses.accent} bg-clip-text text-transparent`}
// //               >
// //                 {getSelectedTitle()}
// //               </h1>
// //               <p
// //                 className={`${themeClasses.sidebarTextSecondary} text-sm mt-1`}
// //               >
// //                 {new Date().toLocaleDateString("en-US", {
// //                   weekday: "long",
// //                   year: "numeric",
// //                   month: "long",
// //                   day: "numeric",
// //                 })}
// //               </p>
// //             </div>
// //             <div className="flex items-center space-x-4">
// //               {/* Theme Toggle */}
// //               <button
// //                 onClick={() => setDarkMode(!darkMode)}
// //                 className={`p-2 rounded-xl transition-all duration-300 hover:scale-110 ${
// //                   darkMode
// //                     ? "text-gray-400 hover:text-yellow-400 hover:bg-gray-700/30"
// //                     : "text-gray-600 hover:text-purple-600 hover:bg-gray-100"
// //                 }`}
// //               >
// //                 {darkMode ? (
// //                   <Sun className="w-5 h-5" />
// //                 ) : (
// //                   <Moon className="w-5 h-5" />
// //                 )}
// //               </button>

// //               <button
// //                 className={`p-2 rounded-xl transition-all duration-300 hover:scale-110 ${
// //                   darkMode
// //                     ? "text-gray-400 hover:text-gray-100 hover:bg-gray-700/30"
// //                     : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
// //                 }`}
// //               >
// //                 <Bell className="w-5 h-5" />
// //               </button>
// //               <div className="relative w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-600 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/25 hover:scale-110 transition-transform duration-300">
// //                 <User className="w-4 h-4 text-white" />
// //                 <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-violet-500 rounded-full opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
// //               </div>
// //             </div>
// //           </div>
// //         </header>

// //         {/* Content */}
// //         <main className="flex-1 overflow-auto p-6">
// //           <div
// //             className={`${themeClasses.cardBg} rounded-2xl shadow-xl border backdrop-blur-xl p-8 opacity-0 animate-fadeIn`}
// //           >
// //             <div className="max-w-4xl">
// //               <div className="flex items-center mb-6">
// //                 <div
// //                   className={`w-12 h-12 bg-gradient-to-r ${themeClasses.accent} rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/25 hover:scale-105 transition-transform duration-300`}
// //                 >
// //                   {(() => {
// //                     for (const item of menuData) {
// //                       if (item.id === selectedItem) {
// //                         const Icon = item.icon;
// //                         return <Icon className="w-6 h-6 text-white" />;
// //                       }
// //                       if (item.submenu) {
// //                         const subItem = item.submenu.find(
// //                           (sub) => sub.id === selectedItem
// //                         );
// //                         if (subItem) {
// //                           const SubIcon = subItem.icon;
// //                           return <SubIcon className="w-6 h-6 text-white" />;
// //                         }
// //                       }
// //                     }
// //                     return <Home className="w-6 h-6 text-white" />;
// //                   })()}
// //                 </div>
// //                 <div className="ml-4">
// //                   <h2
// //                     className={`text-xl font-semibold ${themeClasses.headerText}`}
// //                   >
// //                     {getSelectedTitle()}
// //                   </h2>
// //                   <p className={`${themeClasses.sidebarTextSecondary} text-sm`}>
// //                     Manage and configure your {getSelectedTitle().toLowerCase()}
// //                   </p>
// //                 </div>
// //               </div>

// //               <div className="prose max-w-none">
// //                 <p
// //                   className={`${themeClasses.sidebarText} leading-relaxed text-lg`}
// //                 >
// //                   {getSelectedContent()}
// //                 </p>
// //               </div>

// //               {/* Sample content cards */}
// //               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
// //                 <div
// //                   className={`${
// //                     darkMode
// //                       ? "bg-gradient-to-br from-purple-900/20 to-violet-800/20 border-purple-700/20"
// //                       : "bg-gradient-to-br from-purple-50 to-violet-100 border-purple-200"
// //                   } rounded-xl p-6 border backdrop-blur-sm hover:scale-105 transition-all duration-300 group`}
// //                 >
// //                   <div className="flex items-center justify-between mb-3">
// //                     <h3
// //                       className={`font-semibold ${
// //                         darkMode ? "text-purple-300" : "text-purple-900"
// //                       }`}
// //                     >
// //                       Quick Actions
// //                     </h3>
// //                     <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-purple-500/25">
// //                       <BarChart3 className="w-4 h-4 text-white" />
// //                     </div>
// //                   </div>
// //                   <p
// //                     className={`${
// //                       darkMode ? "text-purple-400" : "text-purple-700"
// //                     } text-sm`}
// //                   >
// //                     Access frequently used features and shortcuts.
// //                   </p>
// //                 </div>

// //                 <div
// //                   className={`${
// //                     darkMode
// //                       ? "bg-gradient-to-br from-green-900/20 to-emerald-800/20 border-green-700/20"
// //                       : "bg-gradient-to-br from-green-50 to-emerald-100 border-green-200"
// //                   } rounded-xl p-6 border backdrop-blur-sm hover:scale-105 transition-all duration-300 group`}
// //                 >
// //                   <div className="flex items-center justify-between mb-3">
// //                     <h3
// //                       className={`font-semibold ${
// //                         darkMode ? "text-green-300" : "text-green-900"
// //                       }`}
// //                     >
// //                       Statistics
// //                     </h3>
// //                     <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-green-500/25">
// //                       <TrendingUp className="w-4 h-4 text-white" />
// //                     </div>
// //                   </div>
// //                   <p
// //                     className={`${
// //                       darkMode ? "text-green-400" : "text-green-700"
// //                     } text-sm`}
// //                   >
// //                     View performance metrics and analytics data.
// //                   </p>
// //                 </div>

// //                 <div
// //                   className={`${
// //                     darkMode
// //                       ? "bg-gradient-to-br from-violet-900/20 to-purple-800/20 border-violet-700/20"
// //                       : "bg-gradient-to-br from-violet-50 to-purple-100 border-violet-200"
// //                   } rounded-xl p-6 border backdrop-blur-sm hover:scale-105 transition-all duration-300 group`}
// //                 >
// //                   <div className="flex items-center justify-between mb-3">
// //                     <h3
// //                       className={`font-semibold ${
// //                         darkMode ? "text-violet-300" : "text-violet-900"
// //                       }`}
// //                     >
// //                       Recent Activity
// //                     </h3>
// //                     <div className="w-8 h-8 bg-gradient-to-r from-violet-500 to-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-violet-500/25">
// //                       <CreditCard className="w-4 h-4 text-white" />
// //                     </div>
// //                   </div>
// //                   <p
// //                     className={`${
// //                       darkMode ? "text-violet-400" : "text-violet-700"
// //                     } text-sm`}
// //                   >
// //                     Stay updated with the latest system activities.
// //                   </p>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }
// import React, { useState, useEffect } from "react";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
// } from "recharts";

// const Dashboard = () => {
//   // Mock user data (replace with auth context or API call)
//   const user = {
//     role: "ADMIN", // Could be 'MANAGER', 'AGENT', 'VIEWER'
//     tenantId: 1,
//     name: "John Doe",
//   };

//   // Mock data from DB views (replace with API calls)
//   const [metrics, setMetrics] = useState({
//     activeConversations: 0,
//     totalMessages: 0,
//     totalCostMTD: 0,
//     wabaAccounts: 0,
//     totalTemplates: 0,
//     totalContacts: 0,
//   });

//   const [chartData, setChartData] = useState([]);

//   // Simulate fetching data from API
//   useEffect(() => {
//     // Mock API call to /api/tenant/:tenantId/usage-summary
//     setTimeout(() => {
//       setMetrics({
//         activeConversations: 25,
//         totalMessages: 1200,
//         totalCostMTD: 150.75,
//         wabaAccounts: 2,
//         totalTemplates: 10,
//         totalContacts: 500,
//       });
//     }, 1000);

//     // Mock API call to /api/tenant/:tenantId/analytics
//     setTimeout(() => {
//       setChartData([
//         { date: "2025-08-01", sent: 100, received: 80 },
//         { date: "2025-08-02", sent: 120, received: 90 },
//         { date: "2025-08-03", sent: 150, received: 110 },
//         { date: "2025-08-04", sent: 130, received: 100 },
//         { date: "2025-08-05", sent: 160, received: 120 },
//       ]);
//     }, 1000);
//   }, []);

//   // Handle quick actions
//   const handleAction = (action) => {
//     alert(`Action: ${action}`);
//     // Navigate to respective pages or open modals (e.g., using react-router-dom)
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex">
//       {/* Sidebar */}
//       <aside className="w-64 bg-white shadow-md hidden md:block">
//         <div className="p-4">
//           <h2 className="text-xl font-bold text-green-600">VConnect WABA</h2>
//           <nav className="mt-4">
//             <ul className="space-y-2">
//               <li>
//                 <a
//                   href="#"
//                   className="block p-2 bg-green-100 text-green-700 rounded"
//                 >
//                   Dashboard
//                 </a>
//               </li>
//               {user.role === "ADMIN" || user.role === "MANAGER" ? (
//                 <>
//                   <li>
//                     <a href="#" className="block p-2 hover:bg-gray-100 rounded">
//                       Inbox
//                     </a>
//                   </li>
//                   <li>
//                     <a href="#" className="block p-2 hover:bg-gray-100 rounded">
//                       Contacts
//                     </a>
//                   </li>
//                   <li>
//                     <a href="#" className="block p-2 hover:bg-gray-100 rounded">
//                       Templates
//                     </a>
//                   </li>
//                   <li>
//                     <a href="#" className="block p-2 hover:bg-gray-100 rounded">
//                       Broadcasts
//                     </a>
//                   </li>
//                   <li>
//                     <a href="#" className="block p-2 hover:bg-gray-100 rounded">
//                       Bots
//                     </a>
//                   </li>
//                   <li>
//                     <a href="#" className="block p-2 hover:bg-gray-100 rounded">
//                       Analytics
//                     </a>
//                   </li>
//                   <li>
//                     <a href="#" className="block p-2 hover:bg-gray-100 rounded">
//                       Users
//                     </a>
//                   </li>
//                   <li>
//                     <a href="#" className="block p-2 hover:bg-gray-100 rounded">
//                       Settings
//                     </a>
//                   </li>
//                 </>
//               ) : user.role === "AGENT" ? (
//                 <>
//                   <li>
//                     <a href="#" className="block p-2 hover:bg-gray-100 rounded">
//                       Inbox
//                     </a>
//                   </li>
//                   <li>
//                     <a href="#" className="block p-2 hover:bg-gray-100 rounded">
//                       Contacts
//                     </a>
//                   </li>
//                   <li>
//                     <a href="#" className="block p-2 hover:bg-gray-100 rounded">
//                       Analytics
//                     </a>
//                   </li>
//                 </>
//               ) : (
//                 <li>
//                   <a href="#" className="block p-2 hover:bg-gray-100 rounded">
//                     Analytics
//                   </a>
//                 </li>
//               )}
//             </ul>
//           </nav>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-6">
//         {/* Header */}
//         <header className="flex justify-between items-center mb-6">
//           <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
//           <div className="flex items-center space-x-4">
//             <span className="text-gray-600">
//               {user.name} ({user.role})
//             </span>
//             <button className="text-gray-600 hover:text-gray-800">
//               <svg
//                 className="w-6 h-6"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
//                 />
//               </svg>
//             </button>
//             <button className="text-gray-600 hover:text-gray-800">
//               Logout
//             </button>
//           </div>
//         </header>

//         {/* Metrics Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
//           <div className="bg-white p-4 rounded-lg shadow">
//             <h3 className="text-lg font-semibold text-gray-700">
//               Active Conversations
//             </h3>
//             <p className="text-2xl font-bold text-green-600">
//               {metrics.activeConversations}
//             </p>
//           </div>
//           <div className="bg-white p-4 rounded-lg shadow">
//             <h3 className="text-lg font-semibold text-gray-700">
//               Total Messages MTD
//             </h3>
//             <p className="text-2xl font-bold text-green-600">
//               {metrics.totalMessages}
//             </p>
//           </div>
//           <div className="bg-white p-4 rounded-lg shadow">
//             <h3 className="text-lg font-semibold text-gray-700">
//               Total Cost MTD
//             </h3>
//             <p className="text-2xl font-bold text-green-600">
//               ₹{metrics.totalCostMTD.toFixed(2)}
//             </p>
//           </div>
//           {(user.role === "ADMIN" || user.role === "MANAGER") && (
//             <>
//               <div className="bg-white p-4 rounded-lg shadow">
//                 <h3 className="text-lg font-semibold text-gray-700">
//                   WABA Accounts
//                 </h3>
//                 <p className="text-2xl font-bold text-green-600">
//                   {metrics.wabaAccounts}
//                 </p>
//               </div>
//               <div className="bg-white p-4 rounded-lg shadow">
//                 <h3 className="text-lg font-semibold text-gray-700">
//                   Total Templates
//                 </h3>
//                 <p className="text-2xl font-bold text-green-600">
//                   {metrics.totalTemplates}
//                 </p>
//               </div>
//               <div className="bg-white p-4 rounded-lg shadow">
//                 <h3 className="text-lg font-semibold text-gray-700">
//                   Total Contacts
//                 </h3>
//                 <p className="text-2xl font-bold text-green-600">
//                   {metrics.totalContacts}
//                 </p>
//               </div>
//             </>
//           )}
//         </div>

//         {/* Line Chart */}
//         <div className="bg-white p-4 rounded-lg shadow mb-6">
//           <h3 className="text-lg font-semibold text-gray-700 mb-4">
//             Messages Sent vs Received
//           </h3>
//           <div className="w-full h-64">
//             <LineChart
//               width={600}
//               height={250}
//               data={chartData}
//               margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
//             >
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="date" />
//               <YAxis />
//               <Tooltip />
//               <Legend />
//               <Line
//                 type="monotone"
//                 dataKey="sent"
//                 stroke="#16a34a"
//                 name="Sent"
//               />
//               <Line
//                 type="monotone"
//                 dataKey="received"
//                 stroke="#3b82f6"
//                 name="Received"
//               />
//             </LineChart>
//           </div>
//         </div>

//         {/* Quick Actions */}
//         {(user.role === "ADMIN" || user.role === "MANAGER") && (
//           <div className="flex space-x-4">
//             <button
//               onClick={() => handleAction("Start Broadcast")}
//               className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//             >
//               Start Broadcast
//             </button>
//             <button
//               onClick={() => handleAction("Create Template")}
//               className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//             >
//               Create Template
//             </button>
//             <button
//               onClick={() => handleAction("Add Contact")}
//               className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//             >
//               Add Contact
//             </button>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };

// export default Dashboard;
import React, { useState, useContext, createContext } from "react";
import {
  ChevronDown,
  Users,
  Phone,
  Settings,
  BarChart3,
  MessageSquare,
  Mail,
  Calendar,
  Headphones,
  Building2,
  User,
  Bell,
  Search,
} from "lucide-react";

// Context for tenant management
const TenantContext = createContext();

// Dummy data
const tenants = [
  {
    id: 1,
    tenant_code: "TEN001",
    company_name: "TechCorp Solutions",
    contact_person: "John Smith",
    email: "john@techcorp.com",
    phone: "+1-555-0101",
    status: "Active",
    subscription: "Enterprise",
    users_count: 45,
    calls_today: 234,
    tickets_open: 12,
  },
  {
    id: 2,
    tenant_code: "TEN002",
    company_name: "Global Marketing Inc",
    contact_person: "Sarah Johnson",
    email: "sarah@globalmarketing.com",
    phone: "+1-555-0102",
    status: "Active",
    subscription: "Professional",
    users_count: 23,
    calls_today: 156,
    tickets_open: 8,
  },
  {
    id: 3,
    tenant_code: "TEN003",
    company_name: "StartUp Ventures",
    contact_person: "Mike Chen",
    email: "mike@startupventures.com",
    phone: "+1-555-0103",
    status: "Trial",
    subscription: "Starter",
    users_count: 8,
    calls_today: 45,
    tickets_open: 3,
  },
];

const users = {
  1: [
    {
      id: 1,
      name: "Alice Cooper",
      role: "Admin",
      ext: "1001",
      status: "Online",
      calls_today: 23,
    },
    {
      id: 2,
      name: "Bob Wilson",
      role: "Agent",
      ext: "1002",
      status: "In Call",
      calls_today: 18,
    },
    {
      id: 3,
      name: "Carol Davis",
      role: "Agent",
      ext: "1003",
      status: "Available",
      calls_today: 31,
    },
    {
      id: 4,
      name: "David Brown",
      role: "Supervisor",
      ext: "1004",
      status: "Paused",
      calls_today: 15,
    },
  ],
  2: [
    {
      id: 5,
      name: "Emma Stone",
      role: "Admin",
      ext: "2001",
      status: "Online",
      calls_today: 19,
    },
    {
      id: 6,
      name: "Frank Miller",
      role: "Agent",
      ext: "2002",
      status: "Available",
      calls_today: 22,
    },
    {
      id: 7,
      name: "Grace Liu",
      role: "Agent",
      ext: "2003",
      status: "In Call",
      calls_today: 27,
    },
  ],
  3: [
    {
      id: 8,
      name: "Henry Kim",
      role: "Admin",
      ext: "3001",
      status: "Online",
      calls_today: 12,
    },
    {
      id: 9,
      name: "Ivy Chen",
      role: "Agent",
      ext: "3002",
      status: "Available",
      calls_today: 8,
    },
  ],
};

const callData = {
  1: { total_calls: 1245, answered: 1156, missed: 89, avg_wait_time: "45s" },
  2: { total_calls: 892, answered: 834, missed: 58, avg_wait_time: "38s" },
  3: { total_calls: 234, answered: 201, missed: 33, avg_wait_time: "52s" },
};

// Header Component
const Header = () => {
  const { currentTenant } = useContext(TenantContext);

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Building2 className="h-8 w-8 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-900">VConnect</h1>
          </div>
          <div className="h-6 w-px bg-gray-300" />
          <div>
            <p className="text-sm text-gray-500">Current Tenant</p>
            <p className="font-semibold text-gray-900">
              {currentTenant.company_name}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Bell className="h-5 w-5 text-gray-600" />
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-700">Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
};

// Tenant Selector Component
const TenantSelector = () => {
  const { currentTenant, setCurrentTenant } = useContext(TenantContext);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <div>
          <p className="text-sm font-medium text-gray-900">
            {currentTenant.company_name}
          </p>
          <p className="text-xs text-gray-500">{currentTenant.tenant_code}</p>
        </div>
        <ChevronDown
          className={`h-4 w-4 text-gray-500 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          {tenants.map((tenant) => (
            <button
              key={tenant.id}
              onClick={() => {
                setCurrentTenant(tenant);
                setIsOpen(false);
              }}
              className="w-full p-3 text-left hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg border-b border-gray-100 last:border-b-0"
            >
              <p className="text-sm font-medium text-gray-900">
                {tenant.company_name}
              </p>
              <p className="text-xs text-gray-500">
                {tenant.tenant_code} • {tenant.status}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// Sidebar Component
const Sidebar = () => {
  const { activeTab, setActiveTab } = useContext(TenantContext);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "users", label: "Users & Agents", icon: Users },
    { id: "calls", label: "Call Management", icon: Phone },
    { id: "tickets", label: "Tickets", icon: Headphones },
    { id: "messages", label: "Messaging", icon: MessageSquare },
    { id: "email", label: "Email", icon: Mail },
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <TenantSelector />
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeTab === item.id
                      ? "bg-blue-50 text-blue-700 font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

// Dashboard Component
const Dashboard = () => {
  const { currentTenant } = useContext(TenantContext);
  const calls = callData[currentTenant.id];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-600">
          Overview for {currentTenant.company_name}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-3xl font-bold text-gray-900">
                {currentTenant.users_count}
              </p>
            </div>
            <Users className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Calls Today</p>
              <p className="text-3xl font-bold text-gray-900">
                {currentTenant.calls_today}
              </p>
            </div>
            <Phone className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Open Tickets</p>
              <p className="text-3xl font-bold text-gray-900">
                {currentTenant.tickets_open}
              </p>
            </div>
            <Headphones className="h-8 w-8 text-orange-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Wait Time</p>
              <p className="text-3xl font-bold text-gray-900">
                {calls.avg_wait_time}
              </p>
            </div>
            <BarChart3 className="h-8 w-8 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Call Statistics */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Call Statistics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">
              {calls.total_calls}
            </p>
            <p className="text-sm text-gray-600">Total Calls</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {calls.answered}
            </p>
            <p className="text-sm text-gray-600">Answered</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-red-600">{calls.missed}</p>
            <p className="text-sm text-gray-600">Missed</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Users Component
const UsersManagement = () => {
  const { currentTenant } = useContext(TenantContext);
  const tenantUsers = users[currentTenant.id] || [];

  const getStatusColor = (status) => {
    switch (status) {
      case "Online":
        return "bg-green-100 text-green-800";
      case "In Call":
        return "bg-blue-100 text-blue-800";
      case "Available":
        return "bg-gray-100 text-gray-800";
      case "Paused":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Users & Agents</h2>
          <p className="text-gray-600">
            Manage users for {currentTenant.company_name}
          </p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          Add User
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-6 font-medium text-gray-900">
                  Name
                </th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">
                  Role
                </th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">
                  Extension
                </th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">
                  Status
                </th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">
                  Calls Today
                </th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {tenantUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-gray-200 hover:bg-gray-50"
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4 text-gray-600" />
                      </div>
                      <span className="font-medium text-gray-900">
                        {user.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-600">{user.role}</td>
                  <td className="py-4 px-6 text-gray-600">{user.ext}</td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        user.status
                      )}`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-gray-600">
                    {user.calls_today}
                  </td>
                  <td className="py-4 px-6">
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Settings Component
// const Settings = () => {
//   const { currentTenant } = useContext(TenantContext);

//   return (
//     <div className="space-y-6">
//       <div>
//         <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
//         <p className="text-gray-600">
//           Configuration for {currentTenant.company_name}
//         </p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div className="bg-white rounded-lg border border-gray-200 p-6">
//           <h3 className="text-lg font-semibold text-gray-900 mb-4">
//             Tenant Information
//           </h3>
//           <div className="space-y-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Company Name
//               </label>
//               <input
//                 type="text"
//                 value={currentTenant.company_name}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                 readOnly
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Contact Person
//               </label>
//               <input
//                 type="text"
//                 value={currentTenant.contact_person}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                 readOnly
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 value={currentTenant.email}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                 readOnly
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Phone
//               </label>
//               <input
//                 type="tel"
//                 value={currentTenant.phone}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                 readOnly
//               />
//             </div>
//           </div>
//         </div>

//         <div className="bg-white rounded-lg border border-gray-200 p-6">
//           <h3 className="text-lg font-semibold text-gray-900 mb-4">
//             Subscription Details
//           </h3>
//           <div className="space-y-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Plan
//               </label>
//               <div className="px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg">
//                 {currentTenant.subscription}
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Status
//               </label>
//               <div
//                 className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
//                   currentTenant.status === "Active"
//                     ? "bg-green-100 text-green-800"
//                     : "bg-yellow-100 text-yellow-800"
//                 }`}
//               >
//                 {currentTenant.status}
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Tenant Code
//               </label>
//               <div className="px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg font-mono">
//                 {currentTenant.tenant_code}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// Generic Component for other tabs
const GenericTab = ({ title, description }) => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      <p className="text-gray-600">{description}</p>
    </div>

    <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Settings className="h-8 w-8 text-gray-400" />
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">Coming Soon</h3>
      <p className="text-gray-600">
        This feature is under development and will be available soon.
      </p>
    </div>
  </div>
);

// Main Content Component
const MainContent = () => {
  const { activeTab, currentTenant } = useContext(TenantContext);

  switch (activeTab) {
    case "dashboard":
      return <Dashboard />;
    case "users":
      return <UsersManagement />;
    case "settings":
      return <Settings />;
    case "calls":
      return (
        <GenericTab
          title="Call Management"
          description={`Call center operations for ${currentTenant.company_name}`}
        />
      );
    case "tickets":
      return (
        <GenericTab
          title="Tickets"
          description={`Support ticket management for ${currentTenant.company_name}`}
        />
      );
    case "messages":
      return (
        <GenericTab
          title="Messaging"
          description={`SMS and messaging services for ${currentTenant.company_name}`}
        />
      );
    case "email":
      return (
        <GenericTab
          title="Email"
          description={`Email management for ${currentTenant.company_name}`}
        />
      );
    case "calendar":
      return (
        <GenericTab
          title="Calendar"
          description={`Appointment scheduling for ${currentTenant.company_name}`}
        />
      );
    default:
      return <Dashboard />;
  }
};

// Main App Component
const App = () => {
  const [currentTenant, setCurrentTenant] = useState(tenants[0]);
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <TenantContext.Provider
      value={{
        currentTenant,
        setCurrentTenant,
        activeTab,
        setActiveTab,
      }}
    >
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-6">
            <MainContent />
          </main>
        </div>
      </div>
    </TenantContext.Provider>
  );
};

export default App;
