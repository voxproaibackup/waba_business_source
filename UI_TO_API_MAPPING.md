# 📱 VCONNECT ADMIN PANEL - UI TO API MAPPING

**Date:** November 9, 2025
**Purpose:** Complete mapping of UI components to API endpoints
**Status:** ✅ CROSS-VERIFIED

---

## 📋 ADMIN PANEL NAVIGATION STRUCTURE

### Sidebar Menu Items (Admin Role):

```javascript
1. Dashboard          → /dashboard
2. WhatsApp Chat      → /whatsapp
3. Messages           → /message
4. Chat Summary       → /chat_summary
5. Templates          → /app/templates
6. Contacts           → /contacts
7. Broadcast          → /app/broadcast-history
8. Flows              → /app/flows
9. Chat Bot           → /chatbot
10. Routing           → /app/routing
11. Users             → /users
12. Media             → /app/media-library
13. WhatsApp SignUp   → /app/whatsapp-signup
14. Settings          → /settings
```

---

## 🔗 COMPLETE UI-TO-API MAPPING

### 1. DASHBOARD (`/dashboard`)
**Component:** `ModernDashboard.jsx`, `EnhancedDashboard.jsx`

| UI Element | Button/Action | API Endpoint | New Admin Route | HTTP Method |
|------------|---------------|--------------|-----------------|-------------|
| Main stats cards | Load stats | `/analytics/dashboard` | `/whatsapp-admin/meta/dashboard` | GET |
| Message analytics | View chart | `/analytics/messages` | ❌ Not implemented | GET |
| Template analytics | View chart | `/analytics/templates` | ❌ Not implemented | GET |
| Contact stats | View numbers | `/analytics/contacts` | ❌ Not implemented | GET |
| Recent messages | Load list | `/messages` | `/whatsapp-admin/messages` | GET |
| Message view | Click message | `/messages/{id}` | `/whatsapp-admin/messages/{id}` | GET |

**Pricing Impact:** None (read-only dashboard)

---

### 2. WHATSAPP CHAT (`/whatsapp`)
**Component:** `ChatWindow.jsx`, `ConversationList.jsx`

| UI Element | Button/Action | API Endpoint | New Admin Route | HTTP Method |
|------------|---------------|--------------|-----------------|-------------|
| Load conversations | Initial load | `/communication/whatsapp/messages` | `/whatsapp-admin/messages` | GET |
| Send text message | Send button | `/communication/whatsapp/agent/send-text` | `/whatsapp-admin/messages/send-text` | POST |
| Send image | Upload & send | `/communication/whatsapp/agent/send-image` | `/whatsapp-admin/messages/send-image` | POST |
| Send document | Upload & send | `/communication/whatsapp/agent/send-document` | `/whatsapp-admin/messages/send-document` | POST |
| Send template | Template dropdown | `/communication/whatsapp/agent/send-template` | `/whatsapp-admin/messages/send-template` | POST |
| Mark as read | Auto on open | `/communication/whatsapp/messages/mark-read` | `/whatsapp-admin/messages/mark-read` | POST |
| Get conversation | Click contact | `/communication/whatsapp/agent/conversation/{phone}` | `/whatsapp-admin/messages/conversation/{phone}` | GET |
| Get assignment stats | Stats panel | `/communication/whatsapp/messages/assignment/stats` | `/whatsapp-admin/messages/assignment/stats` | GET |

**Pricing Impact:** 🔴 **CRITICAL**
- Regular message (within 24h) = **FREE** (`conversation_type=service`)
- Template message = **CHARGED** (`conversation_type=marketing/utility`)
- Outside 24h = **MUST USE TEMPLATE** (charged)

---

### 3. MESSAGES (`/message`)
**Component:** `MessageList.jsx`

| UI Element | Button/Action | API Endpoint | New Admin Route | HTTP Method |
|------------|---------------|--------------|-----------------|-------------|
| Load messages | Page load | `/messages` | `/whatsapp-admin/messages` | GET |
| Filter by status | Dropdown | `/messages?status={status}` | `/whatsapp-admin/messages?status={status}` | GET |
| Search messages | Search bar | `/messages?search={query}` | `/whatsapp-admin/messages?search={query}` | GET |
| View stats | Stats panel | `/messages/stats` | `/whatsapp-admin/messages/stats` | GET |

**Pricing Impact:** None (read-only view)

