import axios from "axios";

const API_URL = "https://apiconnect.voxprosolutions.com:8095/api/v1";

/**
 * Get auth headers for API requests
 */
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

/**
 * ===========================
 * MAIN CAPTURE FUNCTION
 * ===========================
 * Captures a single routing hub interaction
 *
 * @param {Object} data - Interaction data
 * @returns {Promise} API response
 */
export const captureRoutingHubInteraction = async (data) => {
  try {
    const payload = {
      recipient_phone: data.recipientPhone,
      recipient_name: data.recipientName,
      interaction_type: data.interactionType || "keyword",
      message_received: data.messageReceived,
      keyword_matched: data.keywordMatched,
      routing_action: data.routingAction || "no_match",
      routing_target: data.routingTarget,
      routing_rule_id: data.routingRuleId,
      response_sent: data.responseSent,
      response_type: data.responseType,
      template_name: data.templateName,
      status: data.status || "success",
      failure_reason: data.failureReason,
      office_hours_status: data.officeHoursStatus,
      bot_id: data.botId,
      flow_id: data.flowId,
      conversation_id: data.conversationId,
      processing_time: data.processingTime || 0,
      retry_count: data.retryCount || 0,
    };

    const response = await axios.post(
      `${API_URL}/reports/routing-hub/capture`,
      payload,
      { headers: getAuthHeaders() }
    );

    console.log("✅ Routing Hub interaction captured:", response.data);
    return response.data;
  } catch (error) {
    console.error("❌ Error capturing routing hub interaction:", error);
    return null;
  }
};

/**
 * ===========================
 * KEYWORD INTERACTION CAPTURE
 * ===========================
 * When user sends a keyword message
 */
export const captureKeywordInteraction = async (data) => {
  const startTime = Date.now();

  try {
    // Capture the interaction
    await captureRoutingHubInteraction({
      recipientPhone: data.phone,
      recipientName: data.name,
      interactionType: "keyword",
      messageReceived: data.message,
      keywordMatched: data.keyword,
      routingAction: data.action || "route_to_bot", // route_to_bot, route_to_flow, send_template, send_message
      routingTarget: data.target, // Bot name, Flow name, etc.
      routing_ruleId: data.ruleId,
      responseSent: data.response,
      responseType: data.responseType || "text",
      templateName: data.templateName,
      status: "success",
      officeHoursStatus: data.officeHoursStatus,
      botId: data.botId,
      flowId: data.flowId,
      conversationId: data.conversationId,
      processingTime: Date.now() - startTime,
    });

    console.log(`✅ Keyword "${data.keyword}" interaction captured`);
  } catch (error) {
    console.error("❌ Keyword capture error:", error);
    // Capture the failure
    await captureRoutingHubInteraction({
      recipientPhone: data.phone,
      recipientName: data.name,
      interactionType: "keyword",
      messageReceived: data.message,
      keywordMatched: data.keyword,
      routingAction: "no_match",
      status: "failed",
      failureReason: error.message,
      processingTime: Date.now() - startTime,
    });
  }
};

/**
 * ===========================
 * OFFICE HOURS INTERACTION
 * ===========================
 * When user messages outside office hours
 */
export const captureOfficeHoursInteraction = async (data) => {
  const startTime = Date.now();

  await captureRoutingHubInteraction({
    recipientPhone: data.phone,
    recipientName: data.name,
    interactionType: "office_hours",
    messageReceived: data.message,
    routingAction: "send_template", // Usually sends auto-reply template
    routingTarget: "Office Hours Auto-Reply",
    responseSent: data.autoReplyMessage,
    responseType: data.responseType || "template",
    templateName: data.templateName,
    status: "success",
    officeHoursStatus: data.isOutsideHours ? "outside_hours" : "within_hours",
    conversationId: data.conversationId,
    processingTime: Date.now() - startTime,
  });

  console.log(`✅ Office hours interaction captured (${data.isOutsideHours ? "OUTSIDE" : "WITHIN"} hours)`);
};

/**
 * ===========================
 * BOT RESPONSE INTERACTION
 * ===========================
 * When bot responds to user
 */
