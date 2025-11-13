# 🧪 COMPREHENSIVE TESTING GUIDE
## VConnect WhatsApp Business Manager - 100% Quality Assurance

---

## 📋 TABLE OF CONTENTS

1. [Pre-Testing Setup](#pre-testing-setup)
2. [Authentication & Login Testing](#authentication--login-testing)
3. [Module-by-Module Testing](#module-by-module-testing)
4. [Backend API Testing](#backend-api-testing)
5. [Integration Testing](#integration-testing)
6. [Billing System Testing](#billing-system-testing)
7. [Common Issues & Fixes](#common-issues--fixes)
8. [Performance Testing](#performance-testing)
9. [Security Testing](#security-testing)
10. [Final Checklist](#final-checklist)

---

## 1. PRE-TESTING SETUP

### ✅ Environment Verification

```bash
# 1. Check if frontend is running
curl http://192.168.1.150:81/
# Expected: HTML response (React app)

# 2. Check if backend is running
curl https://apiconnect.voxprosolutions.com:8095/api/v1/health
# Expected: {"status": "ok"} or similar

# 3. Check database connection
mysql -u root -p -e "USE vconnect_waba; SHOW TABLES;"
# Expected: List of tables

# 4. Check logs location
ls -la /var/www/html/waba-business-source/logs/
ls -la /var/www/html/vconnect_waba/writable/logs/
```

### 🔧 Browser DevTools Setup

**Open Browser Console (F12) and enable:**
1. ✅ **Network Tab** - Monitor all API calls
2. ✅ **Console Tab** - Check for JavaScript errors
3. ✅ **Application Tab** - Check localStorage/sessionStorage
4. ✅ **Preserve log** - Keep logs across page refreshes
5. ✅ **Disable cache** - Ensure fresh content loads

### 📝 Testing Credentials

```javascript
// Test Account 1: Admin
Username: admin@whatsapp-test.com
Password: Test@123
Tenant: WhatsApp Test Tenant

// Test Account 2: Regular User (create if needed)
Username: user@whatsapp-test.com
Password: User@123

// Test Account 3: Super Admin (if available)
Username: superadmin@test.com
Password: SuperAdmin@123
```

---

## 2. AUTHENTICATION & LOGIN TESTING

### 🔐 Test Case 1: Login Flow

| Step | Action | Expected Result | Status |
|------|--------|----------------|--------|
| 1 | Navigate to `http://192.168.1.150:81/` | Login page appears | ⬜ |
| 2 | Leave fields empty, click Login | Error: "Please enter username" | ⬜ |
| 3 | Enter only username | Error: "Please enter password" | ⬜ |
| 4 | Enter wrong credentials | Error: "Invalid credentials" | ⬜ |
| 5 | Enter correct credentials | Redirects to dashboard | ⬜ |
| 6 | Check localStorage | Contains: token, userId, tenant_id, tenant_name | ⬜ |
| 7 | Refresh page | Stays logged in (no redirect to login) | ⬜ |
| 8 | Click Logout | Clears localStorage, redirects to login | ⬜ |

**Backend Verification:**
```bash
# Test login API directly
curl -X POST https://apiconnect.voxprosolutions.com:8095/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "login_id": "admin@whatsapp-test.com",
    "password": "Test@123"
  }'

# Expected Response:
# {
#   "success": true,
#   "data": {
#     "token": "eyJ...",
#     "user": {...},
#     "tenant": {...}
#   }
# }
```

**Common Issues:**
- ❌ CORS error → Check `/var/www/html/vconnect_waba/app/Config/Cors.php`
- ❌ 401 Unauthorized → Check password hash in database
- ❌ Token not stored → Check `localStorage.setItem('token', ...)` in frontend

---

## 3. MODULE-BY-MODULE TESTING

### 📊 MODULE 1: DASHBOARD

#### Test Case: Dashboard Load
```
URL: http://192.168.1.150:81/dashboard

✅ VERIFY:
□ Dashboard loads within 3 seconds
□ Shows correct tenant name in header
□ Displays statistics cards (Total Messages, Contacts, Templates, etc.)
□ Charts/graphs render correctly
□ No console errors
□ API calls visible in Network tab:
  - GET /api/v1/analytics/dashboard
  - GET /api/v1/analytics/messages
  - GET /api/v1/analytics/performance
```

**Backend Test:**
```bash
# Get dashboard stats
TOKEN="<your_jwt_token_from_login>"
curl -X GET https://apiconnect.voxprosolutions.com:8095/api/v1/analytics/dashboard \
  -H "Authorization: Bearer $TOKEN"
```

**Expected Data Structure:**
```json
{
  "success": true,
  "data": {
    "total_messages": 1234,
    "total_contacts": 567,
    "total_templates": 12,
    "active_campaigns": 3
  }
}
```

---

### 💬 MODULE 2: WHATSAPP CHAT (AGENT PANEL)

#### Test Case 2.1: Chat List Load
```
URL: http://192.168.1.150:81/whatsapp

✅ VERIFY:
□ Contact list loads on left sidebar
□ Search box functional
□ Contact avatars display
□ Last message preview shows
□ Unread count badges appear
□ Click contact → Chat opens on right
□ WebSocket connection established (check Network → WS tab)
```

**Backend Test:**
```bash
# Get conversations
curl -X GET https://apiconnect.voxprosolutions.com:8095/api/v1/whatsapp-agents/conversations \
  -H "Authorization: Bearer $TOKEN"
```

#### Test Case 2.2: Send Text Message (24-Hour Window Testing)

| Step | Contact Status | Action | Expected Result | Status |
|------|---------------|--------|----------------|--------|
| 1 | Recent message (< 24h) | Type "Hello", click send | ✅ Message sent, conversation_type: "service" (FREE) | ⬜ |
| 2 | Check console | Look for log | Console shows: "📤 Sending message with billing: {conversation_type: 'service'}" | ⬜ |
| 3 | Check Network tab | Find POST request | Request body includes conversation_type: "service" | ⬜ |
| 4 | Old message (> 24h) | Type "Hello", click send | ❌ Modal appears: "24-Hour Window Expired" | ⬜ |
| 5 | Modal verification | Read content | Shows warning about charges + "Use Template" button | ⬜ |
| 6 | Click "Use Template" | Opens template modal | Template selection modal appears | ⬜ |
| 7 | Select template + send | Template sent | ✅ Template sent with conversation_type: "marketing" | ⬜ |

**Backend Test:**
```bash
# Send message with conversation_type
curl -X POST https://apiconnect.voxprosolutions.com:8095/api/v1/whatsapp-agents/messages/send \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "messaging_product": "whatsapp",
    "recipient_type": "individual",
    "to": "+1234567890",
    "type": "text",
    "text": {
      "body": "Test message"
    },
    "conversation_type": "service"
  }'
```

#### Test Case 2.3: Send Media Messages

| Media Type | Action | Check Console | Check conversation_type | Status |
|------------|--------|---------------|------------------------|--------|
| Image | Click attach → Images → Select image → Send | "📤 Sending media with billing" | Includes conversation_type field | ⬜ |
| Video | Click attach → Videos → Select video → Send | Same as above | Includes conversation_type field | ⬜ |
| Document | Click attach → Files → Select PDF → Send | Same as above | Includes conversation_type field | ⬜ |
| Audio | Click attach → Audio → Select audio → Send | Same as above | Includes conversation_type field | ⬜ |
| Sticker | Click attach → Stickers → Select → Send | Same as above | Includes conversation_type field | ⬜ |

#### Test Case 2.4: Reply to Message

```
✅ VERIFY:
□ Click reply icon on any message
□ Reply indicator shows at bottom
□ Type reply and send
□ Console shows: "📤 Sending reply with billing: {conversation_type: ...}"
□ Network request includes conversation_type
□ Reply appears with reply reference
```

#### Test Case 2.5: Quick Replies

```
✅ VERIFY:
□ Click quick reply button (thunder icon)
□ Dropdown shows saved quick replies
□ Select a quick reply
□ Message auto-fills in input
□ Click send
□ Console shows: "📤 Sending quick reply with billing: {conversation_type: ...}"
□ Quick reply sent successfully
```

#### Test Case 2.6: Forward Message

```
✅ VERIFY:
□ Long-press or click menu on any message
□ Click "Forward"
□ Contact selection modal appears
□ Select target contact
□ Click send (forward icon)
□ Console shows: "📤 Forwarding message with billing: {conversation_type: ...}"
□ Message forwarded to selected contact
```

---

### 📧 MODULE 3: TEMPLATES

#### Test Case 3.1: Template List
```
URL: http://192.168.1.150:81/templates

✅ VERIFY:
□ Template list loads
□ Filter by status works (All, Approved, Pending, Rejected)
□ Search by name works
□ Template cards show: Name, Status, Category, Language
□ Star icon for favorites visible
□ Edit/Delete buttons appear on hover
□ Pagination works (if > 10 templates)
```

**Backend Test:**
```bash
# Get templates
curl -X GET https://apiconnect.voxprosolutions.com:8095/api/v1/communication/whatsapp/templates \
  -H "Authorization: Bearer $TOKEN"
```

#### Test Case 3.2: Create Template

| Step | Action | Expected Result | Status |
|------|--------|----------------|--------|
| 1 | Click "+ Create Template" | Modal/page opens | ⬜ |
| 2 | Leave all fields empty, submit | Validation errors appear | ⬜ |
| 3 | Fill template name | No error | ⬜ |
| 4 | Select category (Marketing/Utility/Auth) | Category selected | ⬜ |
| 5 | Select language | Language selected | ⬜ |
| 6 | Add template body with {{1}} variable | Variable placeholder accepted | ⬜ |
| 7 | Add header (optional) | Header added | ⬜ |
| 8 | Add footer (optional) | Footer added | ⬜ |
| 9 | Add buttons (optional) | Buttons added | ⬜ |
| 10 | Click Submit | Success message + template appears in list | ⬜ |
| 11 | Check Network tab | POST /templates successful | ⬜ |

**Backend Test:**
```bash
# Create template
curl -X POST https://apiconnect.voxprosolutions.com:8095/api/v1/communication/whatsapp/templates \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "test_template_001",
    "category": "MARKETING",
    "language": "en",
    "components": [
      {
        "type": "BODY",
        "text": "Hello {{1}}, welcome to our service!"
      }
    ]
  }'
```

#### Test Case 3.3: Favorite Toggle (NEWLY FIXED)

| Step | Action | Expected Result | Status |
|------|--------|----------------|--------|
| 1 | Click star icon on any template | Star becomes filled (gold color) | ⬜ |
| 2 | Check console | Shows: "⭐ Toggling favorite for template: <name>" | ⬜ |
| 3 | Check Network tab | POST /templates/{id}/favorite | ⬜ |
| 4 | Success message | "Added to favorites" notification | ⬜ |
| 5 | Refresh page | Star remains filled | ⬜ |
| 6 | Click star again | Star becomes empty | ⬜ |
| 7 | Check console | "Removed from favorites" | ⬜ |

**Backend Test:**
```bash
# Toggle favorite
curl -X POST https://apiconnect.voxprosolutions.com:8095/api/v1/templates/123/favorite \
  -H "Authorization: Bearer $TOKEN"
```

---

### 📢 MODULE 4: BROADCAST CAMPAIGNS

#### Test Case 4.1: Broadcast List
```
URL: http://192.168.1.150:81/broadcasts

✅ VERIFY:
□ Campaign list loads
□ Shows: Name, Status, Schedule, Recipients, Sent count
□ Filter by status (All, Draft, Scheduled, Sending, Completed)
□ Date range picker works
□ Click campaign → Details modal opens
□ Stats cards show: Total, Sent, Delivered, Read, Failed
```

#### Test Case 4.2: Create Broadcast

| Step | Action | Expected Result | Status |
|------|--------|----------------|--------|
| 1 | Click "+ Create Broadcast" | Wizard/form opens | ⬜ |
| 2 | Step 1: Enter campaign name | Name accepted | ⬜ |
| 3 | Select message type (Template/Flow) | Type selected | ⬜ |
| 4 | If Template: Select template | Template preview shows | ⬜ |
| 5 | Step 2: Select recipients | Options: Manual, Group, Upload CSV | ⬜ |
| 6 | If Manual: Enter phone numbers | Numbers accepted | ⬜ |
| 7 | If Group: Select contact group | Group selected | ⬜ |
| 8 | If CSV: Upload file | File uploaded + parsed | ⬜ |
| 9 | Step 3: Schedule (Now/Later) | Schedule selected | ⬜ |
| 10 | Review and Submit | Success + redirects to list | ⬜ |
| 11 | Check Network tab | POST /broadcasts successful | ⬜ |
| 12 | Check backend logs | No errors | ⬜ |

**Backend Test:**
```bash
# Create broadcast
curl -X POST https://apiconnect.voxprosolutions.com:8095/api/v1/broadcasts \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Campaign",
    "message_content": {
      "type": "template",
      "template_name": "welcome_message"
    },
    "target_type": "manual",
    "recipients": ["+1234567890", "+0987654321"],
    "schedule_type": "immediate"
  }'
```

#### Test Case 4.3: Broadcast Actions

```
✅ VERIFY:
□ View campaign → Stats modal opens
□ Edit campaign (Draft only) → Form pre-filled
□ Duplicate campaign → Copy created with "(Copy)" suffix
□ Start campaign (Draft/Paused) → Status changes to "Sending"
□ Pause campaign (Sending) → Status changes to "Paused"
□ Delete campaign → Confirmation modal → Deleted
□ View chart → Pie chart shows Sent/Delivered/Read/Failed
```

---

### 📁 MODULE 5: CONTACTS

#### Test Case 5.1: Contact List
```
URL: http://192.168.1.150:81/contacts

✅ VERIFY:
□ Contact list loads in table
□ Search by name/phone works
□ Filter by tags works
□ Columns show: Name, Phone, Email, Tags, Last Message, Actions
□ Pagination works
□ Export button functional
```

#### Test Case 5.2: Contact CRUD

| Action | Steps | Expected Result | Status |
|--------|-------|----------------|--------|
| Create | Click "+ Add Contact" → Fill form → Submit | Contact created + appears in list | ⬜ |
| Read | Click contact name | Details modal/page opens | ⬜ |
| Update | Click Edit → Modify fields → Save | Contact updated | ⬜ |
| Delete | Click Delete → Confirm | Contact removed from list | ⬜ |
| Import CSV | Upload CSV → Map columns → Import | Contacts bulk imported | ⬜ |
| Export | Click Export → Select format (CSV/Excel) | File downloads | ⬜ |

**Backend Test:**
```bash
# Create contact
curl -X POST https://apiconnect.voxprosolutions.com:8095/api/v1/contacts \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "phone_number": "+1234567890",
    "email": "john@example.com",
    "tags": ["customer", "vip"]
  }'
```

---

### 🤖 MODULE 6: BOTS

#### Test Case 6.1: Bot List
```
URL: http://192.168.1.150:81/bots

✅ VERIFY:
□ Bot list loads
□ Shows: Bot Name, Status (Active/Inactive), Triggers, Last Updated
□ Toggle status switch works
□ Edit/Delete buttons functional
```

#### Test Case 6.2: Create Bot

| Step | Action | Expected Result | Status |
|------|--------|----------------|--------|
| 1 | Click "+ Create Bot" | Bot builder opens | ⬜ |
| 2 | Enter bot name | Name accepted | ⬜ |
| 3 | Add trigger keywords | Keywords added (comma-separated) | ⬜ |
| 4 | Add response message | Message accepted | ⬜ |
| 5 | Add flow (optional) | Flow linked | ⬜ |
| 6 | Test bot | Test modal opens → Send trigger → Bot responds | ⬜ |
| 7 | Deploy bot | Status changes to Active | ⬜ |
| 8 | Check Network tab | POST /bots successful | ⬜ |

**Backend Test:**
```bash
# Create bot
curl -X POST https://apiconnect.voxprosolutions.com:8095/api/v1/whatsapp-bots \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Welcome Bot",
    "triggers": ["hi", "hello", "hey"],
    "response": "Hello! Welcome to our service. How can I help you?",
    "status": "active"
  }'
```

---

### 🔄 MODULE 7: FLOWS

#### Test Case 7.1: Flow List
```
URL: http://192.168.1.150:81/flows

✅ VERIFY:
□ Flow list loads
□ Filter by status (All, Draft, Published, Deprecated)
□ Filter by category works
□ Flow cards show: Name, Category, Status, Created date
□ Preview/Edit/Delete buttons functional
```

#### Test Case 7.2: Create Flow

| Step | Action | Expected Result | Status |
|------|--------|----------------|--------|
| 1 | Click "+ Create Flow" | Flow builder opens | ⬜ |
| 2 | Enter flow name | Name accepted | ⬜ |
| 3 | Select category | Category selected | ⬜ |
| 4 | Add screens (Form/Info) | Screens added | ⬜ |
| 5 | Configure fields (text input, dropdown, etc.) | Fields configured | ⬜ |
| 6 | Add navigation buttons | Buttons added | ⬜ |
| 7 | Preview flow | Preview modal shows flow | ⬜ |
| 8 | Publish flow | Status changes to Published | ⬜ |
| 9 | Check Network tab | POST /flows successful | ⬜ |

**Backend Test:**
```bash
# Create flow
curl -X POST https://apiconnect.voxprosolutions.com:8095/api/v1/flows \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Customer Feedback Flow",
    "category": "feedback",
    "screens": [...]
  }'
```

#### Test Case 7.3: Flow Actions (NEWLY FIXED)

```
✅ VERIFY:
□ Publish flow → Status changes + success message
□ Deprecate flow → Confirmation modal → Status changes
□ Preview flow → Flow rendered correctly
□ Analytics → Shows submission stats
□ No double-fetch on page load (check Network tab - should see only 1 GET /flows)
```

---

### 🗺️ MODULE 8: ROUTING HUB

#### Test Case 8.1: Routing Rules
```
URL: http://192.168.1.150:81/routing

✅ VERIFY:
□ Routing rules list loads
□ Tabs work: Keywords, Office Hours, Default Actions, Operators, Sequences
```

#### Test Case 8.2: Keyword Rules

| Step | Action | Expected Result | Status |
|------|--------|----------------|--------|
| 1 | Click "+ Add Keyword" | Form opens | ⬜ |
| 2 | Enter keyword (e.g., "HELP") | Keyword accepted | ⬜ |
| 3 | Select action (Bot/Flow/Template/Message) | Action selected | ⬜ |
| 4 | Configure action (select bot/flow/etc.) | Configuration saved | ⬜ |
| 5 | Save rule | Rule appears in list | ⬜ |
| 6 | Test by sending "HELP" to WhatsApp | Bot/Flow/Template triggered | ⬜ |

#### Test Case 8.3: Office Hours

```
✅ VERIFY:
□ Set working hours (9 AM - 5 PM)
□ Enable/disable office hours toggle works
□ Set auto-reply for outside hours
□ Test: Message outside hours → Auto-reply sent
□ Test: Message within hours → Normal routing
```

#### Test Case 8.4: Operators (NEWLY FIXED)

| Action | Steps | Expected Result | Status |
|--------|-------|----------------|--------|
| Create | Click "+ Add Operator" → Fill form → Save | ✅ POST /users called + operator created | ⬜ |
| Read | Page loads | ✅ GET /users called + operators list displayed | ⬜ |
| Update | Click Edit → Modify → Save | ✅ PUT /users/{id} called + operator updated | ⬜ |
| Delete | Click Delete → Confirm | ✅ DELETE /users/{id} called + operator removed | ⬜ |
| Assign | Check checkbox on operator | Operator selected for assignment | ⬜ |

#### Test Case 8.5: Default Actions (NEWLY FIXED)

```
✅ VERIFY:
□ Page loads → GET /communication/whatsapp/automation/default-action called
□ Working hours pre-filled from backend
□ Materials/settings pre-filled
□ Modify settings → Click Save
□ Check Network tab → POST /communication/whatsapp/automation/default-action
□ Success message appears
□ Refresh page → Settings persisted
```

#### Test Case 8.6: Sequences

```
✅ VERIFY:
□ Sequence list loads
□ Click "+ Create Sequence"
□ Enter sequence name + description
□ Add wait time (minutes)
□ Add message for each step
□ Total duration calculated correctly
□ Save sequence → Appears in list
□ Start sequence → Status changes to Active
```

---

### 📊 MODULE 9: ANALYTICS & REPORTS

#### Test Case 9.1: Dashboard Analytics
```
URL: http://192.168.1.150:81/analytics

✅ VERIFY:
□ Date range picker works
□ Message stats load (Sent, Delivered, Read, Failed)
□ Charts render (Line chart for messages over time)
□ Template performance table loads
□ Contact growth chart shows
□ Export report button functional
```

#### Test Case 9.2: Broadcast Reports
```
✅ VERIFY:
□ Select broadcast from dropdown
□ Stats load: Total, Sent, Delivered, Read, Failed
□ Pie chart shows distribution
□ Recipient list table shows status for each contact
□ Export report (CSV/PDF) works
```

---

### 💰 MODULE 10: BILLING DASHBOARD

#### Test Case 10.1: Billing Overview
```
URL: http://192.168.1.150:81/billing

✅ VERIFY:
□ Current balance displayed
□ Total recharges shown
□ Total usage/deductions shown
□ WhatsApp charges breakdown:
  - Marketing conversations
  - Utility conversations
  - Authentication conversations
  - Service conversations (FREE)
□ Date range filter works
```

#### Test Case 10.2: Transaction History

```
✅ VERIFY:
□ Transactions table loads
□ Columns: Date, Type (Credit/Debit), Amount, Balance After, Description, Conversation Type
□ Color coding: Credit = green, Debit = red
□ Filter by type works
□ Pagination works
□ Export transactions (CSV) works
```

#### Test Case 10.3: Message Logs

| Step | Action | Expected Result | Status |
|------|--------|----------------|--------|
| 1 | Click "Message Logs" tab | Logs table loads | ⬜ |
| 2 | Verify columns | Date, From, To, Direction, Status, Cost, Conversation Type | ⬜ |
| 3 | Check conversation types | Shows: service (FREE), marketing (CHARGED), utility (CHARGED) | ⬜ |
| 4 | Filter by date | Logs filtered | ⬜ |
| 5 | Filter by conversation type | Logs filtered | ⬜ |
| 6 | Export logs | CSV downloads | ⬜ |

**Backend Test:**
```bash
# Get billing summary
curl -X GET https://apiconnect.voxprosolutions.com:8095/api/v1/management/tenants/{tenant_id}/billing-summary \
  -H "Authorization: Bearer $TOKEN" \
  -H "X-Super-Admin: true" \
  -H "X-User-Role: super_admin"
```

---

### 👥 MODULE 11: USER MANAGEMENT

#### Test Case 11.1: User List
```
URL: http://192.168.1.150:81/users

✅ VERIFY:
□ User list loads
□ Shows: Name, Email, Role, Status, Last Login
□ Search works
□ Filter by role (Admin, User, Agent)
□ Filter by status (Active, Inactive)
```

#### Test Case 11.2: User CRUD

| Action | Steps | Expected Result | Status |
|--------|-------|----------------|--------|
| Create | Click "+ Add User" → Fill form (name, email, role, password) → Save | User created | ⬜ |
| Read | Click user name | User details modal opens | ⬜ |
| Update | Click Edit → Modify fields → Save | User updated | ⬜ |
| Delete | Click Delete → Confirm | User deleted (soft delete) | ⬜ |
| Change Role | Edit user → Change role → Save | Role updated | ⬜ |
| Reset Password | Click "Reset Password" → New password → Save | Password changed | ⬜ |

---

## 4. BACKEND API TESTING

### 🔧 API Testing with cURL

**Complete API Test Script:**

```bash
#!/bin/bash

# VConnect API Testing Script
# Run: bash api-test.sh

API_URL="https://apiconnect.voxprosolutions.com:8095/api/v1"

echo "🧪 VConnect API Testing Suite"
echo "=============================="

# 1. Test Login
echo "📝 Test 1: Login..."
LOGIN_RESPONSE=$(curl -s -X POST "$API_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "login_id": "admin@whatsapp-test.com",
    "password": "Test@123"
  }')

echo "$LOGIN_RESPONSE" | jq .

# Extract token
TOKEN=$(echo "$LOGIN_RESPONSE" | jq -r '.data.token')

if [ "$TOKEN" = "null" ] || [ -z "$TOKEN" ]; then
  echo "❌ Login failed! Exiting..."
  exit 1
fi

echo "✅ Login successful! Token: ${TOKEN:0:20}..."
echo ""

# 2. Test Get Users
echo "📝 Test 2: Get Users..."
curl -s -X GET "$API_URL/users" \
  -H "Authorization: Bearer $TOKEN" | jq .
echo ""

# 3. Test Get Templates
echo "📝 Test 3: Get Templates..."
curl -s -X GET "$API_URL/communication/whatsapp/templates" \
  -H "Authorization: Bearer $TOKEN" | jq .
echo ""

# 4. Test Get Contacts
echo "📝 Test 4: Get Contacts..."
curl -s -X GET "$API_URL/contacts" \
  -H "Authorization: Bearer $TOKEN" | jq .
echo ""

# 5. Test Get Broadcasts
echo "📝 Test 5: Get Broadcasts..."
curl -s -X GET "$API_URL/broadcasts" \
  -H "Authorization: Bearer $TOKEN" | jq .
echo ""

# 6. Test Get Flows
echo "📝 Test 6: Get Flows..."
curl -s -X GET "$API_URL/flows" \
  -H "Authorization: Bearer $TOKEN" | jq .
echo ""

# 7. Test Get Bots
echo "📝 Test 7: Get Bots..."
curl -s -X GET "$API_URL/whatsapp-bots" \
  -H "Authorization: Bearer $TOKEN" | jq .
echo ""

# 8. Test Get Agent Conversations
echo "📝 Test 8: Get Agent Conversations..."
curl -s -X GET "$API_URL/whatsapp-agents/conversations" \
  -H "Authorization: Bearer $TOKEN" | jq .
echo ""

# 9. Test Analytics Dashboard
echo "📝 Test 9: Get Analytics Dashboard..."
curl -s -X GET "$API_URL/analytics/dashboard" \
  -H "Authorization: Bearer $TOKEN" | jq .
echo ""

# 10. Test Logout
echo "📝 Test 10: Logout..."
curl -s -X POST "$API_URL/auth/logout" \
  -H "Authorization: Bearer $TOKEN" | jq .
echo ""

echo "✅ All API tests completed!"
```

**Save this as:** `/var/www/html/waba-business-source/api-test.sh`
**Run with:** `bash api-test.sh`

---

## 5. INTEGRATION TESTING

### 🔗 Test Case: End-to-End Message Flow

**Scenario: Send a template message via broadcast and track billing**

| Step | Module | Action | Verify | Status |
|------|--------|--------|--------|--------|
| 1 | Templates | Create new template | Template status: Pending/Approved | ⬜ |
| 2 | Contacts | Import 10 test contacts | Contacts appear in list | ⬜ |
| 3 | Broadcast | Create broadcast with template | Broadcast created | ⬜ |
| 4 | Broadcast | Start broadcast | Status: Sending | ⬜ |
| 5 | Backend | Check logs | No errors | ⬜ |
| 6 | WhatsApp | Receive messages on test numbers | Messages received | ⬜ |
| 7 | Analytics | Check sent count | Count = 10 | ⬜ |
| 8 | Billing | Check message logs | All messages show conversation_type: "marketing" | ⬜ |
| 9 | Billing | Check deductions | Balance deducted correctly | ⬜ |
| 10 | Reports | Export report | Report shows all 10 messages | ⬜ |

---

## 6. BILLING SYSTEM TESTING (CRITICAL)

### 💵 Test Case 6.1: Conversation Type Billing

**Setup:**
1. Get a test WhatsApp number
2. Send a message FROM that number to your business number
3. Wait 25+ hours (or manually change last_message_timestamp in database)

**Test Scenarios:**

| Scenario | Last Message Time | Action | Expected conversation_type | Expected Cost | Status |
|----------|------------------|--------|---------------------------|---------------|--------|
| A | < 24 hours ago | Send text message | "service" | FREE | ⬜ |
| B | < 24 hours ago | Send image | "service" | FREE | ⬜ |
| C | > 24 hours ago | Try to send text | BLOCKED (modal appears) | N/A | ⬜ |
| D | > 24 hours ago | Send template | "marketing" or "utility" | CHARGED | ⬜ |
| E | No messages yet | Send text | "service" | FREE | ⬜ |

**Backend Verification:**
```sql
-- Check message logs
SELECT
  msg_from,
  msg_to,
  msg_direction,
  cost,
  conversation_type,
  is_free,
  created_at
FROM message_logs
WHERE msg_to = '+YOUR_BUSINESS_NUMBER'
ORDER BY created_at DESC
LIMIT 10;
```

**Expected Results:**
- Service conversations: `is_free = 1`, `cost = 0.000`
- Marketing conversations: `is_free = 0`, `cost > 0`
- Utility conversations: `is_free = 0`, `cost > 0`

### 💵 Test Case 6.2: Billing Dashboard Accuracy

```
✅ VERIFY:
□ Current balance = Sum of recharges - Sum of deductions
□ WhatsApp charges = Sum of (marketing + utility + authentication costs)
□ Service conversations don't appear in charges
□ Conversation breakdown adds up to total charges
□ Transaction history shows all debits/credits
□ Message logs show correct conversation_type for each message
```

**SQL Verification:**
```sql
-- Verify balance calculation
SELECT
  (SELECT IFNULL(SUM(amount), 0) FROM transactions WHERE type = 'credit' AND tenant_id = 1) AS total_recharges,
  (SELECT IFNULL(SUM(amount), 0) FROM transactions WHERE type = 'debit' AND tenant_id = 1) AS total_deductions,
  (SELECT IFNULL(SUM(amount), 0) FROM transactions WHERE type = 'credit' AND tenant_id = 1) -
  (SELECT IFNULL(SUM(amount), 0) FROM transactions WHERE type = 'debit' AND tenant_id = 1) AS current_balance;

-- Verify conversation type charges
SELECT
  conversation_type,
  COUNT(*) AS message_count,
  SUM(cost) AS total_cost
FROM message_logs
WHERE tenant_id = 1
  AND msg_direction = 'outbound'
  AND created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
GROUP BY conversation_type;
```

---

## 7. COMMON ISSUES & FIXES

### 🐛 Issue #1: CORS Error

**Symptom:**
```
Access to XMLHttpRequest at 'https://api...' from origin 'http://192.168.1.150:81'
has been blocked by CORS policy
```

**Check:**
```bash
cat /var/www/html/vconnect_waba/app/Config/Cors.php | grep allowedOrigins
```

**Fix:**
```php
// In /var/www/html/vconnect_waba/app/Config/Cors.php
public $allowedOrigins = [
    'http://192.168.1.150:81',
    'http://localhost:81'
];
```

---

### 🐛 Issue #2: Token Not Stored

**Symptom:**
User logs in successfully but page redirects back to login

**Check:**
```javascript
// Open browser console
localStorage.getItem('token')
// Should show JWT token, if null → token not being stored
```

**Fix:**
Check `/var/www/html/waba-business-source/src/actions/Userauth/signIn.js`:
```javascript
// Ensure after login success:
localStorage.setItem('token', response.data.token);
localStorage.setItem('userId', response.data.user.id);
localStorage.setItem('tenant_id', response.data.tenant.id);
```

---

### 🐛 Issue #3: 401 Unauthorized on API Calls

**Symptom:**
All API calls fail with 401 even after login

**Check:**
```bash
# Test if token is valid
TOKEN="<token_from_localStorage>"
curl -X GET https://apiconnect.voxprosolutions.com:8095/api/v1/auth/validate \
  -H "Authorization: Bearer $TOKEN"
```

**Fix:**
1. Check if Authorization header is sent: Network tab → Headers → Request Headers
2. Verify backend token validation: `/var/www/html/vconnect_waba/app/Filters/AuthFilter.php`
3. Check token expiration: JWT tokens expire after X hours

---

### 🐛 Issue #4: conversation_type Not Sent

**Symptom:**
Messages sent but billing dashboard shows all as service (free)

**Check:**
```javascript
// Open browser console while sending message
// Should see: "📤 Sending message with billing: {conversation_type: 'service'}"
```

**Fix:**
Verify ChatFooter.jsx changes applied:
```bash
grep -n "conversation_type" /var/www/html/waba-business-source/src/components/container/WhatsApp/chatfooter/ChatFooter.jsx
```

---

### 🐛 Issue #5: 24-Hour Window Not Working

**Symptom:**
Can still send regular messages after 24 hours (no modal appears)

**Check:**
```javascript
// Test the helper function manually in console:
const contact = {last_message_at: "2025-01-01T10:00:00Z"}; // Old date
const checkConversationWindow = () => {
  const lastMessageTime = contact?.last_message_at;
  const now = new Date();
  const lastMessage = new Date(lastMessageTime);
  const hoursSinceLastMessage = (now - lastMessage) / (1000 * 60 * 60);
  console.log("Hours since last message:", hoursSinceLastMessage);
  return hoursSinceLastMessage > 24;
};
console.log("Is expired?", checkConversationWindow());
```

**Fix:**
1. Verify contact object has `last_message_at` or `last_message_timestamp` field
2. Check backend returns this field in conversation API
3. Test with manual timestamp override

---

### 🐛 Issue #6: Media Upload Fails

**Symptom:**
Image/video upload shows loading forever or fails

**Check:**
```bash
# Check media directory permissions
ls -la /var/www/html/vconnect_waba/writable/uploads/
# Should be writable by www-data

# Check PHP upload limits
php -i | grep upload_max_filesize
php -i | grep post_max_size
```

**Fix:**
```bash
# Set correct permissions
sudo chown -R www-data:www-data /var/www/html/vconnect_waba/writable/
sudo chmod -R 755 /var/www/html/vconnect_waba/writable/

# Increase PHP limits in php.ini
upload_max_filesize = 50M
post_max_size = 50M
```

---

### 🐛 Issue #7: Template Not Sending

**Symptom:**
Template selected but send fails or nothing happens

**Check:**
```javascript
// Console should show:
// "📤 Sending template: {template: {name: '...', language: {...}}}"
```

**Fix:**
1. Verify template is APPROVED status
2. Check template variables are filled (if any)
3. Verify WhatsApp Business API credentials configured
4. Check backend logs for WhatsApp API errors

---

### 🐛 Issue #8: WebSocket Connection Failed

**Symptom:**
Real-time messages not updating, must refresh page

**Check:**
```javascript
// Browser console → Network tab → WS (WebSocket)
// Should see connection to ws://... or wss://...
```

**Fix:**
Check `/var/www/html/waba-business-source/src/services/websocket/socketService.js`:
```javascript
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://192.168.1.150:8095';
```

Verify backend WebSocket server running:
```bash
netstat -tulnp | grep 8095
```

---

## 8. PERFORMANCE TESTING

### ⚡ Page Load Time

**Target: < 3 seconds for any page**

```javascript
// Run in browser console
performance.timing.loadEventEnd - performance.timing.navigationStart
// Should be < 3000 ms
```

### ⚡ API Response Time

**Target: < 500ms for most endpoints**

```bash
# Test API speed
time curl -X GET https://apiconnect.voxprosolutions.com:8095/api/v1/users \
  -H "Authorization: Bearer $TOKEN"

# Should return in < 500ms
```

### ⚡ Database Query Performance

```sql
-- Check slow queries
SELECT * FROM mysql.slow_log
WHERE query_time > 1
ORDER BY start_time DESC
LIMIT 10;

-- Optimize if needed:
ANALYZE TABLE messages;
OPTIMIZE TABLE messages;
```

---

## 9. SECURITY TESTING

### 🔒 SQL Injection Test

```bash
# Try SQL injection in login
curl -X POST https://apiconnect.voxprosolutions.com:8095/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "login_id": "admin@test.com OR 1=1--",
    "password": "anything"
  }'

# Expected: Should fail with "Invalid credentials" (not SQL error)
```

### 🔒 XSS Test

```
In any text input, try:
<script>alert('XSS')</script>

Expected: Should be sanitized/escaped, not executed
```

### 🔒 CSRF Test

```
1. Get auth token from one browser
2. Try to use it in another browser (different session)
Expected: Should fail (token tied to session)
```

### 🔒 Rate Limiting Test

```bash
# Send 100 requests rapidly
for i in {1..100}; do
  curl -X POST https://apiconnect.voxprosolutions.com:8095/api/v1/auth/login \
    -H "Content-Type: application/json" \
    -d '{"login_id":"admin@test.com","password":"wrong"}' &
done

# Expected: After ~10-20 requests, should get rate limit error
```

---

## 10. FINAL CHECKLIST

### ✅ Pre-Production Checklist

```
□ All API endpoints tested with curl
□ All modules manually tested
□ No console errors on any page
□ No 404 errors in Network tab
□ All forms validated (empty fields, wrong format, etc.)
□ All CRUD operations working (Create, Read, Update, Delete)
□ Pagination working on all list pages
□ Search/filter working on all list pages
□ Export functionality tested (CSV, PDF)
□ Import functionality tested (CSV upload)
□ Real-time updates working (WebSocket)
□ Billing calculations accurate
□ conversation_type sent with all messages
□ 24-hour window enforcement working
□ Template favorite toggle working
□ Flow deprecate working (no double-fetch)
□ Operator CRUD working with API
□ Default Action save/load working
□ Mobile responsive (test on phone/tablet)
□ Cross-browser tested (Chrome, Firefox, Safari, Edge)
□ Backend logs checked (no errors)
□ Database queries optimized
□ Security tests passed
□ Performance benchmarks met
```

### 📊 Test Coverage Report

After testing, create a report:

```markdown
# Test Results Summary

**Date:** 2025-01-XX
**Tester:** [Name]
**Environment:** Production/Staging

## Results

| Module | Tests Passed | Tests Failed | Coverage |
|--------|-------------|--------------|----------|
| Authentication | X/Y | Z | XX% |
| Dashboard | X/Y | Z | XX% |
| WhatsApp Chat | X/Y | Z | XX% |
| Templates | X/Y | Z | XX% |
| Broadcasts | X/Y | Z | XX% |
| Contacts | X/Y | Z | XX% |
| Bots | X/Y | Z | XX% |
| Flows | X/Y | Z | XX% |
| Routing Hub | X/Y | Z | XX% |
| Analytics | X/Y | Z | XX% |
| Billing | X/Y | Z | XX% |
| User Management | X/Y | Z | XX% |

**Overall Coverage:** XX%

## Critical Issues Found

1. [Issue description]
   - Severity: High/Medium/Low
   - Steps to reproduce:
   - Expected vs Actual:
   - Status: Open/Fixed

## Recommendations

1. [Recommendation]
2. [Recommendation]
```

---

## 🎯 TESTING PRIORITY LEVELS

### 🔴 CRITICAL (Must test first)

1. Authentication & Login
2. WhatsApp message sending (with 24-hour window)
3. Billing calculation accuracy
4. Template sending
5. Broadcast sending

### 🟡 HIGH (Test second)

1. Contact management
2. Bot creation & testing
3. Flow creation & publishing
4. Routing hub configuration
5. Analytics accuracy

### 🟢 MEDIUM (Test third)

1. User management
2. Export/import functionality
3. Search/filter on all pages
4. Pagination
5. Visual UI elements

### ⚪ LOW (Test last)

1. Tooltip text
2. Animation smoothness
3. Icon sizing
4. Color consistency

---

**END OF COMPREHENSIVE TESTING GUIDE**
