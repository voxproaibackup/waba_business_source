import { createAsyncThunk } from '@reduxjs/toolkit';
import { WhatsAppAPI } from '../../services/api/whatsappAPI';

// Message Actions
export const sendTextMessage = createAsyncThunk(
  'messages/sendText',
  async ({ phoneNumber, text }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.messages.sendText(phoneNumber, text);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const sendTemplateMessage = createAsyncThunk(
  'messages/sendTemplate',
  async ({ phoneNumber, templateName, language, parameters }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.messages.sendTemplate(phoneNumber, templateName, language, parameters);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getMessageHistory = createAsyncThunk(
  'messages/getHistory',
  async ({ phoneNumberId, limit, offset }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.messages.getMessages(phoneNumberId, limit, offset);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getMessageStats = createAsyncThunk(
  'messages/getStats',
  async ({ dateFrom, dateTo }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.messages.getMessageStats(dateFrom, dateTo);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Contact Actions
export const fetchContacts = createAsyncThunk(
  'contacts/fetchAll',
  async ({ search, status, limit, offset }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.contacts.getAll(search, status, limit, offset);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const createContact = createAsyncThunk(
  'contacts/create',
  async (contactData, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.contacts.create(contactData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updateContact = createAsyncThunk(
  'contacts/update',
  async ({ contactId, contactData }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.contacts.update(contactId, contactData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteContact = createAsyncThunk(
  'contacts/delete',
  async (contactId, { rejectWithValue }) => {
    try {
      await WhatsAppAPI.contacts.delete(contactId);
      return contactId;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const importContacts = createAsyncThunk(
  'contacts/import',
  async (csvFile, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.contacts.importCSV(csvFile);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Template Actions
export const fetchTemplates = createAsyncThunk(
  'templates/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.templates.getAll();
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const createTemplate = createAsyncThunk(
  'templates/create',
  async (templateData, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.templates.create(templateData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updateTemplate = createAsyncThunk(
  'templates/update',
  async ({ templateId, templateData }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.templates.update(templateId, templateData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteTemplate = createAsyncThunk(
  'templates/delete',
  async (templateId, { rejectWithValue }) => {
    try {
      await WhatsAppAPI.templates.delete(templateId);
      return templateId;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const submitTemplateForApproval = createAsyncThunk(
  'templates/submitForApproval',
  async (templateData, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.templates.submitForApproval(templateData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Broadcast Actions
export const createBroadcast = createAsyncThunk(
  'broadcasts/create',
  async (broadcastData, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.broadcasts.create(broadcastData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchBroadcasts = createAsyncThunk(
  'broadcasts/fetchAll',
  async ({ status, limit, offset }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.broadcasts.getAll(status, limit, offset);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getBroadcastDetails = createAsyncThunk(
  'broadcasts/getDetails',
  async (broadcastId, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.broadcasts.getById(broadcastId);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const cancelBroadcast = createAsyncThunk(
  'broadcasts/cancel',
  async (broadcastId, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.broadcasts.cancel(broadcastId);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getBroadcastStats = createAsyncThunk(
  'broadcasts/getStats',
  async (broadcastId, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.broadcasts.getStats(broadcastId);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Quick Replies Actions
export const fetchQuickReplies = createAsyncThunk(
  'quickReplies/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.quickReplies.getAll();
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const createQuickReply = createAsyncThunk(
  'quickReplies/create',
  async (quickReplyData, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.quickReplies.create(quickReplyData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updateQuickReply = createAsyncThunk(
  'quickReplies/update',
  async ({ quickReplyId, quickReplyData }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.quickReplies.update(quickReplyId, quickReplyData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteQuickReply = createAsyncThunk(
  'quickReplies/delete',
  async (quickReplyId, { rejectWithValue }) => {
    try {
      await WhatsAppAPI.quickReplies.delete(quickReplyId);
      return quickReplyId;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// User Management Actions
export const fetchUsers = createAsyncThunk(
  'users/fetchAll',
  async ({ role, limit, offset }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.users.getAll(role, limit, offset);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const createUser = createAsyncThunk(
  'users/create',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.users.create(userData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updateUser = createAsyncThunk(
  'users/update',
  async ({ userId, userData }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.users.update(userId, userData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteUser = createAsyncThunk(
  'users/delete',
  async (userId, { rejectWithValue }) => {
    try {
      await WhatsAppAPI.users.delete(userId);
      return userId;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Analytics Actions
export const getDashboardStats = createAsyncThunk(
  'analytics/getDashboardStats',
  async ({ dateFrom, dateTo }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.analytics.getDashboardStats(dateFrom, dateTo);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getMessageAnalytics = createAsyncThunk(
  'analytics/getMessageAnalytics',
  async ({ dateFrom, dateTo, groupBy }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.analytics.getMessageAnalytics(dateFrom, dateTo, groupBy);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getContactAnalytics = createAsyncThunk(
  'analytics/getContactAnalytics',
  async ({ dateFrom, dateTo }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.analytics.getContactAnalytics(dateFrom, dateTo);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getTemplatePerformance = createAsyncThunk(
  'analytics/getTemplatePerformance',
  async ({ dateFrom, dateTo }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.analytics.getTemplatePerformance(dateFrom, dateTo);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// System Logs Actions
export const fetchSystemLogs = createAsyncThunk(
  'logs/fetchAll',
  async ({ level, type, limit, offset }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.logs.getAll(level, type, limit, offset);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const clearSystemLogs = createAsyncThunk(
  'logs/clear',
  async (beforeDate, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.logs.clear(beforeDate);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const exportSystemLogs = createAsyncThunk(
  'logs/export',
  async (filters, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.logs.export(filters);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Webhook Actions
export const getWebhookConfig = createAsyncThunk(
  'webhooks/getConfig',
  async (_, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.webhooks.getConfig();
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updateWebhookConfig = createAsyncThunk(
  'webhooks/updateConfig',
  async (configData, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.webhooks.updateConfig(configData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getWebhookEvents = createAsyncThunk(
  'webhooks/getEvents',
  async ({ limit, offset }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.webhooks.getEvents(limit, offset);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Phone Number Actions
export const fetchPhoneNumbers = createAsyncThunk(
  'phoneNumbers/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.phoneNumbers.getAll();
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const registerPhoneNumber = createAsyncThunk(
  'phoneNumbers/register',
  async ({ phoneNumber, verificationCode }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.phoneNumbers.register(phoneNumber, verificationCode);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const verifyPhoneNumber = createAsyncThunk(
  'phoneNumbers/verify',
  async ({ phoneNumberId, verificationCode }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.phoneNumbers.verify(phoneNumberId, verificationCode);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updatePhoneNumberProfile = createAsyncThunk(
  'phoneNumbers/updateProfile',
  async ({ phoneNumberId, profileData }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.phoneNumbers.updateProfile(phoneNumberId, profileData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Authentication Actions
export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.auth.login(email, password);
      
      // Store tokens in localStorage
      if (response.token) {
        localStorage.setItem('token', response.token);
      }
      if (response.tenant_id) {
        localStorage.setItem('tenantId', response.tenant_id);
      }
      
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await WhatsAppAPI.auth.logout();
      
      // Clear tokens from localStorage
      localStorage.removeItem('token');
      localStorage.removeItem('tenantId');
      
      return true;
    } catch (error) {
      // Even if API call fails, clear local storage
      localStorage.removeItem('token');
      localStorage.removeItem('tenantId');
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const refreshUserToken = createAsyncThunk(
  'auth/refreshToken',
  async (refreshToken, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.auth.refreshToken(refreshToken);
      
      // Update token in localStorage
      if (response.token) {
        localStorage.setItem('token', response.token);
      }
      
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const resetUserPassword = createAsyncThunk(
  'auth/resetPassword',
  async (email, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.auth.resetPassword(email);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export default {
  // Messages
  sendTextMessage,
  sendTemplateMessage,
  getMessageHistory,
  getMessageStats,
  
  // Contacts
  fetchContacts,
  createContact,
  updateContact,
  deleteContact,
  importContacts,
  
  // Templates
  fetchTemplates,
  createTemplate,
  updateTemplate,
  deleteTemplate,
  submitTemplateForApproval,
  
  // Broadcasts
  createBroadcast,
  fetchBroadcasts,
  getBroadcastDetails,
  cancelBroadcast,
  getBroadcastStats,
  
  // Quick Replies
  fetchQuickReplies,
  createQuickReply,
  updateQuickReply,
  deleteQuickReply,
  
  // Users
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
  
  // Analytics
  getDashboardStats,
  getMessageAnalytics,
  getContactAnalytics,
  getTemplatePerformance,
  
  // System Logs
  fetchSystemLogs,
  clearSystemLogs,
  exportSystemLogs,
  
  // Webhooks
  getWebhookConfig,
  updateWebhookConfig,
  getWebhookEvents,
  
  // Phone Numbers
  fetchPhoneNumbers,
  registerPhoneNumber,
  verifyPhoneNumber,
  updatePhoneNumberProfile,
  
  // Authentication
  loginUser,
  logoutUser,
  refreshUserToken,
  resetUserPassword,
};