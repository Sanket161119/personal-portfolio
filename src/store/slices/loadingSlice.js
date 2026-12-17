import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loader: false,
};
const loadingSlice = createSlice({
  name: "services",
  initialState,
  reducers: {
    addLoader: (state, action) => {
      state.loader = action.payload;
    },
  },
});
export const { addLoader } =
  loadingSlice.actions;
export default loadingSlice.reducer;
