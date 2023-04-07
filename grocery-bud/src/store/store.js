import { configureStore } from "@reduxjs/toolkit";
import itemsReducer from "./Items";
//* creating a central store
const store = configureStore({ reducer: { items: itemsReducer } });

export default store;
