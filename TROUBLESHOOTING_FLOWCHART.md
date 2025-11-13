# 🔍 TROUBLESHOOTING FLOWCHART

## START HERE: What's the Problem?

```
┌─────────────────────────────────────┐
│  WHAT ISN'T WORKING?                │
└─────────────────────────────────────┘
           ↓
    ┌──────┴──────┐
    │             │
    ↓             ↓
[Login]      [Features]
    │             │
    └──────┬──────┘
           ↓
    [Continue below]
```

---

## FLOWCHART 1: LOGIN ISSUES

```
┌─────────────────────┐
│   Can't Login?      │
└─────────────────────┘
          ↓
    ┌─────┴─────┐
    │ What error? │
    └─────┬─────┘
          │
    ┌─────┼─────────┬─────────┬──────────┐
    │     │         │         │          │
    ↓     ↓         ↓         ↓          ↓
[CORS] [401]    [Network] [500]    [No Error]
    │     │         │         │          │
    ↓     ↓         ↓         ↓          ↓
```

### ❌ CORS ERROR
**Symptom:** "Access blocked by CORS policy"

**Fix:**
```bash
# 1. Check CORS config
cat /var/www/html/vconnect_waba/app/Config/Cors.php

# 2. Should contain:
public $allowedOrigins = [
    'http://192.168.1.150:81',
    'http://localhost:81'
];

# 3. Restart backend
cd /var/www/html/vconnect_waba
php spark serve --port=8095
```

### ❌ 401 UNAUTHORIZED
**Symptom:** Login returns 401 error

**Fix:**
```bash
# 1. Check user exists
mysql -u root -p vconnect_waba -e "
  SELECT id, email, status FROM users WHERE email='admin@whatsapp-test.com';
"

# 2. If not exists, seed database
cd /var/www/html/vconnect_waba
php spark db:seed UsersSeeder

# 3. Try login again
```

### ❌ NETWORK ERROR
**Symptom:** "Network request failed" or ERR_CONNECTION_REFUSED

**Fix:**
```bash
# 1. Check backend running
curl https://apiconnect.voxprosolutions.com:8095/api/v1/health

# 2. If fails, start backend
cd /var/www/html/vconnect_waba
php spark serve --host=localhost --port=8095 &

# 3. Check firewall
sudo ufw status
sudo ufw allow 8095
```

### ❌ 500 SERVER ERROR
**Symptom:** Login returns 500 error

**Fix:**
```bash
# 1. Check backend logs
tail -50 /var/www/html/vconnect_waba/writable/logs/log-$(date +%Y-%m-%d).log

# 2. Common causes:
#    - Database connection failed
#    - PHP error in controller
#    - Missing .env configuration

# 3. Check database
mysql -u root -p vconnect_waba -e "SELECT 1;"
```

### ❌ NO ERROR BUT REDIRECTS BACK
**Symptom:** Login succeeds but redirects back to login page

**Fix:**
```javascript
// 1. Open browser console
localStorage.getItem('token')
// Should show JWT token

// 2. If null, check signIn.js
// File: /var/www/html/waba-business-source/src/actions/Userauth/signIn.js
// Should have:
localStorage.setItem('token', response.data.token);

// 3. Check AuthGuard.jsx
// Should validate token before redirecting
```

---

## FLOWCHART 2: MESSAGE SENDING ISSUES

```
┌─────────────────────────┐
│ Messages Not Sending?   │
└─────────────────────────┘
          ↓
    ┌─────┴─────┐
    │ Type?     │
    └─────┬─────┘
          │
    ┌─────┼─────────┬──────────┐
    │     │         │          │
    ↓     ↓         ↓          ↓
[Text] [Media] [Template] [Forward]
```

### ❌ TEXT MESSAGE NOT SENDING

**Diagnostic Steps:**
```javascript
// 1. Open browser console, send message
// Look for this log:
"📤 Sending message with billing: {conversation_type: ...}"

// 2. Check what you see:
```

**Case A: No log appears**
```javascript
// Problem: handleSendMessage not called
// Fix: Check ChatFooter.jsx line 566
// Verify function exists and is bound to send button
```

**Case B: Log shows but API fails**
```bash
# Check Network tab → Find POST request
# Response code?
#   - 401 → Token expired, re-login
#   - 500 → Check backend logs
#   - 400 → Check request payload

# Backend logs:
tail -f /var/www/html/vconnect_waba/writable/logs/log-$(date +%Y-%m-%d).log
```

