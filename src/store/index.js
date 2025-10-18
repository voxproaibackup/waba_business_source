import { configureStore } from "@reduxjs/toolkit";
import tokenMiddleware from "./TokenMiddleWare/middleWare";
import reducers from "../reducers/index";
const store = configureStore({
  reducer: reducers,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(tokenMiddleware),
});

export default store;
