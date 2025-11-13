# 🚀 DEVELOPER QUICK TESTING CHECKLIST

## Before Starting Development

```bash
# 1. Check both servers are running
curl http://192.168.1.150:81/  # Frontend
curl https://apiconnect.voxprosolutions.com:8095/api/v1/health  # Backend

# 2. Run quick test
bash quick-test.sh

# 3. Check for errors in browser console
# Open http://192.168.1.150:81/ → F12 → Console → Should be clean
```

---

## Daily Testing Routine (5 minutes)

### ✅ EVERY MORNING:

```
□ Login to app successfully
□ Check dashboard loads
□ Send 1 test message in agent panel
□ Verify conversation_type appears in console
□ Check billing dashboard for new entry
□ Check no console errors
```

**Quick Command:**
```bash
bash quick-test.sh && google-chrome http://192.168.1.150:81/
```

---

## After Code Changes

### ✅ IF YOU MODIFIED FRONTEND:

```
□ Refresh browser (Ctrl+Shift+R to clear cache)
□ Check console for errors
□ Test the specific feature you changed
□ Check Network tab for API calls
□ Verify no broken UI elements
```

### ✅ IF YOU MODIFIED BACKEND:

```bash
# Test the specific endpoint you changed
curl -X GET/POST/PUT/DELETE https://apiconnect.voxprosolutions.com:8095/api/v1/YOUR_ENDPOINT \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"your": "data"}'

# Check backend logs
tail -f /var/www/html/vconnect_waba/writable/logs/log-$(date +%Y-%m-%d).log
```

### ✅ IF YOU MODIFIED BILLING LOGIC:

```
□ Send a test message
□ Check console shows correct conversation_type
□ Check billing dashboard shows entry
□ Run SQL query to verify:

mysql -u root -p vconnect_waba -e "
  SELECT msg_from, msg_to, conversation_type, cost, is_free
  FROM message_logs
  ORDER BY created_at DESC LIMIT 5;
"
```

---

## Before Committing Code

### ✅ PRE-COMMIT CHECKLIST:

```
□ No console errors
□ No 404s in Network tab
□ No PHP errors in backend logs
□ All modified features tested manually
□ Run quick-test.sh → all pass
□ Code formatted/linted
```

**Quick Commands:**
```bash
# Frontend
cd /var/www/html/waba-business-source
npm run lint

# Backend
cd /var/www/html/vconnect_waba
php spark migrate:status  # Check migrations

# Run tests
bash quick-test.sh
```

---

## When Fixing a Bug

### ✅ BUG FIX WORKFLOW:

1. **Reproduce the bug**
   ```
   □ Document exact steps to reproduce
   □ Check console for errors
   □ Check Network tab for failed requests
   □ Check backend logs
   ```

2. **Identify root cause**
   ```
   □ Frontend issue? → Check component code
   □ Backend issue? → Check controller/model
   □ Database issue? → Check query
   □ Integration issue? → Check API call
   ```

3. **Fix and verify**
   ```
   □ Apply fix
   □ Test original bug scenario
   □ Test related features
   □ Check no new errors introduced
   □ Run quick-test.sh
   ```

4. **Document**
   ```
   □ Update CHANGELOG.md or comments
   □ Add code comments explaining fix
   □ Update tests if needed
   ```

---

## Common Quick Tests

### 🔍 Test Authentication
```bash
TOKEN=$(curl -s -X POST https://apiconnect.voxprosolutions.com:8095/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"login_id":"admin@whatsapp-test.com","password":"Test@123"}' | jq -r '.data.token')

echo "Token: $TOKEN"
```

### 🔍 Test Message Send with Billing
```bash
curl -X POST https://apiconnect.voxprosolutions.com:8095/api/v1/whatsapp-agents/messages/send \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "messaging_product": "whatsapp",
    "to": "+1234567890",
    "type": "text",
    "text": {"body": "Test"},
    "conversation_type": "service"
  }' | jq .
```

### 🔍 Test Get Users
```bash
curl -X GET https://apiconnect.voxprosolutions.com:8095/api/v1/users \
  -H "Authorization: Bearer $TOKEN" | jq .
```

### 🔍 Check Database
```bash
mysql -u root -p vconnect_waba -e "
  SELECT TABLE_NAME, TABLE_ROWS
  FROM information_schema.TABLES
  WHERE TABLE_SCHEMA = 'vconnect_waba'
  ORDER BY TABLE_ROWS DESC;
"
```

### 🔍 Check Billing Balance
```bash
mysql -u root -p vconnect_waba -e "
  SELECT
    (SELECT SUM(amount) FROM transactions WHERE type='credit' AND tenant_id=1) AS recharges,
    (SELECT SUM(amount) FROM transactions WHERE type='debit' AND tenant_id=1) AS deductions,
    (SELECT SUM(amount) FROM transactions WHERE type='credit' AND tenant_id=1) -
    (SELECT SUM(amount) FROM transactions WHERE type='debit' AND tenant_id=1) AS balance;
"
```

---

## Emergency Debugging

### 🚨 IF EVERYTHING IS BROKEN:

```bash
# 1. Check if servers are running
ps aux | grep node  # Frontend (Vite)
ps aux | grep php   # Backend (PHP)

# 2. Check logs
tail -100 /var/www/html/waba-business-source/logs/vite.log
tail -100 /var/www/html/vconnect_waba/writable/logs/log-$(date +%Y-%m-%d).log

# 3. Check database
mysql -u root -p vconnect_waba -e "SELECT 1;"

# 4. Restart everything
cd /var/www/html/waba-business-source && npm run dev &
cd /var/www/html/vconnect_waba && php spark serve --host=localhost --port=8095 &
```

