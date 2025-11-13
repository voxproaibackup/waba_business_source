# 📌 VCONNECT TESTING - ONE PAGE REFERENCE

## 🚀 QUICK START (30 seconds)

```bash
# 1. Run quick test
cd /var/www/html/waba-business-source
./quick-test.sh

# 2. Open browser
google-chrome http://192.168.1.150:81/

# 3. Login
Email: admin@whatsapp-test.com
Password: Test@123
```

---

## 🧪 TESTING COMMANDS

| Command | Purpose | Time |
|---------|---------|------|
| `./quick-test.sh` | Fast smoke test | 30s |
| `./api-full-test.sh` | Full API test (54 endpoints) | 2m |
| `npm run dev` | Start frontend | - |
| `php spark serve --port=8095` | Start backend | - |

---

## 🔍 CRITICAL CHECKS (Do these DAILY)

```
✅ Login works
✅ Dashboard loads
✅ Send test message
✅ Check console - no errors
✅ Check billing - conversation_type present
```

---

## 📊 WHAT WE FIXED (Recent)

| Feature | File | What Changed |
|---------|------|--------------|
| **24-Hour Window** | ChatFooter.jsx | Blocks messages after 24h, adds conversation_type |
| **Favorite Toggle** | ModernTemplates.jsx | Star icon now works |
| **Flows Double-Fetch** | EnhancedFlowsList.jsx | Fixed duplicate API calls |
| **Operator CRUD** | OperatorTab.jsx | Full API integration |
| **Default Actions** | DefaultAction.jsx | Save/load working |

---

## 🐛 TROUBLESHOOTING (Quick Fixes)

### Problem: Can't login
```bash
# Check backend running
curl https://apiconnect.voxprosolutions.com:8095/api/v1/health

# Check CORS
cat /var/www/html/vconnect_waba/app/Config/Cors.php | grep allowedOrigins
```

### Problem: Messages not sending
```javascript
// Check console for this log:
"📤 Sending message with billing: {conversation_type: 'service'}"

// Should see conversation_type field
```

### Problem: Balance not deducting
```sql
-- Check message logs
SELECT msg_from, conversation_type, cost, is_free
FROM message_logs
ORDER BY created_at DESC LIMIT 5;
```

### Problem: CORS error
```php
// File: /var/www/html/vconnect_waba/app/Config/Cors.php
public $allowedOrigins = [
    'http://192.168.1.150:81',
    'http://localhost:81'
];
```

---

## 📝 MANUAL TESTING CHECKLIST

### Templates Module
```
□ List loads
□ Search works
□ Star icon toggles (favorite)
□ Create template
□ Edit template
□ Delete template
□ Send template via chat
```

### Chat Module (Agent Panel)
```
□ Contact list loads
□ Click contact → chat opens
□ Send text (< 24h) → conversation_type: "service"
□ Send text (> 24h) → modal blocks
□ Send template → works
□ Send image/video → includes conversation_type
□ Quick reply → works
□ Forward message → works
```

### Broadcast Module
```
□ List loads
□ Create campaign
□ Select template
□ Select recipients (manual/group/CSV)
□ Schedule (now/later)
□ Start campaign
□ Check analytics
```

### Billing Module
```
□ Dashboard shows balance
□ Transaction history loads
□ Message logs show conversation_type
□ Service = FREE (green)
□ Marketing/Utility = CHARGED (red)
□ Balance calculation correct
```

---

## 🎯 TEST PRIORITIES

### 🔴 CRITICAL (Test EVERY commit)
- Login/Logout
- Send message with conversation_type
- Billing calculation

### 🟡 HIGH (Test DAILY)
- All modules load
- CRUD operations
- Template sending

### 🟢 MEDIUM (Test WEEKLY)
- Export/Import
- Analytics accuracy
- Edge cases

---

## 📍 IMPORTANT FILE LOCATIONS

```
Frontend:
/var/www/html/waba-business-source/src/components/container/WhatsApp/chatfooter/ChatFooter.jsx
  → Lines 521-563: checkConversationWindow() helper
  → Lines 606-644: Regular message with billing
  → Lines 300-380: Media message with billing

Backend:
/var/www/html/vconnect_waba/app/Controllers/Api/WhatsAppAgentController.php
  → Message send logic

Database:
Table: message_logs
  → Columns: conversation_type, cost, is_free
```

---

## 🔧 DEVELOPER QUICK COMMANDS

```bash
# Get auth token
TOKEN=$(curl -s -X POST https://apiconnect.voxprosolutions.com:8095/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"login_id":"admin@whatsapp-test.com","password":"Test@123"}' | jq -r '.data.token')

# Test any endpoint
curl -X GET https://apiconnect.voxprosolutions.com:8095/api/v1/ENDPOINT \
  -H "Authorization: Bearer $TOKEN" | jq .

# Check logs
tail -f /var/www/html/vconnect_waba/writable/logs/log-$(date +%Y-%m-%d).log

# Check database
mysql -u root -p vconnect_waba -e "SELECT * FROM message_logs ORDER BY created_at DESC LIMIT 5;"
```

---

## 📞 EMERGENCY CONTACTS

**If everything is broken:**
1. Check servers running: `ps aux | grep -E 'node|php'`
2. Check logs (both frontend + backend)
3. Restart services
4. Run `./quick-test.sh`
5. Contact team lead if still failing

---

## ✅ BEFORE PRODUCTION DEPLOYMENT

```
□ ./api-full-test.sh → 100% pass
□ Manual test all modules
□ Check billing accuracy (5+ test messages)
□ Performance test (< 3s page load)
□ Security test (SQL injection, XSS)
□ Cross-browser test (Chrome, Firefox, Safari)
□ Mobile responsive test
□ Backend logs clean (no errors)
□ Database optimized
□ CORS configured correctly
□ SSL certificates valid
```

---

## 📚 MORE DOCUMENTATION

- **Complete Guide**: COMPREHENSIVE_TESTING_GUIDE.md (60 pages)
- **Developer Checklist**: DEVELOPER_TESTING_CHECKLIST.md
- **API Tests**: ./quick-test.sh, ./api-full-test.sh
- **Architecture**: /root/.claude/CLAUDE.md

---

**Last Updated:** $(date +%Y-%m-%d)
**Version:** 1.0
**Tested By:** _______________
