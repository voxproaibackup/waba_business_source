import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { WhatsAppAPI } from "../../services/api/whatsappAPI";

// Bot Management Actions
export const createBot = createAsyncThunk(
  "bots/create",
  async (botData, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.bots.create(botData);
      return response;
    } catch (error) {
      console.log(error.response?.data, "error creating bot");
      return rejectWithValue(error.response?.data || "Failed to create bot");
    }
  }
);

export const getBotList = createAsyncThunk(
  "bots/getList",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.bots.getAll(params);
      return response;
    } catch (error) {
      console.log(error.response?.data, "error fetching bots");
      return rejectWithValue(error.response?.data || "Failed to fetch bots");
    }
  }
);

export const getBotById = createAsyncThunk(
  "bots/getById",
  async (botId, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.bots.getById(botId);
      return response;
    } catch (error) {
      console.log(error.response?.data, "error fetching bot details");
      return rejectWithValue(error.response?.data || "Failed to fetch bot details");
    }
  }
);

export const updateBot = createAsyncThunk(
  "bots/update",
  async ({ botId, botData }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.bots.update(botId, botData);
      return response;
    } catch (error) {
      console.log(error.response?.data, "error updating bot");
      return rejectWithValue(error.response?.data || "Failed to update bot");
    }
  }
);

export const deleteBot = createAsyncThunk(
  "bots/delete",
  async (botId, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.bots.delete(botId);
      return { botId, ...response };
    } catch (error) {
      console.log(error.response?.data, "error deleting bot");
      return rejectWithValue(error.response?.data || "Failed to delete bot");
    }
  }
);