---

### 4. CHAT SUMMARY (`/chat_summary`)
**Component:** `ChatSummary.jsx`

| UI Element | Button/Action | API Endpoint | New Admin Route | HTTP Method |
|------------|---------------|--------------|-----------------|-------------|
| Load summary | Page load | `/communication/whatsapp/summary` | ⚠️ Legacy route | GET |
| Live conversations | Auto refresh | `/communication/whatsapp/conversations` | ⚠️ Legacy route | GET |

**Pricing Impact:** None
**Note:** May need migration to new namespace

---

### 5. TEMPLATES (`/app/templates`)
**Component:** `ModernTemplates.jsx`

| UI Element | Button/Action | API Endpoint | New Admin Route | HTTP Method |
|------------|---------------|--------------|-----------------|-------------|
| Load templates | Page load | `/communication/whatsapp/templates` | `/whatsapp-admin/templates` | GET |
| Get categories | Dropdown | `/templates/categories` | `/whatsapp-admin/templates/categories` | GET |
| Create template | Create button | `/templates` | `/whatsapp-admin/templates` | POST |
| Edit template | Edit icon | `/templates/{id}` | `/whatsapp-admin/templates/{id}` | PUT |
| Delete template | Delete icon | `/templates/{id}` | `/whatsapp-admin/templates/{id}` | DELETE |
| Submit for approval | Submit button | `/templates/{id}/submit` | `/whatsapp-admin/templates/{id}/submit` | POST |
| Toggle favorite | Star icon | `/templates/{id}/favorite` | `/whatsapp-admin/templates/{id}/favorite` | POST |
| View analytics | Analytics tab | `/templates/{id}/analytics` | `/whatsapp-admin/templates/{id}/analytics` | GET |
| Get metrics | Stats panel | `/templates/metrics` | `/whatsapp-admin/templates/metrics` | GET |
| Export templates | Export button | `/templates/export` | `/whatsapp-admin/templates/export` | GET |
| Import templates | Import button | `/templates/import` | `/whatsapp-admin/templates/import` | POST |
| Upload media | Media upload | `/communication/whatsapp/template-media/upload` | `/whatsapp-admin/template-media/upload` | POST |

**Pricing Impact:** 🔴 **CRITICAL**
- Template messages = **CHARGED PER SEND**
- Marketing templates = Higher cost
- Utility templates = Lower cost
- Creation/editing = FREE

---

### 6. CONTACTS (`/contacts`)
**Component:** `ContactList.jsx`, `ModernContacts.jsx`

| UI Element | Button/Action | API Endpoint | New Admin Route | HTTP Method |
|------------|---------------|--------------|-----------------|-------------|
| Load contacts | Page load | `/contacts` | `/whatsapp-admin/contacts` | GET |
| Add contact | Add button | `/contacts` | `/whatsapp-admin/contacts` | POST |
| Edit contact | Edit icon | `/contacts/{id}` | `/whatsapp-admin/contacts/{id}` | PUT |
| Delete contact | Delete icon | `/contacts/{id}` | `/whatsapp-admin/contacts/{id}` | DELETE |
| Import CSV | Import button | `/contacts/import` | `/whatsapp-admin/contacts/import` | POST |
| Export CSV | Export button | `/contacts/export` | `/whatsapp-admin/contacts/export` | GET |
| Search contacts | Search bar | `/contacts?search={query}` | `/whatsapp-admin/contacts?search={query}` | GET |
| Get contact lists | Dropdown | `/broadcasts/contact-list` | `/whatsapp-admin/broadcasts/contact-list` | GET |

**Pricing Impact:** None (contact storage is free)

---

### 7. BROADCAST (`/app/broadcast-history`)
**Component:** `ModernBroadcast.jsx`, `CreateBroadcast.jsx`

