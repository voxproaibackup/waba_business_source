import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";
const url = import.meta.env.VITE_API_URL;

export const startAddUserRoles = createAsyncThunk(
  "add/userRole",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/userRoles/add`;
    try {
      const response = await axios.post(Api, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(
        error.response?.data?.errors || "An error occurred"
      );
    }
  }
);
export const startGetUserRolesList = createAsyncThunk(
  "get/usersRoles",
  async (_, { rejectWithValue }) => {
    const Api = `${url}/userRoles/list`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(
        error.response?.data?.message || "An error occurred"
      );
    }
  }
);
export const startGetUserRolesUpdate = createAsyncThunk(
  "get/usersRolesUpdate",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/userRoles/update`;
    try {
      const response = await axios.put(Api, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(
        error.response?.data?.message || "An error occurred"
      );
    }
  }
);
const initialState = {
  addLoad: false,
  userRolesList: [],
  userRolesListLoad: false,
  updateLoad:false
};
const UserRolesSlice = createSlice({
  name: "userRoles",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(startAddUserRoles.pending, (state) => {
        state.addLoad = true;
      })
      .addCase(startAddUserRoles.fulfilled, (state, action) => {
        state.addLoad = false;
      })
      .addCase(startAddUserRoles.rejected, (state, action) => {
        state.addLoad = false;
      })
      .addCase(startGetUserRolesList.pending, (state) => {
        state.userRolesListLoad = true;
      })
      .addCase(startGetUserRolesList.fulfilled, (state, action) => {
        state.userRolesListLoad = false;
        state.userRolesList = action.payload;
      })
      .addCase(startGetUserRolesList.rejected, (state, action) => {
        state.userRolesListLoad = false;
      })
      .addCase(startGetUserRolesUpdate.pending, (state) => {
        state.updateLoad = true;
      })
      .addCase(startGetUserRolesUpdate.fulfilled, (state, action) => {
        state.updateLoad = false;
      
      })
      .addCase(startGetUserRolesUpdate.rejected, (state, action) => {
        state.updateLoad = false;
      });
  },
});
export default UserRolesSlice.reducer;
