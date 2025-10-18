import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";
const url = import.meta.env.VITE_API_URL;

// Multi-tenant login action - REAL API ONLY
export const startMultiTenantLogin = createAsyncThunk(
  "user/multiTenantLogin",
  async (formData) => {
    const Api = `${url}/auth/login`;

    const inputUsername = formData.email_id || formData.username;
    const inputPassword = formData.password;

    try {
      const apiData = {
        login_id: inputUsername,
        password: inputPassword
      };

      console.log('🔄 Attempting API login:', Api);

      const response = await axios.post(Api, apiData, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-Requested-With': 'XMLHttpRequest'
        }
      });

      console.log('✅ API login response:', response.data);

      if (response.data.success) {
        toast.success("Login successful!");
        return response.data.data;
      } else {
        throw new Error(response.data.message || "Login failed");
      }
    } catch (error) {
      console.log('❌ API login failed');
      console.log('API Error:', error.response?.data || error.message);

      // Real error handling
      if (error.response?.status === 401) {
        toast.error("Invalid username or password");
        throw new Error("Invalid credentials");
      } else if (error.response?.status >= 500) {
        toast.error("Server error. Please try again later");
        throw new Error("Server error occurred");
      } else {
        toast.error("Login failed. Please check your credentials");
        throw new Error("Authentication failed");
      }
    }
  }
);
export const startLoginUser = createAsyncThunk(
  "user/login",
  async (formData) => {
    const Api = `${url}/auth/login`;
    try {
      const response = await axios.post(Api, formData);
      console.log(response.data, "res");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      throw new Error(error.response?.data?.Message || "An error occurred");
    }
  }
);
export const startLogOutUser = createAsyncThunk(
  "user/logout",
  async (formData) => {
    const Api = `${url}/auth/logout`;
    try {
      const token = localStorage.getItem("token");
      console.log('🔄 Attempting logout with token:', token ? 'Present' : 'Missing');

      const response = await axios.post(Api, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
      });

      console.log('✅ Logout API response:', response.data);
      return response.data;
    } catch (error) {
      console.log('❌ Logout API error:', error.response?.data || error.message);
      // Even if logout fails on server, we should clear local data
      throw new Error(error.response?.data?.message || "Logout failed");
    }
  }
);
export const startForceLogOut = createAsyncThunk(
  "user/forcelogout",
  async (formData) => {
    console.log(formData, "form");
    const Api = `${url}/auth/forceLogout`;
    try {
      const response = await axios.post(Api, formData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || "An error occurred");
    }
  }
);
export const startForgotPassword = createAsyncThunk(
  "user/forgotPassword",
  async (formData) => {
    const Api = `${url}/forgotPassword`;
    try {
      const response = await axios.post(Api, formData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || "An error occurred");
    }
  }
);
export const startVerifyPassword = createAsyncThunk(
  "user/verifyPassword",
  async (formData) => {
    console.log(formData, "form");
    const Api = `${url}/verifyForgotPasswordOtp`;
    try {
      const response = await axios.post(Api, formData);
      console.log(response.data, "res");
      return response.data;
    } catch (error) {
      console.log(error, "error");
      throw new Error(error.response?.data?.message || "An error occurred");
    }
  }
);
export const startUpdatePassword = createAsyncThunk(
  "user/updatePassword",
  async (formData) => {
    const Api = `${url}/updatePassword`;
    try {
      const response = await axios.post(Api, formData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || "An error occurred");
    }
  }
);
const initialState = {
  verifyLoading: false,
  passwordLoading: false,
  otpLoading: false,
  loginLoading: false,
  logOutLoading: false,
  multiTenantLoginLoading: false,
  error: null,
  userDetails: null,
};
const AuthSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(startLoginUser.pending, (state) => {
        state.loginLoading = true;
        state.error = null;
      })
      .addCase(startLoginUser.fulfilled, (state, action) => {
        state.loginLoading = false;
        localStorage.setItem("token", action.payload.token);
        localStorage.setItem("email_id", action.payload.email_id);
        localStorage.setItem("userId", action.payload.userId);
        localStorage.setItem("role", action.payload.role);
        localStorage.setItem("rabbitmq_id", action.payload.rabbitMQId);
        localStorage.setItem("fname", action.payload.fname);
        localStorage.setItem("lname", action.payload.lname);
        state.userDetails = action.payload;
      })
      .addCase(startLoginUser.rejected, (state, action) => {
        state.loginLoading = false;
        state.error = action.error.message;
      })
      .addCase(startForceLogOut.pending, (state) => {
        state.loginLoading = true;
        state.error = null;
      })
      .addCase(startForceLogOut.fulfilled, (state, action) => {
        state.loginLoading = false;
        localStorage.setItem("token", action.payload.token);
        localStorage.setItem("email_id", action.payload.email_id);
        localStorage.setItem("userId", action.payload.userId);
        localStorage.setItem("role", action.payload.role);
        localStorage.setItem("rabbitmq_id", action.payload.rabbitMQId);
        localStorage.setItem("fname", action.payload.fname);
        localStorage.setItem("lname", action.payload.lname);
        state.userDetails = action.payload;
      })
      .addCase(startForceLogOut.rejected, (state, action) => {
        state.loginLoading = false;
        state.error = action.error.message;
      })
      .addCase(startLogOutUser.pending, (state) => {
        state.logOutLoading = true;
        state.error = null;
      })
      .addCase(startLogOutUser.fulfilled, (state, action) => {
        state.logOutLoading = false;
        // Clear all authentication data (comprehensive cleanup)
        const itemsToClear = [
          'token', 'refreshToken', 'email_id', 'userId', 'role', 'userType', 'user_type', 'rabbitmq_id',
          'fname', 'lname', 'tenant_id', 'tenant_name', 'tenant_code', 'permissions',
          'waba_id', 'business_id', 'tenantId', 'agent_ext', 'timeSpent', 'collapsed',
          'theme', 'savedFlow'
        ];

        itemsToClear.forEach(item => localStorage.removeItem(item));

        // Clear flow-related data
        Object.keys(localStorage).forEach(key => {
          if (key.startsWith('flow_')) {
            localStorage.removeItem(key);
          }
        });

        // Clear session storage
        sessionStorage.clear();

        // Reset all state to initial values
        state.userDetails = null;
        state.token = null;
        state.isAuthenticated = false;
        state.error = null;

        console.log("✅ Redux logout: All session data cleared");
      })
      .addCase(startLogOutUser.rejected, (state, action) => {
        state.logOutLoading = false;
        state.error = action.error.message;

        // Even if API logout fails, clear local session data
        console.log("⚠️ API logout failed, clearing local session anyway");
        localStorage.clear();
        sessionStorage.clear();

        // Reset state
        state.userDetails = null;
        state.token = null;
        state.isAuthenticated = false;
      })
      .addCase(startForgotPassword.pending, (state) => {
        state.otpLoading = true;
        state.error = null;
      })
      .addCase(startForgotPassword.fulfilled, (state, action) => {
        state.otpLoading = false;
      })
      .addCase(startForgotPassword.rejected, (state, action) => {
        state.otpLoading = false;
        state.error = action.error.message;
      })
      .addCase(startVerifyPassword.pending, (state) => {
        state.verifyLoading = true;
        state.error = null;
      })
      .addCase(startVerifyPassword.fulfilled, (state, action) => {
        state.verifyLoading = false;
      })
      .addCase(startVerifyPassword.rejected, (state, action) => {
        state.verifyLoading = false;
        state.error = action.error.message;
      })
      .addCase(startUpdatePassword.pending, (state) => {
        state.passwordLoading = true;
        state.error = null;
      })
      .addCase(startUpdatePassword.fulfilled, (state, action) => {
        state.passwordLoading = false;
      })
      .addCase(startUpdatePassword.rejected, (state, action) => {
        state.passwordLoading = false;
        state.error = action.error.message;
      })
      // Multi-tenant login cases
      .addCase(startMultiTenantLogin.pending, (state) => {
        state.multiTenantLoginLoading = true;
        state.error = null;
      })
      .addCase(startMultiTenantLogin.fulfilled, (state, action) => {
        state.multiTenantLoginLoading = false;
        const payload = action.payload;

        // Store user data based on actual API response structure
        localStorage.setItem("token", payload.tokens.access_token);
        localStorage.setItem("email_id", payload.user.email);
        localStorage.setItem("userId", payload.user.id);
        localStorage.setItem("role", payload.user.user_type);
        localStorage.setItem("userType", payload.user.user_type); // Store userType for agent routing
        localStorage.setItem("user_type", payload.user.user_type); // Alternative key for compatibility
        localStorage.setItem("rabbitmq_id", payload.user.id);
        localStorage.setItem("fname", payload.user.first_name);
        localStorage.setItem("lname", payload.user.last_name);
        localStorage.setItem("tenant_id", payload.tenant.id);
        localStorage.setItem("tenant_name", payload.tenant.company_name);
        localStorage.setItem("tenant_code", payload.tenant.tenant_code);
        localStorage.setItem("permissions", JSON.stringify(payload.permissions));

        state.userDetails = payload.user;
      })
      .addCase(startMultiTenantLogin.rejected, (state, action) => {
        state.multiTenantLoginLoading = false;
        state.error = action.error.message;
      });
  },
});

export default AuthSlice.reducer;
