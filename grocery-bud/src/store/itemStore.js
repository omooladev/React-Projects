import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  groceryItems: [
    { id: 1, itemName: "olawole" },
    { id: 2, itemName: "omosuyi adewole omosuyi" },
    { id: 3, itemName: "omosuyi adewole omosuyi fisherman programmer" },
    { id: 4, itemName: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa bbbb aaaaaaa" },
  ],
  editDetails: {},
  reply: { type: null, message: "" },
  isEditing: false,
};
const itemsSlice = createSlice({
  name: "items",
  initialState,
  reducers: {
    onSaveGroceryItem: (state, action) => {
      state.groceryItems = [action.payload, ...state.groceryItems];
    },
    onSaveGroceryItems: (state, action) => {
      state.isEditing = false;
      state.editDetails = {};
      state.groceryItems = action.payload;
    },
    onDeleteGroceryItem: (state, action) => {
      state.groceryItems = action.payload;
    },
    onEditing: (state, action) => {
      state.isEditing = action.payload.isEditing;
      state.editDetails = action.payload.editDetails;
    },
    onChangeReply: (state, action) => {
      state.reply = action.payload;
    },
  },
});

export const itemsActions = itemsSlice.actions;

export default itemsSlice.reducer;
