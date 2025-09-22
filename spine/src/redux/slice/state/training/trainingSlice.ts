import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { trainingState } from "./type";

const initialState: trainingState = {
  searchQuery: "",
  isVideoModalOpen: false,
  currentVideoId: null,
  filterOptions: {
    segment: "all-segment",
    modelType: "all",
    sortBy: "all",
    uploadedTime: "all-time",
  },
  topic_id: 0,
  search_term: "",
  selectedVideo: null,
};

const trainingSlice = createSlice({
  name: "training",
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    openVideoModal: (state, action: PayloadAction<string>) => {
      state.isVideoModalOpen = true;
      state.currentVideoId = action.payload;
    },
    closeVideoModal: (state) => {
      state.isVideoModalOpen = false;
      state.currentVideoId = null;
    },
    setSegment: (state, action: PayloadAction<string>) => {
      state.filterOptions.segment = action.payload;
    },
    setModelType: (state, action: PayloadAction<string>) => {
      state.filterOptions.modelType = action.payload;
    },
    setSortBy: (state, action: PayloadAction<string>) => {
      state.filterOptions.sortBy = action.payload;
    },
    setUploadedTime: (state, action: PayloadAction<string>) => {
      state.filterOptions.uploadedTime = action.payload;
    },

    setTopicId: (state, action) => {
      state.topic_id = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.search_term = action.payload;
    },
    setSelectedVideo: (state, action) => {
      state.selectedVideo = action.payload;
    },
  },
});

export const {
  openVideoModal,
  closeVideoModal,
  setSearchQuery,
  setSegment,
  setModelType,
  setSortBy,
  setUploadedTime,
  setTopicId,
  setSearchTerm,
  setSelectedVideo,
} = trainingSlice.actions;
export default trainingSlice.reducer;
