import { createSlice } from "@reduxjs/toolkit";

const initialState = {};
const itemsSlice = createSlice({
  name: "items",
  initialState,
  reducers: {},
});

export const itemsActions = itemsSlice.actions;

export default itemsSlice.reducer;
