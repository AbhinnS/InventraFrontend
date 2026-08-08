import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./Slice/ProductSlice";
import ordersReducer from "./Slice/OrderSlice";
import credentialsReducer from "./Slice/CredentialSlice";

export const store = configureStore({
  reducer: {
    product: productReducer,
    orders: ordersReducer,
    credential: credentialsReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;