import "./index.css";
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";
import App from "./App.jsx";
import store from "./store/index.js";
import "./styles.css";

// Fix styled-components warnings
if (typeof window !== "undefined") {
  // Suppress styled-components prop warnings
  const originalError = console.error;
  console.error = (...args) => {
    if (typeof args[0] === "string" && args[0].includes("styled-components"))
      return;
    originalError(...args);
  };
}

// Simple loading component
const LoadingSpinner = () => (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      backgroundColor: "#f5f5f5",
      fontFamily: "Arial, sans-serif",
    }}
  >
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          width: "40px",
          height: "40px",
          border: "4px solid #f3f3f3",
          borderTop: "4px solid #25D366",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
          margin: "0 auto 16px",
        }}
      ></div>
      <div style={{ color: "#666", fontSize: "14px" }}>
        Loading WhatsApp Business...
      </div>
    </div>
  </div>
);

// Error boundary component
const ErrorPage = () => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      backgroundColor: "#f5f5f5",
      fontFamily: "Arial, sans-serif",
      padding: "20px",
    }}
  >
    <div style={{ textAlign: "center", maxWidth: "500px" }}>
      <div
        style={{
          fontSize: "64px",
          color: "#25D366",
          marginBottom: "20px",
          fontWeight: "bold",
        }}
      >
        404
      </div>
      <h1
        style={{
          color: "#333",
          marginBottom: "16px",
          fontSize: "24px",
        }}
      >
        Page Not Found
      </h1>
      <p
        style={{
          color: "#666",
          marginBottom: "24px",
          lineHeight: "1.5",
        }}
      >
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
        <button
          onClick={() => (window.location.href = "/")}
          style={{
            backgroundColor: "#25D366",
            color: "white",
            border: "none",
            padding: "12px 24px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          Go to Login
        </button>
        <button
          onClick={() => (window.location.href = "/dashboard")}
          style={{
            backgroundColor: "#fff",
            color: "#25D366",
            border: "1px solid #25D366",
            padding: "12px 24px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  </div>
);

// Not found component
const NotFound = () => <ErrorPage />;

// Lazy load components
const ModernSignIn = lazy(() =>
  import("./components/container/userauth/ModernSignIn.jsx")
);
const ModernDashboard = lazy(() =>
  import("./components/container/dashboard/ModernDashboard.jsx")
);
const Index = lazy(() =>
  import("./components/container/WhatsApp/chatwindow/index.jsx")
);
const WhatsAppMobile = lazy(() =>
  import("./components/container/WhatsApp/chatwindow/WhatsAppMobile.jsx")
);
const WhatsAppWebLayout = lazy(() =>
  import("./components/container/WhatsApp/WhatsAppWebLayout.jsx")
);
const WhatsAppContacts = lazy(() =>
  import("./components/container/WhatsAppContacts/WhatsAppContacts.jsx")
);
const MessageDashboard = lazy(() =>
  import("./components/container/messagedashboard/MessageDashboard.jsx")
);
const ChatSummary = lazy(() =>
  import("./components/container/chatsummary/ModernChatSummary.jsx")
);
const ChatBot = lazy(() =>
  import("./components/container/chatbot/ChatBot.jsx")
);
const AccountSetting = lazy(() =>
  import("./components/container/accountsetting/ModernSettings.jsx")
);
const WhatsAppTemplateEditor = lazy(() =>
  import("./components/container/Template/ModernTemplates.jsx")
);
const BroadCastHistory = lazy(() =>
  import("./components/container/broadCast_History/BroadCastHistory.jsx")
);
const ModernBotCreate = lazy(() =>
  import("./components/container/botcreation/ModernBotCreate.jsx")
);
const BotBuilderHub = lazy(() =>
  import("./components/container/botcreation/BotBuilderHub.jsx")
);
const BotList = lazy(() =>
  import("./components/container/botcreation/BotList.jsx")
);
const BotAnalyticsDashboard = lazy(() =>
  import("./components/container/botcreation/BotAnalyticsDashboard.jsx")
);
const ProfessionalBotDashboard = lazy(() =>
  import("./components/container/botcreation/ProfessionalBotDashboard.jsx")
);
const WhatsAppChatbotBuilder = lazy(() =>
  import("./components/container/routing/Routing.jsx")
);

// Additional sub-components
const CreateBroadCast = lazy(() =>
  import("./components/container/broadCast_History/CreateBroadCast.jsx")
);
const ScheduledBroadCast = lazy(() =>
  import("./components/container/broadCast_History/ScheduledBroadCasts.jsx")
);
const ManageTemplate = lazy(() =>
  import("./components/container/Template/Edit.jsx")
);
const AddUsers = lazy(() => import("./components/container/user/AddUser.jsx"));
const EditUser = lazy(() => import("./components/container/user/EditUser.jsx"));
const Users = lazy(() => import("./components/container/user/ModernUsers.jsx"));
const UserList = lazy(() =>
  import("./components/container/user/ModernUsers.jsx")
);
const ContactCreate = lazy(() =>
  import("./components/container/user/Contacts/ContactCreate.jsx")
);
const ModernMediaLibrary = lazy(() =>
  import("./components/container/MediaLibrary/ModernMediaLibrary.jsx")
);
const ManageMediaLibrary = lazy(() =>
  import("./components/container/MediaLibrary/LibraryList.jsx")
);
const ManageTemplateMediaLibrary = lazy(() =>
  import("./components/container/TemplateMedia/LibraryList.jsx")
);
const DeletedList = lazy(() =>
  import("./components/container/TemplateMedia/DeletedList.jsx")
);
const MediaDeletedList = lazy(() =>
  import("./components/container/MediaLibrary/DeletedList.jsx")
);
const ContactsDeletedList = lazy(() =>
  import("./components/container/user/Contacts/DeletedList.jsx")
);
const BroadCastDeletedList = lazy(() =>
  import("./components/container/broadCast_History/DeletedList.jsx")
);
const TemplateDeletedList = lazy(() =>
  import("./components/container/Template/list/DeletedList.jsx")
);
const MenuManagement = lazy(() =>
  import("./components/container/menumanagement/MenuManagement.jsx")
);
const FlowIndex = lazy(() =>
  import("./components/container/flows/AddFlows/Index.jsx")
);
const Flows = lazy(() => import("./components/container/flows/Flows.jsx"));
const IntentsIndex = lazy(() =>
  import("./components/container/Intents/Index.jsx")
);
const ChatBotFlow = lazy(() =>
  import("./components/container/ChatFLow/ChatBot.jsx")
);
const FlowEditor = lazy(() =>
  import("./components/container/ChatFLow/FLowEdit.jsx")
);
const TriggerKeyword = lazy(() =>
  import(
    "./components/container/routing/Components/KeyWordAction/KeyWordMapping.jsx"
  )
);
const WhatsAppEmbeddedSignup = lazy(() =>
  import("./components/container/WhatsAppSignUp/WhatsAppSignUp.jsx")
);
const QuickReplies = lazy(() =>
  import("./components/container/QuickReplies/QuickReplies.jsx")
);
const TemplateMediaLibrary = lazy(() =>
  import("./components/container/TemplateMediaLibrary/TemplateMediaLibrary.jsx")
);
const UserRoles = lazy(() =>
  import("./components/container/UserRoles/UserRoles.jsx")
);
const CallLogs = lazy(() =>
  import("./components/container/CallLogs/CallLogs.jsx")
);
const LoginDetails = lazy(() =>
  import("./components/container/LoginDetails/LoginDetails.jsx")
);
const OTPManagement = lazy(() =>
  import("./components/container/OTPManagement/OTPManagement.jsx")
);
const ConfigureAPIs = lazy(() =>
  import("./components/container/configureapis/ConfigureAPIs.jsx")
);
const MessageStatus = lazy(() =>
  import("./components/container/MessageStatus/MessageStatus.jsx")
);
const SystemLogs = lazy(() =>
  import("./components/container/SystemLogs/SystemLogs.jsx")
);
const MessageAssignment = lazy(() =>
  import("./components/container/MessageAssignment/MessageAssignment.jsx")
);
const AgentLogs = lazy(() =>
  import("./components/container/AgentDashboard/AgentLogs.jsx")
);
const TenantBillingDashboard = lazy(() =>
  import("./components/container/billing/TenantBillingDashboard.jsx")
);

// Simple routes
const routes = [
  {
    path: "/",
    element: <ModernSignIn />,
  },
  {
    path: "/signin",
    element: <ModernSignIn />,
  },
  {
    path: "/login",
    element: <ModernSignIn />,
  },
  {
    path: "/dashboard",
    element: <App />,
    children: [
      {
        index: true,
        element: <ModernDashboard />,
      },
    ],
  },
  {
    path: "/message",
    element: <App />,
    children: [
      {
        index: true,
        element: <MessageDashboard />,
      },
    ],
  },
  {
    path: "/chat_summary",
    element: <App />,
    children: [
      {
        index: true,
        element: <ChatSummary />,
      },
    ],
  },
  {
    path: "/chatbot",
    element: <App />,
    children: [
      {
        index: true,
        element: <ChatBot />,
      },
    ],
  },
  {
    path: "/routing",
    element: <App />,
    children: [
      {
        index: true,
        element: <WhatsAppChatbotBuilder />,
      },
    ],
  },
  {
    path: "/settings",
    element: <App />,
    children: [
      {
        index: true,
        element: <AccountSetting />,
      },
    ],
  },
  {
    path: "/account-setting",
    element: <App />,
    children: [
      {
        index: true,
        element: <AccountSetting />,
      },
    ],
  },
  {
    path: "/manageTemplateMediaLibrary",
    element: <App />,
    children: [
      {
        index: true,
        element: <ManageTemplateMediaLibrary />,
      },
    ],
  },
  {
    path: "/templatelist",
    element: <App />,
    children: [
      {
        index: true,
        element: <WhatsAppTemplateEditor />,
      },
    ],
  },
  {
    path: "/broadCastHistory",
    element: <App />,
    children: [
      {
        index: true,
        element: <BroadCastHistory />,
      },
    ],
  },
  {
    path: "/botcreation",
    element: <App />,
    children: [
      {
        index: true,
        element: <ModernBotCreate />,
      },
    ],
  },
  {
    path: "/whatsapp",
    element: <App />,
    children: [
      {
        index: true,
        element: <WhatsAppWebLayout />,
      },
    ],
  },
  {
    path: "/users",
    element: <App />,
    children: [
      {
        index: true,
        element: <Users />,
      },
    ],
  },
  {
    path: "/contacts",
    element: <App />,
    children: [
      {
        index: true,
        element: <ContactCreate />,
      },
    ],
  },
  {
    path: "/users/adduser",
    element: <App />,
    children: [
      {
        index: true,
        element: <AddUsers />,
      },
    ],
  },
  {
    path: "/users/editUser/:id",
    element: <App />,
    children: [
      {
        index: true,
        element: <EditUser />,
      },
    ],
  },
  {
    path: "/createtemplate",
    element: <App />,
    children: [
      {
        index: true,
        element: <ManageTemplate />,
      },
    ],
  },
  {
    path: "/edittemplate/:id",
    element: <App />,
    children: [
      {
        index: true,
        element: <ManageTemplate />,
      },
    ],
  },
  {
    path: "/ManageBroadCast",
    element: <App />,
    children: [
      {
        index: true,
        element: <CreateBroadCast />,
      },
    ],
  },
  {
    path: "/scheduledBroadCast",
    element: <App />,
    children: [
      {
        index: true,
        element: <ScheduledBroadCast />,
      },
    ],
  },
  {
    path: "/manageMediaLibrary",
    element: <App />,
    children: [
      {
        index: true,
        element: <ManageMediaLibrary />,
      },
    ],
  },
  {
    path: "/deletedList",
    element: <App />,
    children: [
      {
        index: true,
        element: <DeletedList />,
      },
    ],
  },
  {
    path: "/mediaDeletedList",
    element: <App />,
    children: [
      {
        index: true,
        element: <MediaDeletedList />,
      },
    ],
  },
  {
    path: "/contactsDeletedList",
    element: <App />,
    children: [
      {
        index: true,
        element: <ContactsDeletedList />,
      },
    ],
  },
  {
    path: "/broadCastDeletedList",
    element: <App />,
    children: [
      {
        index: true,
        element: <BroadCastDeletedList />,
      },
    ],
  },
  {
    path: "/templateDeletedList",
    element: <App />,
    children: [
      {
        index: true,
        element: <TemplateDeletedList />,
      },
    ],
  },
  {
    path: "/userRolesList",
    element: <App />,
    children: [
      {
        index: true,
        element: <MenuManagement />,
      },
    ],
  },
  {
    path: "/flowIndex",
    element: <App />,
    children: [
      {
        index: true,
        element: <FlowIndex />,
      },
    ],
  },
  {
    path: "/screens/:id",
    element: <App />,
    children: [
      {
        index: true,
        element: <Flows />,
      },
    ],
  },
  {
    path: "/intents",
    element: <App />,
    children: [
      {
        index: true,
        element: <IntentsIndex />,
      },
    ],
  },
  {
    path: "/flowEditor/:id",
    element: <App />,
    children: [
      {
        index: true,
        element: <FlowEditor />,
      },
    ],
  },
  {
    path: "/triggerKeyword",
    element: <App />,
    children: [
      {
        index: true,
        element: <TriggerKeyword />,
      },
    ],
  },
  {
    path: "/whatsAppEmbeddedSignup",
    element: <App />,
    children: [
      {
        index: true,
        element: <WhatsAppEmbeddedSignup />,
      },
    ],
  },
  {
    path: "/quickReplies",
    element: <App />,
    children: [
      {
        index: true,
        element: <QuickReplies />,
      },
    ],
  },
  {
    path: "/templateMediaLibrary",
    element: <App />,
    children: [
      {
        index: true,
        element: <TemplateMediaLibrary />,
      },
    ],
  },
  {
    path: "/userRoles",
    element: <App />,
    children: [
      {
        index: true,
        element: <UserRoles />,
      },
    ],
  },
  {
    path: "/callLogs",
    element: <App />,
    children: [
      {
        index: true,
        element: <CallLogs />,
      },
    ],
  },
  {
    path: "/loginDetails",
    element: <App />,
    children: [
      {
        index: true,
        element: <LoginDetails />,
      },
    ],
  },
  {
    path: "/otpManagement",
    element: <App />,
    children: [
      {
        index: true,
        element: <OTPManagement />,
      },
    ],
  },
  {
    path: "/configure-apis",
    element: <App />,
    children: [
      {
        index: true,
        element: <ConfigureAPIs />,
      },
    ],
  },
  {
    path: "/messageStatus",
    element: <App />,
    children: [
      {
        index: true,
        element: <MessageStatus />,
      },
    ],
  },
  {
    path: "/systemLogs",
    element: <App />,
    children: [
      {
        index: true,
        element: <SystemLogs />,
      },
    ],
  },
  {
    path: "/billing",
    element: <App />,
    children: [
      {
        index: true,
        element: <TenantBillingDashboard />,
      },
    ],
  },
  {
    path: "/app",
    element: <App />,
    children: [
      {
        path: "dashboard",
        element: <ModernDashboard />,
      },
      {
        path: "message-dashboard",
        element: <MessageDashboard />,
      },
      {
        path: "chat-summary",
        element: <ChatSummary />,
      },
      {
        path: "templates",
        element: <WhatsAppTemplateEditor />,
      },
      {
        path: "scheduled-broadcasts",
        element: <ScheduledBroadCast />,
      },
      {
        path: "broadcast-history",
        element: <BroadCastHistory />,
      },
      {
        path: "botcreate",
        element: <ModernBotCreate />,
      },
      {
        path: "botbuilder",
        element: <BotBuilderHub />,
      },
      {
        path: "botlist",
        element: <BotList />,
      },
      {
        path: "botanalytics",
        element: <BotAnalyticsDashboard />,
      },
      {
        path: "botsettings",
        element: <ProfessionalBotDashboard />,
      },
      {
        path: "users",
        element: <Users />,
      },
      {
        path: "users/add",
        element: <AddUsers />,
      },
      {
        path: "users/edit/:id",
        element: <EditUser />,
      },
      {
        path: "media-library",
        element: <ModernMediaLibrary />,
      },
      {
        path: "template-media-library",
        element: <TemplateMediaLibrary />,
      },
      {
        path: "whatsapp-signup",
        element: <WhatsAppEmbeddedSignup />,
      },
      {
        path: "whatsapp",
        element: <WhatsAppWebLayout />,
      },
      {
        path: "whatsapp/contacts",
        element: <WhatsAppContacts />,
      },
      {
        path: "flows",
        element: <Flows />,
      },
      {
        path: "routing",
        element: <WhatsAppChatbotBuilder />,
      },
      {
        path: "message-assignment",
        element: <MessageAssignment />,
      },
      {
        path: "agent-logs",
        element: <AgentLogs />,
      },
      {
        path: "billing",
        element: <TenantBillingDashboard />,
      },
    ],
  },
  // Catch-all route for 404s - must be last
  {
    path: "*",
    element: <NotFound />,
  },
];

const router = createBrowserRouter(routes, {
  future: {
    v7_startTransition: true,
  },
  errorElement: <ErrorPage />,
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <Suspense fallback={<LoadingSpinner />}>
      <RouterProvider router={router} />
    </Suspense>
    <Toaster />
  </Provider>
);
