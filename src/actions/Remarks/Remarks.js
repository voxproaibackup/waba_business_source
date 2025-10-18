import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";
const url = import.meta.env.VITE_API_URL;
export const startAddRemark = createAsyncThunk(
  "add/Remark",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/remarks/add`;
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

export const startGetRemarkList = createAsyncThunk(
  "get/list",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/remarks/list`;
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
export const startDeleteRemark = createAsyncThunk(
  "delete/Remark",
  async (formData, { rejectWithValue }) => {
    console.log(formData, "form");
    const Api = `${url}/remarks/delete`;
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
  getList: null,
  getListLoad: false,
};

const Remark = createSlice({
  name: "Remark",
  initialState,
  reducers: {
    resetState: (state) => {},
  },
  extraReducers: (builder) => {
    builder
      .addCase(startGetRemarkList.pending, (state) => {
        state.getListLoad = true;
        state.error = null;
      })
      .addCase(startGetRemarkList.fulfilled, (state, action) => {
        state.getListLoad = false;
        state.getList = action.payload;
      })
      .addCase(startGetRemarkList.rejected, (state, action) => {
        state.getListLoad = false;
        state.error = action.error.message;
      })
      .addCase(startDeleteRemark.pending, (state) => {
        state.deleteLoad = true;
        state.error = null;
      })
      .addCase(startDeleteRemark.fulfilled, (state, action) => {
        state.deleteLoad = false;
      })
      .addCase(startDeleteRemark.rejected, (state, action) => {
        state.deleteLoad = false;
        state.error = action.error.message;
      })
      .addCase(startAddRemark.pending, (state) => {
        state.AddLoad = true;
        state.error = null;
      })
      .addCase(startAddRemark.fulfilled, (state, action) => {
        state.AddLoad = false;
      })
      .addCase(startAddRemark.rejected, (state, action) => {
        state.AddLoad = false;
        state.error = action.error.message;
      });
  },
});
export const { resetState } = Remark.actions;
export default Remark.reducer;
