import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./Slice/ProductSlice";
import ordersReducer from "./Slice/OrderSlice";

export const store = configureStore({
  reducer: {
    product: productReducer,
    orders: ordersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;