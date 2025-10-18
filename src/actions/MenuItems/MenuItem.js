import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  menuData: [],
};

const menuItemSlice = createSlice({
  name: "menuItem",
  initialState,
  reducers: {
    setMenuItemsData: (state, action) => {
      state.menuData = action.payload;
      //   console.log(action.payload, "******");
    },
  },
});
export const { setMenuItemsData } = menuItemSlice.actions;
export default menuItemSlice.reducer;
