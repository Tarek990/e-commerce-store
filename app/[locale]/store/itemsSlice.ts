import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

 interface Product {
  id: number;
  title: string;
  price: number;
  images: string[];
  rating: {
    rate: number;
    count: number;
  };
  description: string;
  category: string;
  quantity: number;
}

interface ItemsState {
  data: Product[];
  isLoading: boolean;
  error: string | null;
  item: Product | null;
}
const initialState: ItemsState = {
  data: [],
  isLoading: false,
  error: null,
  item: null,
};

export const getallitems = createAsyncThunk("items", async () => {
  const { data } = await axios.get("https://dummyjson.com/products/");
  return data;
});
export const itemsSlice = createSlice({
  name: "getitems",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getallitems.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getallitems.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload.products;
      })
      .addCase(getallitems.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
});

export const itemsreducer = itemsSlice.reducer;

// builder.addCase(getItembyId.fulfilled,(state,action)=>{
//     state.item=action.payload
//     console.log(state.data)
//     console.log(action)
// export const getItembyId=createAsyncThunk("getItemById",async (id : number)=>{
//     const {data}=await axios.get(`https://fakestoreapi.com/products/${id}`)
//     return data
// })
// })
