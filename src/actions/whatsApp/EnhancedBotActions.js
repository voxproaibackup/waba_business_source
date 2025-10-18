import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { WhatsAppAPI } from "../../services/api/whatsappAPI";

// Enhanced Bot Management Actions using centralized API
export const createBot = createAsyncThunk(
  "enhancedBots/create",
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
  "enhancedBots/getList",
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
  "enhancedBots/getById",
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
  "enhancedBots/update",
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
  "enhancedBots/delete",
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

export const testBot = createAsyncThunk(
  "enhancedBots/test",
  async ({ botId, testData }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.bots.test(botId, testData);
      return response;
    } catch (error) {
      console.log(error.response?.data, "error testing bot");
      return rejectWithValue(error.response?.data || "Failed to test bot");
    }
  }
);

export const deployBot = createAsyncThunk(
  "enhancedBots/deploy",
  async (botId, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.bots.deploy(botId);
      return response;
    } catch (error) {
      console.log(error.response?.data, "error deploying bot");
      return rejectWithValue(error.response?.data || "Failed to deploy bot");
    }
  }
);

export const getBotAnalytics = createAsyncThunk(
  "enhancedBots/getAnalytics",
  async ({ botId, dateRange }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.bots.getAnalytics(botId, dateRange);
      return response;
    } catch (error) {
      console.log(error.response?.data, "error fetching bot analytics");
      return rejectWithValue(error.response?.data || "Failed to fetch bot analytics");
    }
  }
);

export const getBotConversations = createAsyncThunk(
  "enhancedBots/getConversations",
  async ({ botId, params = {} }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.bots.getConversations(botId, params);
      return response;
    } catch (error) {
      console.log(error.response?.data, "error fetching bot conversations");
      return rejectWithValue(error.response?.data || "Failed to fetch bot conversations");
    }
  }
);

export const getBotFlowAnalytics = createAsyncThunk(
  "enhancedBots/getFlowAnalytics",
  async ({ botId, dateRange }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.bots.getFlowAnalytics(botId, dateRange);
      return response;
    } catch (error) {
      console.log(error.response?.data, "error fetching bot flow analytics");
      return rejectWithValue(error.response?.data || "Failed to fetch bot flow analytics");
    }
  }
);

export const triggerBotFlow = createAsyncThunk(
  "enhancedBots/triggerFlow",
  async ({ botId, flowData }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.bots.triggerFlow(botId, flowData);
      return response;
    } catch (error) {
      console.log(error.response?.data, "error triggering bot flow");
      return rejectWithValue(error.response?.data || "Failed to trigger bot flow");
    }
  }
);

// Additional enhanced actions for professional bot management
export const pauseBot = createAsyncThunk(
  "enhancedBots/pause",
  async (botId, { rejectWithValue }) => {
    try {
      // This would use a pause endpoint if available, otherwise update status
      const response = await WhatsAppAPI.bots.update(botId, { status: 'paused' });
      return response;
    } catch (error) {
      console.log(error.response?.data, "error pausing bot");
      return rejectWithValue(error.response?.data || "Failed to pause bot");
    }
  }
);

export const activateBot = createAsyncThunk(
  "enhancedBots/activate",
  async (botId, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.bots.update(botId, { status: 'active' });
      return response;
    } catch (error) {
      console.log(error.response?.data, "error activating bot");
      return rejectWithValue(error.response?.data || "Failed to activate bot");
    }
  }
);

export const duplicateBot = createAsyncThunk(
  "enhancedBots/duplicate",
  async (botId, { rejectWithValue }) => {
    try {
      // First get the bot details
      const botDetails = await WhatsAppAPI.bots.getById(botId);

      // Create a new bot with similar data
      const duplicateData = {
        ...botDetails.data,
        name: `${botDetails.data.name} (Copy)`,
        status: 'draft'
      };
      delete duplicateData.id; // Remove ID to create new bot

      const response = await WhatsAppAPI.bots.create(duplicateData);
      return response;
    } catch (error) {
      console.log(error.response?.data, "error duplicating bot");
      return rejectWithValue(error.response?.data || "Failed to duplicate bot");
    }
  }
);

// Bot Categories and Types
export const getBotCategories = createAsyncThunk(
  "enhancedBots/getCategories",
  async (_, { rejectWithValue }) => {
    try {
      // Mock categories for now - could be made dynamic
      const categories = [
        { id: 1, name: 'Customer Support', color: '#1890ff', icon: '🤖' },
        { id: 2, name: 'Lead Generation', color: '#52c41a', icon: '📈' },
        { id: 3, name: 'Sales Assistant', color: '#fa541c', icon: '💰' },
        { id: 4, name: 'Appointment Booking', color: '#722ed1', icon: '📅' },
        { id: 5, name: 'FAQ Bot', color: '#eb2f96', icon: '❓' },
        { id: 6, name: 'Survey Bot', color: '#faad14', icon: '📊' },
        { id: 7, name: 'Order Management', color: '#13c2c2', icon: '🛒' },
        { id: 8, name: 'Feedback Collector', color: '#f5222d', icon: '⭐' }
      ];
      return { success: true, data: categories };
    } catch (error) {
      return rejectWithValue("Failed to fetch bot categories");
    }
  }
);