**Case C: Log shows but no conversation_type**
```bash
# Problem: ChatFooter.jsx changes not applied
# Fix: Verify file modified
grep -n "conversation_type" /var/www/html/waba-business-source/src/components/container/WhatsApp/chatfooter/ChatFooter.jsx

# Should see conversation_type on lines:
# - 598 (reply)
# - 636 (regular text)
# - 314, 326, 339, 353, 365 (media)
```

### ❌ 24-HOUR WINDOW NOT BLOCKING

**Symptom:** Can send regular messages even after 24 hours

**Diagnostic:**
```javascript
// 1. Check contact object has timestamp
console.log(contact?.last_message_at);
// Should show: "2025-01-01T10:00:00Z"

// 2. Manually test helper function
const checkConversationWindow = () => {
  // ... (copy from ChatFooter.jsx)
};
console.log(checkConversationWindow());
// Should return {isExpired: true, requiresTemplate: true}
```

**Fix:**
```bash
# 1. Verify helper function exists
grep -A 30 "checkConversationWindow" /var/www/html/waba-business-source/src/components/container/WhatsApp/chatfooter/ChatFooter.jsx

# 2. Verify it's called before sending
grep -B 5 -A 10 "windowStatus.requiresTemplate" /var/www/html/waba-business-source/src/components/container/WhatsApp/chatfooter/ChatFooter.jsx

# 3. Check backend returns timestamp
curl -X GET https://apiconnect.voxprosolutions.com:8095/api/v1/whatsapp-agents/conversations \
  -H "Authorization: Bearer $TOKEN" | jq '.[0].last_message_at'
```

---

## FLOWCHART 3: BILLING ISSUES

```
┌─────────────────────────┐
│ Billing Not Working?    │
└─────────────────────────┘
          ↓
    ┌─────┴─────┐
    │ What?     │
    └─────┬─────┘
          │
    ┌─────┼─────────┬──────────┐
    │     │         │          │
    ↓     ↓         ↓          ↓
[Balance] [Logs]  [Type]   [Deduction]
```

### ❌ BALANCE NOT SHOWING

**Fix:**
```sql
-- 1. Check transactions table exists
mysql -u root -p vconnect_waba -e "DESCRIBE transactions;"

-- 2. Check if there are transactions
mysql -u root -p vconnect_waba -e "
  SELECT * FROM transactions WHERE tenant_id=1 ORDER BY created_at DESC LIMIT 5;
"

-- 3. Calculate balance manually
mysql -u root -p vconnect_waba -e "
  SELECT
    (SELECT SUM(amount) FROM transactions WHERE type='credit' AND tenant_id=1) AS credits,
    (SELECT SUM(amount) FROM transactions WHERE type='debit' AND tenant_id=1) AS debits;
"
```

### ❌ MESSAGE LOGS EMPTY

**Fix:**
```sql
-- 1. Check message_logs table
mysql -u root -p vconnect_waba -e "DESCRIBE message_logs;"

-- 2. Check if backend is logging
mysql -u root -p vconnect_waba -e "
  SELECT COUNT(*) FROM message_logs WHERE created_at >= DATE_SUB(NOW(), INTERVAL 1 DAY);
"

-- 3. Send a test message, then check
mysql -u root -p vconnect_waba -e "
  SELECT * FROM message_logs ORDER BY created_at DESC LIMIT 1;
"
```

### ❌ conversation_type IS NULL

**Fix:**
```bash
# 1. Check frontend sends it
# Browser console → Network tab → Find POST /messages/send
# Payload should include: conversation_type: "service"

# 2. Check backend receives it
tail -f /var/www/html/vconnect_waba/writable/logs/log-$(date +%Y-%m-%d).log | grep conversation_type

# 3. Verify ChatFooter.jsx changes
git diff /var/www/html/waba-business-source/src/components/container/WhatsApp/chatfooter/ChatFooter.jsx
```

### ❌ ALL MESSAGES SHOWING AS "service" (FREE)

**Problem:** Even templates showing as service (should be marketing)

**Fix:**
```javascript
// Check template send in ChatFooter.jsx line 209
// Should have:
conversation_type: "marketing"  // NOT "service"

// For regular messages within 24h:
conversation_type: "service"  // Correct (FREE)

// For messages outside 24h:
// Should be blocked, or if template:
conversation_type: "utility" or "marketing"  // Correct (CHARGED)
```

---

## FLOWCHART 4: FEATURE NOT LOADING

