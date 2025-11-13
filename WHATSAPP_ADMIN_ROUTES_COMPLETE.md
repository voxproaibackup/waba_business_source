# WhatsApp Admin Routes - Complete List

## Total: 130 API Endpoints

**Base Path**: `/api/v1/whatsapp-admin`
**Namespace**: `App\Controllers\Api\V1\WhatsAppAdmin`
**Auth Filter**: `auth` (JWT required)

---

## Routes by Category

### 1. Configuration & Setup (8 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| GET | `/config` | WhatsAppController::index |
| GET | `/business-profile` | WhatsAppController::getBusinessProfile |
| PUT | `/business-profile` | WhatsAppController::updateBusinessProfile |
| GET | `/dashboard/{id}` | WhatsAppController::getDashboard |
| GET | `/api-config/{id}` | WhatsAppController::getApiConfig |
| POST | `/api-config/{id}` | WhatsAppController::saveApiConfig |
| POST | `/test-connection/{id}` | WhatsAppController::testConnection |
| POST | `/test-send-with-billing` | WhatsAppController::testSendWithBilling |

### 2. Messages (12 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| POST | `/messages/send` | WhatsAppMessageController::sendTextMessage |
| POST | `/messages/send-text` | WhatsAppMessageController::sendTextMessage |
| POST | `/messages/send-document` | WhatsAppMessageController::sendDocument |
| POST | `/messages/send-image` | WhatsAppMessageController::sendImage |
| POST | `/messages/send-sticker` | WhatsAppMessageController::sendSticker |
| POST | `/messages/send-template` | WhatsAppMessageController::sendTemplate |
| POST | `/messages/send-flow` | WhatsAppMessageController::sendFlow |
| GET | `/messages` | WhatsAppMessageController::getAssignedMessages |
| GET | `/messages/conversation/{phone}` | WhatsAppMessageController::getConversation |
| GET | `/messages/stats` | WhatsAppMessageController::getStats |
| POST | `/messages/mark-read` | WhatsAppLegacyController::markAsRead |
| GET | `/messages/assignment/stats` | WhatsAppMessageController::getAssignmentStats |

### 3. Templates (13 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| GET | `/templates` | MessageTemplateController::index |
| GET | `/templates/categories` | MessageTemplateController::getCategories |
| POST | `/templates` | MessageTemplateController::create |
| GET | `/templates/{id}` | MessageTemplateController::show |
| PUT | `/templates/{id}` | MessageTemplateController::update |
| DELETE | `/templates/{id}` | MessageTemplateController::delete |
| POST | `/templates/{id}/submit` | MessageTemplateController::submit |
| POST | `/templates/{id}/favorite` | MessageTemplateController::toggleFavorite |
| GET | `/templates/{id}/analytics` | MessageTemplateController::getAnalytics |
| GET | `/templates/metrics` | MessageTemplateController::getMetrics |
| GET | `/templates/export` | MessageTemplateController::export |
| POST | `/templates/import` | MessageTemplateController::import |

### 4. Template Media (4 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| GET | `/template-media` | TemplateMediaController::index |
| POST | `/template-media/upload` | TemplateMediaController::upload |
| DELETE | `/template-media/{id}` | TemplateMediaController::delete |
| GET | `/template-media/{id}` | TemplateMediaController::show |

### 5. Media Library (6 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| GET | `/media` | MediaController::index |
| POST | `/media/upload` | MediaController::upload |
| DELETE | `/media/{id}` | MediaController::delete |
| GET | `/media/{id}` | MediaController::show |
| GET | `/media/file/{id}` | MediaController::getFileUrl |
| GET | `/media/stats` | MediaController::getStats |

### 6. Contacts (9 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| GET | `/contacts` | ContactController::index |
| POST | `/contacts` | ContactController::create |
| GET | `/contacts/{id}` | ContactController::show |
| PUT | `/contacts/{id}` | ContactController::update |
| DELETE | `/contacts/{id}` | ContactController::delete |
| POST | `/contacts/import` | ContactController::importCSV |
| GET | `/contacts/export` | ContactController::exportCSV |
| GET | `/contacts/stats` | ContactController::getStats |

