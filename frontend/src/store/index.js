import { configureStore } from "@reduxjs/toolkit";
import loadingReducer from './slices/loadingSlice.js'

const store = configureStore({
  reducer: {
    services: loadingReducer,
  },
});
export default store;