| UI Element | Button/Action | API Endpoint | New Admin Route | HTTP Method |
|------------|---------------|--------------|-----------------|-------------|
| Load broadcasts | Page load | `/broadcasts` | `/whatsapp-admin/broadcasts` | GET |
| Create broadcast | Create button | `/broadcasts` | `/whatsapp-admin/broadcasts` | POST |
| View broadcast | Click row | `/broadcasts/{id}` | `/whatsapp-admin/broadcasts/{id}` | GET |
| Edit broadcast | Edit button | `/broadcasts/{id}` | `/whatsapp-admin/broadcasts/{id}` | PUT |
| Delete broadcast | Delete button | `/broadcasts/{id}` | `/whatsapp-admin/broadcasts/{id}` | DELETE |
| Start broadcast | Start button | `/broadcasts/{id}/start` | `/whatsapp-admin/broadcasts/{id}/start` | POST |
| Pause broadcast | Pause button | `/broadcasts/{id}/pause` | `/whatsapp-admin/broadcasts/{id}/pause` | POST |
| Cancel broadcast | Cancel button | `/broadcasts/{id}/cancel` | `/whatsapp-admin/broadcasts/{id}/cancel` | POST |
| View stats | Stats tab | `/broadcasts/{id}/stats` | `/whatsapp-admin/broadcasts/{id}/stats` | GET |
| Select contacts | Contact list | `/broadcasts/contact-list` | `/whatsapp-admin/broadcasts/contact-list` | GET |

**Pricing Impact:** 🔴 **CRITICAL**
- Broadcast = **CHARGED PER RECIPIENT**
- Uses template messages (marketing category)
- Cost = Template cost × Number of recipients
- Failed messages may also be charged

---

### 8. FLOWS (`/app/flows`)
**Component:** `FlowList.jsx`, `FlowBuilder.jsx`

| UI Element | Button/Action | API Endpoint | New Admin Route | HTTP Method |
|------------|---------------|--------------|-----------------|-------------|
| Load flows | Page load | `/communication/whatsapp/flows` | `/whatsapp-admin/flows` | GET |
| Create flow | Create button | `/whatsAppFlows` | `/whatsapp-admin/flows` | POST |
| Edit flow | Edit button | `/whatsAppFlows/{id}` | `/whatsapp-admin/flows/{id}` | PUT |
| Delete flow | Delete button | `/whatsAppFlows/{id}` | `/whatsapp-admin/flows/{id}` | DELETE |
| Publish flow | Publish button | `/whatsAppFlows/{id}/publish` | `/whatsapp-admin/flows/{id}/publish` | POST |
| Get categories | Dropdown | `/whatsAppFlows/categories` | `/whatsapp-admin/flows/categories` | GET |
| View analytics | Analytics tab | `/whatsAppFlows/{id}/analytics` | `/whatsapp-admin/flows/{id}/analytics` | GET |
| Flow builder | Builder UI | `/flow-builder/{id}` | `/whatsapp-admin/flow-builder/{id}` | GET/POST |

**Pricing Impact:** None (flow configuration is free, execution may trigger template charges)

---

### 9. CHAT BOT (`/chatbot`)
**Component:** `ModernBotCreate.jsx`, `BotList.jsx`, `BotBuilderHub.jsx`

| UI Element | Button/Action | API Endpoint | New Admin Route | HTTP Method |
|------------|---------------|--------------|-----------------|-------------|
| Load bots | Page load | `/whatsAppBot/` | `/whatsapp-admin/bots` | GET |
| Create bot | Create button | `/whatsAppBot/` | `/whatsapp-admin/bots` | POST |
| Edit bot | Edit button | `/chatbot/update` | `/whatsapp-admin/bots/{id}` | PUT |
| Delete bot | Delete button | `/chatbot/delete` | `/whatsapp-admin/bots/{id}` | DELETE |
| Train bot | Train button | `/chatbot/train` | `/whatsapp-admin/bots/{id}/train` | POST |
| Test bot | Test button | `/chatbot/query` | `/whatsapp-admin/bots/{id}/test` | POST |
| Get conversations | Conversations tab | `/whatsAppBot/conversations` | `/whatsapp-admin/bots/{id}/conversations` | GET |
| Recent activities | Activity panel | `/whatsAppBot/recent-activities` | `/whatsapp-admin/bots/recent-activities` | GET |

**Pricing Impact:** ⚠️ **DEPENDS ON BOT USAGE**
- Bot responses using templates = **CHARGED**
- Bot responses within 24h window = **FREE**

---

### 10. ROUTING (`/app/routing`)
**Component:** `RoutingHub.jsx`, `AutomationRules.jsx`

