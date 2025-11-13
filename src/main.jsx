import "./index.css";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";
import App from "./App.jsx";
import store from "./store/index.js";
import "./styles.css";

// Simple loading component
const LoadingSpinner = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    height: '100vh',
    backgroundColor: '#f5f5f5',
    fontFamily: 'Arial, sans-serif'
  }}>
    <div style={{ textAlign: 'center' }}>
      <div style={{ 
        width: '40px', 
        height: '40px', 
        border: '4px solid #f3f3f3', 
        borderTop: '4px solid #25D366', 
        borderRadius: '50%', 
        animation: 'spin 1s linear infinite',
        margin: '0 auto 16px'
      }}></div>
      <div style={{ color: '#666', fontSize: '14px' }}>Loading WhatsApp Business...</div>
    </div>
  </div>
);

// Lazy load components
const ModernSignIn = lazy(() => import("./components/container/userauth/ModernSignIn.jsx"));
const ModernDashboard = lazy(() => import("./components/container/dashboard/ModernDashboard.jsx"));
const Index = lazy(() => import("./components/container/WhatsApp/chatwindow/index.jsx"));
const WhatsAppWebLayout = lazy(() => import("./components/container/WhatsApp/WhatsAppWebLayout.jsx"));
const WhatsAppContacts = lazy(() => import("./components/container/WhatsAppContacts/WhatsAppContacts.jsx"));
const MessageDashboard = lazy(() => import("./components/container/messagedashboard/MessageDashboard.jsx"));
const ChatSummary = lazy(() => import("./components/container/chatsummary/ModernChatSummary.jsx"));
const ChatBot = lazy(() => import("./components/container/chatbot/ModernChatBot.jsx"));
const AccountSetting = lazy(() => import("./components/container/accountsetting/ModernSettings.jsx"));
const WhatsAppTemplateEditor = lazy(() => import("./components/container/Template/ModernTemplates.jsx"));
const BroadCastHistory = lazy(() =>
  import("./components/container/broadCast_History/ModernBroadcast.jsx")
);
const LegacyBroadCastHistory = lazy(() =>
  import("./components/container/broadCast_History/BroadCastHistory.jsx")
);
const ModernBotCreate = lazy(() => import("./components/container/botcreation/ModernBotCreate.jsx"));
const BotBuilderHub = lazy(() => import("./components/container/botcreation/BotBuilderHub.jsx"));
const WorkingFlowBuilder = lazy(() => import("./components/container/botcreation/WorkingFlowBuilder.jsx"));
const WhatsAppChatbotBuilder = lazy(() => import("./components/container/routing/Routing.jsx"));

