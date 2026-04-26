import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  counter: 0,
};
export const CounterSlice = createSlice({
  name: "counter",
  initialState: initialState,
  reducers: {
    increment: (state) => {
      state.counter++;
    },
  },
});

export const CounterReducer = CounterSlice.reducer;
export const { increment } = CounterSlice.actions;
