import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: false,
};

const diagnosticSlice = createSlice({
  name: "diagnostic",
  initialState,
  reducers: {
    setDiagnosticReset() {
      return initialState; // Reset to initial state
    },
  },
});

export const { setDiagnosticReset } = diagnosticSlice.actions;
export default diagnosticSlice.reducer;
