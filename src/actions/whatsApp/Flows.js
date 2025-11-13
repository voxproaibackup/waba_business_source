import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { WhatsAppAPI } from "../../services/api/whatsappAPI";

// Create Flow
export const startGetCreateFlows = createAsyncThunk(
  "flows/create",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.flows.create(formData);
      return response;
    } catch (error) {
      console.log(error.response?.data, "create flow error");
      return rejectWithValue(error.response?.data || "Failed to create flow");
    }
  }
);

// Get Flow List with enhanced filtering
export const startGetFlowList = createAsyncThunk(
  "flows/getList",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.flows.getAll(params);
      return response;
    } catch (error) {
      console.log(error.response?.data, "get flow list error");
      return rejectWithValue(error.response?.data || "Failed to fetch flows");
    }
  }
);

// Get Flow Details
export const startGetFlowDetails = createAsyncThunk(
  "flows/getDetails",
  async (formData, { rejectWithValue }) => {
    try {
      const flowId = formData?.flowId || formData?.id;
      const response = await WhatsAppAPI.flows.getById(flowId);
      return response;
    } catch (error) {
      console.log(error.response?.data, "get flow details error");
      return rejectWithValue(error.response?.data || "Failed to fetch flow details");
    }
  }
);

// Update Flow Details
export const startUpdateFlowDetails = createAsyncThunk(
  "flows/update",
  async (formData, { rejectWithValue }) => {
    try {
      // Handle both FormData and plain object
      const flowId = formData instanceof FormData
        ? formData.get('flowId') || formData.get('id')
        : formData?.flowId || formData?.id;
      const response = await WhatsAppAPI.flows.update(flowId, formData);
      return response;
    } catch (error) {
      console.log(error.response?.data, "update flow error");
      return rejectWithValue(error.response?.data || "Failed to update flow");
    }
  }
);

// Publish Flow
export const startPublishFlowDetails = createAsyncThunk(
  "flows/publish",
  async (formData, { rejectWithValue }) => {
    try {
      const flowId = formData?.flowId || formData?.id || formData;
      const response = await WhatsAppAPI.flows.publish(flowId);
      return response;
    } catch (error) {
      console.log(error.response?.data, "publish flow error");
      return rejectWithValue(error.response?.data || "Failed to publish flow");
    }
  }
);

// Delete Flow
export const startDeleteFlow = createAsyncThunk(
  "flows/delete",
  async (flowId, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.flows.delete(flowId);
      return { flowId, ...response };
    } catch (error) {
      console.log(error.response?.data, "delete flow error");
      return rejectWithValue(error.response?.data || "Failed to delete flow");
    }
  }
);

// Test Flow
export const startTestFlow = createAsyncThunk(
  "flows/test",
  async ({ flowId, testData }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.flows.test(flowId, testData);
      return response;
    } catch (error) {
      console.log(error.response?.data, "test flow error");
      return rejectWithValue(error.response?.data || "Failed to test flow");
    }
  }
);

// Get Flow Analytics
export const startGetFlowAnalytics = createAsyncThunk(
  "flows/analytics",
  async ({ flowId, dateRange }, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.flows.getAnalytics(flowId, dateRange);
      return response;
    } catch (error) {
      console.log(error.response?.data, "get flow analytics error");
      return rejectWithValue(error.response?.data || "Failed to fetch flow analytics");
    }
  }
);

// Get Flow Categories
export const startGetFlowCategories = createAsyncThunk(
  "flows/categories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.flows.getCategories();
      return response;
    } catch (error) {
      console.log(error.response?.data, "get flow categories error");
      return rejectWithValue(error.response?.data || "Failed to fetch categories");
    }
  }
);
const initialState = {
  createLoad: false,
  getLoad: false,
  getList: null,
  flowDetails: null,
  flowDetailsLoad: false,
  updateLoad: false,
  publishLoad: false,
  deleteLoad: false,
  testLoad: false,
  analyticsLoad: false,
  categoriesLoad: false,
  categories: [],
  analytics: null,
  testResults: null,
  error: null,
};

