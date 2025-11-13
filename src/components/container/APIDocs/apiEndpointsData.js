/**
 * WhatsApp Admin API Endpoints Data
 * Complete list of 130 endpoints from /api/v1/whatsapp-admin
 */

export const apiEndpointsData = {
  // ============================================
  // CONFIGURATION & SETUP (8 endpoints)
  // ============================================
  'config-index': {
    id: 'config-index',
    title: 'Get WhatsApp Configuration',
    method: 'GET',
    path: '/whatsapp-admin/config',
    category: 'Configuration',
    description: 'Retrieve WhatsApp Business API configuration settings',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  'business-profile-get': {
    id: 'business-profile-get',
    title: 'Get Business Profile',
    method: 'GET',
    path: '/whatsapp-admin/business-profile',
    category: 'Configuration',
    description: 'Get WhatsApp Business Profile information',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  'business-profile-update': {
    id: 'business-profile-update',
    title: 'Update Business Profile',
    method: 'PUT',
    path: '/whatsapp-admin/business-profile',
    category: 'Configuration',
    description: 'Update WhatsApp Business Profile details',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'about', type: 'body', required: false, description: 'Business description' },
      { name: 'address', type: 'body', required: false, description: 'Business address' },
      { name: 'description', type: 'body', required: false, description: 'Detailed description' },
      { name: 'email', type: 'body', required: false, description: 'Business email' },
      { name: 'websites', type: 'body', required: false, description: 'Business websites array' }
    ]
  },

  'dashboard-get': {
    id: 'dashboard-get',
    title: 'Get Dashboard Data',
    method: 'GET',
    path: '/whatsapp-admin/dashboard/{id}',
    category: 'Configuration',
    description: 'Get dashboard statistics and metrics',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Dashboard ID' }
    ]
  },

  'api-config-get': {
    id: 'api-config-get',
    title: 'Get API Configuration',
    method: 'GET',
    path: '/whatsapp-admin/api-config/{id}',
    category: 'Configuration',
    description: 'Retrieve API configuration for tenant',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Config ID' }
    ]
  },

  'api-config-save': {
    id: 'api-config-save',
    title: 'Save API Configuration',
    method: 'POST',
    path: '/whatsapp-admin/api-config/{id}',
    category: 'Configuration',
    description: 'Save or update API configuration',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Config ID' }
    ]
  },

  'test-connection': {
    id: 'test-connection',
    title: 'Test API Connection',
    method: 'POST',
    path: '/whatsapp-admin/test-connection/{id}',
    category: 'Configuration',
    description: 'Test WhatsApp API connection',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Connection ID' }
    ]
  },

  'test-send-billing': {
    id: 'test-send-billing',
    title: 'Test Send with Billing',
    method: 'POST',
    path: '/whatsapp-admin/test-send-with-billing',
    category: 'Configuration',
    description: 'Test message sending with billing calculation',
    pricing: '💰 Charged (test billing)',
    auth: 'required',
    parameters: []
  },

  // ============================================
  // MESSAGES (12 endpoints)
  // ============================================
  'messages-send': {
    id: 'messages-send',
    title: 'Send Text Message',
    method: 'POST',
    path: '/whatsapp-admin/messages/send',
    category: 'Messages',
    description: 'Send a text message to WhatsApp number',
    pricing: '💰 Free within 24h window',
    auth: 'required',
    parameters: [
      { name: 'to', type: 'body', required: true, description: 'Recipient phone number' },
      { name: 'text', type: 'body', required: true, description: 'Message text' }
    ]
  },

  'messages-send-text': {
    id: 'messages-send-text',
    title: 'Send Text Message (Alt)',
    method: 'POST',
    path: '/whatsapp-admin/messages/send-text',
    category: 'Messages',
    description: 'Alternative endpoint to send text message',
    pricing: '💰 Free within 24h window',
    auth: 'required',
    parameters: [
      { name: 'to', type: 'body', required: true, description: 'Recipient phone number' },
      { name: 'message', type: 'body', required: true, description: 'Message text' }
    ]
  },

  'messages-send-document': {
    id: 'messages-send-document',
    title: 'Send Document',
    method: 'POST',
    path: '/whatsapp-admin/messages/send-document',
    category: 'Messages',
    description: 'Send document file via WhatsApp',
    pricing: '💰 Free within 24h window',
    auth: 'required',
    parameters: [
      { name: 'to', type: 'body', required: true, description: 'Recipient phone number' },
      { name: 'document_url', type: 'body', required: true, description: 'Document URL or media ID' },
      { name: 'caption', type: 'body', required: false, description: 'Document caption' },
      { name: 'filename', type: 'body', required: false, description: 'File name' }
    ]
  },

  'messages-send-image': {
    id: 'messages-send-image',
    title: 'Send Image',
    method: 'POST',
    path: '/whatsapp-admin/messages/send-image',
    category: 'Messages',
    description: 'Send image via WhatsApp',
    pricing: '💰 Free within 24h window',
    auth: 'required',
    parameters: [
      { name: 'to', type: 'body', required: true, description: 'Recipient phone number' },
      { name: 'image_url', type: 'body', required: true, description: 'Image URL or media ID' },
      { name: 'caption', type: 'body', required: false, description: 'Image caption' }
    ]
  },

  'messages-send-sticker': {
    id: 'messages-send-sticker',
    title: 'Send Sticker',
    method: 'POST',
    path: '/whatsapp-admin/messages/send-sticker',
    category: 'Messages',
    description: 'Send sticker via WhatsApp',
    pricing: '💰 Free within 24h window',
    auth: 'required',
    parameters: [
      { name: 'to', type: 'body', required: true, description: 'Recipient phone number' },
      { name: 'sticker_id', type: 'body', required: true, description: 'Sticker media ID' }
    ]
  },

  'messages-send-template': {
    id: 'messages-send-template',
    title: 'Send Template Message',
    method: 'POST',
    path: '/whatsapp-admin/messages/send-template',
    category: 'Messages',
    description: 'Send approved template message',
    pricing: '💰 Charged ($0.005 - $0.0175)',
    auth: 'required',
    parameters: [
      { name: 'to', type: 'body', required: true, description: 'Recipient phone number' },
      { name: 'template_name', type: 'body', required: true, description: 'Template name' },
      { name: 'language', type: 'body', required: true, description: 'Language code (e.g., en)' },
      { name: 'parameters', type: 'body', required: false, description: 'Template parameters array' }
    ]
  },

  'messages-send-flow': {
    id: 'messages-send-flow',
    title: 'Send Flow Message',
    method: 'POST',
    path: '/whatsapp-admin/messages/send-flow',
    category: 'Messages',
    description: 'Send WhatsApp Flow interactive message',
    pricing: '💰 Free within 24h window',
    auth: 'required',
    parameters: [
      { name: 'to', type: 'body', required: true, description: 'Recipient phone number' },
      { name: 'flow_id', type: 'body', required: true, description: 'Flow ID' },
      { name: 'flow_token', type: 'body', required: true, description: 'Flow token' }
    ]
  },

  'messages-get': {
    id: 'messages-get',
    title: 'Get Assigned Messages',
    method: 'GET',
    path: '/whatsapp-admin/messages',
    category: 'Messages',
    description: 'Retrieve messages assigned to agent',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'limit', type: 'query', required: false, description: 'Number of results (default: 50)' },
      { name: 'offset', type: 'query', required: false, description: 'Pagination offset' },
      { name: 'status', type: 'query', required: false, description: 'Message status filter' }
    ]
  },

  'messages-conversation': {
    id: 'messages-conversation',
    title: 'Get Conversation',
    method: 'GET',
    path: '/whatsapp-admin/messages/conversation/{phone}',
    category: 'Messages',
    description: 'Get conversation history with a contact',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'phone', type: 'path', required: true, description: 'Contact phone number' },
      { name: 'limit', type: 'query', required: false, description: 'Number of messages' }
    ]
  },

  'messages-stats': {
    id: 'messages-stats',
    title: 'Get Message Statistics',
    method: 'GET',
    path: '/whatsapp-admin/messages/stats',
    category: 'Messages',
    description: 'Get message statistics and metrics',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'date_from', type: 'query', required: false, description: 'Start date' },
      { name: 'date_to', type: 'query', required: false, description: 'End date' }
    ]
  },

  'messages-mark-read': {
    id: 'messages-mark-read',
    title: 'Mark as Read',
    method: 'POST',
    path: '/whatsapp-admin/messages/mark-read',
    category: 'Messages',
    description: 'Mark message as read',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'message_id', type: 'body', required: true, description: 'Message ID to mark as read' }
    ]
  },

  'messages-assignment-stats': {
    id: 'messages-assignment-stats',
    title: 'Get Assignment Stats',
    method: 'GET',
    path: '/whatsapp-admin/messages/assignment/stats',
    category: 'Messages',
    description: 'Get message assignment statistics',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  // ============================================
  // TEMPLATES (13 endpoints)
  // ============================================
  'templates-list': {
    id: 'templates-list',
    title: 'List All Templates',
    method: 'GET',
    path: '/whatsapp-admin/templates',
    category: 'Templates',
    description: 'Retrieve all WhatsApp message templates',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'status', type: 'query', required: false, description: 'Filter by status (APPROVED, PENDING, REJECTED)' },
      { name: 'category', type: 'query', required: false, description: 'Filter by category (MARKETING, UTILITY)' },
      { name: 'limit', type: 'query', required: false, description: 'Number of results (default: 50)' }
    ]
  },

  'templates-categories': {
    id: 'templates-categories',
    title: 'Get Template Categories',
    method: 'GET',
    path: '/whatsapp-admin/templates/categories',
    category: 'Templates',
    description: 'Get all available template categories',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  'templates-create': {
    id: 'templates-create',
    title: 'Create Template',
    method: 'POST',
    path: '/whatsapp-admin/templates',
    category: 'Templates',
    description: 'Create new message template',
    pricing: '💰 Free (submission)',
    auth: 'required',
    parameters: [
      { name: 'name', type: 'body', required: true, description: 'Template name (lowercase, no spaces)' },
      { name: 'category', type: 'body', required: true, description: 'MARKETING, UTILITY, or AUTHENTICATION' },
      { name: 'language', type: 'body', required: true, description: 'Language code (e.g., en)' },
      { name: 'body_text', type: 'body', required: true, description: 'Template body text' },
      { name: 'header_text', type: 'body', required: false, description: 'Optional header' },
      { name: 'footer_text', type: 'body', required: false, description: 'Optional footer' }
    ]
  },

  'templates-show': {
    id: 'templates-show',
    title: 'Get Template Details',
    method: 'GET',
    path: '/whatsapp-admin/templates/{id}',
    category: 'Templates',
    description: 'Get detailed information about a template',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Template ID' }
    ]
  },

  'templates-update': {
    id: 'templates-update',
    title: 'Update Template',
    method: 'PUT',
    path: '/whatsapp-admin/templates/{id}',
    category: 'Templates',
    description: 'Update existing template',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Template ID' }
    ]
  },

  'templates-delete': {
    id: 'templates-delete',
    title: 'Delete Template',
    method: 'DELETE',
    path: '/whatsapp-admin/templates/{id}',
    category: 'Templates',
    description: 'Delete a template',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Template ID' }
    ]
  },

  'templates-submit': {
    id: 'templates-submit',
    title: 'Submit for Approval',
    method: 'POST',
    path: '/whatsapp-admin/templates/{id}/submit',
    category: 'Templates',
    description: 'Submit template to Meta for approval',
    pricing: '💰 Free (submission)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Template ID' }
    ]
  },

  'templates-favorite': {
    id: 'templates-favorite',
    title: 'Toggle Favorite',
    method: 'POST',
    path: '/whatsapp-admin/templates/{id}/favorite',
    category: 'Templates',
    description: 'Mark or unmark template as favorite',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Template ID' }
    ]
  },

  'templates-analytics': {
    id: 'templates-analytics',
    title: 'Get Template Analytics',
    method: 'GET',
    path: '/whatsapp-admin/templates/{id}/analytics',
    category: 'Templates',
    description: 'Get usage analytics for a template',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Template ID' },
      { name: 'date_from', type: 'query', required: false, description: 'Start date' },
      { name: 'date_to', type: 'query', required: false, description: 'End date' }
    ]
  },

  'templates-metrics': {
    id: 'templates-metrics',
    title: 'Get Template Metrics',
    method: 'GET',
    path: '/whatsapp-admin/templates/metrics',
    category: 'Templates',
    description: 'Get overall template metrics',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  'templates-export': {
    id: 'templates-export',
    title: 'Export Templates',
    method: 'GET',
    path: '/whatsapp-admin/templates/export',
    category: 'Templates',
    description: 'Export templates to CSV or JSON',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'format', type: 'query', required: false, description: 'Export format (csv, json)' }
    ]
  },

  'templates-import': {
    id: 'templates-import',
    title: 'Import Templates',
    method: 'POST',
    path: '/whatsapp-admin/templates/import',
    category: 'Templates',
    description: 'Import templates from file',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'file', type: 'body', required: true, description: 'CSV or JSON file' }
    ]
  },

  // ============================================
  // TEMPLATE MEDIA (4 endpoints)
  // ============================================
  'template-media-list': {
    id: 'template-media-list',
    title: 'List Template Media',
    method: 'GET',
    path: '/whatsapp-admin/template-media',
    category: 'Template Media',
    description: 'List all uploaded template media files',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'type', type: 'query', required: false, description: 'Media type filter (image, video, document)' }
    ]
  },

  'template-media-upload': {
    id: 'template-media-upload',
    title: 'Upload Template Media',
    method: 'POST',
    path: '/whatsapp-admin/template-media/upload',
    category: 'Template Media',
    description: 'Upload media file for use in templates',
    pricing: '💰 Free (storage charged)',
    auth: 'required',
    parameters: [
      { name: 'file', type: 'body', required: true, description: 'Media file (image, video, or document)' },
      { name: 'type', type: 'body', required: true, description: 'Media type' }
    ]
  },

  'template-media-delete': {
    id: 'template-media-delete',
    title: 'Delete Template Media',
    method: 'DELETE',
    path: '/whatsapp-admin/template-media/{id}',
    category: 'Template Media',
    description: 'Delete a template media file',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Media ID' }
    ]
  },

  'template-media-show': {
    id: 'template-media-show',
    title: 'Get Template Media',
    method: 'GET',
    path: '/whatsapp-admin/template-media/{id}',
    category: 'Template Media',
    description: 'Get details of a template media file',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Media ID' }
    ]
  },

  // ============================================
  // MEDIA LIBRARY (6 endpoints)
  // ============================================
  'media-list': {
    id: 'media-list',
    title: 'List Media Files',
    method: 'GET',
    path: '/whatsapp-admin/media',
    category: 'Media Library',
    description: 'List all media files in library',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'type', type: 'query', required: false, description: 'Filter by type (image, video, audio, document)' }
    ]
  },

  'media-upload': {
    id: 'media-upload',
    title: 'Upload Media',
    method: 'POST',
    path: '/whatsapp-admin/media/upload',
    category: 'Media Library',
    description: 'Upload media file to library',
    pricing: '💰 Free (storage charged)',
    auth: 'required',
    parameters: [
      { name: 'file', type: 'body', required: true, description: 'Media file' },
      { name: 'type', type: 'body', required: true, description: 'Media type' }
    ]
  },

  'media-delete': {
    id: 'media-delete',
    title: 'Delete Media',
    method: 'DELETE',
    path: '/whatsapp-admin/media/{id}',
    category: 'Media Library',
    description: 'Delete media file from library',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Media ID' }
    ]
  },

  'media-show': {
    id: 'media-show',
    title: 'Get Media Details',
    method: 'GET',
    path: '/whatsapp-admin/media/{id}',
    category: 'Media Library',
    description: 'Get details of a media file',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Media ID' }
    ]
  },

  'media-file-url': {
    id: 'media-file-url',
    title: 'Get Media File URL',
    method: 'GET',
    path: '/whatsapp-admin/media/file/{id}',
    category: 'Media Library',
    description: 'Get downloadable URL for media file',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Media ID' }
    ]
  },

  'media-stats': {
    id: 'media-stats',
    title: 'Get Media Statistics',
    method: 'GET',
    path: '/whatsapp-admin/media/stats',
    category: 'Media Library',
    description: 'Get media library statistics',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  // ============================================
  // CONTACTS (9 endpoints)
  // ============================================
  'contacts-list': {
    id: 'contacts-list',
    title: 'List Contacts',
    method: 'GET',
    path: '/whatsapp-admin/contacts',
    category: 'Contacts',
    description: 'List all WhatsApp contacts',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'search', type: 'query', required: false, description: 'Search by name or phone' },
      { name: 'limit', type: 'query', required: false, description: 'Number of results' }
    ]
  },

  'contacts-create': {
    id: 'contacts-create',
    title: 'Create Contact',
    method: 'POST',
    path: '/whatsapp-admin/contacts',
    category: 'Contacts',
    description: 'Create a new contact',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'phone', type: 'body', required: true, description: 'Contact phone number' },
      { name: 'name', type: 'body', required: true, description: 'Contact name' },
      { name: 'email', type: 'body', required: false, description: 'Contact email' }
    ]
  },

  'contacts-show': {
    id: 'contacts-show',
    title: 'Get Contact Details',
    method: 'GET',
    path: '/whatsapp-admin/contacts/{id}',
    category: 'Contacts',
    description: 'Get detailed information about a contact',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Contact ID' }
    ]
  },

  'contacts-update': {
    id: 'contacts-update',
    title: 'Update Contact',
    method: 'PUT',
    path: '/whatsapp-admin/contacts/{id}',
    category: 'Contacts',
    description: 'Update contact information',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Contact ID' }
    ]
  },

  'contacts-delete': {
    id: 'contacts-delete',
    title: 'Delete Contact',
    method: 'DELETE',
    path: '/whatsapp-admin/contacts/{id}',
    category: 'Contacts',
    description: 'Delete a contact',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Contact ID' }
    ]
  },

  'contacts-import': {
    id: 'contacts-import',
    title: 'Import Contacts from CSV',
    method: 'POST',
    path: '/whatsapp-admin/contacts/import',
    category: 'Contacts',
    description: 'Import contacts from CSV file',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'file', type: 'body', required: true, description: 'CSV file with contacts' }
    ]
  },

  'contacts-export': {
    id: 'contacts-export',
    title: 'Export Contacts to CSV',
    method: 'GET',
    path: '/whatsapp-admin/contacts/export',
    category: 'Contacts',
    description: 'Export contacts to CSV file',
    pricing: '💰 Free',
    auth: 'required',
    parameters: []
  },

  'contacts-stats': {
    id: 'contacts-stats',
    title: 'Get Contact Statistics',
    method: 'GET',
    path: '/whatsapp-admin/contacts/stats',
    category: 'Contacts',
    description: 'Get contact database statistics',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  'contacts-bulk-delete': {
    id: 'contacts-bulk-delete',
    title: 'Bulk Delete Contacts',
    method: 'POST',
    path: '/whatsapp-admin/contacts/bulk-delete',
    category: 'Contacts',
    description: 'Delete multiple contacts at once',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'contact_ids', type: 'body', required: true, description: 'Array of contact IDs to delete' }
    ]
  },

  // ============================================
  // BROADCASTS (10 endpoints)
  // ============================================
  'broadcasts-list': {
    id: 'broadcasts-list',
    title: 'List Broadcasts',
    method: 'GET',
    path: '/whatsapp-admin/broadcasts',
    category: 'Broadcasts',
    description: 'List all broadcast campaigns',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'status', type: 'query', required: false, description: 'Filter by status' }
    ]
  },

  'broadcasts-create': {
    id: 'broadcasts-create',
    title: 'Create Broadcast',
    method: 'POST',
    path: '/whatsapp-admin/broadcasts',
    category: 'Broadcasts',
    description: 'Create a new broadcast campaign',
    pricing: '💰 Free (creation, sending charged)',
    auth: 'required',
    parameters: [
      { name: 'name', type: 'body', required: true, description: 'Broadcast name' },
      { name: 'template_id', type: 'body', required: true, description: 'Template to use' },
      { name: 'contact_list_ids', type: 'body', required: true, description: 'Contact list IDs array' }
    ]
  },

  'broadcasts-show': {
    id: 'broadcasts-show',
    title: 'Get Broadcast Details',
    method: 'GET',
    path: '/whatsapp-admin/broadcasts/{id}',
    category: 'Broadcasts',
    description: 'Get broadcast campaign details',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Broadcast ID' }
    ]
  },

  'broadcasts-update': {
    id: 'broadcasts-update',
    title: 'Update Broadcast',
    method: 'PUT',
    path: '/whatsapp-admin/broadcasts/{id}',
    category: 'Broadcasts',
    description: 'Update broadcast campaign',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Broadcast ID' }
    ]
  },

  'broadcasts-delete': {
    id: 'broadcasts-delete',
    title: 'Delete Broadcast',
    method: 'DELETE',
    path: '/whatsapp-admin/broadcasts/{id}',
    category: 'Broadcasts',
    description: 'Delete a broadcast campaign',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Broadcast ID' }
    ]
  },

  'broadcasts-start': {
    id: 'broadcasts-start',
    title: 'Start Broadcast',
    method: 'POST',
    path: '/whatsapp-admin/broadcasts/{id}/start',
    category: 'Broadcasts',
    description: 'Start sending broadcast campaign',
    pricing: '💰 Charged per message ($0.005 - $0.0175)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Broadcast ID' }
    ]
  },

  'broadcasts-pause': {
    id: 'broadcasts-pause',
    title: 'Pause Broadcast',
    method: 'POST',
    path: '/whatsapp-admin/broadcasts/{id}/pause',
    category: 'Broadcasts',
    description: 'Pause a running broadcast',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Broadcast ID' }
    ]
  },

  'broadcasts-cancel': {
    id: 'broadcasts-cancel',
    title: 'Cancel Broadcast',
    method: 'POST',
    path: '/whatsapp-admin/broadcasts/{id}/cancel',
    category: 'Broadcasts',
    description: 'Cancel a broadcast campaign',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Broadcast ID' }
    ]
  },

  'broadcasts-stats': {
    id: 'broadcasts-stats',
    title: 'Get Broadcast Statistics',
    method: 'GET',
    path: '/whatsapp-admin/broadcasts/{id}/stats',
    category: 'Broadcasts',
    description: 'Get broadcast performance statistics',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Broadcast ID' }
    ]
  },

  'broadcasts-contact-list': {
    id: 'broadcasts-contact-list',
    title: 'Get Broadcast Contact List',
    method: 'GET',
    path: '/whatsapp-admin/broadcasts/contact-list',
    category: 'Broadcasts',
    description: 'Get available contact lists for broadcasts',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  // ============================================
  // BOTS (9 endpoints)
  // ============================================
  'bots-list': {
    id: 'bots-list',
    title: 'List Bots',
    method: 'GET',
    path: '/whatsapp-admin/bots',
    category: 'Bots',
    description: 'List all WhatsApp chatbots',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  'bots-create': {
    id: 'bots-create',
    title: 'Create Bot',
    method: 'POST',
    path: '/whatsapp-admin/bots',
    category: 'Bots',
    description: 'Create a new chatbot',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'name', type: 'body', required: true, description: 'Bot name' },
      { name: 'description', type: 'body', required: false, description: 'Bot description' }
    ]
  },

  'bots-show': {
    id: 'bots-show',
    title: 'Get Bot Details',
    method: 'GET',
    path: '/whatsapp-admin/bots/{id}',
    category: 'Bots',
    description: 'Get chatbot configuration and details',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Bot ID' }
    ]
  },

  'bots-update': {
    id: 'bots-update',
    title: 'Update Bot',
    method: 'PUT',
    path: '/whatsapp-admin/bots/{id}',
    category: 'Bots',
    description: 'Update bot configuration',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Bot ID' }
    ]
  },

  'bots-delete': {
    id: 'bots-delete',
    title: 'Delete Bot',
    method: 'DELETE',
    path: '/whatsapp-admin/bots/{id}',
    category: 'Bots',
    description: 'Delete a chatbot',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Bot ID' }
    ]
  },

  'bots-test': {
    id: 'bots-test',
    title: 'Test Bot',
    method: 'POST',
    path: '/whatsapp-admin/bots/{id}/test',
    category: 'Bots',
    description: 'Test chatbot with sample messages',
    pricing: '💰 Free (testing)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Bot ID' },
      { name: 'message', type: 'body', required: true, description: 'Test message' }
    ]
  },

  'bots-train': {
    id: 'bots-train',
    title: 'Train Bot',
    method: 'POST',
    path: '/whatsapp-admin/bots/{id}/train',
    category: 'Bots',
    description: 'Train chatbot with new data',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Bot ID' },
      { name: 'training_data', type: 'body', required: true, description: 'Training data' }
    ]
  },

  'bots-conversations': {
    id: 'bots-conversations',
    title: 'Get Bot Conversations',
    method: 'GET',
    path: '/whatsapp-admin/bots/{id}/conversations',
    category: 'Bots',
    description: 'Get bot conversation history',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Bot ID' }
    ]
  },

  'bots-recent-activities': {
    id: 'bots-recent-activities',
    title: 'Get Recent Bot Activities',
    method: 'GET',
    path: '/whatsapp-admin/bots/recent-activities',
    category: 'Bots',
    description: 'Get recent activities across all bots',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  // ============================================
  // FLOWS (8 endpoints)
  // ============================================
  'flows-list': {
    id: 'flows-list',
    title: 'List Flows',
    method: 'GET',
    path: '/whatsapp-admin/flows',
    category: 'Flows',
    description: 'List all WhatsApp Flows',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  'flows-create': {
    id: 'flows-create',
    title: 'Create Flow',
    method: 'POST',
    path: '/whatsapp-admin/flows',
    category: 'Flows',
    description: 'Create a new WhatsApp Flow',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'name', type: 'body', required: true, description: 'Flow name' },
      { name: 'categories', type: 'body', required: true, description: 'Flow categories array' }
    ]
  },

  'flows-show': {
    id: 'flows-show',
    title: 'Get Flow Details',
    method: 'GET',
    path: '/whatsapp-admin/flows/{id}',
    category: 'Flows',
    description: 'Get Flow configuration details',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Flow ID' }
    ]
  },

  'flows-update': {
    id: 'flows-update',
    title: 'Update Flow',
    method: 'PUT',
    path: '/whatsapp-admin/flows/{id}',
    category: 'Flows',
    description: 'Update Flow configuration',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Flow ID' }
    ]
  },

  'flows-delete': {
    id: 'flows-delete',
    title: 'Delete Flow',
    method: 'DELETE',
    path: '/whatsapp-admin/flows/{id}',
    category: 'Flows',
    description: 'Delete a Flow',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Flow ID' }
    ]
  },

  'flows-publish': {
    id: 'flows-publish',
    title: 'Publish Flow',
    method: 'POST',
    path: '/whatsapp-admin/flows/{id}/publish',
    category: 'Flows',
    description: 'Publish Flow to production',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Flow ID' }
    ]
  },

  'flows-analytics': {
    id: 'flows-analytics',
    title: 'Get Flow Analytics',
    method: 'GET',
    path: '/whatsapp-admin/flows/{id}/analytics',
    category: 'Flows',
    description: 'Get Flow usage analytics',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Flow ID' }
    ]
  },

  'flows-test': {
    id: 'flows-test',
    title: 'Test Flow',
    method: 'POST',
    path: '/whatsapp-admin/flows/{id}/test',
    category: 'Flows',
    description: 'Send a test message to verify Flow functionality',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Flow ID' },
      { name: 'phone_number', type: 'body', required: false, description: 'Test phone number (optional)' },
      { name: 'message', type: 'body', required: false, description: 'Test message body (optional)' },
      { name: 'header', type: 'body', required: false, description: 'Test message header (optional)' },
      { name: 'cta', type: 'body', required: false, description: 'Call-to-action button text (optional)' }
    ]
  },

  'flows-categories': {
    id: 'flows-categories',
    title: 'Get Flow Categories',
    method: 'GET',
    path: '/whatsapp-admin/flows/categories',
    category: 'Flows',
    description: 'Get available Flow categories',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  // ============================================
  // FLOW BUILDER (4 endpoints)
  // ============================================
  'flow-builder-list': {
    id: 'flow-builder-list',
    title: 'List Flow Builder Projects',
    method: 'GET',
    path: '/whatsapp-admin/flow-builder',
    category: 'Flow Builder',
    description: 'List all Flow Builder projects',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  'flow-builder-show': {
    id: 'flow-builder-show',
    title: 'Get Flow Builder Project',
    method: 'GET',
    path: '/whatsapp-admin/flow-builder/{id}',
    category: 'Flow Builder',
    description: 'Get Flow Builder project details',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Project ID' }
    ]
  },

  'flow-builder-create': {
    id: 'flow-builder-create',
    title: 'Create Flow Builder Project',
    method: 'POST',
    path: '/whatsapp-admin/flow-builder',
    category: 'Flow Builder',
    description: 'Create new Flow Builder project',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'name', type: 'body', required: true, description: 'Project name' },
      { name: 'flow_json', type: 'body', required: true, description: 'Flow configuration JSON' }
    ]
  },

  'flow-builder-validate': {
    id: 'flow-builder-validate',
    title: 'Validate Flow Configuration',
    method: 'POST',
    path: '/whatsapp-admin/flow-builder/validate',
    category: 'Flow Builder',
    description: 'Validate Flow configuration JSON',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'flow_json', type: 'body', required: true, description: 'Flow JSON to validate' }
    ]
  },

  // ============================================
  // AUTOMATION (8 endpoints)
  // ============================================
  'automation-rules-list': {
    id: 'automation-rules-list',
    title: 'List Automation Rules',
    method: 'GET',
    path: '/whatsapp-admin/automation/rules',
    category: 'Automation',
    description: 'List all automation rules',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  'automation-rule-get': {
    id: 'automation-rule-get',
    title: 'Get Automation Rule',
    method: 'GET',
    path: '/whatsapp-admin/automation/rules/{id}',
    category: 'Automation',
    description: 'Get automation rule details',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Rule ID' }
    ]
  },

  'automation-rule-create': {
    id: 'automation-rule-create',
    title: 'Create Automation Rule',
    method: 'POST',
    path: '/whatsapp-admin/automation/rules',
    category: 'Automation',
    description: 'Create new automation rule',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'name', type: 'body', required: true, description: 'Rule name' },
      { name: 'trigger', type: 'body', required: true, description: 'Trigger condition' },
      { name: 'action', type: 'body', required: true, description: 'Action to perform' }
    ]
  },

  'automation-rule-update': {
    id: 'automation-rule-update',
    title: 'Update Automation Rule',
    method: 'PUT',
    path: '/whatsapp-admin/automation/rules/{id}',
    category: 'Automation',
    description: 'Update automation rule',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Rule ID' }
    ]
  },

  'automation-rule-delete': {
    id: 'automation-rule-delete',
    title: 'Delete Automation Rule',
    method: 'DELETE',
    path: '/whatsapp-admin/automation/rules/{id}',
    category: 'Automation',
    description: 'Delete automation rule',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Rule ID' }
    ]
  },

  'automation-rule-toggle': {
    id: 'automation-rule-toggle',
    title: 'Toggle Automation Rule',
    method: 'POST',
    path: '/whatsapp-admin/automation/rules/{id}/toggle',
    category: 'Automation',
    description: 'Enable or disable automation rule',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Rule ID' }
    ]
  },

  'automation-logs': {
    id: 'automation-logs',
    title: 'Get Automation Logs',
    method: 'GET',
    path: '/whatsapp-admin/automation/logs',
    category: 'Automation',
    description: 'Get automation execution logs',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'rule_id', type: 'query', required: false, description: 'Filter by rule ID' }
    ]
  },

  'automation-stats': {
    id: 'automation-stats',
    title: 'Get Automation Statistics',
    method: 'GET',
    path: '/whatsapp-admin/automation/stats',
    category: 'Automation',
    description: 'Get automation statistics',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  // ============================================
  // QUICK REPLIES (5 endpoints)
  // ============================================
  'quick-replies-list': {
    id: 'quick-replies-list',
    title: 'List Quick Replies',
    method: 'GET',
    path: '/whatsapp-admin/quick-replies',
    category: 'Quick Replies',
    description: 'List all quick reply templates',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  'quick-replies-create': {
    id: 'quick-replies-create',
    title: 'Create Quick Reply',
    method: 'POST',
    path: '/whatsapp-admin/quick-replies',
    category: 'Quick Replies',
    description: 'Create new quick reply template',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'shortcut', type: 'body', required: true, description: 'Shortcut keyword' },
      { name: 'message', type: 'body', required: true, description: 'Reply message text' }
    ]
  },

  'quick-replies-show': {
    id: 'quick-replies-show',
    title: 'Get Quick Reply',
    method: 'GET',
    path: '/whatsapp-admin/quick-replies/{id}',
    category: 'Quick Replies',
    description: 'Get quick reply details',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Quick reply ID' }
    ]
  },

  'quick-replies-update': {
    id: 'quick-replies-update',
    title: 'Update Quick Reply',
    method: 'PUT',
    path: '/whatsapp-admin/quick-replies/{id}',
    category: 'Quick Replies',
    description: 'Update quick reply template',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Quick reply ID' }
    ]
  },

  'quick-replies-delete': {
    id: 'quick-replies-delete',
    title: 'Delete Quick Reply',
    method: 'DELETE',
    path: '/whatsapp-admin/quick-replies/{id}',
    category: 'Quick Replies',
    description: 'Delete quick reply template',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Quick reply ID' }
    ]
  },

  // ============================================
  // PHONE NUMBERS (8 endpoints)
  // ============================================
  'phone-numbers-list': {
    id: 'phone-numbers-list',
    title: 'List Phone Numbers',
    method: 'GET',
    path: '/whatsapp-admin/phone-numbers',
    category: 'Phone Numbers',
    description: 'List all WhatsApp Business phone numbers',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  'phone-numbers-create': {
    id: 'phone-numbers-create',
    title: 'Register Phone Number',
    method: 'POST',
    path: '/whatsapp-admin/phone-numbers',
    category: 'Phone Numbers',
    description: 'Register a new WhatsApp Business phone number',
    pricing: '💰 Free (registration)',
    auth: 'required',
    parameters: [
      { name: 'phone_number', type: 'body', required: true, description: 'Phone number to register' },
      { name: 'display_name', type: 'body', required: true, description: 'Display name' }
    ]
  },

  'phone-numbers-show': {
    id: 'phone-numbers-show',
    title: 'Get Phone Number Details',
    method: 'GET',
    path: '/whatsapp-admin/phone-numbers/{id}',
    category: 'Phone Numbers',
    description: 'Get phone number details',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Phone number ID' }
    ]
  },

  'phone-numbers-update': {
    id: 'phone-numbers-update',
    title: 'Update Phone Number',
    method: 'PUT',
    path: '/whatsapp-admin/phone-numbers/{id}',
    category: 'Phone Numbers',
    description: 'Update phone number settings',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Phone number ID' }
    ]
  },

  'phone-numbers-delete': {
    id: 'phone-numbers-delete',
    title: 'Delete Phone Number',
    method: 'DELETE',
    path: '/whatsapp-admin/phone-numbers/{id}',
    category: 'Phone Numbers',
    description: 'Unregister phone number',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Phone number ID' }
    ]
  },

  'phone-numbers-profile-get': {
    id: 'phone-numbers-profile-get',
    title: 'Get Phone Number Profile',
    method: 'GET',
    path: '/whatsapp-admin/phone-numbers/{id}/profile',
    category: 'Phone Numbers',
    description: 'Get phone number business profile',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Phone number ID' }
    ]
  },

  'phone-numbers-profile-update': {
    id: 'phone-numbers-profile-update',
    title: 'Update Phone Number Profile',
    method: 'PUT',
    path: '/whatsapp-admin/phone-numbers/{id}/profile',
    category: 'Phone Numbers',
    description: 'Update business profile for phone number',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Phone number ID' }
    ]
  },

  'phone-numbers-upload-photo': {
    id: 'phone-numbers-upload-photo',
    title: 'Upload Profile Photo',
    method: 'POST',
    path: '/whatsapp-admin/phone-numbers/{id}/upload-photo',
    category: 'Phone Numbers',
    description: 'Upload profile photo for phone number',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Phone number ID' },
      { name: 'photo', type: 'body', required: true, description: 'Profile photo file' }
    ]
  },

  // ============================================
  // PRICING (4 endpoints)
  // ============================================
  'pricing-list': {
    id: 'pricing-list',
    title: 'Get Pricing List',
    method: 'GET',
    path: '/whatsapp-admin/pricing',
    category: 'Pricing',
    description: 'Get WhatsApp pricing information',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  'pricing-by-type': {
    id: 'pricing-by-type',
    title: 'Get Pricing by Type',
    method: 'GET',
    path: '/whatsapp-admin/pricing/{type}',
    category: 'Pricing',
    description: 'Get pricing for specific message type',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'type', type: 'path', required: true, description: 'Message type (marketing, utility, authentication)' }
    ]
  },

  'pricing-calculate': {
    id: 'pricing-calculate',
    title: 'Calculate Pricing',
    method: 'GET',
    path: '/whatsapp-admin/pricing/calculate',
    category: 'Pricing',
    description: 'Calculate cost for message sending',
    pricing: '💰 Free (calculation)',
    auth: 'required',
    parameters: [
      { name: 'country_code', type: 'query', required: true, description: 'Country code' },
      { name: 'message_type', type: 'query', required: true, description: 'Message type' },
      { name: 'count', type: 'query', required: false, description: 'Number of messages' }
    ]
  },

  'pricing-countries': {
    id: 'pricing-countries',
    title: 'Get Pricing Countries',
    method: 'GET',
    path: '/whatsapp-admin/pricing/countries',
    category: 'Pricing',
    description: 'Get list of countries with pricing',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  // ============================================
  // TENANT META & BILLING (5 endpoints)
  // ============================================
  'meta-dashboard': {
    id: 'meta-dashboard',
    title: 'Get Meta Dashboard',
    method: 'GET',
    path: '/whatsapp-admin/meta/dashboard',
    category: 'Tenant Meta',
    description: 'Get tenant Meta billing dashboard',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  'meta-consumption-logs': {
    id: 'meta-consumption-logs',
    title: 'Get Consumption Logs',
    method: 'GET',
    path: '/whatsapp-admin/meta/consumption-logs',
    category: 'Tenant Meta',
    description: 'Get message consumption logs',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'date_from', type: 'query', required: false, description: 'Start date' },
      { name: 'date_to', type: 'query', required: false, description: 'End date' }
    ]
  },

  'meta-credit-history': {
    id: 'meta-credit-history',
    title: 'Get Credit History',
    method: 'GET',
    path: '/whatsapp-admin/meta/credit-history',
    category: 'Tenant Meta',
    description: 'Get credit purchase and usage history',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  'meta-phone-numbers': {
    id: 'meta-phone-numbers',
    title: 'Get Meta Phone Numbers',
    method: 'GET',
    path: '/whatsapp-admin/meta/phone-numbers',
    category: 'Tenant Meta',
    description: 'Get phone numbers from Meta',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  'meta-refresh-token': {
    id: 'meta-refresh-token',
    title: 'Refresh Meta Token',
    method: 'POST',
    path: '/whatsapp-admin/meta/refresh-token',
    category: 'Tenant Meta',
    description: 'Refresh Meta API access token',
    pricing: '💰 Free',
    auth: 'required',
    parameters: []
  },

  // ============================================
  // WABA ACCOUNTS (7 endpoints)
  // ============================================
  'waba-accounts-list': {
    id: 'waba-accounts-list',
    title: 'List WABA Accounts',
    method: 'GET',
    path: '/whatsapp-admin/waba-accounts',
    category: 'WABA Accounts',
    description: 'List all WhatsApp Business Accounts',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  },

  'waba-accounts-create': {
    id: 'waba-accounts-create',
    title: 'Create WABA Account',
    method: 'POST',
    path: '/whatsapp-admin/waba-accounts',
    category: 'WABA Accounts',
    description: 'Create new WABA account',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'name', type: 'body', required: true, description: 'Account name' },
      { name: 'waba_id', type: 'body', required: true, description: 'WhatsApp Business Account ID' }
    ]
  },

  'waba-accounts-show': {
    id: 'waba-accounts-show',
    title: 'Get WABA Account',
    method: 'GET',
    path: '/whatsapp-admin/waba-accounts/{id}',
    category: 'WABA Accounts',
    description: 'Get WABA account details',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'WABA account ID' }
    ]
  },

  'waba-accounts-update': {
    id: 'waba-accounts-update',
    title: 'Update WABA Account',
    method: 'PUT',
    path: '/whatsapp-admin/waba-accounts/{id}',
    category: 'WABA Accounts',
    description: 'Update WABA account',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'WABA account ID' }
    ]
  },

  'waba-accounts-delete': {
    id: 'waba-accounts-delete',
    title: 'Delete WABA Account',
    method: 'DELETE',
    path: '/whatsapp-admin/waba-accounts/{id}',
    category: 'WABA Accounts',
    description: 'Delete WABA account',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'WABA account ID' }
    ]
  },

  'waba-accounts-health': {
    id: 'waba-accounts-health',
    title: 'Get WABA Health Status',
    method: 'GET',
    path: '/whatsapp-admin/waba-accounts/{id}/health',
    category: 'WABA Accounts',
    description: 'Get WABA account health status',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'WABA account ID' }
    ]
  },

  'waba-accounts-sync': {
    id: 'waba-accounts-sync',
    title: 'Sync WABA Account',
    method: 'POST',
    path: '/whatsapp-admin/waba-accounts/{id}/sync',
    category: 'WABA Accounts',
    description: 'Sync WABA account with Meta',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'WABA account ID' }
    ]
  },

  // ============================================
  // WEBHOOKS (3 endpoints)
  // ============================================
  'webhook-verify': {
    id: 'webhook-verify',
    title: 'Verify Webhook',
    method: 'GET',
    path: '/whatsapp-admin/webhook/verify',
    category: 'Webhooks',
    description: 'Verify webhook endpoint (Meta verification)',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'hub.mode', type: 'query', required: true, description: 'Verification mode' },
      { name: 'hub.verify_token', type: 'query', required: true, description: 'Verification token' },
      { name: 'hub.challenge', type: 'query', required: true, description: 'Challenge string' }
    ]
  },

  'webhook-handle': {
    id: 'webhook-handle',
    title: 'Handle Webhook',
    method: 'POST',
    path: '/whatsapp-admin/webhook',
    category: 'Webhooks',
    description: 'Handle incoming webhook events from Meta',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'object', type: 'body', required: true, description: 'Webhook object type' },
      { name: 'entry', type: 'body', required: true, description: 'Webhook entry data' }
    ]
  },

  'webhook-receive': {
    id: 'webhook-receive',
    title: 'Receive Webhook',
    method: 'POST',
    path: '/whatsapp-admin/webhook/receive',
    category: 'Webhooks',
    description: 'Alternative webhook receiver endpoint',
    pricing: '💰 Free',
    auth: 'required',
    parameters: []
  },

  // ============================================
  // WHATSAPP CALLING (7 endpoints)
  // ============================================
  'calls-initiate': {
    id: 'calls-initiate',
    title: 'Initiate Call',
    method: 'POST',
    path: '/whatsapp-admin/calls/initiate',
    category: 'WhatsApp Calling',
    description: 'Initiate WhatsApp voice call',
    pricing: '💰 Charged (per minute)',
    auth: 'required',
    parameters: [
      { name: 'to', type: 'body', required: true, description: 'Recipient phone number' }
    ]
  },

  'calls-status': {
    id: 'calls-status',
    title: 'Get Call Status',
    method: 'GET',
    path: '/whatsapp-admin/calls/{id}',
    category: 'WhatsApp Calling',
    description: 'Get call status and details',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Call ID' }
    ]
  },

  'calls-accept': {
    id: 'calls-accept',
    title: 'Accept Call',
    method: 'POST',
    path: '/whatsapp-admin/calls/{id}/accept',
    category: 'WhatsApp Calling',
    description: 'Accept incoming call',
    pricing: '💰 Charged (per minute)',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Call ID' }
    ]
  },

  'calls-reject': {
    id: 'calls-reject',
    title: 'Reject Call',
    method: 'POST',
    path: '/whatsapp-admin/calls/{id}/reject',
    category: 'WhatsApp Calling',
    description: 'Reject incoming call',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Call ID' }
    ]
  },

  'calls-terminate': {
    id: 'calls-terminate',
    title: 'Terminate Call',
    method: 'POST',
    path: '/whatsapp-admin/calls/{id}/terminate',
    category: 'WhatsApp Calling',
    description: 'Terminate ongoing call',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'id', type: 'path', required: true, description: 'Call ID' }
    ]
  },

  'calls-history': {
    id: 'calls-history',
    title: 'Get Call History',
    method: 'GET',
    path: '/whatsapp-admin/calls/history',
    category: 'WhatsApp Calling',
    description: 'Get call history logs',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: [
      { name: 'limit', type: 'query', required: false, description: 'Number of results' }
    ]
  },

  'calls-availability': {
    id: 'calls-availability',
    title: 'Set Call Availability',
    method: 'PUT',
    path: '/whatsapp-admin/calls/availability',
    category: 'WhatsApp Calling',
    description: 'Set agent availability for calls',
    pricing: '💰 Free',
    auth: 'required',
    parameters: [
      { name: 'available', type: 'body', required: true, description: 'Availability status (true/false)' }
    ]
  },

  // ============================================
  // LEGACY SUPPORT (2 endpoints)
  // ============================================
  'legacy-send': {
    id: 'legacy-send',
    title: 'Legacy Send Message',
    method: 'POST',
    path: '/whatsapp-admin/legacy/send',
    category: 'Legacy Support',
    description: 'Send message using legacy API format',
    pricing: '💰 Free within 24h window',
    auth: 'required',
    parameters: [
      { name: 'to', type: 'body', required: true, description: 'Recipient phone number' },
      { name: 'message', type: 'body', required: true, description: 'Message text' }
    ]
  },

  'legacy-conversations': {
    id: 'legacy-conversations',
    title: 'Get Legacy Conversations',
    method: 'GET',
    path: '/whatsapp-admin/legacy/conversations',
    category: 'Legacy Support',
    description: 'Get conversations using legacy format',
    pricing: '💰 Free (read-only)',
    auth: 'required',
    parameters: []
  }
};

export default apiEndpointsData;
