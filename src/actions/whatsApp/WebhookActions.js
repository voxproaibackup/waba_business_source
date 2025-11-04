import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const url = import.meta.env.VITE_API_URL;

// Webhook Configuration Actions
export const getWebhookConfig = createAsyncThunk(
  "webhooks/getConfig",
  async (_, { rejectWithValue }) => {
    const Api = `${url}/webhooks/config`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error fetching webhook config");
      return rejectWithValue(error.response?.data || "Failed to fetch webhook configuration");
    }
  }
);

export const updateWebhookConfig = createAsyncThunk(
  "webhooks/updateConfig",
  async (configData, { rejectWithValue }) => {
    const Api = `${url}/webhooks/config`;
    try {
      const response = await axios.put(Api, configData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error updating webhook config");
      return rejectWithValue(error.response?.data || "Failed to update webhook configuration");
    }
  }
);

export const verifyWebhook = createAsyncThunk(
  "webhooks/verify",
  async (challenge, { rejectWithValue }) => {
    const Api = `${url}/webhooks/verify`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: { 'hub.challenge': challenge }
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error verifying webhook");
      return rejectWithValue(error.response?.data || "Failed to verify webhook");
    }
  }
);

export const getWebhookEvents = createAsyncThunk(
  "webhooks/getEvents",
  async (params = {}, { rejectWithValue }) => {
    const Api = `${url}/webhooks/events`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: {
          limit: params.limit || 50,
          offset: params.offset || 0,
          date_from: params.dateFrom,
          date_to: params.dateTo,
          event_type: params.eventType || 'all',
          ...params
        }
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error fetching webhook events");
      return rejectWithValue(error.response?.data || "Failed to fetch webhook events");
    }
  }
);