### 🚨 IF LOGIN DOESN'T WORK:

```bash
# Check user exists
mysql -u root -p vconnect_waba -e "
  SELECT id, email, status FROM users WHERE email='admin@whatsapp-test.com';
"

# Check token generation
curl -X POST https://apiconnect.voxprosolutions.com:8095/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"login_id":"admin@whatsapp-test.com","password":"Test@123"}' -v

# Check CORS
curl -I -X OPTIONS https://apiconnect.voxprosolutions.com:8095/api/v1/auth/login \
  -H "Origin: http://192.168.1.150:81"
```

### 🚨 IF MESSAGES NOT SENDING:

```bash
# Check WhatsApp API credentials
mysql -u root -p vconnect_waba -e "
  SELECT phone_number_id, access_token
  FROM whatsapp_credentials
  WHERE tenant_id=1;
"

# Check backend logs for WhatsApp API errors
tail -50 /var/www/html/vconnect_waba/writable/logs/log-$(date +%Y-%m-%d).log | grep -i whatsapp
```

---

## Performance Quick Check

### ✅ PAGE LOAD TIME (Should be < 3 seconds)

```javascript
// Run in browser console
performance.timing.loadEventEnd - performance.timing.navigationStart
```

### ✅ API RESPONSE TIME (Should be < 500ms)

```bash
time curl -X GET https://apiconnect.voxprosolutions.com:8095/api/v1/users \
  -H "Authorization: Bearer $TOKEN" -o /dev/null -s
```

### ✅ DATABASE QUERY TIME

```bash
mysql -u root -p vconnect_waba -e "
  SELECT
    ROUND(SUM(query_time), 2) AS total_time,
    ROUND(AVG(query_time), 4) AS avg_time,
    COUNT(*) AS query_count
  FROM mysql.slow_log
  WHERE start_time >= DATE_SUB(NOW(), INTERVAL 1 HOUR);
"
```

---

## Testing Shortcuts

### 📋 Copy-Paste Test Commands:

```bash
# Full API test (2 minutes)
bash api-full-test.sh

# Quick smoke test (30 seconds)
bash quick-test.sh

# Test specific module (replace MODULE):
# Login
curl -X POST https://apiconnect.voxprosolutions.com:8095/api/v1/auth/login -H "Content-Type: application/json" -d '{"login_id":"admin@whatsapp-test.com","password":"Test@123"}'

# Users
curl -X GET https://apiconnect.voxprosolutions.com:8095/api/v1/users -H "Authorization: Bearer $TOKEN"

# Templates
curl -X GET https://apiconnect.voxprosolutions.com:8095/api/v1/communication/whatsapp/templates -H "Authorization: Bearer $TOKEN"

# Contacts
curl -X GET https://apiconnect.voxprosolutions.com:8095/api/v1/contacts -H "Authorization: Bearer $TOKEN"

# Broadcasts
curl -X GET https://apiconnect.voxprosolutions.com:8095/api/v1/broadcasts -H "Authorization: Bearer $TOKEN"
```

---

## Browser DevTools Shortcuts

### 🔧 Essential DevTools Commands:

```javascript
// Clear localStorage (logout)
localStorage.clear()

// Check auth data
console.log({
  token: localStorage.getItem('token'),
  userId: localStorage.getItem('userId'),
  tenantId: localStorage.getItem('tenant_id')
})

// Monitor all API calls
const originalFetch = window.fetch;
window.fetch = function(...args) {
  console.log('API Call:', args[0]);
  return originalFetch(...args);
}

// Find React component instance
$r  // In Elements tab, select component, then use $r in console

// Network performance
performance.getEntriesByType('resource').forEach(r => {
  if (r.duration > 1000) console.log('Slow:', r.name, r.duration + 'ms')
})
```

---

## Quick Reference: File Locations

```
Frontend:
├── Main: /var/www/html/waba-business-source/
├── Components: src/components/container/
├── API Service: src/services/api/whatsappAPI.js
├── Redux Actions: src/actions/
├── Vite Config: vite.config.js
└── Logs: logs/vite.log

Backend:
├── Main: /var/www/html/vconnect_waba/
├── Controllers: app/Controllers/Api/
├── Models: app/Models/
├── Routes: app/Config/Routes.php
├── CORS: app/Config/Cors.php
└── Logs: writable/logs/log-YYYY-MM-DD.log

Database:
└── Name: vconnect_waba
```

---

## Testing Priority Matrix

| Priority | When to Test | Time Required |
|----------|-------------|---------------|
| 🔴 **CRITICAL** | Before every commit | 2 min |
| 🟡 **HIGH** | Daily | 5 min |
| 🟢 **MEDIUM** | Weekly | 15 min |
| ⚪ **LOW** | Before release | 30 min |

---

## Quick Help

**Problem?** → Check this flow:
1. Console errors? → Frontend issue
2. Network tab red? → API/Backend issue
3. 401 errors? → Authentication issue
4. 500 errors? → Backend/Database issue
5. Slow loading? → Performance issue

**Still stuck?**
1. Check COMPREHENSIVE_TESTING_GUIDE.md
2. Check backend logs
3. Run `bash quick-test.sh`
4. Ask team lead

---

**Last Updated:** $(date)
**Your Name:** _______________
**Current Sprint:** _______________
