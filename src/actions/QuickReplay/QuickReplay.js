import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";
const url = import.meta.env.VITE_API_URL;
export const startAddReplay = createAsyncThunk(
  "add/Replay",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/quick-replies`;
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

export const startGetReplayList = createAsyncThunk(
  "get/list",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/quick-replies`;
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

export const startGetReplyListOnly = createAsyncThunk(
  "get/listOnly",
  async (_, { rejectWithValue }) => {
    const Api = `${url}/quick-replies/all`;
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

export const startDeleteReplay = createAsyncThunk(
  "delete/replay",
  async (formData, { rejectWithValue }) => {
    console.log(formData, "form");
    const Api = `${url}/quick-replies`;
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
const initialState = {
  error: null,
  AddLoad: false,
  deleteLoad: false,
  getReplayList: null,
  getReplayListLoad: false,
  getListOnly: [],
  getListOnlyLoad: false,
};

const QuickReplay = createSlice({
  name: "QuickReplay",
  initialState,
  reducers: {
    resetState: (state) => {},
  },
  extraReducers: (builder) => {
    builder
      .addCase(startGetReplayList.pending, (state) => {
        state.getReplayListLoad = true;
        state.error = null;
      })
      .addCase(startGetReplayList.fulfilled, (state, action) => {
        state.getReplayListLoad = false;
        state.getReplayList = action.payload;
      })
      .addCase(startGetReplayList.rejected, (state, action) => {
        state.getReplayListLoad = false;
        state.error = action.error.message;
      })
      // list only for reply
      .addCase(startGetReplyListOnly.pending, (state) => {
        state.getListOnlyLoad = true;
        state.error = null;
      })
      .addCase(startGetReplyListOnly.fulfilled, (state, action) => {
        state.getListOnlyLoad = false;
        state.getListOnly = action.payload;
      })
      .addCase(startGetReplyListOnly.rejected, (state, action) => {
        state.getListOnlyLoad = false;
        state.error = action.error.message;
      })

      .addCase(startDeleteReplay.pending, (state) => {
        state.deleteLoad = true;
        state.error = null;
      })
      .addCase(startDeleteReplay.fulfilled, (state, action) => {
        state.deleteLoad = false;
      })
      .addCase(startDeleteReplay.rejected, (state, action) => {
        state.deleteLoad = false;
        state.error = action.error.message;
      })
      .addCase(startAddReplay.pending, (state) => {
        state.AddLoad = true;
        state.error = null;
      })
      .addCase(startAddReplay.fulfilled, (state, action) => {
        state.AddLoad = false;
      })
      .addCase(startAddReplay.rejected, (state, action) => {
        state.AddLoad = false;
        state.error = action.error.message;
      });
  },
});
export const { resetState } = QuickReplay.actions;
export default QuickReplay.reducer;
