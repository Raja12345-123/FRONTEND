export interface AiState {
  speechToText: string;
  isSidebarOpen: boolean;
  question: string;
  response: string;
  chatHistory: ChatMessage[];
}

export interface ChatMessage {
  type: "user" | "ai";
  content: string;
  video: boolean;
}
