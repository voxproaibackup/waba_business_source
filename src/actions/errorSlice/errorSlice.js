import { createSlice } from "@reduxjs/toolkit";
const errorSlice = createSlice({
  name: "error",
  initialState: { open: false, msg: "", severity: "error", description: "" },
  reducers: {
    setError: (state, action) => {
      state.open = true;
      state.msg = action.payload.msg;
      state.severity = action.payload.severity;
      // description = action.payload.description;
    },
    clearError: (state) => {
      state.open = false;
      state.msg = "";
      // state.description = "";
    },
  },
});
export const { setError, clearError } = errorSlice.actions;
export default errorSlice.reducer;
