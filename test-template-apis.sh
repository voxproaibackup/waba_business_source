#!/bin/bash

# Message Templates API Test Suite
# This script tests all template management endpoints

# Configuration
API_BASE="https://apiconnect.voxprosolutions.com:8095/api/v1"
TOKEN=""  # Will be set after login

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test counter
TOTAL_TESTS=0
PASSED_TESTS=0

echo -e "${BLUE}🚀 Message Templates API Test Suite${NC}"
echo -e "${BLUE}====================================${NC}\n"

# Function to log test results
log_test() {
    local test_name="$1"
    local status="$2"
    local response="$3"

    TOTAL_TESTS=$((TOTAL_TESTS + 1))

    if [ "$status" = "PASS" ]; then
        echo -e "${GREEN}✅ PASS${NC} - $test_name"
        PASSED_TESTS=$((PASSED_TESTS + 1))
    else
        echo -e "${RED}❌ FAIL${NC} - $test_name"
        echo -e "${RED}   Response: $response${NC}"
    fi
}

# Function to make API request
api_request() {
    local method="$1"
    local endpoint="$2"
    local data="$3"
    local content_type="${4:-application/json}"

    local url="${API_BASE}${endpoint}"

    if [ "$method" = "GET" ]; then
        curl -s -X GET "$url" \
            -H "Authorization: Bearer $TOKEN" \
            -H "Content-Type: $content_type"
    elif [ "$method" = "POST" ]; then
        if [ "$content_type" = "multipart/form-data" ]; then
            curl -s -X POST "$url" \
                -H "Authorization: Bearer $TOKEN" \
                -F "$data"
        else
            curl -s -X POST "$url" \
                -H "Authorization: Bearer $TOKEN" \
                -H "Content-Type: $content_type" \
                -d "$data"
        fi
    elif [ "$method" = "PUT" ]; then
        curl -s -X PUT "$url" \
            -H "Authorization: Bearer $TOKEN" \
            -H "Content-Type: $content_type" \
            -d "$data"
    elif [ "$method" = "DELETE" ]; then
        curl -s -X DELETE "$url" \
            -H "Authorization: Bearer $TOKEN" \
            -H "Content-Type: $content_type"
    fi
}

# Test 1: Authentication
echo -e "${YELLOW}🔐 Step 1: Authentication${NC}"
echo "Logging in to get JWT token..."

AUTH_RESPONSE=$(curl -s -X POST "${API_BASE}/auth/login" \
    -H "Content-Type: application/json" \
    -d '{
        "login_id": "whatsapp_user",
        "password": "password",
        "tenant_code": "TEST_ENT_001"
    }')

echo "Auth Response: $AUTH_RESPONSE"

TOKEN=$(echo "$AUTH_RESPONSE" | jq -r '.data.tokens.access_token')

if [ -n "$TOKEN" ]; then
    log_test "User Authentication" "PASS" "Token obtained"
    echo -e "${GREEN}Token: ${TOKEN:0:20}...${NC}\n"
else
    log_test "User Authentication" "FAIL" "$AUTH_RESPONSE"
    echo -e "${RED}❌ Authentication failed. Exiting.${NC}"
    exit 1
fi

# Test 2: Get Template Categories
echo -e "${YELLOW}📂 Step 2: Testing Template Categories${NC}"
CATEGORIES_RESPONSE=$(api_request "GET" "/message-templates/categories")
echo "Categories Response: $CATEGORIES_RESPONSE"

if echo "$CATEGORIES_RESPONSE" | grep -q '"success":true'; then
    log_test "Get Template Categories" "PASS" "Categories retrieved successfully"

    # Extract and display categories
    echo -e "${BLUE}Available Categories:${NC}"
    echo "$CATEGORIES_RESPONSE" | grep -o '"name":"[^"]*"' | cut -d'"' -f4 | while read -r category; do
        echo "  • $category"
    done
else
    log_test "Get Template Categories" "FAIL" "$CATEGORIES_RESPONSE"
fi
echo ""

# Test 3: Get Template Analytics
echo -e "${YELLOW}📊 Step 3: Testing Template Analytics${NC}"
ANALYTICS_RESPONSE=$(api_request "GET" "/message-templates/analytics")
echo "Analytics Response: $ANALYTICS_RESPONSE"

