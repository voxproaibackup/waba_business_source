import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const url = import.meta.env.VITE_API_URL;
const version = import.meta.env.VITE_API_META_VERSION;
const numberId = import.meta.env.VITE_API_META_NUMBERID;
const token =
  "EAAIPZCcIi7a4BO7C73yQJxJfvfdbYp7NUrbfkn51ob4CgUksj6A7AO5GAhcOYvCl7O6ElLDf636o1PxsO3jbDZCEIkoJfc1wXkNNJXkYINmbUdR1lxLDKrHfw9atQA5NyZCthgWKtZBYu1m8FHaETZCRPAybiqZBOAnGnT965F4MmZADoIOIGx8WpTTpfXztVDTagZDZD";
// Use the environment variable for consistent API calls
const getMsgUrl = `${url}/communication/whatsapp/messages`;
export const startGetWhatsAppContactList = createAsyncThunk(
  "get/contacts",
  async (_, { rejectWithValue }) => {
    const Api = `${url}/contacts`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log(response.data, "Contacts fetched successfully");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

export const startGetWhatsAppAddContact = createAsyncThunk(
  "add/Contact",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/contacts`;
    try {
      const response = await axios.post(Api, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log(response.data, "ressss");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

export const startGetWhatsAppUpdateContact = createAsyncThunk(
  "update/Contact",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/contacts/${formData.id}`;
    try {
      const response = await axios.put(Api, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log(response.data, "ressss");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

export const startGetWhatsAppMsgList = createAsyncThunk(
  "get/messages",
  async (formData, { rejectWithValue }) => {
    //const Api = `${url}/api/whatsAppContact/list`;
    try {
      const response = await axios.get(getMsgUrl, {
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

export const startGetWhatsAppTemplates = createAsyncThunk(
  "templates",
  async (_, { rejectWithValue }) => {
    const Api = `https://graph.facebook.com/v21.0/567157349810932/message_templates`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(response.data, "re");
      return response.data;
    } catch (error) {
      console.log(error, "er");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

export const startGetWhatsAppSendMsg = createAsyncThunk(
  "send/messages",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/communication/whatsapp/agent/send-text`;
    try {
      const response = await axios.post(Api, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log(response.data, "ressss");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

export const startGetWhatsAppSendTemplate = createAsyncThunk(
  "send/Template",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/communication/whatsapp/agent/send-template`;
    try {
      const response = await axios.post(Api, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log(response.data, "ressss");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

export const startGetWhatsAppSendImageById = createAsyncThunk(
  "send/ImageById",
  async (formData, { rejectWithValue }) => {
    const imageApi = `https://graph.facebook.com/${version}/${numberId}/messages`;
    try {
      const response = await axios.post(imageApi, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(response.data, "ressss");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

export const startGetMediaById = createAsyncThunk(
  "get/Media",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/media/${formData.mediaId}`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log(response.data, "ressss");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

//fav contact list
export const startGetWhatsAppFavContactList = createAsyncThunk(
  "get/FavContacts",
  async (_, { rejectWithValue }) => {
    const Api = `${url}/contacts?favorite=true`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log(response.data, "ressss");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

export const startGetAddFavContact = createAsyncThunk(
  "add/FavContacts",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/contacts/${formData.id}`;
    try {
      const response = await axios.put(Api, { ...formData, is_favorite: true }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log(response.data, "ressss");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

// for messageinfo
export const startGetMessageInfo = createAsyncThunk(
  "get/MsgInfo",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/communication/whatsapp/messages/${formData.messageId}`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log(response.data, "ressss");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

export const startGetMessageAsRead = createAsyncThunk(
  "get/MsgAsRead",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/communication/whatsapp/messages/mark-read`;
    try {
      const response = await axios.post(Api, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log(response.data, "ressss");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

//get message by msgID
export const startGetMessageByid = createAsyncThunk(
  "get/Msg",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/communication/whatsapp/messages/${formData.msgId}`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log(response.data, "ressss");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

//add pin for contacts
export const startGetAddPinContact = createAsyncThunk(
  "add/PinContacts",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/contacts/${formData.id}`;
    try {
      const response = await axios.put(Api, { ...formData, is_pinned: true }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log(response.data, "ressss");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

//download media
export const startGetDownloadMedia = createAsyncThunk(
  "get/DownloadMedia",
  async (formData, { rejectWithValue }) => {
    const Api = `${url}/media/${formData.mediaId}/download`;
    try {
      const response = await axios.get(Api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log(response.data, "ressss");
      return response.data;
    } catch (error) {
      console.log(error, "err");
      return rejectWithValue(error.response?.data || "An error occurred");
    }
  }
);

const initialState = {
  // for contacts
  getContactList: [],
  getContactLoad: false,
  addContactLoad: false,
  updateContactLoad: false,
  // for message history
  getMessagesList: [],
  getMsgLoad: false,
  addMsgLoad: false,
  //for templates
  whatsAppTemplates: [],
  sendTemplateLoad: false,
  whatsAppTemplatesLoad: false,
  //for imageById
  sendImageByIdLoad: false,
  //get Media By Id
  getMedia: {},
  getMediaLoad: false,
  //fav contact list
  favContactList: [],
  favListLoad: false,
  addFavContact: false,
  // for message info
  getMessageInfo: [],
  getInfoLoad: false,
  msgReadLoad: false,
  //for getting message by msgId
  getMessage: {},
  getMsgLoad: false,
  //for added pin for contact
  addPinLoad: false,
  //for getting download media
  getMediaDownload: {},
  getDownloadLoad: false,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    resetState: (state) => {
      state.whatsAppList = null;
      state.whatsAppTemplates = [];
      //state.whatsAppTemplateDetails = null;
      state.error = null;
    },
    resetGetMedia: (state) => {
      state.getMedia = {};
    },
    setRabbitContactList: (state, action) => {
      state.getContactList = action?.payload?.contactList || [];
    },
    setRabbitMessageList: (state, action) => {
      state.getMessagesList = action?.payload?.messageList || [];
    },
  },
  extraReducers: (builder) => {
    builder
      //  for contact
      .addCase(startGetWhatsAppAddContact.pending, (state) => {
        state.addContactLoad = true;
        state.error = null;
      })
      .addCase(startGetWhatsAppAddContact.fulfilled, (state, action) => {
        state.addContactLoad = false;
      })
      .addCase(startGetWhatsAppAddContact.rejected, (state, action) => {
        state.addContactLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetWhatsAppContactList.pending, (state) => {
        state.getContactLoad = true;
        state.error = null;
      })
      .addCase(startGetWhatsAppContactList.fulfilled, (state, action) => {
        state.getContactLoad = false;
        state.getContactList = action.payload;
      })
      .addCase(startGetWhatsAppContactList.rejected, (state, action) => {
        state.getContactLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetWhatsAppUpdateContact.pending, (state) => {
        state.updateContactLoad = true;
        state.error = null;
      })
      .addCase(startGetWhatsAppUpdateContact.fulfilled, (state, action) => {
        state.updateContactLoad = false;
      })
      .addCase(startGetWhatsAppUpdateContact.rejected, (state, action) => {
        state.updateContactLoad = false;
        state.error = action.error.message;
      })
      // for msg
      .addCase(startGetWhatsAppMsgList.pending, (state) => {
        state.getMsgLoad = true;
        state.error = null;
      })
      .addCase(startGetWhatsAppMsgList.fulfilled, (state, action) => {
        state.getMsgLoad = false;
        state.getMessagesList = action.payload;
      })
      .addCase(startGetWhatsAppMsgList.rejected, (state, action) => {
        state.getMsgLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetWhatsAppSendMsg.pending, (state) => {
        state.addMsgLoad = true;
        state.error = null;
      })
      .addCase(startGetWhatsAppSendMsg.fulfilled, (state, action) => {
        state.addMsgLoad = false;
      })
      .addCase(startGetWhatsAppSendMsg.rejected, (state, action) => {
        state.addMsgLoad = false;
        state.error = action.error.message;
      })
      // for templates
      .addCase(startGetWhatsAppSendTemplate.pending, (state) => {
        state.sendTemplateLoad = true;
        state.error = null;
      })
      .addCase(startGetWhatsAppSendTemplate.fulfilled, (state, action) => {
        state.sendTemplateLoad = false;
      })
      .addCase(startGetWhatsAppSendTemplate.rejected, (state, action) => {
        state.sendTemplateLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetWhatsAppTemplates.pending, (state) => {
        state.whatsAppTemplatesLoad = true;
        state.error = null;
      })
      .addCase(startGetWhatsAppTemplates.fulfilled, (state, action) => {
        state.whatsAppTemplatesLoad = false;
        state.whatsAppTemplates = action.payload;
      })
      .addCase(startGetWhatsAppTemplates.rejected, (state, action) => {
        state.whatsAppTemplatesLoad = false;
        state.error = action.error.message;
      })
      // for image
      .addCase(startGetWhatsAppSendImageById.pending, (state) => {
        state.sendImageByIdLoad = true;
        state.error = null;
      })
      .addCase(startGetWhatsAppSendImageById.fulfilled, (state, action) => {
        state.sendImageByIdLoad = false;
        state.whatsAppTemplates = action.payload;
      })
      .addCase(startGetWhatsAppSendImageById.rejected, (state, action) => {
        state.sendImageByIdLoad = false;
        state.error = action.error.message;
      })
      //get Media By Id
      .addCase(startGetMediaById.pending, (state) => {
        state.getMediaLoad = true;
        state.error = null;
      })
      .addCase(startGetMediaById.fulfilled, (state, action) => {
        state.getMediaLoad = false;
        state.getMedia = action.payload;
      })
      .addCase(startGetMediaById.rejected, (state, action) => {
        state.getMediaLoad = false;
        state.error = action.error.message;
      })
      // getting fav contact list
      .addCase(startGetWhatsAppFavContactList.pending, (state) => {
        state.favListLoad = true;
        state.error = null;
      })
      .addCase(startGetWhatsAppFavContactList.fulfilled, (state, action) => {
        state.favListLoad = false;
        state.favContactList = action.payload;
      })
      .addCase(startGetWhatsAppFavContactList.rejected, (state, action) => {
        state.favListLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetAddFavContact.pending, (state) => {
        state.addFavContact = true;
        state.error = null;
      })
      .addCase(startGetAddFavContact.fulfilled, (state, action) => {
        state.addFavContact = false;
      })
      .addCase(startGetAddFavContact.rejected, (state, action) => {
        state.addFavContact = false;
        state.error = action.error.message;
      })
      // for getting message info
      .addCase(startGetMessageInfo.pending, (state) => {
        state.getInfoLoad = true;
        state.error = null;
      })
      .addCase(startGetMessageInfo.fulfilled, (state, action) => {
        state.getInfoLoad = false;
        state.getMessageInfo = action.payload;
      })
      .addCase(startGetMessageInfo.rejected, (state, action) => {
        state.getInfoLoad = false;
        state.error = action.error.message;
      })
      .addCase(startGetMessageAsRead.pending, (state) => {
        state.msgReadLoad = true;
        state.error = null;
      })
      .addCase(startGetMessageAsRead.fulfilled, (state, action) => {
        state.msgReadLoad = false;
      })
      .addCase(startGetMessageAsRead.rejected, (state, action) => {
        state.msgReadLoad = false;
        state.error = action.error.message;
      })
      //for getting msg by msgId
      .addCase(startGetMessageByid.pending, (state) => {
        state.getMsgLoad = true;
        state.error = null;
      })
      .addCase(startGetMessageByid.fulfilled, (state, action) => {
        state.getMsgLoad = false;
        state.getMessage = action.payload;
      })
      .addCase(startGetMessageByid.rejected, (state, action) => {
        state.getMsgLoad = false;
        state.error = action.error.message;
      })
      //for adding pin Contacts
      .addCase(startGetAddPinContact.pending, (state) => {
        state.addPinLoad = true;
        state.error = null;
      })
      .addCase(startGetAddPinContact.fulfilled, (state, action) => {
        state.addPinLoad = false;
      })
      .addCase(startGetAddPinContact.rejected, (state, action) => {
        state.addPinLoad = false;
        state.error = action.error.message;
      })
      //for getting download media
      .addCase(startGetDownloadMedia.pending, (state) => {
        state.getDownloadLoad = true;
        state.error = null;
      })
      .addCase(startGetDownloadMedia.fulfilled, (state, action) => {
        state.getDownloadLoad = false;
        state.getMediaDownload = action.payload;
      })
      .addCase(startGetDownloadMedia.rejected, (state, action) => {
        state.getDownloadLoad = false;
        state.error = action.error.message;
      });
  },
});
export const {
  resetState,
  resetGetMedia,
  setRabbitContactList,
  setRabbitMessageList,
} = chatSlice.actions;
export default chatSlice.reducer;
