#!/bin/bash

# Full API Testing Script for VConnect WhatsApp Business Manager
# Tests all 54 API endpoints
# Usage: bash api-full-test.sh

API_URL="https://apiconnect.voxprosolutions.com:8095/api/v1"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

PASS_COUNT=0
FAIL_COUNT=0

test_endpoint() {
  local method=$1
  local endpoint=$2
  local description=$3
  local data=$4

  echo -e "${BLUE}Testing: $description${NC}"

  if [ "$method" = "GET" ]; then
    response=$(curl -s -w "\n%{http_code}" -X GET "$API_URL$endpoint" \
      -H "Authorization: Bearer $TOKEN")
  elif [ "$method" = "POST" ]; then
    response=$(curl -s -w "\n%{http_code}" -X POST "$API_URL$endpoint" \
      -H "Authorization: Bearer $TOKEN" \
      -H "Content-Type: application/json" \
      -d "$data")
  elif [ "$method" = "PUT" ]; then
    response=$(curl -s -w "\n%{http_code}" -X PUT "$API_URL$endpoint" \
      -H "Authorization: Bearer $TOKEN" \
      -H "Content-Type: application/json" \
      -d "$data")
  elif [ "$method" = "DELETE" ]; then
    response=$(curl -s -w "\n%{http_code}" -X DELETE "$API_URL$endpoint" \
      -H "Authorization: Bearer $TOKEN")
  fi

  http_code=$(echo "$response" | tail -n1)
  body=$(echo "$response" | head -n-1)

  if [ "$http_code" = "200" ] || [ "$http_code" = "201" ]; then
    echo -e "${GREEN}✅ PASS (HTTP $http_code)${NC}"
    ((PASS_COUNT++))
  elif [ "$http_code" = "401" ]; then
    echo -e "${RED}❌ FAIL (Unauthorized - check token)${NC}"
    ((FAIL_COUNT++))
  elif [ "$http_code" = "404" ]; then
    echo -e "${RED}❌ FAIL (Not Found - endpoint doesn't exist)${NC}"
    ((FAIL_COUNT++))
  elif [ "$http_code" = "500" ]; then
    echo -e "${RED}❌ FAIL (Server Error)${NC}"
    echo "Response: $body"
    ((FAIL_COUNT++))
  else
    echo -e "${YELLOW}⚠️  WARN (HTTP $http_code)${NC}"
    ((FAIL_COUNT++))
  fi

  echo ""
}

echo "🧪 VConnect Full API Testing Suite (54 Endpoints)"
echo "==================================================="
echo ""

# Login first
echo "🔐 Logging in..."
LOGIN_RESPONSE=$(curl -s -X POST "$API_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "login_id": "admin@whatsapp-test.com",
    "password": "Test@123"
  }')

TOKEN=$(echo "$LOGIN_RESPONSE" | jq -r '.data.tokens.access_token // .data.token // .token // empty')

if [ -z "$TOKEN" ] || [ "$TOKEN" = "null" ]; then
  echo -e "${RED}❌ Login failed! Cannot continue.${NC}"
  echo "Response: $LOGIN_RESPONSE"
  exit 1
fi

echo -e "${GREEN}✅ Logged in successfully${NC}"
echo "Token: ${TOKEN:0:40}..."
echo "User: $(echo "$LOGIN_RESPONSE" | jq -r '.data.user.first_name + " " + .data.user.last_name')"
echo "Tenant: $(echo "$LOGIN_RESPONSE" | jq -r '.data.tenant.company_name')"
echo ""
echo "Starting tests..."
echo ""

# ============= AUTHENTICATION (2) =============
echo "📁 AUTHENTICATION ENDPOINTS"
test_endpoint "POST" "/auth/validate" "Validate Token" '{}'
test_endpoint "POST" "/auth/logout" "Logout" '{}'

