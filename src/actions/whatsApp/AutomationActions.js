import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const url = import.meta.env.VITE_API_URL;

// Automation Rule Actions
export const createAutomationRule = createAsyncThunk(
  "automation/create",
  async (ruleData, { rejectWithValue }) => {
    const Api = `${url}/automation/create`;
    try {
      const response = await axios.post(Api, ruleData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error creating automation rule");
      return rejectWithValue(error.response?.data || "Failed to create automation rule");
    }
  }
);

export const getAutomationRules = createAsyncThunk(
  "automation/getAll",
  async (params = {}, { rejectWithValue }) => {
    const Api = `${url}/automation/list`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          status: params.status || 'active',
          type: params.type || 'all',
          ...params
        }
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error fetching automation rules");
      return rejectWithValue(error.response?.data || "Failed to fetch automation rules");
    }
  }
);

export const updateAutomationRule = createAsyncThunk(
  "automation/update",
  async ({ ruleId, ruleData }, { rejectWithValue }) => {
    const Api = `${url}/automation/update`;
    try {
      const response = await axios.put(Api, { id: ruleId, ...ruleData }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error updating automation rule");
      return rejectWithValue(error.response?.data || "Failed to update automation rule");
    }
  }
);

export const deleteAutomationRule = createAsyncThunk(
  "automation/delete",
  async (ruleId, { rejectWithValue }) => {
    const Api = `${url}/automation/delete`;
    try {
      const response = await axios.delete(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        data: { id: ruleId }
      });
      return { ruleId, ...response.data };
    } catch (error) {
      console.log(error.response?.data, "error deleting automation rule");
      return rejectWithValue(error.response?.data || "Failed to delete automation rule");
    }
  }
);

export const toggleAutomationRule = createAsyncThunk(
  "automation/toggle",
  async ({ ruleId, status }, { rejectWithValue }) => {
    const Api = `${url}/automation/toggle`;
    try {
      const response = await axios.post(Api, { id: ruleId, status }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error toggling automation rule");
      return rejectWithValue(error.response?.data || "Failed to toggle automation rule");
    }
  }
);

export const getAutomationAnalytics = createAsyncThunk(
  "automation/getAnalytics",
  async ({ ruleId, dateRange }, { rejectWithValue }) => {
    const Api = `${url}/automation/analytics`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: {
          rule_id: ruleId,
          date_from: dateRange?.from,
          date_to: dateRange?.to
        }
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error fetching automation analytics");
      return rejectWithValue(error.response?.data || "Failed to fetch automation analytics");
    }
  }
);

// Keyword Management Actions
export const createKeyword = createAsyncThunk(
  "keywords/create",
  async (keywordData, { rejectWithValue }) => {
    const Api = `${url}/keywords/create`;
    try {
      const response = await axios.post(Api, keywordData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error creating keyword");
      return rejectWithValue(error.response?.data || "Failed to create keyword");
    }
  }
);

export const getKeywords = createAsyncThunk(
  "keywords/getAll",
  async (params = {}, { rejectWithValue }) => {
    const Api = `${url}/keywords/list`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          search: params.search || '',
          category: params.category || 'all',
          ...params
        }
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error fetching keywords");
      return rejectWithValue(error.response?.data || "Failed to fetch keywords");
    }
  }
);

export const updateKeyword = createAsyncThunk(
  "keywords/update",
  async ({ keywordId, keywordData }, { rejectWithValue }) => {
    const Api = `${url}/keywords/update`;
    try {
      const response = await axios.put(Api, { id: keywordId, ...keywordData }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error updating keyword");
      return rejectWithValue(error.response?.data || "Failed to update keyword");
    }
  }
);

export const deleteKeyword = createAsyncThunk(
  "keywords/delete",
  async (keywordId, { rejectWithValue }) => {
    const Api = `${url}/keywords/delete`;
    try {
      const response = await axios.delete(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        data: { id: keywordId }
      });
      return { keywordId, ...response.data };
    } catch (error) {
      console.log(error.response?.data, "error deleting keyword");
      return rejectWithValue(error.response?.data || "Failed to delete keyword");
    }
  }
);

export const importKeywords = createAsyncThunk(
  "keywords/import",
  async (csvFile, { rejectWithValue }) => {
    const Api = `${url}/keywords/import`;
    try {
      const formData = new FormData();
      formData.append('file', csvFile);
      
      const response = await axios.post(Api, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error importing keywords");
      return rejectWithValue(error.response?.data || "Failed to import keywords");
    }
  }
);

// Chatbot Management Actions
export const createChatbot = createAsyncThunk(
  "chatbot/create",
  async (chatbotData, { rejectWithValue }) => {
    const Api = `${url}/chatbot/create`;
    try {
      const response = await axios.post(Api, chatbotData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error creating chatbot");
      return rejectWithValue(error.response?.data || "Failed to create chatbot");
    }
  }
);

export const getChatbots = createAsyncThunk(
  "chatbot/getAll",
  async (params = {}, { rejectWithValue }) => {
    const Api = `${url}/chatbot/list`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          status: params.status || 'active',
          ...params
        }
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error fetching chatbots");
      return rejectWithValue(error.response?.data || "Failed to fetch chatbots");
    }
  }
);

