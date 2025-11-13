import axios from 'axios';

// Base API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://apiconnect.voxprosolutions.com:8095/api/v1';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    const tenantId = localStorage.getItem('tenantId');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    if (tenantId) {
      config.headers['X-Tenant-ID'] = tenantId;
    }
    
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle common errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('token');
      localStorage.removeItem('tenantId');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Enhanced WhatsApp API Service
export const WhatsAppAPI = {
  // Message Management
  messages: {
    // Send a text message
    sendText: async (phoneNumber, text) => {
      const response = await apiClient.post('/messages/send', {
        messaging_product: 'whatsapp',
        to: phoneNumber,
        type: 'text',
        text: { body: text }
      });
      return response.data;
    },

    // Send a template message
    sendTemplate: async (phoneNumber, templateName, language, parameters = []) => {
      const response = await apiClient.post('/communication/whatsapp/agent/send-template', {
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: phoneNumber,
        type: 'template',
        template: {
          name: templateName,
          language: { code: language },
          components: parameters.length > 0 ? [{
            type: 'body',
            parameters: parameters.map(param => ({
              type: 'text',
              text: param
            }))
          }] : []
        }
      });
      return response.data;
    },

    // Send media message (image, video, document, audio)
    sendMedia: async (phoneNumber, mediaType, mediaUrl, caption = '') => {
      const response = await apiClient.post('/messages/send', {
        messaging_product: 'whatsapp',
        to: phoneNumber,
        type: mediaType,
        [mediaType]: {
          link: mediaUrl,
          caption: caption
        }
      });
      return response.data;
    },

    // Get message history
    getMessages: async (phoneNumberId, limit = 50, offset = 0) => {
      const response = await apiClient.get(`/messages`, {
        params: { phone_number_id: phoneNumberId, limit, offset }
      });
      return response.data;
    },

    // Get message status
    getMessageStatus: async (messageId) => {
      const response = await apiClient.get(`/messages/${messageId}/status`);
      return response.data;
    },

    // Get message statistics
    getMessageStats: async (dateFrom, dateTo) => {
      const response = await apiClient.get('/messages/stats', {
        params: { date_from: dateFrom, date_to: dateTo }
      });
      return response.data;
    },

    // Get message assignment statistics
    getAssignmentStats: async () => {
      const response = await apiClient.get('/communication/whatsapp/messages/assignment/stats');
      return response.data;
    }
  },

  // Contact Management
  contacts: {
    // Get all contacts
    getAll: async (search = '', status = 'all', limit = 50, offset = 0) => {
      const response = await apiClient.get('/contacts', {
        params: { search, status, limit, offset }
      });
      return response.data;
    },

    // Create new contact
    create: async (contactData) => {
      const response = await apiClient.post('/contacts', contactData);
      return response.data;
    },

    // Update contact
    update: async (contactId, contactData) => {
      const response = await apiClient.put(`/contacts/${contactId}`, contactData);
      return response.data;
    },

    // Delete contact
    delete: async (contactId) => {
      const response = await apiClient.delete(`/contacts/${contactId}`);
      return response.data;
    },

    // Get contact details
    getById: async (contactId) => {
      const response = await apiClient.get(`/contacts/${contactId}`);
      return response.data;
    },

    // Import contacts from CSV
    importCSV: async (csvFile) => {
      const formData = new FormData();
      formData.append('file', csvFile);
      
      const response = await apiClient.post('/contacts/import', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return response.data;
    },

    // Export contacts to CSV
    exportCSV: async (filters = {}) => {
      const response = await apiClient.get('/contacts/export', {
        params: filters,
        responseType: 'blob'
      });
      return response.data;
    },

    // Get all contact lists
    getContactLists: async () => {
      const response = await apiClient.get('/broadcasts/contact-list');
      return response.data;
    }
  },

  // Template Management
  templates: {
    // Get all templates
    getAll: async () => {
      const response = await apiClient.get('/whatsapp-admin/templates');
      return response.data;
    },

    // Create new template
    create: async (templateData) => {
      const response = await apiClient.post('/whatsapp-admin/templates', templateData);
      return response.data;
    },

    // Update template
    update: async (templateId, templateData) => {
      const response = await apiClient.put(`/whatsapp-admin/templates/${templateId}`, templateData);
      return response.data;
    },

    // Delete template
    delete: async (templateId) => {
      const response = await apiClient.delete(`/whatsapp-admin/templates/${templateId}`);
      return response.data;
    },

    // Submit template for approval
    submitForApproval: async (templateData) => {
      const response = await apiClient.post('/whatsapp-admin/templates/submit', templateData);
      return response.data;
    },

    // Get template status
    getStatus: async (templateId) => {
      const response = await apiClient.get(`/whatsapp-admin/templates/${templateId}/status`);
      return response.data;
    },

    // Get template metrics
    getMetrics: async () => {
      const response = await apiClient.get('/whatsapp-admin/templates/metrics');
      return response.data;
    },

    // Get template categories
    getCategories: async () => {
      const response = await apiClient.get('/whatsapp-admin/templates/categories');
      return response.data;
    },

    // Get template analytics
    getAnalytics: async (params = {}) => {
      const response = await apiClient.get('/whatsapp-admin/templates/analytics', { params });
      return response.data;
    },

    // FIXED: Export templates
    exportTemplates: async (params = {}) => {
      const response = await apiClient.get('/whatsapp-admin/templates/export', {
        params,
        responseType: params.format === 'csv' ? 'blob' : 'json'
      });
      return response.data;
    },

    // FIXED: Import templates from file
    importTemplates: async (file) => {
      const formData = new FormData();
      formData.append('file', file);
      const response = await apiClient.post('/whatsapp-admin/templates/import', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    },

    // FIXED: Toggle favorite status for a template
    toggleFavorite: async (templateId) => {
      const response = await apiClient.post(`/whatsapp-admin/templates/${templateId}/favorite`);
      return response.data;
    },

    // Template library
    library: {
      getCategories: async () => {
        const response = await apiClient.get('/template-library/categories');
        return response.data;
      },
      getTemplates: async (params = {}) => {
        const response = await apiClient.get('/template-library/templates', { params });
        return response.data;
      },
      // FIXED: Add import function for importing library templates
      import: async (importData) => {
        const response = await apiClient.post('/templates', {
          name: importData.customize_name || importData.name,
          category: importData.category || 'MARKETING',
          language: importData.language || 'en',
          body_text: importData.customize_content || importData.body_text,
          header_text: importData.header_text,
          footer_text: importData.footer_text,
          buttons: importData.buttons,
          library_template_id: importData.library_template_id
        });
        return response.data;
      }
    }
  },

  // Phone Number Management
  phoneNumbers: {
    // Get all phone numbers
    getAll: async () => {
      const response = await apiClient.get('/communication/whatsapp/phone-numbers');
      return response.data;
    },

    // Register new phone number
    register: async (phoneNumber, verificationCode) => {
      const response = await apiClient.post('/phone-numbers/register', {
        phone_number: phoneNumber,
        verification_code: verificationCode
      });
      return response.data;
    },

    // Verify phone number
    verify: async (phoneNumberId, verificationCode) => {
      const response = await apiClient.post(`/phone-numbers/${phoneNumberId}/verify`, {
        verification_code: verificationCode
      });
      return response.data;
    },

    // Get phone number profile
    getProfile: async (phoneNumberId) => {
      const response = await apiClient.get(`/phone-numbers/${phoneNumberId}/profile`);
      return response.data;
    },

    // Update phone number profile
    updateProfile: async (phoneNumberId, profileData) => {
      const response = await apiClient.put(`/phone-numbers/${phoneNumberId}/profile`, profileData);
      return response.data;
    }
  },

  // Media Library Management
  media: {
    // Get all media
    getAll: async (type = 'all', category = 'all', tags = '', search = '', limit = 20, offset = 0) => {
      const response = await apiClient.get('/communication/whatsapp/media-library', {
        params: {
          type,
          category,
          tags,
          search,
          limit,
          offset
        }
      });
      return response.data;
    },

    // Upload media
    upload: async (file, options = {}) => {
      const formData = new FormData();
      formData.append('file', file);

      // FIXED: Use /media/upload endpoint for file uploads (not media-library which expects JSON/URL)
      if (options.category) formData.append('category', options.category);
      if (options.description) formData.append('description', options.description);
      if (options.alt_text) formData.append('alt_text', options.alt_text);

      // FIXED: Backend expects tags as comma-separated string, not JSON
      if (options.tags && options.tags.length > 0) {
        const tagsString = Array.isArray(options.tags) ? options.tags.join(',') : options.tags;
        formData.append('tags', tagsString);
      }

      // Upload to Meta WhatsApp (default true)
      formData.append('upload_to_meta', options.upload_to_meta !== false ? 'true' : 'false');

      const response = await apiClient.post('/media/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    },

    // Delete media
    delete: async (mediaId) => {
      const response = await apiClient.delete(`/communication/whatsapp/media-library/${mediaId}`);
      return response.data;
    },

    // Get media file URL
    getFileUrl: async (mediaId) => {
      const response = await apiClient.get(`/media/file/${mediaId}`);
      return response.data;
    },

    // Get media statistics
    getStats: async () => {
      const response = await apiClient.get('/media/stats');
      return response.data;
    }
  },

  // Template Media Library (separate from media library - for template creation)
  templateMedia: {
    // Get all template media
    getAll: async (params = {}) => {
      const response = await apiClient.get('/communication/whatsapp/template-media', {
        params: {
          page: params.page || 1,
          per_page: params.perPage || 10,
          type: params.type || 'all',
          category: params.category || 'all',
          tag: params.tag,
          search: params.search,
          date_from: params.dateFrom,
          date_to: params.dateTo,
        },
      });
      return response.data;
    },

    // Upload template media
    upload: async (formData) => {
      // FIXED: Correct endpoint path - added /upload
      const response = await apiClient.post('/communication/whatsapp/template-media/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    },

    // Delete template media
    delete: async (mediaId) => {
      const response = await apiClient.delete(`/communication/whatsapp/template-media/${mediaId}`);
      return response.data;
    },
  },

  // Broadcast Management
  broadcasts: {
    // Create new broadcast
    create: async (broadcastData) => {
      const response = await apiClient.post('/broadcasts', broadcastData);
      return response.data;
    },

    // Get all broadcasts
    getAll: async (status = 'all', limit = 50, offset = 0) => {
      const response = await apiClient.get('/broadcasts', {
        params: { status, limit, offset }
      });
      return response.data;
    },

    // Get broadcast details
    getById: async (broadcastId) => {
      const response = await apiClient.get(`/broadcasts/${broadcastId}`);
      return response.data;
    },

    // Cancel broadcast
    cancel: async (broadcastId) => {
      const response = await apiClient.post(`/broadcasts/${broadcastId}/cancel`);
      return response.data;
    },

    // Get broadcast statistics
    getStats: async (broadcastId) => {
      const response = await apiClient.get(`/broadcasts/${broadcastId}/stats`);
      return response.data;
    }
  },

  // Quick Replies Management
  quickReplies: {
    // Get all quick replies
    getAll: async () => {
      const response = await apiClient.get('/quick-replies');
      return response.data;
    },

    // Create new quick reply
    create: async (quickReplyData) => {
      const response = await apiClient.post('/quick-replies', quickReplyData);
      return response.data;
    },

    // Update quick reply
    update: async (quickReplyId, quickReplyData) => {
      const response = await apiClient.put(`/quick-replies/${quickReplyId}`, quickReplyData);
      return response.data;
    },

    // Delete quick reply
    delete: async (quickReplyId) => {
      const response = await apiClient.delete(`/quick-replies/${quickReplyId}`);
      return response.data;
    }
  },

  // User Management
  users: {
    // Get all users
    getAll: async (role = 'all', limit = 50, offset = 0) => {
      const response = await apiClient.get('/users', {
        params: { role, limit, offset }
      });
      return response.data;
    },

    // Create new user
    create: async (userData) => {
      const response = await apiClient.post('/users', userData);
      return response.data;
    },

    // Update user
    update: async (userId, userData) => {
      const response = await apiClient.put(`/users/${userId}`, userData);
      return response.data;
    },

    // Delete user
    delete: async (userId) => {
      const response = await apiClient.delete(`/users/${userId}`);
      return response.data;
    },

    // Get user profile
    getProfile: async () => {
      const response = await apiClient.get('/users/profile');
      return response.data;
    },

    // Update user profile
    updateProfile: async (profileData) => {
      const response = await apiClient.put('/users/profile', profileData);
      return response.data;
    }
  },

  // Analytics and Reporting
  analytics: {
    // Get dashboard statistics
    getDashboardStats: async (dateFrom, dateTo) => {
      const response = await apiClient.get('/analytics/dashboard', {
        params: { date_from: dateFrom, date_to: dateTo }
      });
      return response.data;
    },

    // Get message analytics
    getMessageAnalytics: async (dateFrom, dateTo, groupBy = 'day') => {
      const response = await apiClient.get('/analytics/messages', {
        params: { date_from: dateFrom, date_to: dateTo, group_by: groupBy }
      });
      return response.data;
    },

    // Get contact analytics
    getContactAnalytics: async (dateFrom, dateTo) => {
      const response = await apiClient.get('/analytics/contacts', {
        params: { date_from: dateFrom, date_to: dateTo }
      });
      return response.data;
    },

    // Get template performance
    getTemplatePerformance: async (dateFrom, dateTo) => {
      const response = await apiClient.get('/analytics/templates', {
        params: { date_from: dateFrom, date_to: dateTo }
      });
      return response.data;
    }
  },

  // Tenant Meta & Billing Information
  tenantMeta: {
    // Get tenant dashboard overview
    getDashboard: async () => {
      const response = await apiClient.get('/tenant/meta/dashboard');
      return response.data;
    },

    // Get consumption logs
    getConsumptionLogs: async (params = {}) => {
      const response = await apiClient.get('/tenant/meta/consumption-logs', {
        params: {
          period: params.period || 'today',
          service_type: params.service_type,
          ...params
        }
      });
      return response.data;
    },

    // Get credit history
    getCreditHistory: async (params = {}) => {
      const response = await apiClient.get('/tenant/meta/credit-history', {
        params
      });
      return response.data;
    },

    // Sync phone numbers from Meta API
    syncPhoneNumbers: async () => {
      const response = await apiClient.get('/tenant/meta/sync-phone-numbers');
      return response.data;
    },

    // Get tenant billing details
    getBillingDetails: async () => {
      const response = await apiClient.get('/management/tenants/billing');
      return response.data;
    },

    // Get tenant usage statistics
    getUsageStats: async (dateFrom, dateTo) => {
      const response = await apiClient.get('/management/tenants/usage-stats', {
        params: { date_from: dateFrom, date_to: dateTo }
      });
      return response.data;
    }
  },

  // Webhook Management
  webhooks: {
    // Get webhook configuration
    getConfig: async () => {
      const response = await apiClient.get('/webhooks/config');
      return response.data;
    },

    // Update webhook configuration
    updateConfig: async (configData) => {
      const response = await apiClient.put('/webhooks/config', configData);
      return response.data;
    },

    // Get webhook events
    getEvents: async (limit = 50, offset = 0) => {
      const response = await apiClient.get('/webhooks/events', {
        params: { limit, offset }
      });
      return response.data;
    },

    // Verify webhook
    verify: async (challenge) => {
      const response = await apiClient.get('/webhooks/verify', {
        params: { 'hub.challenge': challenge }
      });
      return response.data;
    }
  },

  // WhatsApp Flows Management
  flows: {
    // Get all flows
    getAll: async (params = {}) => {
      const response = await apiClient.get('/whatsapp-admin/flows', {
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          status: params.status || 'all',
          ...params
        }
      });
      return response.data;
    },

    // Create new flow
    create: async (flowData) => {
      const response = await apiClient.post('/whatsapp-admin/flows', flowData);
      return response.data;
    },

    // Get flow by ID
    getById: async (flowId) => {
      const response = await apiClient.get(`/whatsapp-admin/flows/${flowId}`);
      return response.data;
    },

    // Update flow
    update: async (flowId, flowData) => {
      const response = await apiClient.put(`/whatsapp-admin/flows/${flowId}`, flowData);
      return response.data;
    },

    // Delete flow
    delete: async (flowId) => {
      const response = await apiClient.delete(`/whatsapp-admin/flows/${flowId}`);
      return response.data;
    },

    // Publish flow
    publish: async (flowId, flowData = {}) => {
      const response = await apiClient.post(`/whatsapp-admin/flows/${flowId}/publish`, flowData);
      return response.data;
    },

    // Get flow analytics
    getAnalytics: async (flowId, dateRange = {}) => {
      const response = await apiClient.get(`/whatsapp-admin/flows/${flowId}/analytics`, {
        params: {
          date_from: dateRange?.from,
          date_to: dateRange?.to
        }
      });
      return response.data;
    },

    // Get flow categories
    getCategories: async () => {
      const response = await apiClient.get('/whatsapp-admin/flows/categories');
      return response.data;
    },

    // Test flow
    test: async (flowId, testData) => {
      const response = await apiClient.post(`/whatsapp-admin/flows/${flowId}/test`, testData);
      return response.data;
    }
  },

  // Bot Management
  bots: {
    // Get all bots
    getAll: async (params = {}) => {
      const response = await apiClient.get('/whatsAppBot/', {
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          status: params.status || 'active',
          ...params
        }
      });
      return response.data;
    },

    // Create new bot
    create: async (botData) => {
      const response = await apiClient.post('/whatsAppBot/', botData);
      return response.data;
    },

    // Get bot by ID
    getById: async (botId) => {
      const response = await apiClient.get(`/whatsAppBot/${botId}`);
      return response.data;
    },

    // Update bot
    update: async (botId, botData) => {
      const response = await apiClient.put(`/whatsAppBot/${botId}`, botData);
      return response.data;
    },

    // Delete bot
    delete: async (botId) => {
      const response = await apiClient.delete(`/whatsAppBot/${botId}`);
      return response.data;
    },

    // Duplicate bot
    duplicate: async (botId) => {
      const response = await apiClient.post(`/whatsAppBot/${botId}/duplicate`);
      return response.data;
    },

    // Test bot
    test: async (botId, testData) => {
      const response = await apiClient.post(`/whatsAppBot/${botId}/test`, {
        test_phone: testData.phone,
        test_message: testData.message || 'Test message'
      });
      return response.data;
    },

    // Deploy bot
    deploy: async (botId) => {
      const response = await apiClient.post(`/whatsAppBot/${botId}/deploy`);
      return response.data;
    },

    // Pause bot
    pause: async (botId) => {
      const response = await apiClient.post(`/whatsAppBot/${botId}/pause`);
      return response.data;
    },

    // Activate bot
    activate: async (botId) => {
      const response = await apiClient.post(`/whatsAppBot/${botId}/activate`);
      return response.data;
    },

    // Get bot analytics
    getAnalytics: async (botId, dateRange = {}) => {
      const response = await apiClient.get(`/whatsAppBot/${botId}/analytics`, {
        params: {
          date_from: dateRange.from,
          date_to: dateRange.to
        }
      });
      return response.data;
    },

    // Get bot conversations
    getConversations: async (botId, params = {}) => {
      const response = await apiClient.get('/whatsAppBot/conversations', {
        params: {
          bot_id: botId,
          page: params.page || 1,
          limit: params.limit || 20,
          ...params
        }
      });
      return response.data;
    },

    // Get recent activities
    getRecentActivities: async (params = {}) => {
      const response = await apiClient.get('/whatsAppBot/recent-activities', {
        params
      });
      return response.data;
    }
  },

  // System Logs
  logs: {
    // Get system logs
    getAll: async (level = 'all', type = 'all', limit = 50, offset = 0) => {
      const response = await apiClient.get('/logs', {
        params: { level, type, limit, offset }
      });
      return response.data;
    },

    // Clear logs
    clear: async (beforeDate) => {
      const response = await apiClient.delete('/logs', {
        params: { before_date: beforeDate }
      });
      return response.data;
    },

    // Export logs
    export: async (filters = {}) => {
      const response = await apiClient.get('/logs/export', {
        params: filters,
        responseType: 'blob'
      });
      return response.data;
    }
  },

  // Authentication
  auth: {
    // Login
    login: async (email, password) => {
      const response = await apiClient.post('/auth/login', {
        email,
        password
      });
      return response.data;
    },

    // Logout
    logout: async () => {
      const response = await apiClient.post('/auth/logout');
      return response.data;
    },

    // Refresh token
    refreshToken: async (refreshToken) => {
      const response = await apiClient.post('/auth/refresh', {
        refresh_token: refreshToken
      });
      return response.data;
    },

    // Reset password
    resetPassword: async (email) => {
      const response = await apiClient.post('/auth/reset-password', {
        email
      });
      return response.data;
    }
  },

  // Chatbot & AI Management
  chatbot: {
    // Create chatbot configuration
    create: async (chatbotData) => {
      const response = await apiClient.post('/chatbot/create', chatbotData);
      return response.data;
    },

    // Get chatbot configurations
    getAll: async (params = {}) => {
      const response = await apiClient.get('/chatbot/list', {
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          ...params
        }
      });
      return response.data;
    },

    // Update chatbot
    update: async (chatbotId, chatbotData) => {
      const response = await apiClient.put('/chatbot/update', {
        id: chatbotId,
        ...chatbotData
      });
      return response.data;
    },

    // Train chatbot with data
    train: async (chatbotId, trainingData) => {
      const response = await apiClient.post('/chatbot/train', {
        chatbot_id: chatbotId,
        training_data: trainingData
      });
      return response.data;
    },

    // Get chatbot responses
    getResponses: async (chatbotId, query) => {
      const response = await apiClient.post('/chatbot/query', {
        chatbot_id: chatbotId,
        query: query
      });
      return response.data;
    },

    // Delete chatbot
    delete: async (chatbotId) => {
      const response = await apiClient.delete('/chatbot/delete', {
        data: { id: chatbotId }
      });
      return response.data;
    }
  },

  // Automation Rules
  automation: {
    // Get automation stats
    getStats: async () => {
      // FIXED: Correct endpoint path
      const response = await apiClient.get('/communication/whatsapp/automation/stats');
      return response.data;
    },

    // Get all automation rules
    getRules: async (params = {}) => {
      // FIXED: Correct endpoint path
      const response = await apiClient.get('/communication/whatsapp/automation/rules', {
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          status: params.status || 'active',
          ...params
        }
      });
      return response.data;
    },

    // Get automation rule by ID
    getRule: async (ruleId) => {
      // FIXED: Correct endpoint path
      const response = await apiClient.get(`/communication/whatsapp/automation/rules/${ruleId}`);
      return response.data;
    },

    // Create automation rule
    createRule: async (ruleData) => {
      // FIXED: Correct endpoint path
      const response = await apiClient.post('/communication/whatsapp/automation/rules', ruleData);
      return response.data;
    },

    // Update automation rule
    updateRule: async (ruleId, ruleData) => {
      // FIXED: Correct endpoint path
      const response = await apiClient.put(`/communication/whatsapp/automation/rules/${ruleId}`, ruleData);
      return response.data;
    },

    // Delete automation rule
    deleteRule: async (ruleId) => {
      // FIXED: Correct endpoint path
      const response = await apiClient.delete(`/communication/whatsapp/automation/rules/${ruleId}`);
      return response.data;
    },

    // Get execution logs
    getLogs: async (params = {}) => {
      // FIXED: Correct endpoint path
      const response = await apiClient.get('/communication/whatsapp/automation/logs', {
        params
      });
      return response.data;
    },

    // Legacy method aliases for backward compatibility
    create: async (ruleData) => {
      const response = await apiClient.post('/automation/rules', ruleData);
      return response.data;
    },

    getAll: async (params = {}) => {
      const response = await apiClient.get('/automation/rules', {
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          status: params.status || 'active',
          ...params
        }
      });
      return response.data;
    },

    update: async (ruleId, ruleData) => {
      const response = await apiClient.put(`/automation/rules/${ruleId}`, ruleData);
      return response.data;
    },

    delete: async (ruleId) => {
      const response = await apiClient.delete(`/automation/rules/${ruleId}`);
      return response.data;
    }
  },

  // Keyword Management
  keywords: {
    // Create keyword mapping
    create: async (keywordData) => {
      const response = await apiClient.post('/keywords/create', keywordData);
      return response.data;
    },

    // Get all keywords
    getAll: async (params = {}) => {
      const response = await apiClient.get('/keywords/list', {
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          ...params
        }
      });
      return response.data;
    },

    // Update keyword
    update: async (keywordId, keywordData) => {
      const response = await apiClient.put('/keywords/update', {
        id: keywordId,
        ...keywordData
      });
      return response.data;
    },

    // Delete keyword
    delete: async (keywordId) => {
      const response = await apiClient.delete('/keywords/delete', {
        data: { id: keywordId }
      });
      return response.data;
    },

    // Bulk import keywords
    import: async (csvFile) => {
      const formData = new FormData();
      formData.append('file', csvFile);
      
      const response = await apiClient.post('/keywords/import', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return response.data;
    }
  },

  // OTP Management
  otp: {
    // Get all OTP records (history)
    getAll: async (params = {}) => {
      const response = await apiClient.get('/communication/otp/history', {
        params: {
          limit: params.limit,
          offset: params.offset,
          status: params.status,
          type: params.type
        }
      });
      return response.data;
    },

    // Send OTP
    send: async (phoneNumber, email, otpType = 'login') => {
      const response = await apiClient.post('/communication/otp/send', {
        phone_number: phoneNumber,
        email: email,
        otp_type: otpType
      });
      return response.data;
    },

    // Verify OTP
    verify: async (otpCode, phoneNumber, email) => {
      const response = await apiClient.post('/communication/otp/verify', {
        otp_code: otpCode,
        phone_number: phoneNumber,
        email: email
      });
      return response.data;
    },

    // Get OTP statistics
    getStats: async (dateFrom, dateTo) => {
      const response = await apiClient.get('/communication/otp/stats', {
        params: {
          date_from: dateFrom,
          date_to: dateTo
        }
      });
      return response.data;
    }
  }
};

// Additional utility functions
export const APIUtils = {
  // Format phone number for API
  formatPhoneNumber: (phone) => {
    // Remove all non-digit characters
    const cleaned = phone.replace(/\D/g, '');
    
    // Add country code if missing (assuming +1 for US/Canada)
    if (cleaned.length === 10) {
      return `1${cleaned}`;
    }
    
    return cleaned;
  },

  // Validate template parameters
  validateTemplateParams: (templateName, parameters) => {
    if (!templateName || typeof templateName !== 'string') {
      throw new Error('Template name is required and must be a string');
    }
    
    if (parameters && !Array.isArray(parameters)) {
      throw new Error('Template parameters must be an array');
    }
    
    return true;
  },

  // Generate unique message ID
  generateMessageId: () => {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  },

  // Parse webhook payload
  parseWebhookPayload: (payload) => {
    try {
      const parsed = typeof payload === 'string' ? JSON.parse(payload) : payload;
      return {
        type: parsed.object,
        entry: parsed.entry || [],
        isValid: parsed.object === 'whatsapp_business_account'
      };
    } catch (error) {
      return {
        type: null,
        entry: [],
        isValid: false,
        error: error.message
      };
    }
  },

  // Format error response
  formatError: (error) => {
    if (error.response) {
      return {
        status: error.response.status,
        message: error.response.data?.message || error.response.statusText,
        code: error.response.data?.code,
        details: error.response.data?.details || null
      };
    }
    
    if (error.request) {
      return {
        status: 0,
        message: 'Network error - no response received',
        code: 'NETWORK_ERROR',
        details: null
      };
    }
    
    return {
      status: 0,
      message: error.message || 'Unknown error occurred',
      code: 'UNKNOWN_ERROR',
      details: null
    };
  }
};

// Export API client for custom requests
export { apiClient };

export default WhatsAppAPI;