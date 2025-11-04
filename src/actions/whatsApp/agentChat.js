import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const url = import.meta.env.VITE_API_URL;
const agentBaseUrl = `${url}/whatsapp-agents`; // NEW: Separate agent API base

/**
 * Agent Chat Actions
 * Separate from admin to avoid conflicts
 * Uses: /api/v1/whatsapp-agents/* endpoints
 */

// ============================================
// AGENT CONVERSATIONS
// ============================================

/**
 * Get agent's assigned conversations
 * GET /api/v1/whatsapp-agents/conversations
 */
export const startGetAgentConversations = createAsyncThunk(
  "agent/getConversations",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${agentBaseUrl}/conversations`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log("✅ Agent conversations:", response.data);
      return response.data;
    } catch (error) {
      console.error("❌ Get conversations error:", error);
      return rejectWithValue(error.response?.data || "Failed to get conversations");
    }
  }
);

/**
 * Get messages for a specific conversation
 * GET /api/v1/whatsapp-agents/conversations/{phone}/messages
 */
export const startGetAgentMessages = createAsyncThunk(
  "agent/getMessages",
  async (phoneNumber, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${agentBaseUrl}/conversations/${phoneNumber}/messages`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      console.log("✅ Agent messages:", response.data);
      return response.data;
    } catch (error) {
      console.error("❌ Get messages error:", error);
      return rejectWithValue(error.response?.data || "Failed to get messages");
    }
  }
);

/**
 * Mark messages as read (AGENT ENDPOINT - FIXED!)
 * POST /api/v1/whatsapp-agents/messages/mark-read
 */
export const startAgentMarkAsRead = createAsyncThunk(
  "agent/markAsRead",
  async (formData, { rejectWithValue }) => {
    try {
      console.log("📧 Marking as read for agent:", formData);
      const response = await axios.post(
        `${agentBaseUrl}/messages/mark-read`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      console.log("✅ Marked as read:", response.data);
      return response.data;
    } catch (error) {
      console.error("❌ Mark read error:", error);
      return rejectWithValue(error.response?.data || "Failed to mark as read");
    }
  }
);

/**
 * Send message as agent
 * POST /api/v1/whatsapp-agents/messages/send
 */
export const startAgentSendMessage = createAsyncThunk(
  "agent/sendMessage",
  async (formData, { rejectWithValue }) => {
    try {
      console.log("📤 Agent sending message:", formData);
      const response = await axios.post(
        `${agentBaseUrl}/messages/send`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      console.log("✅ Message sent:", response.data);
      return response.data;
    } catch (error) {
      console.error("❌ Send message error:", error);
      return rejectWithValue(error.response?.data || "Failed to send message");
    }
  }
);

/**
 * Get agent's assigned phone numbers
 * GET /api/v1/whatsapp-agents/phones
 */
export const startGetAgentPhones = createAsyncThunk(
  "agent/getPhones",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${agentBaseUrl}/phones`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log("✅ Agent phones:", response.data);
      return response.data;
    } catch (error) {
      console.error("❌ Get phones error:", error);
      return rejectWithValue(error.response?.data || "Failed to get phones");
    }
  }
);

// ============================================
// REDUX SLICE
// ============================================

const initialState = {
  conversations: [],
  conversationsLoading: false,
  messages: [],
  messagesLoading: false,
  selectedConversation: null,
  assignedPhones: [],
  phonesLoading: false,
  markReadLoading: false,
  sendMessageLoading: false,
  error: null,
};

const agentChatSlice = createSlice({
  name: "agentChat",
  initialState,
  reducers: {
    setSelectedConversation: (state, action) => {
      state.selectedConversation = action.payload;
    },
    clearMessages: (state) => {
      state.messages = [];
    },
    resetAgentChat: (state) => {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get Conversations
      .addCase(startGetAgentConversations.pending, (state) => {
        state.conversationsLoading = true;
        state.error = null;
      })
      .addCase(startGetAgentConversations.fulfilled, (state, action) => {
        state.conversationsLoading = false;
        state.conversations = action.payload.data?.conversations || [];
      })
      .addCase(startGetAgentConversations.rejected, (state, action) => {
        state.conversationsLoading = false;
        state.error = action.payload;
      })

      // Get Messages
      .addCase(startGetAgentMessages.pending, (state) => {
        state.messagesLoading = true;
        state.error = null;
      })
      .addCase(startGetAgentMessages.fulfilled, (state, action) => {
        state.messagesLoading = false;
        state.messages = action.payload.data || [];
      })
      .addCase(startGetAgentMessages.rejected, (state, action) => {
        state.messagesLoading = false;
        state.error = action.payload;
      })

      // Mark As Read
      .addCase(startAgentMarkAsRead.pending, (state) => {
        state.markReadLoading = true;
      })
      .addCase(startAgentMarkAsRead.fulfilled, (state) => {
        state.markReadLoading = false;
      })
      .addCase(startAgentMarkAsRead.rejected, (state, action) => {
        state.markReadLoading = false;
        state.error = action.payload;
      })

      // Send Message
      .addCase(startAgentSendMessage.pending, (state) => {
        state.sendMessageLoading = true;
      })
      .addCase(startAgentSendMessage.fulfilled, (state, action) => {
        state.sendMessageLoading = false;
        // Add sent message to messages array
        if (action.payload.data) {
          state.messages.push(action.payload.data);
        }
      })
      .addCase(startAgentSendMessage.rejected, (state, action) => {
        state.sendMessageLoading = false;
        state.error = action.payload;
      })

      // Get Phones
      .addCase(startGetAgentPhones.pending, (state) => {
        state.phonesLoading = true;
      })
      .addCase(startGetAgentPhones.fulfilled, (state, action) => {
        state.phonesLoading = false;
        state.assignedPhones = action.payload.data?.phones || [];
      })
      .addCase(startGetAgentPhones.rejected, (state, action) => {
        state.phonesLoading = false;
        state.error = action.payload;
      });
  },
});

export const { setSelectedConversation, clearMessages, resetAgentChat } =
  agentChatSlice.actions;

export default agentChatSlice.reducer;
