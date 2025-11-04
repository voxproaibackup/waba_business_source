import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const url = import.meta.env.VITE_API_URL;
const token =
  "EAAIPZCcIi7a4BO7C73yQJxJfvfdbYp7NUrbfkn51ob4CgUksj6A7AO5GAhcOYvCl7O6ElLDf636o1PxsO3jbDZCEIkoJfc1wXkNNJXkYINmbUdR1lxLDKrHfw9atQA5NyZCthgWKtZBYu1m8FHaETZCRPAybiqZBOAnGnT965F4MmZADoIOIGx8WpTTpfXztVDTagZDZD";
export const startGetWhatsAppList = createAsyncThunk(
  "get/users",
  async (_, { rejectWithValue }) => {
    const Api = `${url}/users`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log(response.data, "ressss");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startGetWhatsAppTemplates = createAsyncThunk(
  "templates",
  async (formData, { rejectWithValue }) => {
    // const Api = `https://graph.facebook.com/v21.0/567157349810932/message_templates`;
    const Api = `${url}/message-templates`;
    try {
      console.log("=== REDUX FETCHING TEMPLATES ===");
      console.log("API:", Api);
      console.log("Params:", formData);
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: formData,
      });
      console.log("REDUX Templates Response:", response.data);
      console.log("REDUX Success:", response.data.success);
      console.log("REDUX Data count:", response.data.data?.length || 0);
      return response.data;
    } catch (error) {
      console.error("REDUX Error fetching templates:", error);
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startGetCreateTemplate = createAsyncThunk(
  "createTemplate",
  async (formData, { rejectWithValue }) => {
    // Use the environment variable for consistent API calls
    const Api = `${url}/message-templates`;
    try {
      const response = await axios.post(Api, formData, {
        headers: {
          // Authorization: `Bearer ${token}`,
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      console.log(error, "error");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startGetWhatsAppTemplateDetails = createAsyncThunk(
  "templatedetails",
  async (formData, { rejectWithValue }) => {
    // const Api = `https://graph.facebook.com/v21.0/${formData?.id}`;
    const Api = `${url}/message-templates`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: formData,
      });
      return response.data;
    } catch (error) {
      console.log(error, "errrr");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startGetWhatsAppTemplateDetailsByName = createAsyncThunk(
  "templatedetailsByName",
  async (formData, { rejectWithValue }) => {
    // const Api = `https://graph.facebook.com/v21.0/${formData?.id}`;
    // const Api = `https://graph.facebook.com/v21.0/567157349810932/message_templates?name=${formData?.name}`;
    const Api = `${url}/message-templates`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: formData,
      });
      console.log(response.data, "responsedetails");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startUpdateTemplateDetails = createAsyncThunk(
  "updatetemplatedetails",
  async (data, { rejectWithValue }) => {
    console.log(data, "data");
    const Api = `https://graph.facebook.com/v21.0/${data?.id}`;
    try {
      const response = await axios.post(Api, data?.formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(response.data, "response");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startDeleteTemplate = createAsyncThunk(
  "deletetemplate",
  async (data, { rejectWithValue }) => {
    console.log(data, "data");
    // const Api = `https://graph.facebook.com/v21.0/${data?.id}`;
    const Api = `${url}/message-templates`;
    try {
      const response = await axios.delete(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        data: data,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startGetDeletedList = createAsyncThunk(
  "deletedtemplateList",
  async (formData, { rejectWithValue }) => {
    console.log(formData, "formData");
    // const Api = `https://graph.facebook.com/v21.0/${data?.id}`;
    const Api = `${url}/message-templates/deleted`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: formData,
      });
      console.log(response.data);
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startPermanentTemplateDelete = createAsyncThunk(
  "delete/PermanentTemplateDelete",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/message-templates/permanent-delete`;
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
export const startRestoreTemplate = createAsyncThunk(
  "restore/Template",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/message-templates/restore`;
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
const initialState = {
  whatsAppList: null,
  whatsAppListLoad: false,
  whatsAppTemplates: [],
  whatsAppTemplatesLoad: false,
  error: null,
  whatsAppTemplateDetails: null,
  whatsAppTemplatesDetailsLoad: false,
  deleteLoad: false,
  deletedList: [],
  deletedListLoad: false,
  restoreLoad: false,
  permanentDeleteLoad: false,
};
const WhatsApp = createSlice({
  name: "whatsApp",
  initialState,
  reducers: {
    resetState: (state) => {
      state.whatsAppList = null;
      state.whatsAppTemplates = [];
      state.whatsAppTemplateDetails = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(startPermanentTemplateDelete.pending, (state) => {
        state.permanentDeleteLoad = true;
        state.error = null;
      })
      .addCase(startPermanentTemplateDelete.fulfilled, (state, action) => {
        state.permanentDeleteLoad = false;
      })
      .addCase(startPermanentTemplateDelete.rejected, (state, action) => {
        state.permanentDeleteLoad = false;
        state.error = action.error.message;
      })
      .addCase(startRestoreTemplate.pending, (state) => {
        state.restoreLoad = true;
        state.error = null;
      })
      .addCase(startRestoreTemplate.fulfilled, (state, action) => {
        state.restoreLoad = false;
      })
      .addCase(startRestoreTemplate.rejected, (state, action) => {
        state.restoreLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetDeletedList.pending, (state) => {
        state.deletedListLoad = true;
        state.error = null;
      })
      .addCase(startGetDeletedList.fulfilled, (state, action) => {
        state.deletedListLoad = false;
        state.deletedList = action.payload;
      })
      .addCase(startGetDeletedList.rejected, (state, action) => {
        state.deletedListLoad = false;
        state.error = action.error.message;
      })
      .addCase(startDeleteTemplate.pending, (state) => {
        state.deleteLoad = true;
        state.error = null;
      })
      .addCase(startDeleteTemplate.fulfilled, (state, action) => {
        state.deleteLoad = false;
      })
      .addCase(startDeleteTemplate.rejected, (state, action) => {
        state.deleteLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetWhatsAppTemplateDetailsByName.pending, (state) => {
        state.whatsAppTemplatesDetailsLoad = true;
        state.error = null;
      })
      .addCase(
        startGetWhatsAppTemplateDetailsByName.fulfilled,
        (state, action) => {
          state.whatsAppTemplatesDetailsLoad = false;
          state.whatsAppTemplateDetails = action.payload;
        }
      )
      .addCase(
        startGetWhatsAppTemplateDetailsByName.rejected,
        (state, action) => {
          state.whatsAppTemplatesDetailsLoad = false;
          state.error = action.error.message;
        }
      )
      .addCase(startGetWhatsAppTemplateDetails.pending, (state) => {
        state.whatsAppTemplatesDetailsLoad = true;
        state.error = null;
      })
      .addCase(startGetWhatsAppTemplateDetails.fulfilled, (state, action) => {
        state.whatsAppTemplatesDetailsLoad = false;
        state.whatsAppTemplateDetails = action.payload;
      })
      .addCase(startGetWhatsAppTemplateDetails.rejected, (state, action) => {
        state.whatsAppTemplatesDetailsLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetWhatsAppList.pending, (state) => {
        state.whatsAppListLoad = true;
        state.error = null;
      })
      .addCase(startGetWhatsAppList.fulfilled, (state, action) => {
        state.whatsAppListLoad = false;
        state.whatsAppList = action.payload;
      })
      .addCase(startGetWhatsAppList.rejected, (state, action) => {
        state.whatsAppListLoad = false;
        state.error = action.payload;
      })
      .addCase(startGetWhatsAppTemplates.pending, (state) => {
        state.whatsAppTemplatesLoad = true;
        state.error = null;
      })
      .addCase(startGetWhatsAppTemplates.fulfilled, (state, action) => {
        state.whatsAppTemplatesLoad = false;
        // Handle both old and new API response formats
        let templates = [];
        if (action.payload?.data?.templates) {
          // New format: data.templates
          templates = action.payload.data.templates;
        } else if (Array.isArray(action.payload?.data)) {
          // Old format: data is array
          templates = action.payload.data;
        } else if (action.payload?.wabaTemplate) {
          // Already in expected format
          state.whatsAppTemplates = action.payload;
          return;
        }

        state.whatsAppTemplates = {
          wabaTemplate: templates,
          wabaTemplateCount: templates.length
        };
        console.log("REDUX Templates stored:", templates.length);
      })
      .addCase(startGetWhatsAppTemplates.rejected, (state, action) => {
        state.whatsAppTemplatesLoad = false;
        state.error = action.error.message;
      });
  },
});
export const { resetState } = WhatsApp.actions;
export default WhatsApp.reducer;
