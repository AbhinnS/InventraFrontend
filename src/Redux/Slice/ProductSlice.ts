import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { sampleProducts } from "../../Data/SampleProducts";
import type { Product } from "../../Types/Product";

interface ProductState {
  products: Product[];
  activeCategory: string;
  search: string;
  currentPage: number;
  pageSize: number;
}

const initialState: ProductState = {
  products: sampleProducts,
  activeCategory: "All Categories",
  search: "",
  currentPage: 1,
  pageSize: 10,
};
const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<string>) => {
      state.activeCategory = action.payload;
      state.currentPage = 1;
    },
  
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.currentPage = 1;
    },
  
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
  
    addProduct: (state, action: PayloadAction<Product>) => {
      state.products.push(action.payload);
    },
  
    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.products.findIndex(
        p => p._id === action.payload._id
      );
  
      if (index !== -1) {
        state.products[index] = action.payload;
      }
    },
  
    deleteProduct: (state, action: PayloadAction<string>) => {
      state.products = state.products.filter(
        p => p._id !== action.payload
      );
    },
  }
});

export const {
    setCategory,
    setSearch,
    setCurrentPage,
    addProduct,
    updateProduct,
    deleteProduct,
  } = productSlice.actions;

export default productSlice.reducer;