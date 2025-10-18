import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";
const url = import.meta.env.VITE_API_URL;
export const startAddFile = createAsyncThunk(
  "add/file",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/whatsapptemplate/mediaAdd`;
    try {
      const response = await axios.post(Api, formData, {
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
export const startgetFiles = createAsyncThunk(
  "get/file",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/whatsapptemplate/templateMediaListAll`;
    try {
      const response = await axios.get(Api, {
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
export const startgetPaginationFiles = createAsyncThunk(
  "get/filePagination",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/whatsapptemplate/templateMediaList`;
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
export const startDeleteTemplateMedia = createAsyncThunk(
  "delete/Temaplatemedia",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/whatsapptemplate/templateMediaDelete`;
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
export const startgetDeletedFiles = createAsyncThunk(
  "get/deletedfile",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/whatsapptemplate/deletedList`;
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
export const startPermanentDelete = createAsyncThunk(
  "delete/PermanentDelete",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/whatsapptemplate/templateMediaPermanentDelete`;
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
export const RestoreMedia = createAsyncThunk(
  "delete/restorMedia",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/whatsapptemplate/templateMediaRestore`;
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
  getLoad: false,
  getList: null,
  getPaginationList: null,
  paginationLoad: false,
  deleteLoad: false,
  permanentdeleteLoad: false,
  deletedList: null,
  deletedListLoad: false,
  restoreLoad: false,
};

const TemplateMediaUploading = createSlice({
  name: "templateMedia",
  initialState,
  reducers: {
    resetState: (state) => {},
  },
  extraReducers: (builder) => {
    builder
      .addCase(RestoreMedia.pending, (state) => {
        state.restoreLoad = true;
        state.error = null;
      })
      .addCase(RestoreMedia.fulfilled, (state, action) => {
        state.restoreLoad = false;
      })
      .addCase(RestoreMedia.rejected, (state, action) => {
        state.restoreLoad = false;
        state.error = action.error.message;
      })
      .addCase(startgetDeletedFiles.pending, (state) => {
        state.deletedListLoad = true;
        state.error = null;
      })
      .addCase(startgetDeletedFiles.fulfilled, (state, action) => {
        state.deletedListLoad = false;
        state.deletedList = action.payload;
      })
      .addCase(startgetDeletedFiles.rejected, (state, action) => {
        state.deletedListLoad = false;
        state.error = action.error.message;
      })
      .addCase(startPermanentDelete.pending, (state) => {
        state.permanentdeleteLoad = true;
        state.error = null;
      })
      .addCase(startPermanentDelete.fulfilled, (state, action) => {
        state.permanentdeleteLoad = false;
        state.getPaginationList = action.payload;
      })
      .addCase(startPermanentDelete.rejected, (state, action) => {
        state.permanentdeleteLoad = false;
        state.error = action.error.message;
      })
      .addCase(startDeleteTemplateMedia.pending, (state) => {
        state.deleteLoad = true;
        state.error = null;
      })
      .addCase(startDeleteTemplateMedia.fulfilled, (state, action) => {
        state.deleteLoad = false;
        state.getPaginationList = action.payload;
      })
      .addCase(startDeleteTemplateMedia.rejected, (state, action) => {
        state.deleteLoad = false;
        state.error = action.error.message;
      })
      .addCase(startgetPaginationFiles.pending, (state) => {
        state.paginationLoad = true;
        state.error = null;
      })
      .addCase(startgetPaginationFiles.fulfilled, (state, action) => {
        state.paginationLoad = false;
        state.getPaginationList = action.payload;
      })
      .addCase(startgetPaginationFiles.rejected, (state, action) => {
        state.paginationLoad = false;
        state.error = action.error.message;
      })
      .addCase(startAddFile.pending, (state) => {
        state.AddLoad = true;
        state.error = null;
      })
      .addCase(startAddFile.fulfilled, (state, action) => {
        state.AddLoad = false;
      })
      .addCase(startAddFile.rejected, (state, action) => {
        state.AddLoad = false;
        state.error = action.error.message;
      })
      .addCase(startgetFiles.pending, (state) => {
        state.getLoad = true;
        state.error = null;
      })
      .addCase(startgetFiles.fulfilled, (state, action) => {
        state.getLoad = false;
        state.getList = action.payload;
      })
      .addCase(startgetFiles.rejected, (state, action) => {
        state.getLoad = false;
        state.error = action.error.message;
      });
  },
});
export const { resetState } = TemplateMediaUploading.actions;
export default TemplateMediaUploading.reducer;
