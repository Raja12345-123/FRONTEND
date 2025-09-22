import { createSlice, PayloadAction } from "@reduxjs/toolkit";

//Types
import { PartsState } from "./types";

const initialState: PartsState = {
  advanceSearchCount: 0,
  selectedView: "artAndBom",
  hideList: true,
  canvasReset: 0,
  searchAccordionValue: "search-form",
  graphicalSearchComponent: false,
  collisionSearchComponent: false,
  highlightParts: [],
  downloadAndPrintData: [],
  isDownloadAndPrintLoading: false,
  originalData: [], // Store original unfiltered data
  filteredData: [], // Store filtered data based on search
  searchQuery: "", // Current search query
  isSearchActive: false, // Whether search is currently active
  searchFilters: {
    global: "", // Global search across all fields
    fieldSpecific: {}, // Field-specific search filters
  },
};

const partsSlice = createSlice({
  name: "parts",
  initialState,
  reducers: {
    setAdvanceSearchCount(state, action: PayloadAction<number>) {
      state.advanceSearchCount = action.payload;
    },
    setSelectedView(state, action: PayloadAction<string>) {
      state.selectedView = action.payload;
    },
    setHideList(state) {
      state.hideList = !state.hideList;
    },
    setCanvasReset(state) {
      state.canvasReset += 1;
    },
    setSearchAccordionValue(state, action: PayloadAction<string | undefined>) {
      state.searchAccordionValue = action.payload;
    },
    setGraphicalSearchComponent(state, action: PayloadAction<boolean>) {
      state.graphicalSearchComponent = action.payload;
    },
    setCollisionSearchComponent(state, action: PayloadAction<boolean>) {
      state.collisionSearchComponent = action.payload;
    },

    setHighlightParts(state, action: PayloadAction<number[]>) {
      state.highlightParts = action.payload;
    },
    addHighlightPart(state, action: PayloadAction<number>) {
      const partNumber = action.payload;
      if (!state.highlightParts.includes(partNumber)) {
        state.highlightParts.push(partNumber);
      }
    },
    removeHighlightPart(state, action: PayloadAction<number>) {
      const partNumber = action.payload;
      state.highlightParts = state.highlightParts.filter(
        (part) => part !== partNumber
      );
    },
    toggleHighlightPart(state, action: PayloadAction<number>) {
      const partNumber = action.payload;
      const index = state.highlightParts.indexOf(partNumber);

      if (index !== -1) {
        state.highlightParts.splice(index, 1);
      } else {
        state.highlightParts.push(partNumber);
      }
    },
    clearHighlightParts(state) {
      state.highlightParts = [];
    },

    // API data actions
    setDownloadAndPrintData(state, action: PayloadAction<any[]>) {
      state.downloadAndPrintData = action.payload;
      // Also update original data for search functionality
      state.originalData = action.payload;
      // Reset filtered data when new data comes in
      state.filteredData = action.payload;
    },
    clearDownloadAndPrintData(state) {
      state.downloadAndPrintData = [];
      state.originalData = [];
      state.filteredData = [];
    },
    setIsDownloadAndPrintLoading(state, action: PayloadAction<boolean>) {
      state.isDownloadAndPrintLoading = action.payload;
    },
    addDownloadAndPrintDataItem(state, action: PayloadAction<any>) {
      state.downloadAndPrintData.push(action.payload);
      state.originalData.push(action.payload);
      // Re-apply current search if active
      if (state.isSearchActive) {
        // This would trigger a re-filter in the component
      } else {
        state.filteredData.push(action.payload);
      }
    },
    removeDownloadAndPrintDataItem(state, action: PayloadAction<number>) {
      const index = action.payload;
      if (index >= 0 && index < state.downloadAndPrintData.length) {
        state.downloadAndPrintData.splice(index, 1);
        state.originalData.splice(index, 1);
        state.filteredData.splice(index, 1);
      }
    },
    updateDownloadAndPrintDataItem(
      state,
      action: PayloadAction<{ index: number; data: any }>
    ) {
      const { index, data } = action.payload;
      if (index >= 0 && index < state.downloadAndPrintData.length) {
        state.downloadAndPrintData[index] = data;
        state.originalData[index] = data;
        // Update filtered data if item exists there
        const filteredIndex = state.filteredData.findIndex(
          (_, i) => state.originalData[i] === state.downloadAndPrintData[index]
        );
        if (filteredIndex !== -1) {
          state.filteredData[filteredIndex] = data;
        }
      }
    },

    // Search functionality actions
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
      state.isSearchActive = action.payload.length > 0;
    },
    setGlobalSearchFilter(state, action: PayloadAction<string>) {
      state.searchFilters.global = action.payload;
      state.isSearchActive = action.payload.length > 0;
    },
    setFieldSpecificFilter(
      state,
      action: PayloadAction<{ field: string; value: string }>
    ) {
      const { field, value } = action.payload;
      if (value.trim() === "") {
        delete state.searchFilters.fieldSpecific[field];
      } else {
        state.searchFilters.fieldSpecific[field] = value;
      }

      // Check if any filters are active
      const hasGlobalFilter = state.searchFilters.global.length > 0;
      const hasFieldFilters =
        Object.keys(state.searchFilters.fieldSpecific).length > 0;
      state.isSearchActive = hasGlobalFilter || hasFieldFilters;
    },
    setFilteredData(state, action: PayloadAction<any[]>) {
      state.filteredData = action.payload;
    },
    applyGlobalSearch(state, action: PayloadAction<string>) {
      const query = action.payload.toLowerCase();
      state.searchQuery = query;
      state.searchFilters.global = query;

      if (query.trim() === "") {
        state.filteredData = state.originalData;
        state.isSearchActive = false;
      } else {
        state.isSearchActive = true;
        state.filteredData = state.originalData.filter((item: any) => {
          return Object.values(item).some((value: any) => {
            if (value === null || value === undefined) return false;
            return String(value).toLowerCase().includes(query);
          });
        });
      }
    },
    applyFieldSearch(
      state,
      action: PayloadAction<{ field: string; value: string }>
    ) {
      const { field, value } = action.payload;
      const query = value.toLowerCase();

      // Update the field-specific filter
      if (query.trim() === "") {
        delete state.searchFilters.fieldSpecific[field];
      } else {
        state.searchFilters.fieldSpecific[field] = query;
      }

      // Apply all active filters
      let filtered = state.originalData;

      // Apply global filter if exists
      if (state.searchFilters.global.trim() !== "") {
        filtered = filtered.filter((item: any) => {
          return Object.values(item).some((val: any) => {
            if (val === null || val === undefined) return false;
            return String(val)
              .toLowerCase()
              .includes(state.searchFilters.global);
          });
        });
      }

      // Apply field-specific filters
      Object.entries(state.searchFilters.fieldSpecific).forEach(
        ([fieldKey, filterValue]) => {
          filtered = filtered.filter((item: any) => {
            const fieldVal = item[fieldKey];
            if (fieldVal === null || fieldVal === undefined) return false;
            return String(fieldVal)
              .toLowerCase()
              .includes(filterValue as string);
          });
        }
      );

      state.filteredData = filtered;

      // Check if any filters are active
      const hasGlobalFilter = state.searchFilters.global.length > 0;
      const hasFieldFilters =
        Object.keys(state.searchFilters.fieldSpecific).length > 0;
      state.isSearchActive = hasGlobalFilter || hasFieldFilters;
    },
    clearAllFilters(state) {
      state.searchQuery = "";
      state.searchFilters.global = "";
      state.searchFilters.fieldSpecific = {};
      state.filteredData = state.originalData;
      state.isSearchActive = false;
    },
    clearGlobalFilter(state) {
      state.searchQuery = "";
      state.searchFilters.global = "";

      // Re-apply only field-specific filters
      let filtered = state.originalData;
      Object.entries(state.searchFilters.fieldSpecific).forEach(
        ([field, value]) => {
          filtered = filtered.filter((item: any) => {
            const fieldVal = item[field];
            if (fieldVal === null || fieldVal === undefined) return false;
            return String(fieldVal)
              .toLowerCase()
              .includes(value as string);
          });
        }
      );

      state.filteredData = filtered;
      state.isSearchActive =
        Object.keys(state.searchFilters.fieldSpecific).length > 0;
    },
    clearFieldFilter(state, action: PayloadAction<string>) {
      const field = action.payload;
      delete state.searchFilters.fieldSpecific[field];

      // Re-apply remaining filters
      let filtered = state.originalData;

      // Apply global filter if exists
      if (state.searchFilters.global.trim() !== "") {
        filtered = filtered.filter((item: any) => {
          return Object.values(item).some((val: any) => {
            if (val === null || val === undefined) return false;
            return String(val)
              .toLowerCase()
              .includes(state.searchFilters.global);
          });
        });
      }

      // Apply remaining field-specific filters
      Object.entries(state.searchFilters.fieldSpecific).forEach(
        ([fieldKey, filterValue]) => {
          filtered = filtered.filter((item: any) => {
            const fieldVal = item[fieldKey];
            if (fieldVal === null || fieldVal === undefined) return false;
            return String(fieldVal)
              .toLowerCase()
              .includes(filterValue as string);
          });
        }
      );

      state.filteredData = filtered;

      // Check if any filters are still active
      const hasGlobalFilter = state.searchFilters.global.length > 0;
      const hasFieldFilters =
        Object.keys(state.searchFilters.fieldSpecific).length > 0;
      state.isSearchActive = hasGlobalFilter || hasFieldFilters;
    },

    setPartsReset() {
      return initialState;
    },
  },
});

export const {
  setAdvanceSearchCount,
  setSelectedView,
  setHideList,
  setCanvasReset,
  setSearchAccordionValue,
  setCollisionSearchComponent,
  setGraphicalSearchComponent,
  setHighlightParts,
  addHighlightPart,
  removeHighlightPart,
  toggleHighlightPart,
  clearHighlightParts,
  // API data actions
  setDownloadAndPrintData,
  clearDownloadAndPrintData,
  setIsDownloadAndPrintLoading,
  addDownloadAndPrintDataItem,
  removeDownloadAndPrintDataItem,
  updateDownloadAndPrintDataItem,
  // Search actions
  setSearchQuery,
  setGlobalSearchFilter,
  setFieldSpecificFilter,
  setFilteredData,
  applyGlobalSearch,
  applyFieldSearch,
  clearAllFilters,
  clearGlobalFilter,
  clearFieldFilter,
  setPartsReset,
} = partsSlice.actions;

export default partsSlice.reducer;
