#!/bin/bash

# Test New WhatsApp Admin Routes
API_URL="https://apiconnect.voxprosolutions.com:8095/api/v1"

echo "🧪 Testing WhatsApp Admin Routes (New Namespace)"
echo "=================================================="
echo ""

# Login
echo "🔐 Logging in..."
LOGIN_RESPONSE=$(curl -s -X POST "$API_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"login_id":"admin@whatsapp-test.com","password":"Test@123"}')

TOKEN=$(echo "$LOGIN_RESPONSE" | jq -r '.data.tokens.access_token // .data.token // .token // empty')

if [ -z "$TOKEN" ] || [ "$TOKEN" = "null" ]; then
  echo "❌ Login failed!"
  exit 1
fi

echo "✅ Logged in successfully"
echo "Token: ${TOKEN:0:40}..."
echo ""

# Test New Admin Endpoints
echo "Testing NEW WhatsApp Admin Endpoints:"
echo "--------------------------------------"
echo ""

# Test 1: Templates
echo "1. GET /api/v1/whatsapp-admin/templates"
RESPONSE=$(curl -s -X GET "$API_URL/whatsapp-admin/templates" \
  -H "Authorization: Bearer $TOKEN")
STATUS=$(echo "$RESPONSE" | jq -r '.success // "error"')
if [ "$STATUS" = "true" ]; then
  echo "   ✅ PASS - Templates endpoint working"
else
  echo "   ❌ FAIL - Templates endpoint issue"
  echo "   Response: $(echo "$RESPONSE" | jq -c '.')"
fi
echo ""

# Test 2: Contacts
echo "2. GET /api/v1/whatsapp-admin/contacts"
RESPONSE=$(curl -s -X GET "$API_URL/whatsapp-admin/contacts" \
  -H "Authorization: Bearer $TOKEN")
STATUS=$(echo "$RESPONSE" | jq -r '.success // "error"')
if [ "$STATUS" = "true" ]; then
  echo "   ✅ PASS - Contacts endpoint working"
else
  echo "   ❌ FAIL - Contacts endpoint issue"
  echo "   Response: $(echo "$RESPONSE" | jq -c '.')"
fi
echo ""

# Test 3: Media
echo "3. GET /api/v1/whatsapp-admin/media"
RESPONSE=$(curl -s -X GET "$API_URL/whatsapp-admin/media" \
  -H "Authorization: Bearer $TOKEN")
STATUS=$(echo "$RESPONSE" | jq -r '.success // "error"')
if [ "$STATUS" = "true" ]; then
  echo "   ✅ PASS - Media endpoint working"
else
  echo "   ❌ FAIL - Media endpoint issue"
  echo "   Response: $(echo "$RESPONSE" | jq -c '.')"
fi
echo ""

# Test 4: Quick Replies
echo "4. GET /api/v1/whatsapp-admin/quick-replies"
RESPONSE=$(curl -s -X GET "$API_URL/whatsapp-admin/quick-replies" \
  -H "Authorization: Bearer $TOKEN")
STATUS=$(echo "$RESPONSE" | jq -r '.success // "error"')
if [ "$STATUS" = "true" ]; then
  echo "   ✅ PASS - Quick Replies endpoint working"
else
  echo "   ❌ FAIL - Quick Replies endpoint issue"
  echo "   Response: $(echo "$RESPONSE" | jq -c '.')"
fi
echo ""

# Test 5: Broadcasts
echo "5. GET /api/v1/whatsapp-admin/broadcasts"
RESPONSE=$(curl -s -X GET "$API_URL/whatsapp-admin/broadcasts" \
  -H "Authorization: Bearer $TOKEN")
STATUS=$(echo "$RESPONSE" | jq -r '.success // "error"')
if [ "$STATUS" = "true" ]; then
  echo "   ✅ PASS - Broadcasts endpoint working"
else
  echo "   ❌ FAIL - Broadcasts endpoint issue"
  echo "   Response: $(echo "$RESPONSE" | jq -c '.')"
fi
echo ""

# Test 6: Flows
echo "6. GET /api/v1/whatsapp-admin/flows"
RESPONSE=$(curl -s -X GET "$API_URL/whatsapp-admin/flows" \
  -H "Authorization: Bearer $TOKEN")
STATUS=$(echo "$RESPONSE" | jq -r '.success // "error"')
if [ "$STATUS" = "true" ]; then
  echo "   ✅ PASS - Flows endpoint working"
else
  echo "   ❌ FAIL - Flows endpoint issue"
  echo "   Response: $(echo "$RESPONSE" | jq -c '.')"
fi
echo ""

echo "=================================================="
echo "✅ New WhatsApp Admin Routes Testing Complete!"
echo ""
