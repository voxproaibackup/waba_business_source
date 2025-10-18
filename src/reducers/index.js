import { combineReducers } from "redux";
import AuthSlice from "../actions/Userauth/signIn";
import errorSlice from "../actions/errorSlice/errorSlice";
import UsersSlice from "../actions/user/user";
import WhatsApp from "../actions/whatsApp/WhatsApp";
import MediaUploading from "../actions/MediaUploading/MediaUploading";
import themeSlice from "../actions/theme/theme";
import BroadCastHistory from "../actions/BroadCastHistory/BroadCastHistory";
import chatSlice from "../actions/whatsApp/chat";
import QuickReplay from "../actions/QuickReplay/QuickReplay";
import Remark from "../actions/Remarks/Remarks";
import Contacts from "../actions/Contacts/Contacts";
import TemplateMediaUploading from "../actions/TemplateMedia/TemplateMedia";
import Excel from "../actions/Excel/Excel";
import menuItemSlice from "../actions/MenuItems/MenuItem";
import UserRolesSlice from "../actions/UserRoles/UserRoles";
import Flows from "../actions/whatsApp/Flows";
import DashboardActions from "../actions/whatsApp/DashboardActions";
import BotActions from "../actions/whatsApp/BotActions";
import EnhancedBotActions from "../actions/whatsApp/EnhancedBotActions";
import AgentActions from "../actions/whatsApp/AgentActions";
import whatsappMessagesSlice from "../actions/whatsApp/MessageActions";
const reducers = combineReducers({
  AuthSlice,
  errorSlice,
  UsersSlice,
  WhatsApp,
  chatSlice,
  MediaUploading,
  themeSlice,
  BroadCastHistory,
  QuickReplay,
  Remark,
  Contacts,
  TemplateMediaUploading,
  Excel,
  menuItemSlice,
  UserRolesSlice,
  Flows,
  DashboardActions,
  BotActions,
  enhancedBots: EnhancedBotActions,
  AgentActions,
  whatsappMessages: whatsappMessagesSlice,
});
export default reducers;