const Flows = createSlice({
  name: "Flows",
  initialState,
  reducers: {
    resetState: (state) => {
      Object.assign(state, initialState);
    },
    clearError: (state) => {
      state.error = null;
    },
    setSelectedFlow: (state, action) => {
      state.selectedFlow = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Flow
      .addCase(startGetCreateFlows.pending, (state) => {
        state.createLoad = true;
        state.error = null;
      })
      .addCase(startGetCreateFlows.fulfilled, (state, action) => {
        state.createLoad = false;
        // Refresh list after creation
        if (state.getList?.data) {
          state.getList.data.unshift(action.payload.data);
        }
      })
      .addCase(startGetCreateFlows.rejected, (state, action) => {
        state.createLoad = false;
        state.error = action.payload;
      })

      // Get Flow List
      .addCase(startGetFlowList.pending, (state) => {
        state.getLoad = true;
        state.error = null;
      })
      .addCase(startGetFlowList.fulfilled, (state, action) => {
        state.getLoad = false;
        state.getList = action.payload;
      })
      .addCase(startGetFlowList.rejected, (state, action) => {
        state.getLoad = false;
        state.error = action.payload;
      })

      // Get Flow Details
      .addCase(startGetFlowDetails.pending, (state) => {
        state.flowDetailsLoad = true;
        state.error = null;
      })
      .addCase(startGetFlowDetails.fulfilled, (state, action) => {
        state.flowDetailsLoad = false;
        state.flowDetails = action.payload;
      })
      .addCase(startGetFlowDetails.rejected, (state, action) => {
        state.flowDetailsLoad = false;
        state.error = action.payload;
      })

      // Update Flow
      .addCase(startUpdateFlowDetails.pending, (state) => {
        state.updateLoad = true;
        state.error = null;
      })
      .addCase(startUpdateFlowDetails.fulfilled, (state, action) => {
        state.updateLoad = false;
        // Update the flow in the list
        if (state.getList?.data) {
          const index = state.getList.data.findIndex(
            flow => flow.id === action.payload.data?.id
          );
          if (index !== -1) {
            state.getList.data[index] = action.payload.data;
          }
        }
        state.flowDetails = action.payload;
      })
      .addCase(startUpdateFlowDetails.rejected, (state, action) => {
        state.updateLoad = false;
        state.error = action.payload;
      })

      // Publish Flow
      .addCase(startPublishFlowDetails.pending, (state) => {
        state.publishLoad = true;
        state.error = null;
      })
      .addCase(startPublishFlowDetails.fulfilled, (state, action) => {
        state.publishLoad = false;
        // Update flow status in the list
        if (state.getList?.data) {
          const index = state.getList.data.findIndex(
            flow => flow.id === action.payload.data?.id
          );
          if (index !== -1) {
            state.getList.data[index].status = 'PUBLISHED';
          }
        }
      })
      .addCase(startPublishFlowDetails.rejected, (state, action) => {
        state.publishLoad = false;
        state.error = action.payload;
      })

      // Delete Flow
      .addCase(startDeleteFlow.pending, (state) => {
        state.deleteLoad = true;
        state.error = null;
      })
      .addCase(startDeleteFlow.fulfilled, (state, action) => {
        state.deleteLoad = false;
        // Remove flow from the list
        if (state.getList?.data) {
          state.getList.data = state.getList.data.filter(
            flow => flow.id !== action.payload.flowId
          );
        }
      })
      .addCase(startDeleteFlow.rejected, (state, action) => {
        state.deleteLoad = false;
        state.error = action.payload;
      })

      // Test Flow
      .addCase(startTestFlow.pending, (state) => {
        state.testLoad = true;
        state.error = null;
      })
      .addCase(startTestFlow.fulfilled, (state, action) => {
        state.testLoad = false;
        state.testResults = action.payload;
      })
      .addCase(startTestFlow.rejected, (state, action) => {
        state.testLoad = false;
        state.error = action.payload;
      })

      // Flow Analytics
      .addCase(startGetFlowAnalytics.pending, (state) => {
        state.analyticsLoad = true;
        state.error = null;
      })
      .addCase(startGetFlowAnalytics.fulfilled, (state, action) => {
        state.analyticsLoad = false;
        state.analytics = action.payload;
      })
      .addCase(startGetFlowAnalytics.rejected, (state, action) => {
        state.analyticsLoad = false;
        state.error = action.payload;
      })

      // Flow Categories
      .addCase(startGetFlowCategories.pending, (state) => {
        state.categoriesLoad = true;
        state.error = null;
      })
      .addCase(startGetFlowCategories.fulfilled, (state, action) => {
        state.categoriesLoad = false;
        state.categories = action.payload.data;
      })
      .addCase(startGetFlowCategories.rejected, (state, action) => {
        state.categoriesLoad = false;
        state.error = action.payload;
      });
  },
});
export const { resetState, clearError, setSelectedFlow } = Flows.actions;
export default Flows.reducer;
