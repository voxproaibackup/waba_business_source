import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const url = import.meta.env.VITE_API_URL;

export const startGetBroadCastList = createAsyncThunk(
  "get/BroadCastList",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/broadcasts`;
    try {
      const { pagination, targetChannel } = formData || {};
      const page = pagination?.current || 1;
      const pageSize = pagination?.pageSize || 50;

      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: {
          page: page,
          limit: pageSize,
          status: 'all',
          target_type: targetChannel !== 'All' ? targetChannel : undefined
        },
      });

      // Transform backend response to match frontend expectations
      const broadcasts = response.data?.data || [];
      const broadCastResponse = broadcasts.map((campaign) => ({
        id: campaign.id,
        broadCastName: campaign.name,
        broadCastType: campaign.target_type,
        targetChannel: campaign.target_type,
        targetSegments: campaign.total_recipients,
        broadCastMessage: campaign.description,
        schedule: campaign.schedule_type,
        scheduleDateTime: campaign.scheduled_at,
        status: campaign.status,
        total_recipients: campaign.total_recipients,
        sent_count: campaign.sent_count,
        delivered_count: campaign.delivered_count,
        read_count: campaign.read_count,
        failed_count: campaign.failed_count,
        created_at: campaign.created_at,
        updated_at: campaign.updated_at
      }));

      return {
        success: true,
        broadCastResponse: broadCastResponse,
        broadCastResponseCount: response.data?.meta?.total || broadcasts.length
      };
    } catch (error) {
      console.error("Broadcast API error:", error);
      return rejectWithValue(error.response?.data || "Failed to fetch broadcasts");
    }
  }
);
export const startGetCreateBroadCast = createAsyncThunk(
  "createBroadCast",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/broadcasts`;
    try {
      console.log("=== CREATING BROADCAST ===");
      console.log("Form Data:", formData);

      // Prepare message_content based on broadcast type
      let messageContent = {};

      if (formData.broadCastType === 'flow') {
        // Flow message
        messageContent = {
          type: 'flow',
          flow_id: formData.selectFlow,
          text: formData.broadCastMessage || 'Please complete this form'
        };
      } else {
        // Template message (default)
        messageContent = {
          type: 'template',
          template_name: formData.selectTemplate || '',
          text: formData.broadCastMessage || formData.broadCastName || 'Broadcast message'
        };
      }

      // Map target type correctly
      let targetType = 'manual'; // ✅ Default to manual
      if (formData.targetSegments === 'group') {
        targetType = 'contact_list';
      } else if (formData.targetSegments === 'manual') {
        targetType = 'manual';
      } else if (formData.targetSegments === 'upload') {
        targetType = 'manual'; // Upload is treated as manual with CSV data
      }

      // Transform frontend field names to backend field names
      const backendData = {
        name: formData.broadCastName,
        description: formData.broadCastMessage || formData.broadCastName,
        message_content: messageContent,
        template_name: formData.broadCastType === 'template' ? formData.selectTemplate : null,
        flow_id: formData.broadCastType === 'flow' ? formData.selectFlow : null,
        phone_number_id: formData.fromPhoneNumber || null,
        target_type: targetType,
        contact_list_id: formData.contactGroup || null,
        target_criteria: null,
        schedule_type: formData.schedule === 'scheduled' ? 'scheduled' : 'immediate',
        scheduled_at: formData.scheduleDateTime || null,
        timezone: 'UTC',
        recurring_pattern: null
      };

      // ✅ Add manual recipients if provided
      if (formData.recipients && formData.recipients.length > 0) {
        backendData.recipients = formData.recipients;
        console.log(`✅ Added ${formData.recipients.length} manual recipients`);
      }

      // ✅ Add CSV file if provided
      if (formData.csv_file) {
        backendData.csv_file = formData.csv_file;
        console.log("✅ Added CSV file data");
      }

      console.log("Backend Payload:", JSON.stringify(backendData, null, 2));

      const response = await axios.post(Api, backendData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json"
        },
      });

      console.log("Broadcast created successfully:", response.data);
      return response.data;
    } catch (error) {
      console.error("Create broadcast error:", error.response?.data);
      return rejectWithValue(error.response?.data);
    }
  }
);

