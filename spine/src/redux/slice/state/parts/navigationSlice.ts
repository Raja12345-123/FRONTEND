import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface NavigationState {
  // Data arrays
  allAggregates: any[];
  allAssemblies: any[];
  bomData: any[];

  // Current selections
  selectedAggregate: any | null;
  selectedAssembly: any | null;

  // Navigation indices
  currentAggregateIndex: number;
  currentAssemblyIndex: number;

  // UI state
  openAccordion: string;
  isNavigationLoading: boolean;

  // Search parameters (to avoid localStorage dependency)
  searchParameters: any;

  // ADD: URLs for 2D and 3D components
  svgUrl: string | undefined;
  gblUrl: string | undefined;
}

const initialState: NavigationState = {
  allAggregates: [],
  allAssemblies: [],
  bomData: [],
  selectedAggregate: null,
  selectedAssembly: null,
  currentAggregateIndex: -1,
  currentAssemblyIndex: -1,
  openAccordion: "",
  isNavigationLoading: false,
  searchParameters: null,
  // ADD: Initialize URLs
  svgUrl: undefined,
  gblUrl: undefined,
};

const navigationSlice = createSlice({
  name: "navigation",
  initialState,
  reducers: {
    // Data setters
    setAllAggregates: (state, action: PayloadAction<any[]>) => {
      state.allAggregates = action.payload;
    },
    setAllAssemblies: (state, action: PayloadAction<any[]>) => {
      state.allAssemblies = action.payload;
    },
    setBomData: (state, action: PayloadAction<any[]>) => {
      state.bomData = action.payload;
    },

    // ADD: URL setters
    setSvgUrl: (state, action: PayloadAction<string | undefined>) => {
      state.svgUrl = action.payload;
    },
    setGblUrl: (state, action: PayloadAction<string | undefined>) => {
      state.gblUrl = action.payload;
    },

    // Selection setters
    setSelectedAggregate: (state, action: PayloadAction<any>) => {
      state.selectedAggregate = action.payload;
      // Find and set the index
      if (action.payload) {
        const index = state.allAggregates.findIndex(
          (agg) => String(agg.agg_code) === String(action.payload.agg_code)
        );
        state.currentAggregateIndex = index;
        state.openAccordion = `item-${action.payload.agg_code}`;
      }
    },
    setSelectedAssembly: (state, action: PayloadAction<any>) => {
      state.selectedAssembly = action.payload;
      // Find and set the index
      if (action.payload) {
        const index = state.allAssemblies.findIndex(
          (assembly) => assembly.assembly_name === action.payload.assembly_name
        );
        state.currentAssemblyIndex = index;
      }
    },

    // Index setters
    setCurrentAggregateIndex: (state, action: PayloadAction<number>) => {
      state.currentAggregateIndex = action.payload;
      if (action.payload >= 0 && action.payload < state.allAggregates.length) {
        state.selectedAggregate = state.allAggregates[action.payload];
        state.openAccordion = `item-${
          state.allAggregates[action.payload].agg_code
        }`;
      }
    },
    setCurrentAssemblyIndex: (state, action: PayloadAction<number>) => {
      state.currentAssemblyIndex = action.payload;
      if (action.payload >= 0 && action.payload < state.allAssemblies.length) {
        state.selectedAssembly = state.allAssemblies[action.payload];
      }
    },

    // UI state
    setOpenAccordion: (state, action: PayloadAction<string>) => {
      state.openAccordion = action.payload;
    },
    setIsNavigationLoading: (state, action: PayloadAction<boolean>) => {
      state.isNavigationLoading = action.payload;
    },

    // Search parameters
    setSearchParameters: (state, action: PayloadAction<any>) => {
      state.searchParameters = action.payload;
    },

    // Navigation actions
    navigateToPreviousAggregate: (state) => {
      if (state.currentAggregateIndex > 0) {
        state.currentAggregateIndex -= 1;
        state.selectedAggregate =
          state.allAggregates[state.currentAggregateIndex];
        state.openAccordion = `item-${state.selectedAggregate.agg_code}`;
        // Reset assembly selection
        state.currentAssemblyIndex = -1;
        state.selectedAssembly = null;
        state.allAssemblies = [];
        state.bomData = [];
        // ADD: Clear URLs when changing aggregates
        state.svgUrl = undefined;
        state.gblUrl = undefined;
      }
    },
    navigateToNextAggregate: (state) => {
      if (state.currentAggregateIndex < state.allAggregates.length - 1) {
        state.currentAggregateIndex += 1;
        state.selectedAggregate =
          state.allAggregates[state.currentAggregateIndex];
        state.openAccordion = `item-${state.selectedAggregate.agg_code}`;
        // Reset assembly selection
        state.currentAssemblyIndex = -1;
        state.selectedAssembly = null;
        state.allAssemblies = [];
        state.bomData = [];
        // ADD: Clear URLs when changing aggregates
        state.svgUrl = undefined;
        state.gblUrl = undefined;
      }
    },
    // In navigationSlice.js, update these actions:
    navigateToPreviousAssembly: (state) => {
      if (state.currentAssemblyIndex > 0) {
        state.currentAssemblyIndex -= 1;
        state.selectedAssembly =
          state.allAssemblies[state.currentAssemblyIndex];
        // FIX: Clear URLs when changing assemblies
        state.svgUrl = undefined;
        state.gblUrl = undefined;
      }
    },
    navigateToNextAssembly: (state) => {
      if (state.currentAssemblyIndex < state.allAssemblies.length - 1) {
        state.currentAssemblyIndex += 1;
        state.selectedAssembly =
          state.allAssemblies[state.currentAssemblyIndex];
        // FIX: Clear URLs when changing assemblies
        state.svgUrl = undefined;
        state.gblUrl = undefined;
      }
    },

    clearBomData(state) {
      state.bomData = [];
    },

    // ADD: Clear URLs action
    clearUrls: (state) => {
      state.svgUrl = undefined;
      state.gblUrl = undefined;
    },

    // Reset
    setNavigationReset: () => {
      return initialState;
    },
  },
});

export const {
  setAllAggregates,
  setAllAssemblies,
  setBomData,
  setSvgUrl, // ADD: Export new actions
  setGblUrl, // ADD: Export new actions
  setSelectedAggregate,
  setSelectedAssembly,
  setCurrentAggregateIndex,
  setCurrentAssemblyIndex,
  setOpenAccordion,
  setIsNavigationLoading,
  setSearchParameters,
  navigateToPreviousAggregate,
  navigateToNextAggregate,
  navigateToPreviousAssembly,
  navigateToNextAssembly,
  setNavigationReset,
  clearBomData,
  clearUrls, // ADD: Export new action
} = navigationSlice.actions;

export default navigationSlice.reducer;