### 7. Broadcasts (8 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| GET | `/broadcasts` | BroadcastController::index |
| POST | `/broadcasts` | BroadcastController::create |
| GET | `/broadcasts/{id}` | BroadcastController::show |
| PUT | `/broadcasts/{id}` | BroadcastController::update |
| DELETE | `/broadcasts/{id}` | BroadcastController::delete |
| POST | `/broadcasts/{id}/start` | BroadcastController::start |
| POST | `/broadcasts/{id}/pause` | BroadcastController::pause |
| POST | `/broadcasts/{id}/cancel` | BroadcastController::cancel |
| GET | `/broadcasts/{id}/stats` | BroadcastController::getStats |
| GET | `/broadcasts/contact-list` | BroadcastController::getContactList |

### 8. Bots (7 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| GET | `/bots` | BotController::index |
| POST | `/bots` | BotController::create |
| GET | `/bots/{id}` | BotController::show |
| PUT | `/bots/{id}` | BotController::update |
| DELETE | `/bots/{id}` | BotController::delete |
| POST | `/bots/{id}/test` | BotController::test |
| POST | `/bots/{id}/train` | BotController::train |
| GET | `/bots/{id}/conversations` | BotController::getConversations |
| GET | `/bots/recent-activities` | BotController::getRecentActivities |

### 9. Flows (8 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| GET | `/flows` | FlowController::index |
| POST | `/flows` | FlowController::create |
| GET | `/flows/{id}` | FlowController::show |
| PUT | `/flows/{id}` | FlowController::update |
| DELETE | `/flows/{id}` | FlowController::delete |
| POST | `/flows/{id}/publish` | FlowController::publish |
| GET | `/flows/{id}/analytics` | FlowController::getAnalytics |
| GET | `/flows/categories` | FlowController::getCategories |

### 10. Flow Builder (4 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| GET | `/flow-builder` | FlowBuilderController::index |
| GET | `/flow-builder/{id}` | FlowBuilderController::show |
| POST | `/flow-builder` | FlowBuilderController::create |
| POST | `/flow-builder/validate` | FlowBuilderController::validate |

### 11. Automation (7 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| GET | `/automation/rules` | AutomationController::getRules |
| GET | `/automation/rules/{id}` | AutomationController::getRule |
| POST | `/automation/rules` | AutomationController::createRule |
| PUT | `/automation/rules/{id}` | AutomationController::updateRule |
| DELETE | `/automation/rules/{id}` | AutomationController::deleteRule |
| POST | `/automation/rules/{id}/toggle` | AutomationController::toggleRule |
| GET | `/automation/logs` | AutomationController::getLogs |
| GET | `/automation/stats` | AutomationController::getStats |

### 12. Quick Replies (4 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| GET | `/quick-replies` | QuickReplyController::index |
| POST | `/quick-replies` | QuickReplyController::create |
| GET | `/quick-replies/{id}` | QuickReplyController::show |
| PUT | `/quick-replies/{id}` | QuickReplyController::update |
| DELETE | `/quick-replies/{id}` | QuickReplyController::delete |

### 13. Phone Numbers (8 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| GET | `/phone-numbers` | PhoneNumberController::index |
| POST | `/phone-numbers` | PhoneNumberController::create |
| GET | `/phone-numbers/{id}` | PhoneNumberController::show |
| PUT | `/phone-numbers/{id}` | PhoneNumberController::update |
| DELETE | `/phone-numbers/{id}` | PhoneNumberController::delete |
| GET | `/phone-numbers/{id}/profile` | PhoneNumberController::getProfile |
| PUT | `/phone-numbers/{id}/profile` | PhoneNumberController::updateProfile |
| POST | `/phone-numbers/{id}/upload-photo` | PhoneNumberController::uploadPhoto |

### 14. Pricing (4 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| GET | `/pricing` | WhatsAppPricingController::index |
| GET | `/pricing/{type}` | WhatsAppPricingController::getPricing |
| GET | `/pricing/calculate` | WhatsAppPricingController::calculatePricing |
| GET | `/pricing/countries` | WhatsAppPricingController::getCountries |

