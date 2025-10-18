import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { WhatsAppAPI } from "../../services/api/whatsappAPI";
import toast from "react-hot-toast";
import axios from "axios";

const url = import.meta.env.VITE_API_URL || 'https://apiconnect.voxprosolutions.com:8095/api/v1';
export const startAddImage = createAsyncThunk(
  "add/image",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.media.upload(formData.file, {
        type: 'image',
        category: formData.category || 'general',
        tags: formData.tags || []
      });
      return response;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.message || "An error occurred");
    }
  }
);
export const startAddSticker = createAsyncThunk(
  "add/sticker",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.media.upload(formData.file, {
        type: 'sticker',
        category: formData.category || 'general',
        tags: formData.tags || []
      });
      return response;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.message || "An error occurred");
    }
  }
);
export const startAddAudio = createAsyncThunk(
  "add/audio",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.media.upload(formData.file, {
        type: 'audio',
        category: formData.category || 'general',
        tags: formData.tags || []
      });
      return response;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.message || "An error occurred");
    }
  }
);
export const startAddDocument = createAsyncThunk(
  "add/document",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.media.upload(formData.file, {
        type: 'document',
        category: formData.category || 'general',
        tags: formData.tags || []
      });
      return response;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.message || "An error occurred");
    }
  }
);
export const startAddVideo = createAsyncThunk(
  "add/video",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.media.upload(formData.file, {
        type: 'video',
        category: formData.category || 'general',
        tags: formData.tags || []
      });
      return response;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.message || "An error occurred");
    }
  }
);
export const startGetMedia = createAsyncThunk(
  "get/list",
  async (formData, { rejectWithValue }) => {
    try {
      // Ensure type is lowercase for backend compatibility
      const type = (formData.type || 'all').toLowerCase();

      const response = await WhatsAppAPI.media.getAll(
        type,
        formData.category || 'all',
        formData.tags || '',
        formData.search || '',
        formData.pagination?.pageSize || 20,
        ((formData.pagination?.current || 1) - 1) * (formData.pagination?.pageSize || 20)
      );
      console.log(response, "media list response");
      return response;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.message || "An error occurred");
    }
  }
);

