import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface PaymentMethod {
  id: number;
  cardNumber: string;
  cardHolder: string;
  expiry: string;
}

interface PaymentState {
  methods: PaymentMethod[];
}

const initialState: PaymentState = {
  methods: [],
};

const paymentSlice = createSlice({
  name: "payment",
  initialState,
  reducers: {
    addPaymentMethod: (state, action: PayloadAction<PaymentMethod>) => {
      state.methods.push(action.payload);
    },
    removePaymentMethod: (state, action: PayloadAction<number>) => {
      state.methods = state.methods.filter(m => m.id !== action.payload);
    },
    setPaymentMethods: (state, action: PayloadAction<PaymentMethod[]>) => {
      state.methods = action.payload;
    },
  },
});

export const { addPaymentMethod, removePaymentMethod, setPaymentMethods } = paymentSlice.actions;
export const selectPayments = (state: any) => state.payment.methods;
export default paymentSlice.reducer;
