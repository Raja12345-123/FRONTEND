import { createSlice, PayloadAction } from "@reduxjs/toolkit";

//Types
import { AiState, ChatMessage } from "./types";

const initialState: AiState = {
  isSidebarOpen: false,
  speechToText: "",
  question: "",
  response: "",
  chatHistory: [],
};

const aiSlice = createSlice({
  name: "ai",
  initialState,
  reducers: {
    setSpeechToText(state, action: PayloadAction<string>) {
      state.speechToText = action.payload;
    },
    setIsSidebarOpen(state, action: PayloadAction<boolean>) {
      state.isSidebarOpen = action.payload;
    },

    setQuestion(state, action: PayloadAction<string>) {
      state.question = action.payload;
    },
    setResponse(state, action: PayloadAction<string>) {
      state.response = action.payload;
    },
    addChatMessage(state, action: PayloadAction<ChatMessage>) {
      state.chatHistory.push(action.payload);
    },
    clearChatHistory(state) {
      state.chatHistory = [];
    },
  },
});

export const {
  setSpeechToText,
  setIsSidebarOpen,
  setQuestion,
  setResponse,
  addChatMessage,
  clearChatHistory,
} = aiSlice.actions;
export default aiSlice.reducer;
