import { createSlice } from "@reduxjs/toolkit";

//Types
import { ServiceState } from "./types";

const initialState: ServiceState = {
  name: "",
  url: "",
  manualUrl: null,
  topic_id: 0,
  search_term: "",
};

const serviceSlice = createSlice({
  name: "service",
  initialState,
  reducers: {
    setManual(state, action) {
      {
        state.name = action.payload.name;
        state.url = action.payload.url;
      }
    },
    setManualPdf(state, action) {
      state.manualUrl = action.payload;
    },
  },
});

export const { setManual, setManualPdf } = serviceSlice.actions;
export default serviceSlice.reducer;
