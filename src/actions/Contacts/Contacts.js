import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { Upload } from "antd";
import axios from "axios";
import toast from "react-hot-toast";
const url = import.meta.env.VITE_API_URL;
export const startAddContactsName = createAsyncThunk(
  "add/contactsName",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/contacts`;
    try {
      const response = await axios.post(Api, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startGetContatcsNameList = createAsyncThunk(
  "get/list",
  async (_, { rejectWithValue }) => {
    const Api = `${url}/contacts`;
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
export const startGetUploadContactsFile = createAsyncThunk(
  "get/upload",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/contacts/import`;
    try {
      const response = await axios.post(Api, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log(response.data, "ressss");
      return response.data;
    } catch (error) {
      console.log(error, "errggg");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startGetContatcsUploadedList = createAsyncThunk(
  "get/uploadedlist",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/contacts`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: { ...formData, list_type: 'groups' }, // Request contact groups
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startGetContactsBYBroadCastID = createAsyncThunk(
  "get/uploadedlistByBroadCast",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/contacts`;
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
export const startGetDelete = createAsyncThunk(
  "get/deleteLoad",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/contacts/${formData.id}`;
    try {
      const response = await axios.delete(Api, {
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
export const startGetContactsListNames = createAsyncThunk(
  "get/contactslistBynames",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/contacts`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: { ...formData, list_type: 'groups' }, // Request contact groups
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startGetHederNames = createAsyncThunk(
  "get/hedernames",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/contacts/headers`;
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
export const startgetDeletedContactFiles = createAsyncThunk(
  "get/deletedConatctfile",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/contacts`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        params: { ...formData, deleted: true },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);
export const startPermanentContactDelete = createAsyncThunk(
  "delete/PermanentContactDelete",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/contacts/${formData.id}/permanent`;
    try {
      const response = await axios.delete(Api, {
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
export const startRestoreContact = createAsyncThunk(
  "restore/contact",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/contacts/${formData.id}/restore`;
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
  namesListLoad: false,
  namesList: null,
  addload: false,
  UploadLoad: false,
  uploadedList: null,
  uploadedListLOad: false,
  listByBroadcast: null,
  listByBroadCastLoad: false,
  deleteLoad: false,
  listnames: null,
  listnamesload: false,
  hederList: null,
  hederNamesLoad: false,
  deletedContactsList: null,
  deletedContactListLoad: false,
  restoreContactLoad: false,
  permanentContactDeleteLoad: false,
};

const Contacts = createSlice({
  name: "contacts",
  initialState,
  reducers: {
    resetState: (state) => {},
  },
  extraReducers: (builder) => {
    builder
      .addCase(startRestoreContact.pending, (state) => {
        state.restoreContactLoad = true;
        state.error = null;
      })
      .addCase(startRestoreContact.fulfilled, (state, action) => {
        state.restoreContactLoad = false;
      })
      .addCase(startRestoreContact.rejected, (state, action) => {
        state.restoreContactLoad = false;
        state.error = action.error.message;
      })
      .addCase(startgetDeletedContactFiles.pending, (state) => {
        state.deletedContactListLoad = true;
        state.error = null;
      })
      .addCase(startgetDeletedContactFiles.fulfilled, (state, action) => {
        state.deletedContactListLoad = false;
        state.deletedContactsList = action.payload;
      })
      .addCase(startgetDeletedContactFiles.rejected, (state, action) => {
        state.deletedContactListLoad = false;
        state.error = action.error.message;
      })
      .addCase(startPermanentContactDelete.pending, (state) => {
        state.permanentContactDeleteLoad = true;
        state.error = null;
      })
      .addCase(startPermanentContactDelete.fulfilled, (state, action) => {
        state.permanentContactDeleteLoad = false;
      })
      .addCase(startPermanentContactDelete.rejected, (state, action) => {
        state.permanentContactDeleteLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetHederNames.pending, (state) => {
        state.hederNamesLoad = true;
        state.error = null;
      })
      .addCase(startGetHederNames.fulfilled, (state, action) => {
        state.hederNamesLoad = false;
        state.hederList = action.payload;
      })
      .addCase(startGetHederNames.rejected, (state, action) => {
        state.hederNamesLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetContactsListNames.pending, (state) => {
        state.listnamesload = true;
        state.error = null;
      })
      .addCase(startGetContactsListNames.fulfilled, (state, action) => {
        state.listnamesload = false;
        state.listnames = action.payload;
      })
      .addCase(startGetContactsListNames.rejected, (state, action) => {
        state.listnamesload = false;
        state.error = action.error.message;
      })
      .addCase(startGetDelete.pending, (state) => {
        state.deleteLoad = true;
        state.error = null;
      })
      .addCase(startGetDelete.fulfilled, (state, action) => {
        state.deleteLoad = false;
      })
      .addCase(startGetDelete.rejected, (state, action) => {
        state.deleteLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetContactsBYBroadCastID.pending, (state) => {
        state.listByBroadCastLoad = true;
        state.error = null;
      })
      .addCase(startGetContactsBYBroadCastID.fulfilled, (state, action) => {
        state.listByBroadCastLoad = false;
        state.listByBroadcast = action.payload;
      })
      .addCase(startGetContactsBYBroadCastID.rejected, (state, action) => {
        state.listByBroadCastLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetContatcsUploadedList.pending, (state) => {
        state.uploadedListLOad = true;
        state.error = null;
      })
      .addCase(startGetContatcsUploadedList.fulfilled, (state, action) => {
        state.uploadedListLOad = false;
        state.uploadedList = action.payload;
      })
      .addCase(startGetContatcsUploadedList.rejected, (state, action) => {
        state.uploadedListLOad = false;
        state.error = action.error.message;
      })
      .addCase(startGetUploadContactsFile.pending, (state) => {
        state.UploadLoad = true;
        state.error = null;
      })
      .addCase(startGetUploadContactsFile.fulfilled, (state, action) => {
        state.UploadLoad = false;
      })
      .addCase(startGetUploadContactsFile.rejected, (state, action) => {
        state.UploadLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetContatcsNameList.pending, (state) => {
        state.namesListLoad = true;
        state.error = null;
      })
      .addCase(startGetContatcsNameList.fulfilled, (state, action) => {
        state.namesListLoad = false;
        state.namesList = action.payload;
      })
      .addCase(startGetContatcsNameList.rejected, (state, action) => {
        state.namesListLoad = false;
        state.error = action.error.message;
      })
      .addCase(startAddContactsName.pending, (state) => {
        state.addload = true;
        state.error = null;
      })
      .addCase(startAddContactsName.fulfilled, (state, action) => {
        state.addload = false;
      })
      .addCase(startAddContactsName.rejected, (state, action) => {
        state.addload = false;
        state.error = action.error.message;
      });
  },
});
export const { resetState } = Contacts.actions;
export default Contacts.reducer;
