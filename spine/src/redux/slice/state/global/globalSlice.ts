import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface GlobalState {
  printHtml: Record<string, string>;
}

const initialState: GlobalState = {
  printHtml: {},
};

const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers: {
    setPrintRefHtml: (
      state,
      action: PayloadAction<{ key: string; html: string }>
    ) => {
      state.printHtml[action.payload.key] = action.payload.html;
    },
    resetPrintRefs(state) {
      state.printHtml = {};
    },
  },
});

export const { setPrintRefHtml, resetPrintRefs } = globalSlice.actions;
export default globalSlice.reducer;