export const updateChatbot = createAsyncThunk(
  "chatbot/update",
  async ({ chatbotId, chatbotData }, { rejectWithValue }) => {
    const Api = `${url}/chatbot/update`;
    try {
      const response = await axios.put(Api, { id: chatbotId, ...chatbotData }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error updating chatbot");
      return rejectWithValue(error.response?.data || "Failed to update chatbot");
    }
  }
);

export const trainChatbot = createAsyncThunk(
  "chatbot/train",
  async ({ chatbotId, trainingData }, { rejectWithValue }) => {
    const Api = `${url}/chatbot/train`;
    try {
      const response = await axios.post(Api, {
        chatbot_id: chatbotId,
        training_data: trainingData
      }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error training chatbot");
      return rejectWithValue(error.response?.data || "Failed to train chatbot");
    }
  }
);

export const queryChatbot = createAsyncThunk(
  "chatbot/query",
  async ({ chatbotId, query }, { rejectWithValue }) => {
    const Api = `${url}/chatbot/query`;
    try {
      const response = await axios.post(Api, {
        chatbot_id: chatbotId,
        query: query
      }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error querying chatbot");
      return rejectWithValue(error.response?.data || "Failed to query chatbot");
    }
  }
);

export const deleteChatbot = createAsyncThunk(
  "chatbot/delete",
  async (chatbotId, { rejectWithValue }) => {
    const Api = `${url}/chatbot/delete`;
    try {
      const response = await axios.delete(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        data: { id: chatbotId }
      });
      return { chatbotId, ...response.data };
    } catch (error) {
      console.log(error.response?.data, "error deleting chatbot");
      return rejectWithValue(error.response?.data || "Failed to delete chatbot");
    }
  }
);

// Initial State
const initialState = {
  // Automation Rules
  automationRules: [],
  currentRule: null,
  automationAnalytics: null,
  
  // Keywords
  keywords: [],
  currentKeyword: null,
  
  // Chatbots
  chatbots: [],
  currentChatbot: null,
  chatbotResponses: [],
  
  // Loading states
  loading: {
    automation: {
      create: false,
      list: false,
      update: false,
      delete: false,
      toggle: false,
      analytics: false,
    },
    keywords: {
      create: false,
      list: false,
      update: false,
      delete: false,
      import: false,
    },
    chatbot: {
      create: false,
      list: false,
      update: false,
      delete: false,
      train: false,
      query: false,
    }
  },
  
  error: null,
  pagination: {
    automation: { current: 1, total: 0, pageSize: 10 },
    keywords: { current: 1, total: 0, pageSize: 10 },
    chatbot: { current: 1, total: 0, pageSize: 10 },
  },
};

// Automation Slice
const automationSlice = createSlice({
  name: "automation",
  initialState,
  reducers: {
    resetAutomationState: (state) => {
      state.error = null;
      state.currentRule = null;
      state.currentKeyword = null;
      state.currentChatbot = null;
      state.automationAnalytics = null;
      state.chatbotResponses = [];
    },
    clearAutomationError: (state) => {
      state.error = null;
    },
    setAutomationPagination: (state, action) => {
      const { type, pagination } = action.payload;
      state.pagination[type] = { ...state.pagination[type], ...pagination };
    },
    setChatbotResponse: (state, action) => {
      state.chatbotResponses.push(action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      // Automation Rules
      .addCase(createAutomationRule.pending, (state) => {
        state.loading.automation.create = true;
        state.error = null;
      })
      .addCase(createAutomationRule.fulfilled, (state, action) => {
        state.loading.automation.create = false;
        state.automationRules.unshift(action.payload);
      })
      .addCase(createAutomationRule.rejected, (state, action) => {
        state.loading.automation.create = false;
        state.error = action.payload;
      })

      .addCase(getAutomationRules.pending, (state) => {
        state.loading.automation.list = true;
        state.error = null;
      })
      .addCase(getAutomationRules.fulfilled, (state, action) => {
        state.loading.automation.list = false;
        state.automationRules = action.payload.data || action.payload;
        if (action.payload.pagination) {
          state.pagination.automation = {
            current: action.payload.pagination.current_page,
            total: action.payload.pagination.total,
            pageSize: action.payload.pagination.per_page,
          };
        }
      })
      .addCase(getAutomationRules.rejected, (state, action) => {
        state.loading.automation.list = false;
        state.error = action.payload;
      })

      .addCase(updateAutomationRule.pending, (state) => {
        state.loading.automation.update = true;
        state.error = null;
      })
      .addCase(updateAutomationRule.fulfilled, (state, action) => {
        state.loading.automation.update = false;
        const index = state.automationRules.findIndex(rule => rule.id === action.payload.id);
        if (index !== -1) {
          state.automationRules[index] = { ...state.automationRules[index], ...action.payload };
        }
      })
      .addCase(updateAutomationRule.rejected, (state, action) => {
        state.loading.automation.update = false;
        state.error = action.payload;
      })

      .addCase(deleteAutomationRule.pending, (state) => {
        state.loading.automation.delete = true;
        state.error = null;
      })
      .addCase(deleteAutomationRule.fulfilled, (state, action) => {
        state.loading.automation.delete = false;
        state.automationRules = state.automationRules.filter(rule => rule.id !== action.payload.ruleId);
      })
      .addCase(deleteAutomationRule.rejected, (state, action) => {
        state.loading.automation.delete = false;
        state.error = action.payload;
      })

      .addCase(toggleAutomationRule.pending, (state) => {
        state.loading.automation.toggle = true;
        state.error = null;
      })
      .addCase(toggleAutomationRule.fulfilled, (state, action) => {
        state.loading.automation.toggle = false;
        const index = state.automationRules.findIndex(rule => rule.id === action.payload.id);
        if (index !== -1) {
          state.automationRules[index] = { ...state.automationRules[index], status: action.payload.status };
        }
      })
      .addCase(toggleAutomationRule.rejected, (state, action) => {
        state.loading.automation.toggle = false;
        state.error = action.payload;
      })

      // Keywords
      .addCase(createKeyword.pending, (state) => {
        state.loading.keywords.create = true;
        state.error = null;
      })
      .addCase(createKeyword.fulfilled, (state, action) => {
        state.loading.keywords.create = false;
        state.keywords.unshift(action.payload);
      })
      .addCase(createKeyword.rejected, (state, action) => {
        state.loading.keywords.create = false;
        state.error = action.payload;
      })

      .addCase(getKeywords.pending, (state) => {
        state.loading.keywords.list = true;
        state.error = null;
      })
      .addCase(getKeywords.fulfilled, (state, action) => {
        state.loading.keywords.list = false;
        state.keywords = action.payload.data || action.payload;
        if (action.payload.pagination) {
          state.pagination.keywords = {
            current: action.payload.pagination.current_page,
            total: action.payload.pagination.total,
            pageSize: action.payload.pagination.per_page,
          };
        }
      })
      .addCase(getKeywords.rejected, (state, action) => {
        state.loading.keywords.list = false;
        state.error = action.payload;
      })

      .addCase(importKeywords.pending, (state) => {
        state.loading.keywords.import = true;
        state.error = null;
      })
      .addCase(importKeywords.fulfilled, (state, action) => {
        state.loading.keywords.import = false;
      })
      .addCase(importKeywords.rejected, (state, action) => {
        state.loading.keywords.import = false;
        state.error = action.payload;
      })

      // Chatbots
      .addCase(createChatbot.pending, (state) => {
        state.loading.chatbot.create = true;
        state.error = null;
      })
      .addCase(createChatbot.fulfilled, (state, action) => {
        state.loading.chatbot.create = false;
        state.chatbots.unshift(action.payload);
      })
      .addCase(createChatbot.rejected, (state, action) => {
        state.loading.chatbot.create = false;
        state.error = action.payload;
      })

      .addCase(getChatbots.pending, (state) => {
        state.loading.chatbot.list = true;
        state.error = null;
      })
      .addCase(getChatbots.fulfilled, (state, action) => {
        state.loading.chatbot.list = false;
        state.chatbots = action.payload.data || action.payload;
        if (action.payload.pagination) {
          state.pagination.chatbot = {
            current: action.payload.pagination.current_page,
            total: action.payload.pagination.total,
            pageSize: action.payload.pagination.per_page,
          };
        }
      })
      .addCase(getChatbots.rejected, (state, action) => {
        state.loading.chatbot.list = false;
        state.error = action.payload;
      })

      .addCase(trainChatbot.pending, (state) => {
        state.loading.chatbot.train = true;
        state.error = null;
      })
      .addCase(trainChatbot.fulfilled, (state, action) => {
        state.loading.chatbot.train = false;
      })
      .addCase(trainChatbot.rejected, (state, action) => {
        state.loading.chatbot.train = false;
        state.error = action.payload;
      })

      .addCase(queryChatbot.pending, (state) => {
        state.loading.chatbot.query = true;
        state.error = null;
      })
      .addCase(queryChatbot.fulfilled, (state, action) => {
        state.loading.chatbot.query = false;
        state.chatbotResponses.push(action.payload);
      })
      .addCase(queryChatbot.rejected, (state, action) => {
        state.loading.chatbot.query = false;
        state.error = action.payload;
      });
  },
});

export const { 
  resetAutomationState, 
  clearAutomationError, 
  setAutomationPagination,
  setChatbotResponse 
} = automationSlice.actions;

export default automationSlice.reducer;