| UI Element | Button/Action | API Endpoint | New Admin Route | HTTP Method |
|------------|---------------|--------------|-----------------|-------------|
| Load rules | Page load | `/communication/whatsapp/automation/rules` | `/whatsapp-admin/automation/rules` | GET |
| Create rule | Create button | `/communication/whatsapp/automation/rules` | `/whatsapp-admin/automation/rules` | POST |
| Edit rule | Edit button | `/automation/rules/{id}` | `/whatsapp-admin/automation/rules/{id}` | PUT |
| Delete rule | Delete button | `/automation/rules/{id}` | `/whatsapp-admin/automation/rules/{id}` | DELETE |
| Toggle rule | Switch | `/automation/rules/{id}/toggle` | `/whatsapp-admin/automation/rules/{id}/toggle` | POST |
| View logs | Logs tab | `/communication/whatsapp/automation/logs` | `/whatsapp-admin/automation/logs` | GET |
| View stats | Stats panel | `/communication/whatsapp/automation/stats` | `/whatsapp-admin/automation/stats` | GET |

**Pricing Impact:** 🔴 **CRITICAL**
- Automated template sends = **CHARGED**
- Automated messages within 24h = **FREE**

---

### 11. USERS (`/users`)
**Component:** `ModernUsers.jsx`, `UserManagement.jsx`

| UI Element | Button/Action | API Endpoint | New Admin Route | HTTP Method |
|------------|---------------|--------------|-----------------|-------------|
| Load users | Page load | `/users` | ⚠️ Management namespace | GET |
| Create user | Create button | `/users` | ⚠️ Management namespace | POST |
| Edit user | Edit button | `/users/{id}` | ⚠️ Management namespace | PUT |
| Delete user | Delete button | `/users/{id}` | ⚠️ Management namespace | DELETE |
| Get profile | Profile view | `/users/profile` | ⚠️ Management namespace | GET |
| Update profile | Save button | `/users/profile` | ⚠️ Management namespace | PUT |

**Pricing Impact:** None
**Note:** Users management stays in Management namespace (not WhatsAppAdmin)

---

### 12. MEDIA (`/app/media-library`)
**Component:** `MediaLibrary.jsx`

| UI Element | Button/Action | API Endpoint | New Admin Route | HTTP Method |
|------------|---------------|--------------|-----------------|-------------|
| Load media | Page load | `/communication/whatsapp/media-library` | `/whatsapp-admin/media` | GET |
| Upload media | Upload button | `/media/upload` | `/whatsapp-admin/media/upload` | POST |
| Delete media | Delete icon | `/communication/whatsapp/media-library/{id}` | `/whatsapp-admin/media/{id}` | DELETE |
| Get file URL | Download/view | `/media/file/{id}` | `/whatsapp-admin/media/file/{id}` | GET |
| View stats | Stats panel | `/media/stats` | `/whatsapp-admin/media/stats` | GET |
| Filter by type | Dropdown | `/media?type={type}` | `/whatsapp-admin/media?type={type}` | GET |

**Pricing Impact:** None (media storage is free, charged only when sent in message)

---

### 13. WHATSAPP SIGNUP (`/app/whatsapp-signup`)
**Component:** `WhatsAppSignup.jsx`, `MetaIntegration.jsx`

| UI Element | Button/Action | API Endpoint | New Admin Route | HTTP Method |
|------------|---------------|--------------|-----------------|-------------|
| Get dashboard | Page load | `/tenant/meta/dashboard` | `/whatsapp-admin/meta/dashboard` | GET |
| Sync phone numbers | Sync button | `/tenant/meta/sync-phone-numbers` | `/whatsapp-admin/meta/phone-numbers` | GET |
| Get consumption logs | Logs tab | `/tenant/meta/consumption-logs` | `/whatsapp-admin/meta/consumption-logs` | GET |
| Get credit history | Credits tab | `/tenant/meta/credit-history` | `/whatsapp-admin/meta/credit-history` | GET |
| Refresh token | Refresh button | `/tenant/meta/refresh-token` | `/whatsapp-admin/meta/refresh-token` | POST |
| Get phone numbers | Phone list | `/communication/whatsapp/phone-numbers` | `/whatsapp-admin/phone-numbers` | GET |

**Pricing Impact:** 🔴 **CRITICAL - BILLING**
- View consumption logs
- Track credit usage
- Monitor spending

---

### 14. SETTINGS (`/settings`)
**Component:** `Settings.jsx`, `ProfileSettings.jsx`