export const startGetRetriveMedia = createAsyncThunk(
  "get/retriveMedia",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/media/retriveMedia`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: formData,
      });
      console.log(response.data, "ressss");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

export const startDeleteMedia = createAsyncThunk(
  "delete/media",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await WhatsAppAPI.media.delete(formData.id || formData.mediaId);
      return response;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.message || "An error occurred");
    }
  }
);
export const startgetDeletedMediaFiles = createAsyncThunk(
  "get/deletedMediafile",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/media/deletedMediaList`;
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
export const startPermanentMediaDelete = createAsyncThunk(
  "delete/PermanentMediaDelete",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/media/permanentMediaDelete`;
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
export const startRestoreMedia = createAsyncThunk(
  "delete/undoMedia",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/media/restoreMedia`;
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
  error: null,
  AddLoad: false,
  deleteLoad: false,
  getListMedia: null,
  getListLoad: false,
  getMedia: {},
  getMediaLoad: false,
  deletedMediaList: null,
  deletedMediaListLoad: false,
  restoreMediaLoad: false,
  permanentMediaDeleteLoad: false,
};

const MediaUploading = createSlice({
  name: "media",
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
      .addCase(startRestoreMedia.pending, (state) => {
        state.restoreMediaLoad = true;
        state.error = null;
      })
      .addCase(startRestoreMedia.fulfilled, (state, action) => {
        state.restoreMediaLoad = false;
      })
      .addCase(startRestoreMedia.rejected, (state, action) => {
        state.restoreMediaLoad = false;
        state.error = action.error.message;
      })
      .addCase(startgetDeletedMediaFiles.pending, (state) => {
        state.deletedMediaListLoad = true;
        state.error = null;
      })
      .addCase(startgetDeletedMediaFiles.fulfilled, (state, action) => {
        state.deletedMediaListLoad = false;
        state.deletedMediaList = action.payload;
      })
      .addCase(startgetDeletedMediaFiles.rejected, (state, action) => {
        state.deletedMediaListLoad = false;
        state.error = action.error.message;
      })
      .addCase(startPermanentMediaDelete.pending, (state) => {
        state.permanentMediaDeleteLoad = true;
        state.error = null;
      })
      .addCase(startPermanentMediaDelete.fulfilled, (state, action) => {
        state.permanentMediaDeleteLoad = false;
      })
      .addCase(startPermanentMediaDelete.rejected, (state, action) => {
        state.permanentMediaDeleteLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetMedia.pending, (state) => {
        state.getListLoad = true;
        state.error = null;
      })
      .addCase(startGetMedia.fulfilled, (state, action) => {
        state.getListLoad = false;
        // Map API response to expected format
        const data = action.payload?.data || [];
        const transformedData = data.map((item, index) => ({
          SLNO: index + 1,
          id: item.id,
          mediaId: item.id,
          type: item.type,
          link: item.url,
          fileName: item.title,
          size: item.size ? `${(item.size / 1024).toFixed(2)} KB` : 'N/A',
          createdAt: item.created_at
        }));

        state.getListMedia = {
          mediaList: transformedData,
          total: action.payload?.meta?.pagination?.total || data.length
        };
      })
      .addCase(startGetMedia.rejected, (state, action) => {
        state.getListLoad = false;
        state.error = action.error.message;
      })
      .addCase(startAddAudio.pending, (state) => {
        state.AddLoad = true;
        state.error = null;
      })
      .addCase(startAddAudio.fulfilled, (state, action) => {
        state.AddLoad = false;
      })
      .addCase(startAddAudio.rejected, (state, action) => {
        state.AddLoad = false;
        state.error = action.error.message;
      })
      .addCase(startAddImage.pending, (state) => {
        state.AddLoad = true;
        state.error = null;
      })
      .addCase(startAddImage.fulfilled, (state, action) => {
        state.AddLoad = false;
      })
      .addCase(startAddImage.rejected, (state, action) => {
        state.AddLoad = false;
        state.error = action.error.message;
      })
      .addCase(startAddSticker.pending, (state) => {
        state.AddLoad = true;
        state.error = null;
      })
      .addCase(startAddSticker.fulfilled, (state, action) => {
        state.AddLoad = false;
      })
      .addCase(startAddSticker.rejected, (state, action) => {
        state.AddLoad = false;
        state.error = action.error.message;
      })
      .addCase(startAddDocument.pending, (state) => {
        state.AddLoad = true;
        state.error = null;
      })
      .addCase(startAddDocument.fulfilled, (state, action) => {
        state.AddLoad = false;
      })
      .addCase(startAddDocument.rejected, (state, action) => {
        state.AddLoad = false;
        state.error = action.error.message;
      })
      .addCase(startAddVideo.pending, (state) => {
        state.AddLoad = true;
        state.error = null;
      })
      .addCase(startAddVideo.fulfilled, (state, action) => {
        state.AddLoad = false;
      })
      .addCase(startAddVideo.rejected, (state, action) => {
        state.AddLoad = false;
        state.error = action.error.message;
      })
      .addCase(startDeleteMedia.pending, (state) => {
        state.deleteLoad = true;
        state.error = null;
      })
      .addCase(startDeleteMedia.fulfilled, (state, action) => {
        state.deleteLoad = false;
      })
      .addCase(startDeleteMedia.rejected, (state, action) => {
        state.deleteLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetRetriveMedia.pending, (state) => {
        state.getMediaLoad = true;
        state.error = null;
      })
      .addCase(startGetRetriveMedia.fulfilled, (state, action) => {
        state.getMediaLoad = false;
        state.getMedia = action.payload;
      })
      .addCase(startGetRetriveMedia.rejected, (state, action) => {
        state.getMediaLoad = false;
        state.error = action.error.message;
      });
  },
});
export const { resetState } = MediaUploading.actions;
export default MediaUploading.reducer;