export const testWebhook = createAsyncThunk(
  "webhooks/test",
  async (testData, { rejectWithValue }) => {
    const Api = `${url}/webhooks/test`;
    try {
      const response = await axios.post(Api, testData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error testing webhook");
      return rejectWithValue(error.response?.data || "Failed to test webhook");
    }
  }
);

export const retryWebhookEvent = createAsyncThunk(
  "webhooks/retry",
  async (eventId, { rejectWithValue }) => {
    const Api = `${url}/webhooks/retry`;
    try {
      const response = await axios.post(Api, { event_id: eventId }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error retrying webhook event");
      return rejectWithValue(error.response?.data || "Failed to retry webhook event");
    }
  }
);

// Phone Number Management Actions
export const getPhoneNumbers = createAsyncThunk(
  "phoneNumbers/getAll",
  async (_, { rejectWithValue }) => {
    const Api = `${url}/communication/whatsapp/phone-numbers`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error fetching phone numbers");
      return rejectWithValue(error.response?.data || "Failed to fetch phone numbers");
    }
  }
);

export const registerPhoneNumber = createAsyncThunk(
  "phoneNumbers/register",
  async ({ phoneNumber, verificationCode }, { rejectWithValue }) => {
    const Api = `${url}/communication/whatsapp/phone-numbers`;
    try {
      const response = await axios.post(Api, {
        phone_number: phoneNumber,
        verification_code: verificationCode
      }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error registering phone number");
      return rejectWithValue(error.response?.data || "Failed to register phone number");
    }
  }
);

export const verifyPhoneNumber = createAsyncThunk(
  "phoneNumbers/verify",
  async ({ phoneNumberId, verificationCode }, { rejectWithValue }) => {
    const Api = `${url}/phone-numbers/${phoneNumberId}/verify`;
    try {
      const response = await axios.post(Api, {
        verification_code: verificationCode
      }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error verifying phone number");
      return rejectWithValue(error.response?.data || "Failed to verify phone number");
    }
  }
);

export const getPhoneNumberProfile = createAsyncThunk(
  "phoneNumbers/getProfile",
  async (phoneNumberId, { rejectWithValue }) => {
    const Api = `${url}/phone-numbers/${phoneNumberId}/profile`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error fetching phone number profile");
      return rejectWithValue(error.response?.data || "Failed to fetch phone number profile");
    }
  }
);

export const updatePhoneNumberProfile = createAsyncThunk(
  "phoneNumbers/updateProfile",
  async ({ phoneNumberId, profileData }, { rejectWithValue }) => {
    const Api = `${url}/phone-numbers/${phoneNumberId}/profile`;
    try {
      const response = await axios.put(Api, profileData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error updating phone number profile");
      return rejectWithValue(error.response?.data || "Failed to update phone number profile");
    }
  }
);

// Media Management Actions
export const uploadMedia = createAsyncThunk(
  "media/upload",
  async (mediaData, { rejectWithValue }) => {
    const Api = `${url}/media/upload`;
    try {
      const formData = new FormData();
      formData.append('file', mediaData.file);
      formData.append('type', mediaData.type);
      if (mediaData.caption) {
        formData.append('caption', mediaData.caption);
      }

      const response = await axios.post(Api, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error uploading media");
      return rejectWithValue(error.response?.data || "Failed to upload media");
    }
  }
);

export const getMediaList = createAsyncThunk(
  "media/getList",
  async (params = {}, { rejectWithValue }) => {
    const Api = `${url}/media/list`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: {
          page: params.page || 1,
          limit: params.limit || 20,
          type: params.type || 'all',
          search: params.search || '',
          ...params
        }
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error fetching media list");
      return rejectWithValue(error.response?.data || "Failed to fetch media list");
    }
  }
);

export const deleteMedia = createAsyncThunk(
  "media/delete",
  async (mediaId, { rejectWithValue }) => {
    const Api = `${url}/media/delete`;
    try {
      const response = await axios.delete(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        data: { id: mediaId }
      });
      return { mediaId, ...response.data };
    } catch (error) {
      console.log(error.response?.data, "error deleting media");
      return rejectWithValue(error.response?.data || "Failed to delete media");
    }
  }
);

export const getMediaById = createAsyncThunk(
  "media/getById",
  async (mediaId, { rejectWithValue }) => {
    const Api = `${url}/media/${mediaId}`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      console.log(error.response?.data, "error fetching media");
      return rejectWithValue(error.response?.data || "Failed to fetch media");
    }
  }
);

// Initial State
const initialState = {
  // Webhooks
  webhookConfig: null,
  webhookEvents: [],
  webhookTestResult: null,

  // Phone Numbers
  phoneNumbers: [],
  currentPhoneNumber: null,
  phoneNumberProfile: null,

  // Media
  mediaList: [],
  currentMedia: null,
  uploadedMedia: null,

  // Loading states
  loading: {
    webhooks: {
      config: false,
      events: false,
      test: false,
      verify: false,
      retry: false,
    },
    phoneNumbers: {
      list: false,
      register: false,
      verify: false,
      profile: false,
      updateProfile: false,
    },
    media: {
      upload: false,
      list: false,
      delete: false,
      getById: false,
    }
  },

  error: null,
  pagination: {
    events: { current: 1, total: 0, pageSize: 50 },
    media: { current: 1, total: 0, pageSize: 20 },
  },
};

// Webhook Slice
const webhookSlice = createSlice({
  name: "webhooks",
  initialState,
  reducers: {
    resetWebhookState: (state) => {
      state.error = null;
      state.webhookTestResult = null;
      state.currentPhoneNumber = null;
      state.phoneNumberProfile = null;
      state.currentMedia = null;
      state.uploadedMedia = null;
    },
    clearWebhookError: (state) => {
      state.error = null;
    },
    setWebhookPagination: (state, action) => {
      const { type, pagination } = action.payload;
      state.pagination[type] = { ...state.pagination[type], ...pagination };
    },
  },
  extraReducers: (builder) => {
    builder
      // Webhook Config
      .addCase(getWebhookConfig.pending, (state) => {
        state.loading.webhooks.config = true;
        state.error = null;
      })
      .addCase(getWebhookConfig.fulfilled, (state, action) => {
        state.loading.webhooks.config = false;
        state.webhookConfig = action.payload;
      })
      .addCase(getWebhookConfig.rejected, (state, action) => {
        state.loading.webhooks.config = false;
        state.error = action.payload;
      })

      .addCase(updateWebhookConfig.pending, (state) => {
        state.loading.webhooks.config = true;
        state.error = null;
      })
      .addCase(updateWebhookConfig.fulfilled, (state, action) => {
        state.loading.webhooks.config = false;
        state.webhookConfig = action.payload;
      })
      .addCase(updateWebhookConfig.rejected, (state, action) => {
        state.loading.webhooks.config = false;
        state.error = action.payload;
      })

      // Webhook Events
      .addCase(getWebhookEvents.pending, (state) => {
        state.loading.webhooks.events = true;
        state.error = null;
      })
      .addCase(getWebhookEvents.fulfilled, (state, action) => {
        state.loading.webhooks.events = false;
        state.webhookEvents = action.payload.data || action.payload;
        if (action.payload.pagination) {
          state.pagination.events = {
            current: action.payload.pagination.current_page,
            total: action.payload.pagination.total,
            pageSize: action.payload.pagination.per_page,
          };
        }
      })
      .addCase(getWebhookEvents.rejected, (state, action) => {
        state.loading.webhooks.events = false;
        state.error = action.payload;
      })

      // Webhook Test
      .addCase(testWebhook.pending, (state) => {
        state.loading.webhooks.test = true;
        state.error = null;
      })
      .addCase(testWebhook.fulfilled, (state, action) => {
        state.loading.webhooks.test = false;
        state.webhookTestResult = action.payload;
      })
      .addCase(testWebhook.rejected, (state, action) => {
        state.loading.webhooks.test = false;
        state.error = action.payload;
      })

      // Phone Numbers
      .addCase(getPhoneNumbers.pending, (state) => {
        state.loading.phoneNumbers.list = true;
        state.error = null;
      })
      .addCase(getPhoneNumbers.fulfilled, (state, action) => {
        state.loading.phoneNumbers.list = false;
        state.phoneNumbers = action.payload.data || action.payload;
      })
      .addCase(getPhoneNumbers.rejected, (state, action) => {
        state.loading.phoneNumbers.list = false;
        state.error = action.payload;
      })

      .addCase(registerPhoneNumber.pending, (state) => {
        state.loading.phoneNumbers.register = true;
        state.error = null;
      })
      .addCase(registerPhoneNumber.fulfilled, (state, action) => {
        state.loading.phoneNumbers.register = false;
        state.phoneNumbers.unshift(action.payload);
      })
      .addCase(registerPhoneNumber.rejected, (state, action) => {
        state.loading.phoneNumbers.register = false;
        state.error = action.payload;
      })

      .addCase(verifyPhoneNumber.pending, (state) => {
        state.loading.phoneNumbers.verify = true;
        state.error = null;
      })
      .addCase(verifyPhoneNumber.fulfilled, (state, action) => {
        state.loading.phoneNumbers.verify = false;
        const index = state.phoneNumbers.findIndex(phone => phone.id === action.payload.id);
        if (index !== -1) {
          state.phoneNumbers[index] = { ...state.phoneNumbers[index], verified: true };
        }
      })
      .addCase(verifyPhoneNumber.rejected, (state, action) => {
        state.loading.phoneNumbers.verify = false;
        state.error = action.payload;
      })

      // Media
      .addCase(uploadMedia.pending, (state) => {
        state.loading.media.upload = true;
        state.error = null;
      })
      .addCase(uploadMedia.fulfilled, (state, action) => {
        state.loading.media.upload = false;
        state.uploadedMedia = action.payload;
        state.mediaList.unshift(action.payload);
      })
      .addCase(uploadMedia.rejected, (state, action) => {
        state.loading.media.upload = false;
        state.error = action.payload;
      })

      .addCase(getMediaList.pending, (state) => {
        state.loading.media.list = true;
        state.error = null;
      })
      .addCase(getMediaList.fulfilled, (state, action) => {
        state.loading.media.list = false;
        state.mediaList = action.payload.data || action.payload;
        if (action.payload.pagination) {
          state.pagination.media = {
            current: action.payload.pagination.current_page,
            total: action.payload.pagination.total,
            pageSize: action.payload.pagination.per_page,
          };
        }
      })
      .addCase(getMediaList.rejected, (state, action) => {
        state.loading.media.list = false;
        state.error = action.payload;
      })

      .addCase(deleteMedia.pending, (state) => {
        state.loading.media.delete = true;
        state.error = null;
      })
      .addCase(deleteMedia.fulfilled, (state, action) => {
        state.loading.media.delete = false;
        state.mediaList = state.mediaList.filter(media => media.id !== action.payload.mediaId);
      })
      .addCase(deleteMedia.rejected, (state, action) => {
        state.loading.media.delete = false;
        state.error = action.payload;
      })

      .addCase(getMediaById.pending, (state) => {
        state.loading.media.getById = true;
        state.error = null;
      })
      .addCase(getMediaById.fulfilled, (state, action) => {
        state.loading.media.getById = false;
        state.currentMedia = action.payload;
      })
      .addCase(getMediaById.rejected, (state, action) => {
        state.loading.media.getById = false;
        state.error = action.payload;
      });
  },
});

export const { 
  resetWebhookState, 
  clearWebhookError, 
  setWebhookPagination 
} = webhookSlice.actions;

export default webhookSlice.reducer;