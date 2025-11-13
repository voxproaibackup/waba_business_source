import { lazy } from "react";

// Lazy load components to reduce initial bundle size
const App = lazy(() => import("./App.jsx"));
const ModernSignIn = lazy(() => import("./components/container/userauth/ModernSignIn.jsx"));
const ModernDashboard = lazy(() => import("./components/container/dashboard/ModernDashboard.jsx"));
const AgentLayout = lazy(() => import("./components/container/AgentDashboard/AgentLayout.jsx"));
const AgentDashboard = lazy(() => import("./components/container/AgentDashboard/AgentDashboard.jsx"));
const AgentLogs = lazy(() => import("./components/container/AgentDashboard/AgentLogs.jsx"));
const Index = lazy(() => import("./components/container/WhatsApp/chatwindow/index.jsx"));
const WhatsAppMobile = lazy(() => import("./components/container/WhatsApp/chatwindow/WhatsAppMobile.jsx"));
const WhatsAppWebLayout = lazy(() => import("./components/container/WhatsApp/WhatsAppWebLayout.jsx"));
const AddUsers = lazy(() => import("./components/container/user/AddUser.jsx"));
const EditUser = lazy(() => import("./components/container/user/EditUser.jsx"));
const WhatsAppTemplateEditor = lazy(() => import("./components/container/Template/list/templateList.jsx"));
const ManageTemplate = lazy(() => import("./components/container/Template/Edit.jsx"));
const BroadCastHistory = lazy(() => import("./components/container/broadCast_History/BroadCastHistory.jsx"));
const CreateBroadCast = lazy(() => import("./components/container/broadCast_History/CreateBroadCast.jsx"));
const ScheduledBroadCast = lazy(() => import("./components/container/broadCast_History/ScheduledBroadCasts.jsx"));
const ModernBotCreate = lazy(() => import("./components/container/botcreation/ModernBotCreate.jsx"));
const BotBuilderHub = lazy(() => import("./components/container/botcreation/BotBuilderHub.jsx"));
const BotList = lazy(() => import("./components/container/botcreation/BotList.jsx"));
const BotAnalyticsDashboard = lazy(() => import("./components/container/botcreation/BotAnalyticsDashboard.jsx"));
const ProfessionalBotDashboard = lazy(() => import("./components/container/botcreation/ProfessionalBotDashboard.jsx"));
const AccountSetting = lazy(() => import("./components/container/accountsetting/AccountSetting.jsx"));
const ContactCreate = lazy(() => import("./components/container/user/Contacts/ContactCreate.jsx"));
const Users = lazy(() => import("./components/container/user/Users/users.jsx"));
const ManageMediaLibrary = lazy(() => import("./components/container/MediaLibrary/ModernMediaLibrary.jsx"));
const ManageTemplateMediaLibrary = lazy(() => import("./components/container/TemplateMedia/LibraryList.jsx"));
const DeletedList = lazy(() => import("./components/container/TemplateMedia/DeletedList.jsx"));
const MediaDeletedList = lazy(() => import("./components/container/MediaLibrary/DeletedList.jsx"));
const ContactsDeletedList = lazy(() => import("./components/container/user/Contacts/DeletedList.jsx"));
const BroadCastDeletedList = lazy(() => import("./components/container/broadCast_History/DeletedList.jsx"));
const MessageDashboard = lazy(() => import("./components/container/messagedashboard/MessageDashboard.jsx"));
const ChatSummary = lazy(() => import("./components/container/chatsummary/ChatSummary.jsx"));
const ChatBot = lazy(() => import("./components/container/chatbot/ChatBot.jsx"));
const Flows = lazy(() => import("./components/container/flows/Flows.jsx"));
const TemplateDeletedList = lazy(() => import("./components/container/Template/list/DeletedList.jsx"));
const MenuManagement = lazy(() => import("./components/container/menumanagement/MenuManagement.jsx"));
const UserList = lazy(() => import("./components/container/user/UserLisr.jsx"));
const FlowIndex = lazy(() => import("./components/container/flows/AddFlows/Index.jsx"));
const WhatsAppChatbotBuilder = lazy(() => import("./components/container/routing/Routing.jsx"));
const RoutingDashboard = lazy(() => import("./components/container/routing/Routing.jsx"));
const IntentsIndex = lazy(() => import("./components/container/Intents/Index.jsx"));
const ChatBotFlow = lazy(() => import("./components/container/ChatFLow/ChatBot.jsx"));
const FlowEditor = lazy(() => import("./components/container/ChatFLow/FLowEdit.jsx"));
const TriggerKeyword = lazy(() => import("./components/container/routing/Components/KeyWordAction/KeyWordMapping.jsx"));
const WhatsAppEmbeddedSignup = lazy(() => import("./components/container/WhatsAppSignUp/WhatsAppSignUp.jsx"));
const QuickReplies = lazy(() => import("./components/container/QuickReplies/QuickReplies.jsx"));
const TemplateMediaLibrary = lazy(() => import("./components/container/TemplateMediaLibrary/TemplateMediaLibrary.jsx"));
const UserRoles = lazy(() => import("./components/container/UserRoles/UserRoles.jsx"));
const ModernTeams = lazy(() => import("./components/container/user/Teams/ModernTeams.jsx"));
const CallLogs = lazy(() => import("./components/container/CallLogs/CallLogs.jsx"));
const LoginDetails = lazy(() => import("./components/container/LoginDetails/LoginDetails.jsx"));
const OTPManagement = lazy(() => import("./components/container/OTPManagement/OTPManagement.jsx"));
const MessageStatus = lazy(() => import("./components/container/MessageStatus/MessageStatus.jsx"));
const WhatsAppContacts = lazy(() => import("./components/container/WhatsAppContacts/WhatsAppContacts.jsx"));
const SystemLogs = lazy(() => import("./components/container/SystemLogs/SystemLogs.jsx"));
const ConfigureAPIs = lazy(() => import("./components/container/configureapis/ConfigureAPIs.jsx"));
const InteractiveAPIDocumentation = lazy(() => import("./components/container/APIDocs/InteractiveAPIDocumentation.jsx"));

