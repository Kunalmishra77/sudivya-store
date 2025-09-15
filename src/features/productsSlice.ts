// features/productsSlice.ts
import { createSlice } from "@reduxjs/toolkit";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface ProductsState {
  items: Product[];
}

const initialState: ProductsState = {
  items: [
    { id: 1, name: "Product 1", price: 100, image: "/images/prod1.jpg" },
    { id: 2, name: "Product 2", price: 200, image: "/images/prod2.jpg" },
    // ... add more
  ],
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
});

export default productsSlice.reducer;
