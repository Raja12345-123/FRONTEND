import { createSlice } from "@reduxjs/toolkit";

interface TestHomeState {}

const initialState: TestHomeState = {
  test: true,
};

const homeSlice = createSlice({
  name: "home",
  initialState,
  reducers: {},
});

export const {} = homeSlice.actions;
export default homeSlice.reducer;