// FIXED: Add update broadcast action
export const startUpdateBroadCast = createAsyncThunk(
  "updateBroadCast",
  async ({ id, formData }, { rejectWithValue }) => {
    const Api = `${url}/broadcasts/${id}`;
    try {
      console.log("=== UPDATING BROADCAST ===");
      console.log("ID:", id);
      console.log("Form Data:", formData);

      // Prepare message_content based on broadcast type
      let messageContent = {};

      if (formData.broadCastType === 'flow') {
        messageContent = {
          type: 'flow',
          flow_id: formData.selectFlow,
          text: formData.broadCastMessage || 'Please complete this form'
        };
      } else {
        messageContent = {
          type: 'template',
          template_name: formData.selectTemplate || '',
          text: formData.broadCastMessage || formData.broadCastName || 'Broadcast message'
        };
      }

      // Map target type correctly
      let targetType = 'manual';
      if (formData.targetSegments === 'group') {
        targetType = 'contact_list';
      } else if (formData.targetSegments === 'manual') {
        targetType = 'manual';
      } else if (formData.targetSegments === 'upload') {
        targetType = 'manual';
      }

      // Transform frontend field names to backend field names
      const backendData = {
        name: formData.broadCastName,
        description: formData.broadCastMessage || formData.broadCastName,
        message_content: messageContent,
        template_name: formData.broadCastType === 'template' ? formData.selectTemplate : null,
        flow_id: formData.broadCastType === 'flow' ? formData.selectFlow : null,
        phone_number_id: formData.fromPhoneNumber || null,
        target_type: targetType,
        contact_list_id: formData.contactGroup || null,
        target_criteria: null,
        schedule_type: formData.schedule === 'scheduled' ? 'scheduled' : 'immediate',
        scheduled_at: formData.scheduleDateTime || null,
        timezone: 'UTC',
        recurring_pattern: null
      };

      // Add manual recipients if provided
      if (formData.recipients && formData.recipients.length > 0) {
        backendData.recipients = formData.recipients;
        console.log(`✅ Added ${formData.recipients.length} manual recipients`);
      }

      // Add CSV file if provided
      if (formData.csv_file) {
        backendData.csv_file = formData.csv_file;
        console.log("✅ Added CSV file data");
      }

      console.log("Update Payload:", JSON.stringify(backendData, null, 2));

      const response = await axios.put(Api, backendData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json"
        },
      });

      console.log("Broadcast updated successfully:", response.data);
      return response.data;
    } catch (error) {
      console.error("Update broadcast error:", error.response?.data);
      return rejectWithValue(error.response?.data);
    }
  }
);
export const startGetAddBroadCastContacts = createAsyncThunk(
  "addBroadCastContacts",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/broadcasts/add`;
    try {
      const response = await axios.post(Api, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);
export const startGetBroadCastContacts = createAsyncThunk(
  "BroadCastContacts",
  async (_, { rejectWithValue }) => {
    const Api = `${url}/contacts`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);
export const startGetBroadCastById = createAsyncThunk(
  "broadCastByID",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/broadcasts/${formData}`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);