if echo "$ANALYTICS_RESPONSE" | grep -q '"success":true'; then
    log_test "Get Template Analytics" "PASS" "Analytics retrieved successfully"

    # Extract key metrics
    echo -e "${BLUE}Template Overview:${NC}"
    TOTAL=$(echo "$ANALYTICS_RESPONSE" | grep -o '"total_templates":[0-9]*' | cut -d':' -f2)
    APPROVED=$(echo "$ANALYTICS_RESPONSE" | grep -o '"approved":[0-9]*' | cut -d':' -f2)
    PENDING=$(echo "$ANALYTICS_RESPONSE" | grep -o '"pending":[0-9]*' | cut -d':' -f2)

    echo "  • Total Templates: ${TOTAL:-0}"
    echo "  • Approved: ${APPROVED:-0}"
    echo "  • Pending: ${PENDING:-0}"
else
    log_test "Get Template Analytics" "FAIL" "$ANALYTICS_RESPONSE"
fi
echo ""

# Test 4: Get All Templates
echo -e "${YELLOW}📋 Step 4: Testing Get All Templates${NC}"
TEMPLATES_RESPONSE=$(api_request "GET" "/message-templates")
echo "Templates Response: $TEMPLATES_RESPONSE"

if echo "$TEMPLATES_RESPONSE" | grep -q '"success":true'; then
    log_test "Get All Templates" "PASS" "Templates retrieved successfully"

    # Count templates using data array length
    TEMPLATE_COUNT=$(echo "$TEMPLATES_RESPONSE" | jq '.data | length' 2>/dev/null || echo "0")
    echo -e "${BLUE}Found $TEMPLATE_COUNT templates${NC}"
else
    log_test "Get All Templates" "FAIL" "$TEMPLATES_RESPONSE"
fi
echo ""

# Test 5: Create New Template
echo -e "${YELLOW}✏️ Step 5: Testing Create Template${NC}"
CREATE_DATA='{
    "name": "test_welcome_message_'$(date +%s)'",
    "category": "UTILITY",
    "language": "en",
    "body_text": "Welcome to our service! We are excited to have you on board. 🎉",
    "header_type": "TEXT",
    "header_content": "Welcome! 👋",
    "footer_text": "Thank you for choosing us"
}'

CREATE_RESPONSE=$(api_request "POST" "/message-templates" "$CREATE_DATA")
echo "Create Response: $CREATE_RESPONSE"

if echo "$CREATE_RESPONSE" | grep -q '"success":true'; then
    log_test "Create New Template" "PASS" "Template created successfully"

    # Extract template ID for future tests
    TEMPLATE_ID=$(echo "$CREATE_RESPONSE" | grep -o '"id":[0-9]*' | head -1 | cut -d':' -f2)
    echo -e "${BLUE}Created Template ID: $TEMPLATE_ID${NC}"
else
    log_test "Create New Template" "FAIL" "$CREATE_RESPONSE"
fi
echo ""

# Test 6: Get Template Builder Components
echo -e "${YELLOW}🛠️ Step 6: Testing Template Builder Components${NC}"
BUILDER_RESPONSE=$(api_request "GET" "/message-templates/builder/components")
echo "Builder Components Response: $BUILDER_RESPONSE"

if echo "$BUILDER_RESPONSE" | grep -q '"success":true'; then
    log_test "Get Builder Components" "PASS" "Builder components retrieved"

    # Count component types using jq
    COMPONENT_COUNT=$(echo "$BUILDER_RESPONSE" | jq '.data | length' 2>/dev/null || echo "0")
    echo -e "${BLUE}Available Component Types: $COMPONENT_COUNT${NC}"
    echo "$BUILDER_RESPONSE" | jq -r '.data[].type' 2>/dev/null | while read -r component; do
        echo "  • $component"
    done
else
    log_test "Get Builder Components" "FAIL" "$BUILDER_RESPONSE"
fi
echo ""

# Test 7: Validate Template
echo -e "${YELLOW}✅ Step 7: Testing Template Validation${NC}"
VALIDATE_DATA='{
    "name": "test_validation_template",
    "components": [
        {
            "type": "HEADER",
            "format": "TEXT",
            "text": "Test Header"
        },
        {
            "type": "BODY",
            "text": "This is a test message body with variable {{1}}"
        },
        {
            "type": "FOOTER",
            "text": "Test Footer"
        }
    ]
}'

VALIDATE_RESPONSE=$(api_request "POST" "/message-templates/builder/validate" "$VALIDATE_DATA")
echo "Validation Response: $VALIDATE_RESPONSE"

