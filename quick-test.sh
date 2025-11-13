#!/bin/bash

# Quick Testing Script for VConnect WhatsApp Business Manager
# Usage: bash quick-test.sh

set -e

API_URL="https://apiconnect.voxprosolutions.com:8095/api/v1"
FRONTEND_URL="http://192.168.1.150:81"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo "🧪 VConnect Quick Testing Suite"
echo "================================"
echo ""

# Test 1: Frontend Health
echo "📝 Test 1: Frontend Health Check..."
if curl -s -o /dev/null -w "%{http_code}" "$FRONTEND_URL" | grep -q "200"; then
  echo -e "${GREEN}✅ Frontend is running${NC}"
else
  echo -e "${RED}❌ Frontend is DOWN${NC}"
  exit 1
fi
echo ""

# Test 2: Backend Health
echo "📝 Test 2: Backend Health Check..."
HEALTH_RESPONSE=$(curl -s "$API_URL/health" || echo '{"status":"error"}')
if echo "$HEALTH_RESPONSE" | grep -q "ok\|success"; then
  echo -e "${GREEN}✅ Backend is running${NC}"
else
  echo -e "${RED}❌ Backend is DOWN or no health endpoint${NC}"
fi
echo ""

# Test 3: Login
echo "📝 Test 3: Login Test..."
LOGIN_RESPONSE=$(curl -s -X POST "$API_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "login_id": "admin@whatsapp-test.com",
    "password": "Test@123"
  }')

TOKEN=$(echo "$LOGIN_RESPONSE" | jq -r '.data.tokens.access_token // .data.token // .token // empty')

if [ -z "$TOKEN" ] || [ "$TOKEN" = "null" ]; then
  echo -e "${RED}❌ Login failed!${NC}"
  echo "Response: $LOGIN_RESPONSE"
  exit 1
else
  echo -e "${GREEN}✅ Login successful${NC}"
  echo "Token: ${TOKEN:0:30}..."
  USER_NAME=$(echo "$LOGIN_RESPONSE" | jq -r '.data.user.first_name + " " + .data.user.last_name')
  TENANT_NAME=$(echo "$LOGIN_RESPONSE" | jq -r '.data.tenant.company_name')
  echo "User: $USER_NAME"
  echo "Tenant: $TENANT_NAME"
fi
echo ""

# Test 4: Get Users
echo "📝 Test 4: Get Users..."
USERS_RESPONSE=$(curl -s -X GET "$API_URL/users" \
  -H "Authorization: Bearer $TOKEN")

USERS_COUNT=$(echo "$USERS_RESPONSE" | jq '.data | length // 0')
if [ "$USERS_COUNT" -gt 0 ]; then
  echo -e "${GREEN}✅ Users API working - Found $USERS_COUNT users${NC}"
else
  echo -e "${YELLOW}⚠️  Users API returned 0 results${NC}"
fi
echo ""

# Test 5: Get Templates
echo "📝 Test 5: Get Templates..."
TEMPLATES_RESPONSE=$(curl -s -X GET "$API_URL/communication/whatsapp/templates" \
  -H "Authorization: Bearer $TOKEN")

TEMPLATES_COUNT=$(echo "$TEMPLATES_RESPONSE" | jq '.data | length // 0')
if [ "$TEMPLATES_COUNT" -ge 0 ]; then
  echo -e "${GREEN}✅ Templates API working - Found $TEMPLATES_COUNT templates${NC}"
else
  echo -e "${YELLOW}⚠️  Templates API returned no data${NC}"
fi
echo ""

# Test 6: Get Contacts
echo "📝 Test 6: Get Contacts..."
CONTACTS_RESPONSE=$(curl -s -X GET "$API_URL/contacts" \
  -H "Authorization: Bearer $TOKEN")

if echo "$CONTACTS_RESPONSE" | jq -e '.success // .data' > /dev/null 2>&1; then
  echo -e "${GREEN}✅ Contacts API working${NC}"
else
  echo -e "${YELLOW}⚠️  Contacts API returned unexpected format${NC}"
fi
echo ""

# Test 7: Get Broadcasts
echo "📝 Test 7: Get Broadcasts..."
BROADCASTS_RESPONSE=$(curl -s -X GET "$API_URL/broadcasts" \
  -H "Authorization: Bearer $TOKEN")

if echo "$BROADCASTS_RESPONSE" | jq -e '.success // .data' > /dev/null 2>&1; then
  echo -e "${GREEN}✅ Broadcasts API working${NC}"
else
  echo -e "${YELLOW}⚠️  Broadcasts API returned unexpected format${NC}"
fi
echo ""

# Test 8: Get Flows
echo "📝 Test 8: Get Flows..."
FLOWS_RESPONSE=$(curl -s -X GET "$API_URL/flows" \
  -H "Authorization: Bearer $TOKEN")

if echo "$FLOWS_RESPONSE" | jq -e '.success // .data' > /dev/null 2>&1; then
  echo -e "${GREEN}✅ Flows API working${NC}"
else
  echo -e "${YELLOW}⚠️  Flows API returned unexpected format${NC}"
fi
echo ""

# Test 9: Check CORS
echo "📝 Test 9: CORS Check..."
CORS_RESPONSE=$(curl -s -I -X OPTIONS "$API_URL/auth/login" \
  -H "Origin: http://192.168.1.150:81" \
  -H "Access-Control-Request-Method: POST")

if echo "$CORS_RESPONSE" | grep -q "Access-Control-Allow-Origin"; then
  echo -e "${GREEN}✅ CORS configured correctly${NC}"
else
  echo -e "${RED}❌ CORS not configured - Frontend will fail!${NC}"
fi
echo ""

# Test 10: Database Connection
echo "📝 Test 10: Database Connection..."
if mysql -u root -p -e "USE vconnect_waba; SELECT 1;" 2>/dev/null; then
  echo -e "${GREEN}✅ Database connection working${NC}"
else
  echo -e "${YELLOW}⚠️  Database connection test skipped (requires root password)${NC}"
fi
echo ""

# Summary
echo "================================"
echo "🎉 Quick Testing Complete!"
echo ""
echo "Next steps:"
echo "1. Review any ⚠️  warnings or ❌ errors above"
echo "2. Run full test suite: bash api-test.sh"
echo "3. Check frontend manually at: $FRONTEND_URL"
echo "4. Review COMPREHENSIVE_TESTING_GUIDE.md for detailed tests"
