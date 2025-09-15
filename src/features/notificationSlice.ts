// src/features/notificationSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface NotificationState {
  product: any | null;
  visible: boolean;
}

const initialState: NotificationState = {
  product: null,
  visible: false,
};

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    showNotification: (state, action: PayloadAction<any>) => {
      state.product = action.payload;
      state.visible = true;
    },
    hideNotification: (state) => {
      state.visible = false;
      state.product = null;
    },
  },
});

export const { showNotification, hideNotification } =
  notificationSlice.actions;
export default notificationSlice.reducer;