if echo "$VALIDATE_RESPONSE" | grep -q '"success":true'; then
    log_test "Template Validation" "PASS" "Template validation completed"

    IS_VALID=$(echo "$VALIDATE_RESPONSE" | jq -r '.data.valid' 2>/dev/null || echo "unknown")
    echo -e "${BLUE}Template Valid: $IS_VALID${NC}"
else
    log_test "Template Validation" "FAIL" "$VALIDATE_RESPONSE"
fi
echo ""

# Test 8: Create Test CSV for Import
echo -e "${YELLOW}📥 Step 8: Testing Template Import${NC}"
echo "Creating test CSV file..."

CSV_FILE="/tmp/test_templates.csv"
cat > "$CSV_FILE" << EOF
name,category,language,body_text,header_type,header_content,footer_text
test_import_greeting,UTILITY,en,"Hello {{1}}! Welcome to our platform. We're excited to have you here!",TEXT,"Welcome! 🎉","Thanks for joining us"
test_import_marketing,MARKETING,en,"🎊 Special offer for {{1}}! Get {{2}}% off your next purchase. Limited time only!",TEXT,"Special Offer 🛍️","Offer expires soon"
test_import_support,UTILITY,en,"Hi {{1}}, we received your support request. Our team will respond within {{2}} hours.",TEXT,"Support Ticket 💬","We're here to help"
EOF

echo "CSV file created with 3 test templates"

# Import the CSV file
IMPORT_RESPONSE=$(api_request "POST" "/message-templates/import" "file=@$CSV_FILE" "multipart/form-data")
echo "Import Response: $IMPORT_RESPONSE"

if echo "$IMPORT_RESPONSE" | grep -q '"success":true'; then
    log_test "Template Import (CSV)" "PASS" "Templates imported successfully"

    IMPORTED_COUNT=$(echo "$IMPORT_RESPONSE" | jq -r '.data.imported' 2>/dev/null || echo "0")
    echo -e "${BLUE}Imported Templates: ${IMPORTED_COUNT:-0}${NC}"
else
    log_test "Template Import (CSV)" "FAIL" "$IMPORT_RESPONSE"
fi

# Clean up
rm -f "$CSV_FILE"
echo ""

# Test 9: Export Templates
echo -e "${YELLOW}📤 Step 9: Testing Template Export${NC}"
EXPORT_RESPONSE=$(api_request "GET" "/message-templates/export?format=json")

if echo "$EXPORT_RESPONSE" | grep -q '"success":true'; then
    log_test "Template Export (JSON)" "PASS" "Templates exported successfully"

    EXPORT_COUNT=$(echo "$EXPORT_RESPONSE" | jq -r '.total' 2>/dev/null || echo "0")
    echo -e "${BLUE}Exported Templates: ${EXPORT_COUNT:-0}${NC}"
else
    log_test "Template Export (JSON)" "FAIL" "$EXPORT_RESPONSE"
fi
echo ""

# Test 10: Get Specific Template (if we have an ID)
if [ -n "$TEMPLATE_ID" ]; then
    echo -e "${YELLOW}🔍 Step 10: Testing Get Specific Template${NC}"
    SINGLE_TEMPLATE_RESPONSE=$(api_request "GET" "/message-templates/$TEMPLATE_ID")
    echo "Single Template Response: $SINGLE_TEMPLATE_RESPONSE"

    if echo "$SINGLE_TEMPLATE_RESPONSE" | grep -q '"success":true'; then
        log_test "Get Specific Template" "PASS" "Template retrieved successfully"
    else
        log_test "Get Specific Template" "FAIL" "$SINGLE_TEMPLATE_RESPONSE"
    fi
    echo ""
fi

# Test Summary
echo -e "${BLUE}📋 Test Summary${NC}"
echo -e "${BLUE}===============${NC}"
echo -e "Total Tests: ${TOTAL_TESTS}"
echo -e "${GREEN}Passed: ${PASSED_TESTS}${NC}"
echo -e "${RED}Failed: $((TOTAL_TESTS - PASSED_TESTS))${NC}"

if [ $PASSED_TESTS -eq $TOTAL_TESTS ]; then
    echo -e "\n${GREEN}🎉 All tests passed! Template API is working correctly.${NC}"
    exit 0
else
    echo -e "\n${RED}⚠️ Some tests failed. Please check the API implementation.${NC}"
    exit 1
fi