### 15. Tenant Meta & Billing (5 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| GET | `/meta/dashboard` | TenantMetaController::getDashboard |
| GET | `/meta/consumption-logs` | TenantMetaController::getConsumptionLogs |
| GET | `/meta/credit-history` | TenantMetaController::getCreditHistory |
| GET | `/meta/phone-numbers` | TenantMetaController::getPhoneNumbers |
| POST | `/meta/refresh-token` | TenantMetaController::refreshToken |

### 16. WABA Accounts (7 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| GET | `/waba-accounts` | WabaAccountController::index |
| POST | `/waba-accounts` | WabaAccountController::create |
| GET | `/waba-accounts/{id}` | WabaAccountController::show |
| PUT | `/waba-accounts/{id}` | WabaAccountController::update |
| DELETE | `/waba-accounts/{id}` | WabaAccountController::delete |
| GET | `/waba-accounts/{id}/health` | WabaAccountController::getHealthStatus |
| POST | `/waba-accounts/{id}/sync` | WabaAccountController::sync |

### 17. Webhooks (3 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| GET | `/webhook/verify` | WhatsAppWebhookController::verify |
| POST | `/webhook` | WhatsAppWebhookController::handleWebhook |
| POST | `/webhook/receive` | WhatsAppWebhookController::receive |

### 18. WhatsApp Calling (7 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| POST | `/calls/initiate` | WhatsAppCallingController::initiateCall |
| GET | `/calls/{id}` | WhatsAppCallingController::getCallStatus |
| POST | `/calls/{id}/accept` | WhatsAppCallingController::acceptCall |
| POST | `/calls/{id}/reject` | WhatsAppCallingController::rejectCall |
| POST | `/calls/{id}/terminate` | WhatsAppCallingController::terminateCall |
| GET | `/calls/history` | WhatsAppCallingController::getCallHistory |
| PUT | `/calls/availability` | WhatsAppCallingController::setAvailability |

### 19. Legacy Support (2 routes)
| Method | Endpoint | Controller::Method |
|--------|----------|-------------------|
| POST | `/legacy/send` | WhatsAppLegacyController::send |
| GET | `/legacy/conversations` | WhatsAppLegacyController::getConversations |

---

## Summary by HTTP Method

| Method | Count | Percentage |
|--------|-------|------------|
| GET | 64 | 49.2% |
| POST | 42 | 32.3% |
| PUT | 12 | 9.2% |
| DELETE | 12 | 9.2% |

## Summary by Controller

| Controller | Routes | Percentage |
|------------|--------|------------|
| MessageTemplateController | 13 | 10.0% |
| WhatsAppMessageController | 12 | 9.2% |
| ContactController | 9 | 6.9% |
| BroadcastController | 10 | 7.7% |
| PhoneNumberController | 8 | 6.2% |
| WhatsAppController | 8 | 6.2% |
| FlowController | 8 | 6.2% |
| BotController | 9 | 6.9% |
| AutomationController | 8 | 6.2% |
| WabaAccountController | 7 | 5.4% |
| WhatsAppCallingController | 7 | 5.4% |
| MediaController | 6 | 4.6% |
| TenantMetaController | 5 | 3.8% |
| QuickReplyController | 5 | 3.8% |
| FlowBuilderController | 4 | 3.1% |
| TemplateMediaController | 4 | 3.1% |
| WhatsAppPricingController | 4 | 3.1% |
| WhatsAppWebhookController | 3 | 2.3% |
| WhatsAppLegacyController | 2 | 1.5% |

---

## API Usage Examples

### Send Template Message
```bash
POST /api/v1/whatsapp-admin/messages/send-template
Authorization: Bearer {token}

{
  "to": "1234567890",
  "template_name": "welcome_message",
  "language": "en",
  "parameters": ["John"]
}
```

### Get All Templates
```bash
GET /api/v1/whatsapp-admin/templates?category=MARKETING&status=APPROVED
Authorization: Bearer {token}
```

### Create Broadcast
```bash
POST /api/v1/whatsapp-admin/broadcasts
Authorization: Bearer {token}

{
  "name": "Summer Sale",
  "template_id": 123,
  "contact_list_ids": [1, 2, 3],
  "scheduled_at": "2025-11-10 10:00:00"
}
```

---

**Generated**: November 9, 2025
**Total Routes**: 130
**Base Path**: `/api/v1/whatsapp-admin`