// Additional sub-components
const CreateBroadCast = lazy(() => import("./components/container/broadCast_History/CreateBroadCast.jsx"));
const ScheduledBroadCast = lazy(() => import("./components/container/broadCast_History/CreateBroadCast.jsx"));
const ManageTemplate = lazy(() => import("./components/container/Template/Edit.jsx"));
const AddUsers = lazy(() => import("./components/container/user/AddUser.jsx"));
const EditUser = lazy(() => import("./components/container/user/EditUser.jsx"));
const Users = lazy(() => import("./components/container/user/ModernUsers.jsx"));
const UserList = lazy(() => import("./components/container/user/ModernUsers.jsx"));
const ContactCreate = lazy(() => import("./components/container/user/Contacts/ContactCreate.jsx"));
const ModernContacts = lazy(() => import("./components/container/user/Contacts/ModernContacts.jsx"));
const ModernTeams = lazy(() => import("./components/container/user/Teams/ModernTeams.jsx"));
const ManageMediaLibrary = lazy(() => import("./components/container/MediaLibrary/ModernMediaLibrary.jsx"));
const ManageTemplateMediaLibrary = lazy(() => import("./components/container/TemplateMedia/ModernTemplateMediaLibrary.jsx"));
const DeletedList = lazy(() => import("./components/container/TemplateMedia/DeletedList.jsx"));
const MediaDeletedList = lazy(() => import("./components/container/MediaLibrary/DeletedList.jsx"));
const ContactsDeletedList = lazy(() => import("./components/container/user/Contacts/DeletedList.jsx"));
const BroadCastDeletedList = lazy(() => import("./components/container/broadCast_History/DeletedList.jsx"));
const TemplateDeletedList = lazy(() => import("./components/container/Template/list/DeletedList.jsx"));
const MenuManagement = lazy(() => import("./components/container/menumanagement/MenuManagement.jsx"));
const FlowIndex = lazy(() => import("./components/container/flows/AddFlows/Index.jsx"));
const Flows = lazy(() => import("./components/container/flows/Flows.jsx"));
const IntentsIndex = lazy(() => import("./components/container/Intents/Index.jsx"));
const ChatBotFlow = lazy(() => import("./components/container/ChatFLow/ChatBot.jsx"));
const FlowEditor = lazy(() => import("./components/container/ChatFLow/FLowEdit.jsx"));
const TriggerKeyword = lazy(() => import("./components/container/routing/Components/KeyWordAction/KeyWordMapping.jsx"));
const WhatsAppEmbeddedSignup = lazy(() => import("./components/container/WhatsAppSignUp/WhatsAppSignUp.jsx"));
const QuickReplies = lazy(() => import("./components/container/QuickReplies/QuickReplies.jsx"));
const TemplateMediaLibrary = lazy(() => import("./components/container/TemplateMediaLibrary/TemplateMediaLibrary.jsx"));
const UserRoles = lazy(() => import("./components/container/UserRoles/UserRoles.jsx"));
const CallLogs = lazy(() => import("./components/container/CallLogs/CallLogs.jsx"));
const TenantBillingDashboard = lazy(() => import("./components/container/billing/TenantBillingDashboard.jsx"));
const LoginDetails = lazy(() => import("./components/container/LoginDetails/LoginDetails.jsx"));
const OTPManagement = lazy(() => import("./components/container/OTPManagement/OTPManagement.jsx"));
const MessageStatus = lazy(() => import("./components/container/MessageStatus/MessageStatus.jsx"));
const SystemLogs = lazy(() => import("./components/container/SystemLogs/SystemLogs.jsx"));
const FlowReports = lazy(() => import("./components/container/reports/FlowReports.jsx"));
const RoutingHubReports = lazy(() => import("./components/container/reports/RoutingHubReports.jsx"));
const BroadcastReports = lazy(() => import("./components/container/reports/BroadcastReports.jsx"));
const InteractiveAPIDocumentation = lazy(() => import("./components/container/APIDocs/InteractiveAPIDocumentation.jsx"));

// Simple routes
const routes = [
  {
    path: "/",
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
    path: "/legacyBroadCastHistory",
    element: <App />,
    children: [
      {
        index: true,
        element: <LegacyBroadCastHistory />,
      },
    ],
  },
  {
    path: "/botcreation",
    element: <App />,
    children: [
      {
        index: true,
        element: <BotBuilderHub />,
      },
    ],
  },
  {
    path: "/botcreation/flow-builder/:botId",
    element: <App />,
    children: [
      {
        index: true,
        element: <WorkingFlowBuilder />,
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
    path: "/app/users",
    element: <App />,
    children: [
      {
        index: true,
        element: <Users />,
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
    path: "/contacts",
    element: <App />,
    children: [
      {
        index: true,
        element: <ModernContacts />,
      },
    ],
  },
  {
    path: "/teams",
    element: <App />,
    children: [
      {
        index: true,
        element: <ModernTeams />,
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
    path: "/flow-reports",
    element: <App />,
    children: [
      {
        index: true,
        element: <FlowReports />,
      },
    ],
  },
  {
    path: "/routing-hub-reports",
    element: <App />,
    children: [
      {
        index: true,
        element: <RoutingHubReports />,
      },
    ],
  },
  {
    path: "/broadcast-reports",
    element: <App />,
    children: [
      {
        index: true,
        element: <BroadcastReports />,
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
        path: "whatsapp",
        element: <WhatsAppWebLayout />,
      },
      {
        path: "whatsapp/contacts",
        element: <WhatsAppContacts />,
      },
      {
        path: "chat-summary",
        element: <ChatSummary />,
      },
      {
        path: "teams",
        element: <ModernTeams />,
      },
      {
        path: "api-docs",
        element: <InteractiveAPIDocumentation />,
      },
    ],
  },
];

const router = createBrowserRouter(routes);

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <Suspense fallback={<LoadingSpinner />}>
      <RouterProvider router={router} />
    </Suspense>
    <Toaster />
  </Provider>
);