const mainRoutes = [
  {
    path: "/",
    element: <ModernSignIn />,
  },
  {
    path: "/app",
    element: <App />,
    children: [
      {
        path: "/app/dashboard",
        element: <ModernDashboard />,
      },
      // Agent Routes with dedicated layout
      {
        path: "/app/agent-dashboard",
        element: <AgentLayout />,
        children: [
          {
            index: true,
            element: <AgentDashboard />,
          },
        ],
      },
      {
        path: "/app/whatsapp",
        element: <WhatsAppWebLayout />,
      },
      {
        path: "/app/whatsapp/contacts",
        element: <AgentLayout />,
        children: [
          {
            index: true,
            element: <WhatsAppContacts />,
          },
        ],
      },
      {
        path: "/app/media-library",
        element: <ManageMediaLibrary />,
      },
      {
        path: "/app/agent-logs",
        element: <AgentLayout />,
        children: [
          {
            index: true,
            element: <AgentLogs />,
          },
        ],
      },
      {
        path: "/app/users/add",
        element: <AddUsers />,
      },
      {
        path: "/app/users/edit/:userId",
        element: <EditUser />,
      },
      {
        path: "/app/templates",
        element: <WhatsAppTemplateEditor />,
      },
      {
        path: "/app/templates/edit/:templateId",
        element: <ManageTemplate />,
      },
      {
        path: "/app/broadcast-history",
        element: <BroadCastHistory />,
      },
      {
        path: "/app/create-broadcast",
        element: <CreateBroadCast />,
      },
      {
        path: "/app/scheduled-broadcasts",
        element: <ScheduledBroadCast />,
      },
      {
        path: "/app/bots",
        element: <BotBuilderHub />,
      },
      {
        path: "/app/botcreate",
        element: <ModernBotCreate />,
      },
      {
        path: "/app/botbuilder",
        element: <BotBuilderHub />,
      },
      {
        path: "/app/botlist",
        element: <BotList />,
      },
      {
        path: "/app/botanalytics",
        element: <BotAnalyticsDashboard />,
      },
      {
        path: "/app/botsettings",
        element: <ProfessionalBotDashboard />,
      },
      {
        path: "/app/account-settings",
        element: <AccountSetting />,
      },
      {
        path: "/app/contacts/create",
        element: <ContactCreate />,
      },
      {
        path: "/app/users",
        element: <Users />,
      },
      {
        path: "/app/template-media-library",
        element: <AgentLayout />,
        children: [
          {
            index: true,
            element: <ManageTemplateMediaLibrary />,
          },
        ],
      },
      {
        path: "/app/template-media/deleted",
        element: <DeletedList />,
      },
      {
        path: "/app/media/deleted",
        element: <MediaDeletedList />,
      },
      {
        path: "/app/contacts/deleted",
        element: <ContactsDeletedList />,
      },
      {
        path: "/app/broadcast/deleted",
        element: <BroadCastDeletedList />,
      },
      {
        path: "/app/message-dashboard",
        element: <MessageDashboard />,
      },
      {
        path: "/app/chat-summary",
        element: <ChatSummary />,
      },
      {
        path: "/app/chatbot",
        element: <ChatBot />,
      },
      {
        path: "/app/flows",
        element: <Flows />,
      },
      {
        path: "/app/templates/deleted",
        element: <TemplateDeletedList />,
      },
      {
        path: "/app/menu-management",
        element: <MenuManagement />,
      },
      {
        path: "/app/user-list",
        element: <UserList />,
      },
      {
        path: "/app/flows/create",
        element: <FlowIndex />,
      },
      {
        path: "/app/chatbot-builder",
        element: <WhatsAppChatbotBuilder />,
      },
      {
        path: "/app/routing",
        element: <RoutingDashboard />,
      },
      {
        path: "/app/intents",
        element: <IntentsIndex />,
      },
      {
        path: "/app/chatbot-flow",
        element: <ChatBotFlow />,
      },
      {
        path: "/app/flow-editor/:flowId",
        element: <FlowEditor />,
      },
      {
        path: "/app/trigger-keywords",
        element: <TriggerKeyword />,
      },
      {
        path: "/app/whatsapp-signup",
        element: <WhatsAppEmbeddedSignup />,
      },
      {
        path: "/app/quick-replies",
        element: <QuickReplies />,
      },
      {
        path: "/app/template-media-library-new",
        element: <TemplateMediaLibrary />,
      },
      {
        path: "/app/user-roles",
        element: <UserRoles />,
      },
      {
        path: "/app/teams",
        element: <ModernTeams />,
      },
      {
        path: "/app/call-logs",
        element: <CallLogs />,
      },
      {
        path: "/app/login-details",
        element: <LoginDetails />,
      },
      {
        path: "/app/otp-management",
        element: <OTPManagement />,
      },
      {
        path: "/app/message-status",
        element: <MessageStatus />,
      },
      {
        path: "/app/system-logs",
        element: <SystemLogs />,
      },
      {
        path: "/app/configure-apis",
        element: <ConfigureAPIs />,
      },
      {
        path: "/app/api-docs",
        element: <InteractiveAPIDocumentation />,
      },
      {
        path: "/app/api-docs-agent",
        element: <InteractiveAPIDocumentation />,
      },
    ],
  },
];

export default mainRoutes;