// Get Recent Bot Activities
export const getBotRecentActivities = createAsyncThunk(
  "enhancedBots/getRecentActivities",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.bots.getRecentActivities(params);
      return response;
    } catch (error) {
      console.log(error.response?.data, "error fetching recent activities");
      return rejectWithValue(error.response?.data || "Failed to fetch recent activities");
    }
  }
);

// Initial State
const initialState = {
  bots: [],
  currentBot: null,
  botAnalytics: null,
  botConversations: [],
  botFlowAnalytics: null,
  recentActivities: [],
  categories: [],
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
    activate: false,
    analytics: false,
    conversations: false,
    flowAnalytics: false,
    recentActivities: false,
    categories: false,
  },
  error: null,
  pagination: {
    current: 1,
    total: 0,
    pageSize: 12,
  },
  filters: {
    status: 'all',
    category: 'all',
    search: ''
  }
};

// Enhanced Bot Slice
const enhancedBotSlice = createSlice({
  name: "enhancedBots",
  initialState,
  reducers: {
    resetBotState: (state) => {
      state.error = null;
      state.currentBot = null;
      state.botAnalytics = null;
      state.botFlowAnalytics = null;
    },
    clearBotError: (state) => {
      state.error = null;
    },
    setBotPagination: (state, action) => {
      state.pagination = { ...state.pagination, ...action.payload };
    },
    setBotFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setCurrentBot: (state, action) => {
      state.currentBot = action.payload;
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
        if (action.payload.data) {
          state.bots.unshift(action.payload.data);
        }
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
        state.bots = action.payload.data || action.payload;
        if (action.payload.pagination) {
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
        state.currentBot = action.payload.data || action.payload;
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
        const updatedBot = action.payload.data || action.payload;
        const index = state.bots.findIndex(bot => bot.id === updatedBot.id);
        if (index !== -1) {
          state.bots[index] = { ...state.bots[index], ...updatedBot };
        }
        if (state.currentBot && state.currentBot.id === updatedBot.id) {
          state.currentBot = { ...state.currentBot, ...updatedBot };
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
        const deployedBot = action.payload.data || action.payload;
        const index = state.bots.findIndex(bot => bot.id === deployedBot.id);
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
        const pausedBot = action.payload.data || action.payload;
        const index = state.bots.findIndex(bot => bot.id === pausedBot.id);
        if (index !== -1) {
          state.bots[index] = { ...state.bots[index], status: 'paused' };
        }
      })
      .addCase(pauseBot.rejected, (state, action) => {
        state.loading.pause = false;
        state.error = action.payload;
      })

      // Activate Bot
      .addCase(activateBot.pending, (state) => {
        state.loading.activate = true;
        state.error = null;
      })
      .addCase(activateBot.fulfilled, (state, action) => {
        state.loading.activate = false;
        const activeBot = action.payload.data || action.payload;
        const index = state.bots.findIndex(bot => bot.id === activeBot.id);
        if (index !== -1) {
          state.bots[index] = { ...state.bots[index], status: 'active' };
        }
      })
      .addCase(activateBot.rejected, (state, action) => {
        state.loading.activate = false;
        state.error = action.payload;
      })

      // Duplicate Bot
      .addCase(duplicateBot.pending, (state) => {
        state.loading.duplicate = true;
        state.error = null;
      })
      .addCase(duplicateBot.fulfilled, (state, action) => {
        state.loading.duplicate = false;
        if (action.payload.data) {
          state.bots.unshift(action.payload.data);
        }
      })
      .addCase(duplicateBot.rejected, (state, action) => {
        state.loading.duplicate = false;
        state.error = action.payload;
      })

      // Get Bot Analytics
      .addCase(getBotAnalytics.pending, (state) => {
        state.loading.analytics = true;
        state.error = null;
      })
      .addCase(getBotAnalytics.fulfilled, (state, action) => {
        state.loading.analytics = false;
        state.botAnalytics = action.payload.data || action.payload;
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
      })

      // Get Bot Flow Analytics
      .addCase(getBotFlowAnalytics.pending, (state) => {
        state.loading.flowAnalytics = true;
        state.error = null;
      })
      .addCase(getBotFlowAnalytics.fulfilled, (state, action) => {
        state.loading.flowAnalytics = false;
        state.botFlowAnalytics = action.payload.data || action.payload;
      })
      .addCase(getBotFlowAnalytics.rejected, (state, action) => {
        state.loading.flowAnalytics = false;
        state.error = action.payload;
      })

      // Get Bot Categories
      .addCase(getBotCategories.pending, (state) => {
        state.loading.categories = true;
        state.error = null;
      })
      .addCase(getBotCategories.fulfilled, (state, action) => {
        state.loading.categories = false;
        state.categories = action.payload.data;
      })
      .addCase(getBotCategories.rejected, (state, action) => {
        state.loading.categories = false;
        state.error = action.payload;
      })

      // Get Recent Activities
      .addCase(getBotRecentActivities.pending, (state) => {
        state.loading.recentActivities = true;
        state.error = null;
      })
      .addCase(getBotRecentActivities.fulfilled, (state, action) => {
        state.loading.recentActivities = false;
        state.recentActivities = action.payload.data || action.payload;
      })
      .addCase(getBotRecentActivities.rejected, (state, action) => {
        state.loading.recentActivities = false;
        state.error = action.payload;
      });
  },
});

export const {
  resetBotState,
  clearBotError,
  setBotPagination,
  setBotFilters,
  setCurrentBot
} = enhancedBotSlice.actions;

export default enhancedBotSlice.reducer;