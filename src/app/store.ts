// app/store.ts
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cartSlice";
import notificationReducer from "../features/notificationSlice";
import searchReducer from "../features/searchSlice";
import authReducer from "../features/authSlice";
import productsReducer from "../features/productsSlice";
import ordersReducer from "../features/ordersSlice";
import wishlistReducer from "../features/wishlistSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    notification: notificationReducer,
    search: searchReducer,
    auth: authReducer,
    products: productsReducer,
    orders: ordersReducer,
    wishlist: wishlistReducer,
  },
});

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