export const startGetBroadCastListNames = createAsyncThunk(
  "get/BroadCastListNames",
  async (_, { rejectWithValue }) => {
    const Api = `${url}/broadcasts`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startGetDeleteBroadCaste = createAsyncThunk(
  "delete/BroadCast",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/broadcasts/${formData.id}`;
    try {
      const response = await axios.delete(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      console.error("Delete broadcast error:", error.response?.data);
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startGetBroadCasteMapping = createAsyncThunk(
  "delete/BroadCastMapping",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/contacts/map`;
    try {
      const response = await axios.post(Api, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

// getting data for count of broadcast history contact list
export const startGetBroadCastHistoryFileCount = createAsyncThunk(
  "get/broadCastHistoryFileCount",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/analytics/files/count`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: formData,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

export const startGetBroadCastHistoryFileList = createAsyncThunk(
  "get/broadCastHistoryContactsCount",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/analytics/contacts/count`;
    try {
      console.log("📊 Fetching contact reports with params:", formData);
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: formData,
      });
      console.log("✅ Contact reports API response:", response.data);
      return response.data;
    } catch (error) {
      console.error("❌ Contact reports API error:", error.response?.data || error.message);
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startGetTotalCount = createAsyncThunk(
  "get/TotalCount",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/analytics/overall/count`;
    console.log(formData, "form");
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: formData,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startGetBroadCastTotalCount = createAsyncThunk(
  "get/broadCastTotalCount",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/broadcasts/contact-list`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: formData,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startgetDeletedBroadCastFiles = createAsyncThunk(
  "get/deletedBroadCastfile",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/broadcasts/deleted`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: formData,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startPermanentBroadCastDelete = createAsyncThunk(
  "delete/PermanentBroadCastDelete",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/broadcasts/permanent-delete`;
    try {
      const response = await axios.delete(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        data: formData,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startRestoreBroadCast = createAsyncThunk(
  "restore/BroadCast",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/broadcasts/restore`;
    try {
      const response = await axios.put(Api, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

// Duplicate broadcast campaign
export const startDuplicateBroadCast = createAsyncThunk(
  "duplicate/BroadCast",
  async (id, { rejectWithValue }) => {
    const Api = `${url}/broadcasts/${id}/duplicate`;
    try {
      const response = await axios.post(Api, {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      console.error("Duplicate broadcast error:", error.response?.data);
      return rejectWithValue(error.response?.data || "Failed to duplicate campaign");
    }
  }
);

// Start broadcast campaign
export const startBroadCastCampaign = createAsyncThunk(
  "start/BroadCast",
  async (id, { rejectWithValue }) => {
    const Api = `${url}/broadcasts/${id}/start`;
    try {
      const response = await axios.post(Api, {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      console.error("Start broadcast error:", error.response?.data);
      return rejectWithValue(error.response?.data || "Failed to start campaign");
    }
  }
);

// Pause broadcast campaign
export const startPauseBroadCast = createAsyncThunk(
  "pause/BroadCast",
  async (id, { rejectWithValue }) => {
    const Api = `${url}/broadcasts/${id}/pause`;
    try {
      const response = await axios.post(Api, {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      console.error("Pause broadcast error:", error.response?.data);
      return rejectWithValue(error.response?.data || "Failed to pause campaign");
    }
  }
);

const initialState = {
  BroadCastList: null,
  BroadCastListLoad: false,
  BroadCastAddLoad: false,
  BroadCastUpdateLoad: false, // FIXED: Add update loading state
  error: null,
  contacts: [],
  contactsLoad: false,
  broadCastById: {},
  broadCastByIdLoad: false,
  BroadCastListNames: null,
  BroadCastListNamesLoad: false,
  deleteLoad: false,
  broadCastMapping: false,
  //getting count data
  countData: {},
  getCountLoad: false,
  getFileList: [],
  fileListLoad: false,
  contactsStatusList: null,
  contactsStatusListLoad: false,
  TotalCount: null,
  TotalCountLoad: false,
  broadCastTotal: null,
  broadCastLoad: false,
  deletedBroadCastList: null,
  deletedBroadCastListLoad: false,
  restoreBroadCastLoad: false,
  permanentBroadCastDeleteLoad: false,
  duplicateLoad: false,
  startLoad: false,
  pauseLoad: false,
};

const BroadCastHistory = createSlice({
  name: "broadCastHistory",
  initialState,
  reducers: {
    resetState: (state) => {
      (state.error = null), (state.broadCastById = {});
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(startRestoreBroadCast.pending, (state) => {
        state.restoreBroadCastLoad = true;
        state.error = null;
      })
      .addCase(startRestoreBroadCast.fulfilled, (state, action) => {
        state.restoreBroadCastLoad = false;
      })
      .addCase(startRestoreBroadCast.rejected, (state, action) => {
        state.restoreBroadCastLoad = false;
        state.error = action.error.message;
      })
      .addCase(startgetDeletedBroadCastFiles.pending, (state) => {
        state.deletedBroadCastListLoad = true;
        state.error = null;
      })
      .addCase(startgetDeletedBroadCastFiles.fulfilled, (state, action) => {
        state.deletedBroadCastListLoad = false;
        state.deletedBroadCastList = action.payload;
      })
      .addCase(startgetDeletedBroadCastFiles.rejected, (state, action) => {
        state.deletedBroadCastListLoad = false;
        state.error = action.error.message;
      })
      .addCase(startPermanentBroadCastDelete.pending, (state) => {
        state.permanentBroadCastDeleteLoad = true;
        state.error = null;
      })
      .addCase(startPermanentBroadCastDelete.fulfilled, (state, action) => {
        state.permanentBroadCastDeleteLoad = false;
      })
      .addCase(startPermanentBroadCastDelete.rejected, (state, action) => {
        state.permanentBroadCastDeleteLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetBroadCastTotalCount.pending, (state) => {
        state.broadCastLoad = true;
        state.error = null;
      })
      .addCase(startGetBroadCastTotalCount.fulfilled, (state, action) => {
        state.broadCastLoad = false;
        state.broadCastTotal = action.payload;
      })
      .addCase(startGetBroadCastTotalCount.rejected, (state, action) => {
        state.broadCastLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetTotalCount.pending, (state) => {
        state.TotalCountLoad = true;
        state.error = null;
      })
      .addCase(startGetTotalCount.fulfilled, (state, action) => {
        state.TotalCountLoad = false;
        state.TotalCount = action.payload;
      })
      .addCase(startGetTotalCount.rejected, (state, action) => {
        state.TotalCountLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetBroadCastHistoryFileList.pending, (state) => {
        state.contactsStatusListLoad = true;
        state.error = null;
      })
      .addCase(startGetBroadCastHistoryFileList.fulfilled, (state, action) => {
        state.contactsStatusListLoad = false;
        state.contactsStatusList = action.payload;
      })
      .addCase(startGetBroadCastHistoryFileList.rejected, (state, action) => {
        state.contactsStatusListLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetBroadCasteMapping.pending, (state) => {
        state.broadCastMapping = true;
        state.error = null;
      })
      .addCase(startGetBroadCasteMapping.fulfilled, (state, action) => {
        state.broadCastMapping = false;
      })
      .addCase(startGetBroadCasteMapping.rejected, (state, action) => {
        state.broadCastMapping = false;
        state.error = action.error.message;
      })
      .addCase(startGetDeleteBroadCaste.pending, (state) => {
        state.deleteLoad = true;
        state.error = null;
      })
      .addCase(startGetDeleteBroadCaste.fulfilled, (state, action) => {
        state.deleteLoad = false;
      })
      .addCase(startGetDeleteBroadCaste.rejected, (state, action) => {
        state.deleteLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetBroadCastListNames.pending, (state) => {
        state.BroadCastListNamesLoad = true;
        state.error = null;
      })
      .addCase(startGetBroadCastListNames.fulfilled, (state, action) => {
        state.BroadCastListNamesLoad = false;
        state.BroadCastListNames = action.payload;
      })
      .addCase(startGetBroadCastListNames.rejected, (state, action) => {
        state.BroadCastListNamesLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetBroadCastById.pending, (state) => {
        state.broadCastByIdLoad = true;
        state.error = null;
      })
      .addCase(startGetBroadCastById.fulfilled, (state, action) => {
        state.broadCastByIdLoad = false;
        state.broadCastById = action.payload;
      })
      .addCase(startGetBroadCastById.rejected, (state, action) => {
        state.broadCastByIdLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetBroadCastContacts.pending, (state) => {
        state.contactsLoad = true;
        state.error = null;
      })
      .addCase(startGetBroadCastContacts.fulfilled, (state, action) => {
        state.contactsLoad = false;
        state.contacts = action.payload;
      })
      .addCase(startGetBroadCastContacts.rejected, (state, action) => {
        state.contactsLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetBroadCastList.pending, (state) => {
        state.BroadCastListLoad = true;
        state.error = null;
      })
      .addCase(startGetBroadCastList.fulfilled, (state, action) => {
        state.BroadCastListLoad = false;
        state.BroadCastList = action.payload;
      })
      .addCase(startGetBroadCastList.rejected, (state, action) => {
        state.BroadCastListLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetCreateBroadCast.pending, (state) => {
        state.BroadCastAddLoad = true;
        state.error = null;
      })
      .addCase(startGetCreateBroadCast.fulfilled, (state, action) => {
        state.BroadCastAddLoad = false;
      })
      .addCase(startGetCreateBroadCast.rejected, (state, action) => {
        state.BroadCastAddLoad = false;
        state.error = action.error.message;
      })
      // FIXED: Update broadcast reducer cases
      .addCase(startUpdateBroadCast.pending, (state) => {
        state.BroadCastUpdateLoad = true;
        state.error = null;
      })
      .addCase(startUpdateBroadCast.fulfilled, (state, action) => {
        state.BroadCastUpdateLoad = false;
      })
      .addCase(startUpdateBroadCast.rejected, (state, action) => {
        state.BroadCastUpdateLoad = false;
        state.error = action.error.message;
      })
      // getting count for broadcasthistory contact count
      .addCase(startGetBroadCastHistoryFileCount.pending, (state) => {
        state.getCountLoad = true;
        state.error = null;
      })
      .addCase(startGetBroadCastHistoryFileCount.fulfilled, (state, action) => {
        state.getCountLoad = false;
        state.countData = action.payload;
      })
      .addCase(startGetBroadCastHistoryFileCount.rejected, (state, action) => {
        state.getCountLoad = false;
        state.error = action.error.message;
      })
      // Duplicate broadcast
      .addCase(startDuplicateBroadCast.pending, (state) => {
        state.duplicateLoad = true;
        state.error = null;
      })
      .addCase(startDuplicateBroadCast.fulfilled, (state, action) => {
        state.duplicateLoad = false;
      })
      .addCase(startDuplicateBroadCast.rejected, (state, action) => {
        state.duplicateLoad = false;
        state.error = action.error.message;
      })
      // Start broadcast
      .addCase(startBroadCastCampaign.pending, (state) => {
        state.startLoad = true;
        state.error = null;
      })
      .addCase(startBroadCastCampaign.fulfilled, (state, action) => {
        state.startLoad = false;
      })
      .addCase(startBroadCastCampaign.rejected, (state, action) => {
        state.startLoad = false;
        state.error = action.error.message;
      })
      // Pause broadcast
      .addCase(startPauseBroadCast.pending, (state) => {
        state.pauseLoad = true;
        state.error = null;
      })
      .addCase(startPauseBroadCast.fulfilled, (state, action) => {
        state.pauseLoad = false;
      })
      .addCase(startPauseBroadCast.rejected, (state, action) => {
        state.pauseLoad = false;
        state.error = action.error.message;
      });
  },
});
export const { resetState } = BroadCastHistory.actions;
export default BroadCastHistory.reducer;