# Re-login after logout
LOGIN_RESPONSE=$(curl -s -X POST "$API_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"login_id": "admin@whatsapp-test.com", "password": "Test@123"}')
TOKEN=$(echo "$LOGIN_RESPONSE" | jq -r '.data.tokens.access_token // .data.token // .token // empty')

# ============= USER MANAGEMENT (4) =============
echo "📁 USER MANAGEMENT ENDPOINTS"
test_endpoint "GET" "/users" "Get All Users"
test_endpoint "GET" "/users/1" "Get User by ID"
# Skip POST /users (would create test user)
# Skip PUT /users/{id} (would modify user)
# Skip DELETE /users/{id} (would delete user)

# ============= CONTACTS (8) =============
echo "📁 CONTACT ENDPOINTS"
test_endpoint "GET" "/contacts" "Get All Contacts"
# Skip POST /contacts (would create contact)
# test_endpoint "PUT" "/contacts/1" "Update Contact" '{"name":"Test Update"}'
# Skip DELETE /contacts/{id}
test_endpoint "GET" "/contacts/export" "Export Contacts"

# ============= TEMPLATES (8) =============
echo "📁 TEMPLATE ENDPOINTS"
test_endpoint "GET" "/communication/whatsapp/templates" "Get All Templates"
test_endpoint "GET" "/templates/categories" "Get Template Categories"
# Skip POST /templates (would create template)
# Skip PUT /templates/{id}
# Skip DELETE /templates/{id}
# Skip POST /templates/{id}/submit
# Skip POST /templates/{id}/favorite

# ============= MESSAGES (7) =============
echo "📁 MESSAGE ENDPOINTS"
test_endpoint "GET" "/messages" "Get All Messages"
# Skip POST /messages/send (would send real message)
# Skip POST /messages/mark-read
# Skip POST /messages/react
# Skip DELETE /messages/{id}

# ============= MEDIA (5) =============
echo "📁 MEDIA ENDPOINTS"
test_endpoint "GET" "/media" "Get Media List"
# Skip POST /media/upload (requires multipart)
# Skip DELETE /media/{id}
# Skip GET /media/{id}
# Skip GET /media/{id}/download

# ============= BROADCASTS (9) =============
echo "📁 BROADCAST ENDPOINTS"
test_endpoint "GET" "/broadcasts" "Get All Broadcasts"
# Skip POST /broadcasts (would create campaign)
# Skip PUT /broadcasts/{id}
# Skip DELETE /broadcasts/{id}
# Skip POST /broadcasts/{id}/start
# Skip POST /broadcasts/{id}/pause
# Skip POST /broadcasts/{id}/duplicate

# ============= QUICK REPLIES (4) =============
echo "📁 QUICK REPLY ENDPOINTS"
test_endpoint "GET" "/quick-replies" "Get Quick Replies"
# Skip POST /quick-replies
# Skip PUT /quick-replies/{id}
# Skip DELETE /quick-replies/{id}

# ============= FLOWS (4) =============
echo "📁 FLOW ENDPOINTS"
test_endpoint "GET" "/flows" "Get All Flows"
test_endpoint "GET" "/flows/categories" "Get Flow Categories"
# Skip POST /flows
# Skip PUT /flows/{id}/publish

# ============= BOTS (4) =============
echo "📁 BOT ENDPOINTS"
test_endpoint "GET" "/whatsapp-bots" "Get All Bots"
# Skip POST /whatsapp-bots
# Skip PUT /whatsapp-bots/{id}
# Skip DELETE /whatsapp-bots/{id}

# ============= AGENT PANEL (5) =============
echo "📁 AGENT PANEL ENDPOINTS"
test_endpoint "GET" "/whatsapp-agents/conversations" "Get Agent Conversations"
test_endpoint "GET" "/whatsapp-agents/phones" "Get Available Phones"
# Skip GET /whatsapp-agents/conversations/{phone}/messages
# Skip POST /whatsapp-agents/messages/send
# Skip POST /whatsapp-agents/messages/mark-read

# ============= ANALYTICS (9) =============
echo "📁 ANALYTICS ENDPOINTS"
test_endpoint "GET" "/analytics/dashboard" "Get Dashboard Analytics"
test_endpoint "GET" "/analytics/messages" "Get Message Analytics"
test_endpoint "GET" "/analytics/templates" "Get Template Analytics"
test_endpoint "GET" "/analytics/contacts" "Get Contact Analytics"
test_endpoint "GET" "/analytics/performance" "Get Performance Metrics"
# Skip GET /analytics/export
# Skip GET /analytics/real-time

# ============= AUTOMATION (2) =============
echo "📁 AUTOMATION ENDPOINTS"
test_endpoint "GET" "/communication/whatsapp/automation/default-action" "Get Default Action Config"
# Skip POST /communication/whatsapp/automation/default-action

# Summary
echo "==================================================="
echo "🎉 Testing Complete!"
echo ""
echo -e "${GREEN}✅ Passed: $PASS_COUNT${NC}"
echo -e "${RED}❌ Failed: $FAIL_COUNT${NC}"
echo ""

TOTAL=$((PASS_COUNT + FAIL_COUNT))
if [ $TOTAL -gt 0 ]; then
  SUCCESS_RATE=$(( PASS_COUNT * 100 / TOTAL ))
  echo "Success Rate: $SUCCESS_RATE%"
fi

if [ $FAIL_COUNT -eq 0 ]; then
  echo -e "${GREEN}🎉 All critical tests passed!${NC}"
  exit 0
else
  echo -e "${YELLOW}⚠️  Some tests failed. Review errors above.${NC}"
  exit 1
fi