```
┌─────────────────────────┐
│ Feature Not Loading?    │
└─────────────────────────┘
          ↓
    ┌─────┴─────┐
    │ Check     │
    └─────┬─────┘
          │
    ┌─────┼─────────┬──────────┐
    │     │         │          │
    ↓     ↓         ↓          ↓
[Console] [Network] [Redux] [Component]
```

### Step 1: CHECK CONSOLE
```javascript
// F12 → Console tab
// Look for:
❌ Uncaught TypeError: Cannot read property 'X' of undefined
❌ Module not found: Can't resolve 'X'
❌ Failed to compile

// Common fixes:
// 1. Refresh with cache clear: Ctrl+Shift+R
// 2. Check imports are correct
// 3. Check component file exists
```

### Step 2: CHECK NETWORK TAB
```javascript
// F12 → Network tab → Filter by Fetch/XHR
// Look for:
❌ 404 - Endpoint doesn't exist
❌ 401 - Not authenticated
❌ 500 - Server error
❌ Pending (red) - Request failed

// Click failed request → Response tab
// Read error message
```

### Step 3: CHECK REDUX (if applicable)
```javascript
// Install Redux DevTools extension
// Check:
// 1. Action dispatched?
// 2. Reducer updated state?
// 3. Component reading correct state?

// Example:
// If templates not loading:
console.log(useSelector(state => state.templateSlice))
```

### Step 4: CHECK COMPONENT
```bash
# 1. Check component file exists
ls -la /var/www/html/waba-business-source/src/components/container/MODULE/

# 2. Check imported in routes
grep -r "import.*Component" /var/www/html/waba-business-source/src/

# 3. Check route defined
cat /var/www/html/waba-business-source/src/routes/index.jsx
```

---

## DECISION TREE: QUICK DIAGNOSIS

```
START: Something is broken
    ↓
    Does page load?
    ↓
    YES → Go to "Feature Issue"
    NO  → Go to "Page Won't Load"

Feature Issue:
    ↓
    Is it in console?
    ↓
    YES → JavaScript error → Fix code
    NO  → Check Network tab
           ↓
           RED requests?
           ↓
           YES → API issue → Check backend
           NO  → UI issue → Check component

Page Won't Load:
    ↓
    Check frontend server
    ↓
    Running? NO → Start: npm run dev
             YES → Check browser URL
                   ↓
                   Correct? NO → Use http://192.168.1.150:81
                            YES → Check console errors
```

---

## QUICK FIX COMMANDS

```bash
# Nuclear option (restart everything)
pkill -f node
pkill -f php
cd /var/www/html/waba-business-source && npm run dev &
cd /var/www/html/vconnect_waba && php spark serve --port=8095 &

# Check if services running
ps aux | grep -E 'node|php'

# Check ports in use
netstat -tulnp | grep -E '81|8095'

# Clear browser cache
# Ctrl+Shift+Delete → Clear cache → Hard refresh (Ctrl+Shift+R)

# Reset database to known state (CAUTION!)
cd /var/www/html/vconnect_waba
php spark migrate:rollback
php spark migrate
php spark db:seed UsersSeeder
```

---

## WHEN ALL ELSE FAILS

1. **Check the basics:**
   ```bash
   ./quick-test.sh
   ```

2. **Read the logs:**
   ```bash
   # Frontend
   tail -100 /var/www/html/waba-business-source/logs/*.log

   # Backend
   tail -100 /var/www/html/vconnect_waba/writable/logs/log-$(date +%Y-%m-%d).log
   ```

3. **Test in isolation:**
   ```bash
   # Test just the API
   curl -X POST https://apiconnect.voxprosolutions.com:8095/api/v1/auth/login \
     -H "Content-Type: application/json" \
     -d '{"login_id":"admin@whatsapp-test.com","password":"Test@123"}'
   ```

4. **Compare with working version:**
   ```bash
   git diff HEAD~1 path/to/file.js
   ```

5. **Ask for help:**
   - Check COMPREHENSIVE_TESTING_GUIDE.md
   - Check DEVELOPER_TESTING_CHECKLIST.md
   - Contact team lead with:
     - Error message (full text)
     - Console screenshot
     - Network tab screenshot
     - Steps to reproduce

---

**Remember:** 90% of issues are:
1. Service not running (frontend/backend)
2. CORS misconfiguration
3. Token expired
4. Typo in code
5. Cache not cleared

**Start with the simple checks first!**
