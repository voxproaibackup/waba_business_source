import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";
const url = import.meta.env.VITE_API_URL;
export const startGetExcel = createAsyncThunk(
  "get/link",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/contactList/downloadBroadCastExcel`;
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
const initialState = {
  error: null,
  dowloadLoad: false,
};

const Excel = createSlice({
  name: "Excel",
  initialState,
  reducers: {
    resetState: (state) => {},
  },
  extraReducers: (builder) => {
    builder
      .addCase(startGetExcel.pending, (state) => {
        state.dowloadLoad = true;
        state.error = null;
      })
      .addCase(startGetExcel.fulfilled, (state, action) => {
        state.dowloadLoad = false;
      })
      .addCase(startGetExcel.rejected, (state, action) => {
        state.dowloadLoad = false;
        state.error = action.error.message;
      });
  },
});
export const { resetState } = Excel.actions;
export default Excel.reducer;