| UI Element | Button/Action | API Endpoint | New Admin Route | HTTP Method |
|------------|---------------|--------------|-----------------|-------------|
| Get business profile | Load settings | `/communication/whatsapp/business-profile` | `/whatsapp-admin/business-profile` | GET |
| Update profile | Save button | `/communication/whatsapp/business-profile` | `/whatsapp-admin/business-profile` | PUT |
| Get WABA accounts | Account list | `/waba-accounts` | `/whatsapp-admin/waba-accounts` | GET |
| Get pricing | Pricing tab | `/pricing` | `/whatsapp-admin/pricing` | GET |

**Pricing Impact:** None (configuration only)

---

## 📊 API ENDPOINT SUMMARY

### Total UI Screens Mapped: 14
### Total API Endpoints Used: 85+

### By New WhatsAppAdmin Namespace:
| Category | Endpoints | Status |
|----------|-----------|--------|
| Templates | 13 | ✅ All working |
| Messages | 13 | ✅ All working |
| Contacts | 8 | ✅ All working |
| Broadcasts | 10 | ✅ All working |
| Flows | 9 | ⚠️ Categories 404 |
| Bots | 9 | ⚠️ List 404 |
| Media | 6 | ✅ All working |
| Automation | 8 | ⚠️ Need verification |
| Phone Numbers | 8 | ✅ All working |
| Quick Replies | 5 | ✅ All working |
| WABA Accounts | 7 | ⚠️ Need verification |
| Pricing | 4 | ⚠️ Need verification |
| Meta Integration | 5 | ⚠️ Need verification |

---

## 🔴 CRITICAL PRICING/BILLING INTEGRATION POINTS

### 1. Message Sending (Chat Window)
**Component:** `ChatWindow.jsx`
**Billing Logic:**
```javascript
// Check 24-hour window
if (lastMessageTime + 24hours < now) {
  // Force template usage
  conversation_type = 'utility' or 'marketing'
  // CHARGED
} else {
  // Allow regular message
  conversation_type = 'service'
  // FREE
}
```

### 2. Template Sending
**Component:** `ModernTemplates.jsx`
**Billing Logic:**
```javascript
// All template sends are CHARGED
conversation_type = category // 'marketing' or 'utility'
cost = getTemplateCost(country, category)
// Deduct from account balance
```

### 3. Broadcast Campaigns
**Component:** `ModernBroadcast.jsx`
**Billing Logic:**
```javascript
totalCost = recipientCount × templateCost
// Check if sufficient balance
if (balance < totalCost) {
  showError("Insufficient balance")
} else {
  // Execute broadcast
  // Deduct totalCost from balance
}
```

### 4. OTP Sending
**Component:** `OTPManagement.jsx`
**Billing Logic:**
```javascript
// Each OTP = 1 utility template message
conversation_type = 'utility'
cost = getUtilityTemplateCost(country)
// Deduct from balance
```

### 5. Automated Rules
**Component:** `RoutingHub.jsx`
**Billing Logic:**
```javascript
// When automation triggers template
if (action === 'send_template') {
  conversation_type = 'marketing' or 'utility'
  // CHARGED per execution
}
```

---

## ✅ MIGRATION CHECKLIST

### Phase 1: ✅ COMPLETE
- [x] Controllers reorganized
- [x] New routes created
- [x] Endpoints tested

### Phase 2: In Progress
- [x] UI components mapped
- [x] API endpoints identified
- [ ] Frontend migration plan
- [ ] Update API calls in components

### Phase 3: Pending
- [ ] Create API documentation menu
- [ ] Add request/response examples
- [ ] Create testing interface
- [ ] Monitor and analytics

---

## 🎯 NEXT STEPS

1. **Update Frontend API Calls**
   - Gradually migrate from `/communication/whatsapp/*` to `/whatsapp-admin/*`
   - Update `whatsappAPI.js` service file
   - Test each component after migration

2. **Create API Documentation Menu**
   - Add "API Docs" menu item
   - Show all available endpoints
   - Include request/response examples
   - Add testing interface

3. **Implement Missing Endpoints**
   - Fix bot listing (404)
   - Implement flow categories
   - Complete analytics endpoints

4. **Add Monitoring**
   - Track API usage per endpoint
   - Monitor response times
   - Alert on failures

---

**Created:** November 9, 2025
**Status:** ✅ MAPPING COMPLETE
**Next Phase:** API Documentation Menu Creation
