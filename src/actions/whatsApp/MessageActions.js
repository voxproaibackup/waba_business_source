import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

/**
 * Fetch WhatsApp Messages from Omnichannel API (NO MOCK DATA)
 * GET /api/v1/communication/whatsapp/messages
 */
export const fetchWhatsAppMessages = createAsyncThunk(
  'whatsappMessages/fetch',
  async ({ page = 1, limit = 20, search = '', status = '', direction = '' }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');

      const params = new URLSearchParams({
        page,
        limit,
        ...(search && { search }),
        ...(status && status !== 'all' && { status }),
        ...(direction && { direction })
      });

      const response = await axios.get(
        `${API_URL}/communication/whatsapp/messages?${params}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data;
    } catch (error) {
      console.error('Failed to fetch WhatsApp messages:', error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const initialState = {
  messages: [],
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
    pages: 0
  },
  filters: {
    search: '',
    status: 'all',
    direction: ''
  }
};

const whatsappMessagesSlice = createSlice({
  name: 'whatsappMessages',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearMessages: (state) => {
      state.messages = [];
      state.pagination = initialState.pagination;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWhatsAppMessages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWhatsAppMessages.fulfilled, (state, action) => {
        state.loading = false;
        state.messages = action.payload?.data?.messages || action.payload?.data || [];
        state.pagination = {
          page: action.payload?.pagination?.page || action.payload?.data?.page || 1,
          limit: action.payload?.pagination?.limit || action.payload?.data?.limit || 20,
          total: action.payload?.pagination?.total || action.payload?.data?.total || 0,
          pages: action.payload?.pagination?.pages || action.payload?.data?.pages || 0
        };
      })
      .addCase(fetchWhatsAppMessages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });
  }
});

export const { setFilters, clearMessages } = whatsappMessagesSlice.actions;
export default whatsappMessagesSlice.reducer;
