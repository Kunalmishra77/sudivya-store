// features/ordersSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Order {
  id: number;
  date: string;
  status: string;
  total: number;
}

interface OrdersState {
  items: Order[];
}

const initialState: OrdersState = {
  items: [],
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    addOrder: (state, action: PayloadAction<Order>) => {
      state.items.push(action.payload);
    },
    setOrders: (state, action: PayloadAction<Order[]>) => {
      state.items = action.payload;
    },
  },
});

// Selectors
export const selectOrders = (state: any) => state.orders.items;

export const { addOrder, setOrders } = ordersSlice.actions;
export default ordersSlice.reducer;
