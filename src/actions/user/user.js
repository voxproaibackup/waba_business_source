import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";
const url = import.meta.env.VITE_API_URL;

export const startAddUser = createAsyncThunk(
  "add/user",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/users`;
    try {
      const response = await axios.post(Api, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: formData,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.errors || "An error occurred"
      );
    }
  }
);
export const startGetUserList = createAsyncThunk(
  "get/users",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/users`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: formData,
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
export const startGetUserById = createAsyncThunk(
  "get/userById",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/users`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: formData,
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.errors || "An error occurred"
      );
    }
  }
);
export const startUpdateUser = createAsyncThunk(
  "update/userById",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/users`;
    try {
      const response = await axios.put(Api, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.errors || "An error occurred"
      );
    }
  }
);

export const startGetUpdateUserPassword = createAsyncThunk(
  "update/userPassword",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/users/password`;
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

export const startDeleteUser = createAsyncThunk(
  "user/Delete",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/users`;
    try {
      const response = await axios.delete(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        data: formData,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.errors || "An error occurred"
      );
    }
  }
);
const initialState = {
  addLoad: false,
  error: null,
  usersList: null,
  usersListLoad: false,
  userDetails: null,
  userDetailsLoad: false,
  userUpdateLoad: false,
  userDeleteLoad: false,
  userUpdatePassword: false,
};

// Slice
const UsersSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(startAddUser.pending, (state) => {
        state.addLoad = true;
        state.error = null;
      })
      .addCase(startAddUser.fulfilled, (state, action) => {
        state.addLoad = false;
        //toast.success(action.payload?.message || "Added successfully");
      })
      .addCase(startAddUser.rejected, (state, action) => {
        state.addLoad = false;
        state.error = action.payload;
        //toast.error(action.error.message || " failed");
      })
      .addCase(startGetUserList.pending, (state) => {
        state.usersListLoad = true;
        state.error = null;
      })
      .addCase(startGetUserList.fulfilled, (state, action) => {
        state.usersListLoad = false;
        state.usersList = action.payload;
      })
      .addCase(startGetUserList.rejected, (state, action) => {
        state.usersListLoad = false;
        state.error = action.error.message;
        //toast.error(action.error.message || " failed to get List");
      })
      .addCase(startGetUserById.pending, (state) => {
        state.userDetailsLoad = true;
        state.error = null;
      })
      .addCase(startGetUserById.fulfilled, (state, action) => {
        state.userDetailsLoad = false;
        state.userDetails = action.payload;
      })
      .addCase(startGetUserById.rejected, (state, action) => {
        state.userDetailsLoad = false;
        state.error = action.error.message;
        // toast.error(action.error.message || " failed to get details");
      })
      .addCase(startUpdateUser.pending, (state) => {
        state.userUpdateLoad = true;
        state.error = null;
      })
      .addCase(startUpdateUser.fulfilled, (state, action) => {
        state.userUpdateLoad = false;
        //toast.success(action.payload?.message || "Updated successfully");
      })
      .addCase(startUpdateUser.rejected, (state, action) => {
        state.userUpdateLoad = false;
        state.error = action.payload;
        //toast.error(action.error.message || " failed to get details");
      })
      .addCase(startDeleteUser.pending, (state) => {
        state.userDeleteLoad = true;
        state.error = null;
      })
      .addCase(startDeleteUser.fulfilled, (state, action) => {
        state.userDeleteLoad = false;
        //toast.success(action.payload?.message || "Deleted successfully");
      })
      .addCase(startDeleteUser.rejected, (state, action) => {
        state.userDeleteLoad = false;
        state.error = action.error.message;
        //toast.error(action.error.message || " failed to Delete details");
      })

      .addCase(startGetUpdateUserPassword.pending, (state) => {
        state.userUpdatePassword = true;
        state.error = null;
      })
      .addCase(startGetUpdateUserPassword.fulfilled, (state, action) => {
        state.userUpdatePassword = false;
        //toast.success(action.payload?.message || "Updated successfully");
      })
      .addCase(startGetUpdateUserPassword.rejected, (state, action) => {
        state.userUpdatePassword = false;
        state.error = action.payload;
        //toast.error(action.error.message || " failed to get details");
      });
  },
});
export default UsersSlice.reducer;
