import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  groceryItems: [],
  isEditing: false,
};
const itemsSlice = createSlice({
  name: "items",
  initialState,
  reducers: {
    onSaveGroceryItem: (state, action) => {
      state.groceryItems = [action.payload, ...state.groceryItems];
    },
    onEditing: (state, action) => {
      state.isEditing = action.payload.isEditing;
    },
  },
});

export const itemsActions = itemsSlice.actions;

export default itemsSlice.reducer;