export const captureBotResponseInteraction = async (data) => {
  const startTime = Date.now();

  await captureRoutingHubInteraction({
    recipientPhone: data.phone,
    recipientName: data.name,
    interactionType: "bot_response",
    messageReceived: data.userMessage,
    routingAction: "route_to_bot",
    routingTarget: data.botName,
    responseSent: data.botResponse,
    responseType: data.responseType || "text",
    status: data.status || "success",
    failureReason: data.failureReason,
    botId: data.botId,
    conversationId: data.conversationId,
    processingTime: Date.now() - startTime,
  });

  console.log(`✅ Bot response interaction captured for bot: ${data.botName}`);
};

/**
 * ===========================
 * FLOW TRIGGER INTERACTION
 * ===========================
 * When routing hub triggers a flow
 */
export const captureFlowTriggerInteraction = async (data) => {
  const startTime = Date.now();

  await captureRoutingHubInteraction({
    recipientPhone: data.phone,
    recipientName: data.name,
    interactionType: "flow_trigger",
    messageReceived: data.triggerMessage,
    keywordMatched: data.keyword,
    routingAction: "route_to_flow",
    routingTarget: data.flowName,
    responseSent: data.flowInitMessage,
    responseType: "flow",
    status: "success",
    flowId: data.flowId,
    conversationId: data.conversationId,
    processingTime: Date.now() - startTime,
  });

  console.log(`✅ Flow trigger interaction captured for flow: ${data.flowName}`);
};

/**
 * ===========================
 * FALLBACK/NO MATCH INTERACTION
 * ===========================
 * When no routing rule matches
 */
export const captureFallbackInteraction = async (data) => {
  const startTime = Date.now();

  await captureRoutingHubInteraction({
    recipientPhone: data.phone,
    recipientName: data.name,
    interactionType: "fallback",
    messageReceived: data.message,
    routingAction: "no_match",
    routingTarget: "Fallback Handler",
    responseSent: data.fallbackResponse || "Sorry, I didn't understand that.",
    responseType: data.responseType || "text",
    status: "success",
    conversationId: data.conversationId,
    processingTime: Date.now() - startTime,
  });

  console.log("✅ Fallback interaction captured (no matching rule)");
};

/**
 * ===========================
 * TEMPLATE REPLY INTERACTION
 * ===========================
 * When sending template messages
 */
export const captureTemplateReplyInteraction = async (data) => {
  const startTime = Date.now();

  await captureRoutingHubInteraction({
    recipientPhone: data.phone,
    recipientName: data.name,
    interactionType: data.interactionType || "keyword",
    messageReceived: data.triggerMessage,
    keywordMatched: data.keyword,
    routingAction: "send_template",
    routingTarget: data.templateName,
    responseSent: data.templateContent,
    responseType: "template",
    templateName: data.templateName,
    status: data.status || "success",
    failureReason: data.failureReason,
    officeHoursStatus: data.officeHoursStatus,
    conversationId: data.conversationId,
    processingTime: Date.now() - startTime,
  });

  console.log(`✅ Template reply interaction captured: ${data.templateName}`);
};

/**
 * ===========================
 * FAILED INTERACTION CAPTURE
 * ===========================
 * When routing fails
 */
export const captureFailedInteraction = async (data) => {
  const startTime = Date.now();

  await captureRoutingHubInteraction({
    recipientPhone: data.phone,
    recipientName: data.name,
    interactionType: data.interactionType || "keyword",
    messageReceived: data.message,
    keywordMatched: data.keyword,
    routingAction: data.attemptedAction || "no_match",
    routingTarget: data.attemptedTarget,
    status: "failed",
    failureReason: data.error || data.failureReason,
    retryCount: data.retryCount || 0,
    conversationId: data.conversationId,
    processingTime: Date.now() - startTime,
  });

  console.log("❌ Failed interaction captured:", data.error);
};

/**
 * ===========================
 * BULK CAPTURE
 * ===========================
 * Capture multiple interactions at once (batch processing)
 */
