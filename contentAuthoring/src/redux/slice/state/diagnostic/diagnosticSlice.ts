import { createSlice, PayloadAction } from "@reduxjs/toolkit";

//Types
import { DiagnosticState } from "./types";

const initialState: DiagnosticState = {
  selectedLevel: "",
  isCopy: false,
  isCut: false,
  isPaste: false,
  isMove: false,
  isEditable: false,
  isSortable: false,
  isBulkUpload: false,
  isBulkDownload: false,
  isCreateStructure: false,
  isEditStructure: false,
};

const diagnosticSlice = createSlice({
  name: "diagnostic",
  initialState,
  reducers: {
    setSelectedLevel: (state, action: PayloadAction<string>) => {
      state.selectedLevel = action.payload;
    },
    setIsCopy: (state, action: PayloadAction<boolean>) => {
      state.isCopy = action.payload;
    },
    setIsCut: (state, action: PayloadAction<boolean>) => {
      state.isCut = action.payload;
    },
    setIsPaste: (state, action: PayloadAction<boolean>) => {
      state.isPaste = action.payload;
    },
    setIsMove: (state, action: PayloadAction<boolean>) => {
      state.isMove = action.payload;
    },
    setIsEditable: (state, action: PayloadAction<boolean>) => {
      state.isEditable = action.payload;
    },
    setIsSortable: (state, action: PayloadAction<boolean>) => {
      state.isSortable = action.payload;
    },
    setIsBulkUpload: (state, action: PayloadAction<boolean>) => {
      state.isBulkUpload = action.payload;
    },
    setIsBulkDownload: (state, action: PayloadAction<boolean>) => {
      state.isBulkDownload = action.payload;
    },
    setIsCreateStructure: (state, action: PayloadAction<boolean>) => {
      state.isCreateStructure = action.payload;
    },
    setIsEditStructure: (state, action: PayloadAction<boolean>) => {
      state.isEditStructure = action.payload;
    },
    setDiagnosticReset() {
      return initialState; // Reset to initial state
    },
  },
});

export const {
  setSelectedLevel,
  setIsCopy,
  setIsCut,
  setIsMove,
  setIsPaste,
  setIsEditable,
  setIsSortable,
  setIsBulkDownload,
  setIsBulkUpload,
  setIsCreateStructure,
  setIsEditStructure,
  setDiagnosticReset,
} = diagnosticSlice.actions;

export default diagnosticSlice.reducer;
