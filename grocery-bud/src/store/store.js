import { configureStore } from "@reduxjs/toolkit";
import itemsReducer from "./Items";
import appReducer from "./app";
//* creating a central store
const store = configureStore({ reducer: { items: itemsReducer, app: appReducer } });

export default store;
