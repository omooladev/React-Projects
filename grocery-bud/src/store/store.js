import { configureStore } from "@reduxjs/toolkit";
import itemsReducer from "./Items";
//* creating a central store
const Store = configureStore({ reducer: { items: itemsReducer } });

export default Store;