export const captureBulkInteractions = async (interactions) => {
  try {
    const payload = {
      interactions: interactions.map(data => ({
        recipient_phone: data.recipientPhone,
        recipient_name: data.recipientName,
        interaction_type: data.interactionType || "keyword",
        message_received: data.messageReceived,
        keyword_matched: data.keywordMatched,
        routing_action: data.routingAction || "no_match",
        routing_target: data.routingTarget,
        routing_rule_id: data.routingRuleId,
        response_sent: data.responseSent,
        response_type: data.responseType,
        template_name: data.templateName,
        status: data.status || "success",
        failure_reason: data.failureReason,
        office_hours_status: data.officeHoursStatus,
        bot_id: data.botId,
        flow_id: data.flowId,
        conversation_id: data.conversationId,
        processing_time: data.processingTime || 0,
      })),
    };

    const response = await axios.post(
      `${API_URL}/reports/routing-hub/capture-bulk`,
      payload,
      { headers: getAuthHeaders() }
    );

    console.log(`✅ Bulk capture: ${response.data.inserted} interactions captured`);
    return response.data;
  } catch (error) {
    console.error("❌ Error bulk capturing interactions:", error);
    return null;
  }
};

/**
 * ===========================
 * USAGE EXAMPLES
 * ===========================
 */

/*

// 1. KEYWORD INTERACTION
await captureKeywordInteraction({
  phone: "+1234567890",
  name: "John Doe",
  message: "HELP",
  keyword: "HELP",
  action: "route_to_bot",
  target: "Support Bot",
  response: "Hello! How can I help you today?",
  responseType: "text",
  botId: 5,
  conversationId: "conv_12345",
});

// 2. OFFICE HOURS (Outside hours)
await captureOfficeHoursInteraction({
  phone: "+1234567890",
  name: "John Doe",
  message: "Need help",
  isOutsideHours: true,
  autoReplyMessage: "We're currently closed. Office hours are 9 AM - 5 PM.",
  templateName: "office_hours_closed",
  responseType: "template",
  conversationId: "conv_12345",
});

// 3. BOT RESPONSE
await captureBotResponseInteraction({
  phone: "+1234567890",
  name: "John Doe",
  userMessage: "What are your prices?",
  botName: "Sales Bot",
  botResponse: "Our prices start from $99/month. Would you like more details?",
  responseType: "text",
  status: "success",
  botId: 3,
  conversationId: "conv_12345",
});

// 4. FLOW TRIGGER
await captureFlowTriggerInteraction({
  phone: "+1234567890",
  name: "John Doe",
  triggerMessage: "ORDER",
  keyword: "ORDER",
  flowName: "Order Form",
  flowInitMessage: "Great! Let's start your order. First, what's your name?",
  flowId: 10,
  conversationId: "conv_12345",
});

// 5. NO MATCH / FALLBACK
await captureFallbackInteraction({
  phone: "+1234567890",
  name: "John Doe",
  message: "asdfghjkl",
  fallbackResponse: "Sorry, I didn't understand. Try typing HELP for assistance.",
  responseType: "text",
  conversationId: "conv_12345",
});

// 6. TEMPLATE REPLY
await captureTemplateReplyInteraction({
  phone: "+1234567890",
  name: "John Doe",
  triggerMessage: "INFO",
  keyword: "INFO",
  templateName: "company_info",
  templateContent: "Welcome to our company...",
  status: "success",
  conversationId: "conv_12345",
});

// 7. FAILED INTERACTION
await captureFailedInteraction({
  phone: "+1234567890",
  name: "John Doe",
  message: "START",
  keyword: "START",
  interactionType: "keyword",
  attemptedAction: "route_to_flow",
  attemptedTarget: "Onboarding Flow",
  error: "Flow not found",
  failureReason: "Flow ID 99 does not exist",
  conversationId: "conv_12345",
});

// 8. BULK CAPTURE (for batch processing)
await captureBulkInteractions([
  {
    recipientPhone: "+1111111111",
    messageReceived: "HI",
    keywordMatched: "HI",
    routingAction: "send_message",
    responseSent: "Hello!",
    status: "success",
  },
  {
    recipientPhone: "+2222222222",
    messageReceived: "HELP",
    keywordMatched: "HELP",
    routingAction: "route_to_bot",
    botId: 1,
    status: "success",
  },
]);

*/

export default {
  captureRoutingHubInteraction,
  captureKeywordInteraction,
  captureOfficeHoursInteraction,
  captureBotResponseInteraction,
  captureFlowTriggerInteraction,
  captureFallbackInteraction,
  captureTemplateReplyInteraction,
  captureFailedInteraction,
  captureBulkInteractions,
};