export const duplicateBot = createAsyncThunk(
  "bots/duplicate",
  async (botId, { rejectWithValue }) => {
    const Api = `${url}/whatsAppBot/duplicate`;
    try {
      const response = await axios.post(Api, { id: botId }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error duplicating bot");
      return rejectWithValue(error.response?.data || "Failed to duplicate bot");
    }
  }
);

export const testBot = createAsyncThunk(
  "bots/test",
  async ({ botId, testData }, { rejectWithValue }) => {
    const Api = `${url}/whatsAppBot/test`;
    try {
      const response = await axios.post(Api, { 
        bot_id: botId, 
        test_phone: testData.phone,
        test_message: testData.message || "Test message"
      }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error testing bot");
      return rejectWithValue(error.response?.data || "Failed to test bot");
    }
  }
);

export const deployBot = createAsyncThunk(
  "bots/deploy",
  async (botId, { rejectWithValue }) => {
    const Api = `${url}/whatsAppBot/deploy`;
    try {
      const response = await axios.post(Api, { id: botId }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error deploying bot");
      return rejectWithValue(error.response?.data || "Failed to deploy bot");
    }
  }
);

export const pauseBot = createAsyncThunk(
  "bots/pause",
  async (botId, { rejectWithValue }) => {
    const Api = `${url}/whatsAppBot/pause`;
    try {
      const response = await axios.post(Api, { id: botId }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error pausing bot");
      return rejectWithValue(error.response?.data || "Failed to pause bot");
    }
  }
);

export const getBotAnalytics = createAsyncThunk(
  "bots/getAnalytics",
  async ({ botId, dateRange }, { rejectWithValue }) => {
    const Api = `${url}/whatsAppBot/analytics`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: {
          bot_id: botId,
          date_from: dateRange?.from,
          date_to: dateRange?.to
        }
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error fetching bot analytics");
      return rejectWithValue(error.response?.data || "Failed to fetch bot analytics");
    }
  }
);

export const getBotConversations = createAsyncThunk(
  "bots/getConversations",
  async ({ botId, params = {} }, { rejectWithValue }) => {
    const Api = `${url}/whatsAppBot/conversations`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: {
          bot_id: botId,
          page: params.page || 1,
          limit: params.limit || 20,
          ...params
        }
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error fetching bot conversations");
      return rejectWithValue(error.response?.data || "Failed to fetch bot conversations");
    }
  }
);

// Initial State
const initialState = {
  bots: [],
  currentBot: null,
  botAnalytics: null,
  botConversations: [],
  loading: {
    create: false,
    list: false,
    details: false,
    update: false,
    delete: false,
    duplicate: false,
    test: false,
    deploy: false,
    pause: false,
    analytics: false,
    conversations: false,
  },
  error: null,
  pagination: {
    current: 1,
    total: 0,
    pageSize: 10,
  },
};

// Bot Slice
const botSlice = createSlice({
  name: "bots",
  initialState,
  reducers: {
    resetBotState: (state) => {
      state.error = null;
      state.currentBot = null;
      state.botAnalytics = null;
    },
    clearBotError: (state) => {
      state.error = null;
    },
    setBotPagination: (state, action) => {
      state.pagination = { ...state.pagination, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Bot
      .addCase(createBot.pending, (state) => {
        state.loading.create = true;
        state.error = null;
      })
      .addCase(createBot.fulfilled, (state, action) => {
        state.loading.create = false;
        state.bots.unshift(action.payload);
      })
      .addCase(createBot.rejected, (state, action) => {
        state.loading.create = false;
        state.error = action.payload;
      })

      // Get Bot List
      .addCase(getBotList.pending, (state) => {
        state.loading.list = true;
        state.error = null;
      })
      .addCase(getBotList.fulfilled, (state, action) => {
        state.loading.list = false;
        // Safely extract bots data - ensure it's an array
        const botsData = action.payload?.data || action.payload;
        state.bots = Array.isArray(botsData) ? botsData : [];

        if (action.payload?.pagination) {
          state.pagination = {
            current: action.payload.pagination.current_page,
            total: action.payload.pagination.total,
            pageSize: action.payload.pagination.per_page,
          };
        }
      })
      .addCase(getBotList.rejected, (state, action) => {
        state.loading.list = false;
        state.error = action.payload;
      })

      // Get Bot Details
      .addCase(getBotById.pending, (state) => {
        state.loading.details = true;
        state.error = null;
      })
      .addCase(getBotById.fulfilled, (state, action) => {
        state.loading.details = false;
        state.currentBot = action.payload;
      })
      .addCase(getBotById.rejected, (state, action) => {
        state.loading.details = false;
        state.error = action.payload;
      })

      // Update Bot
      .addCase(updateBot.pending, (state) => {
        state.loading.update = true;
        state.error = null;
      })
      .addCase(updateBot.fulfilled, (state, action) => {
        state.loading.update = false;
        const index = state.bots.findIndex(bot => bot.id === action.payload.id);
        if (index !== -1) {
          state.bots[index] = { ...state.bots[index], ...action.payload };
        }
        if (state.currentBot && state.currentBot.id === action.payload.id) {
          state.currentBot = { ...state.currentBot, ...action.payload };
        }
      })
      .addCase(updateBot.rejected, (state, action) => {
        state.loading.update = false;
        state.error = action.payload;
      })

      // Delete Bot
      .addCase(deleteBot.pending, (state) => {
        state.loading.delete = true;
        state.error = null;
      })
      .addCase(deleteBot.fulfilled, (state, action) => {
        state.loading.delete = false;
        state.bots = state.bots.filter(bot => bot.id !== action.payload.botId);
        if (state.currentBot && state.currentBot.id === action.payload.botId) {
          state.currentBot = null;
        }
      })
      .addCase(deleteBot.rejected, (state, action) => {
        state.loading.delete = false;
        state.error = action.payload;
      })

      // Duplicate Bot
      .addCase(duplicateBot.pending, (state) => {
        state.loading.duplicate = true;
        state.error = null;
      })
      .addCase(duplicateBot.fulfilled, (state, action) => {
        state.loading.duplicate = false;
        state.bots.unshift(action.payload);
      })
      .addCase(duplicateBot.rejected, (state, action) => {
        state.loading.duplicate = false;
        state.error = action.payload;
      })

      // Test Bot
      .addCase(testBot.pending, (state) => {
        state.loading.test = true;
        state.error = null;
      })
      .addCase(testBot.fulfilled, (state, action) => {
        state.loading.test = false;
      })
      .addCase(testBot.rejected, (state, action) => {
        state.loading.test = false;
        state.error = action.payload;
      })

      // Deploy Bot
      .addCase(deployBot.pending, (state) => {
        state.loading.deploy = true;
        state.error = null;
      })
      .addCase(deployBot.fulfilled, (state, action) => {
        state.loading.deploy = false;
        const index = state.bots.findIndex(bot => bot.id === action.payload.id);
        if (index !== -1) {
          state.bots[index] = { ...state.bots[index], status: 'deployed' };
        }
      })
      .addCase(deployBot.rejected, (state, action) => {
        state.loading.deploy = false;
        state.error = action.payload;
      })

      // Pause Bot
      .addCase(pauseBot.pending, (state) => {
        state.loading.pause = true;
        state.error = null;
      })
      .addCase(pauseBot.fulfilled, (state, action) => {
        state.loading.pause = false;
        const index = state.bots.findIndex(bot => bot.id === action.payload.id);
        if (index !== -1) {
          state.bots[index] = { ...state.bots[index], status: 'paused' };
        }
      })
      .addCase(pauseBot.rejected, (state, action) => {
        state.loading.pause = false;
        state.error = action.payload;
      })

      // Get Bot Analytics
      .addCase(getBotAnalytics.pending, (state) => {
        state.loading.analytics = true;
        state.error = null;
      })
      .addCase(getBotAnalytics.fulfilled, (state, action) => {
        state.loading.analytics = false;
        state.botAnalytics = action.payload;
      })
      .addCase(getBotAnalytics.rejected, (state, action) => {
        state.loading.analytics = false;
        state.error = action.payload;
      })

      // Get Bot Conversations
      .addCase(getBotConversations.pending, (state) => {
        state.loading.conversations = true;
        state.error = null;
      })
      .addCase(getBotConversations.fulfilled, (state, action) => {
        state.loading.conversations = false;
        state.botConversations = action.payload.data || action.payload;
      })
      .addCase(getBotConversations.rejected, (state, action) => {
        state.loading.conversations = false;
        state.error = action.payload;
      });
  },
});

export const { resetBotState, clearBotError, setBotPagination } = botSlice.actions;
export default botSlice.reducer;