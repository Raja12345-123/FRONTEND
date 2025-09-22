import { createSlice, PayloadAction } from "@reduxjs/toolkit";

//Types
import {
  PartsState,
  OperationFlags,
  StructureLevel,
  OperationalLevel,
} from "./types";

// Initialize all operations as false (regardless of allowed/enabled)
const createInitialOperations = (): Record<
  OperationalLevel,
  Partial<OperationFlags>
> => ({
  application: {},
  model: {},
  fert: {},
  aggregate: {},
  assembly: {},
});

// Initialize enabled operations list
const createInitialEnabledOperations = (): Record<
  OperationalLevel,
  (keyof OperationFlags)[]
> => ({
  application: [],
  model: [],
  fert: [],
  aggregate: [],
  assembly: [],
});

const initialState: PartsState = {
  structureTab: () => {
    return localStorage.getItem("structureTab") || "fertList";
  },
  isAssemblySelected: false,

  //Fert List
  selectedBom: null,
  bomData: null,
  isBomDataLoading: false,
  selectedStructureAttribute: null,
  structureAttributesData: null,
  isStructureAttributesLoading: false,
  selectedBomAttribute: null,
  bomAttributesData: null,
  isBomAttributesLoading: false,

  //Ubom
  isUbomAssemblySelected: false,
  selectedUbomBom: null,
  ubomBomData: null,
  isUbomDataLoading: false,
  selectedUbomStructureAttribute: null,
  ubomStructureAttributesData: null,
  isUbomStructureAttributesLoading: false,
  selectedUbomBomAttribute: null,
  ubomBomAttributesData: null,
  isUbomBomAttributesLoading: false,

  selectedItem: {},
  glbUrl: null,
  svgUrl: null,
  highlightParts: [],
  bomCallouts: [],
  artCallouts: [],
  selectedLevel: "division",
  structure: {
    division: {},
    emission: {},
    application: {},
    model: {},
    fert: {},
    aggregate: {},
    assembly: {},
  },
  cutItemInfo: null,

  operationsByLevel: createInitialOperations(),
  enabledOperationsByLevel: createInitialEnabledOperations(),
};

const partsSlice = createSlice({
  name: "parts",
  initialState,
  reducers: {
    setStructureTab(state, action: PayloadAction<string>) {
      state.structureTab = action.payload;
    },
    setIsAssemblySelected(state, action: PayloadAction<boolean>) {
      state.isAssemblySelected = action.payload;
    },
    setSelectedBom(state, action: PayloadAction<any>) {
      state.selectedBom = action.payload;
    },
    setSelectedStructureAttribute(state, action: PayloadAction<any>) {
      state.selectedStructureAttribute = action.payload;
    },
    setSelectedBomAttribute(state, action: PayloadAction<any>) {
      state.selectedBomAttribute = action.payload;
    },
    setBomData(state, action: PayloadAction<any>) {
      state.bomData = action.payload;
    },
    setIsBomDataLoading(state, action: PayloadAction<boolean>) {
      state.isBomDataLoading = action.payload;
    },
    setStructureAttributesData(state, action: PayloadAction<any>) {
      state.structureAttributesData = action.payload;
    },
    setIsStructureAttributesDataLoading(state, action: PayloadAction<boolean>) {
      state.isStructureAttributesLoading = action.payload;
    },
    setBomAttributesData(state, action: PayloadAction<any>) {
      state.bomAttributesData = action.payload;
    },
    setIsBomAttributesDataLoading(state, action: PayloadAction<boolean>) {
      state.isBomAttributesLoading = action.payload;
    },

    setIsUbomAssemblySelected(state, action: PayloadAction<boolean>) {
      state.isUbomAssemblySelected = action.payload;
    },

    setSelectedUbomBom(state, action: PayloadAction<any>) {
      state.selectedUbomBom = action.payload;
    },
    setSelectedUbomStructureAttribute(state, action: PayloadAction<any>) {
      state.selectedUbomStructureAttribute = action.payload;
    },
    setSelectedUbomBomAttribute(state, action: PayloadAction<any>) {
      state.selectedUbomBomAttribute = action.payload;
    },
    setUbomBomData(state, action: PayloadAction<any>) {
      state.ubomBomData = action.payload;
    },
    setIsUbomBomDataLoading(state, action: PayloadAction<boolean>) {
      state.isUbomDataLoading = action.payload;
    },
    setUbomStructureAttributesData(state, action: PayloadAction<any>) {
      state.ubomStructureAttributesData = action.payload;
    },
    setIsUbomStructureAttributesDataLoading(
      state,
      action: PayloadAction<boolean>
    ) {
      state.isUbomStructureAttributesLoading = action.payload;
    },
    setUbomBomAttributesData(state, action: PayloadAction<any>) {
      state.ubomBomAttributesData = action.payload;
    },
    setIsUbomBomAttributesDataLoading(state, action: PayloadAction<boolean>) {
      state.isUbomBomAttributesLoading = action.payload;
    },

    setSelectedItem(state, action: PayloadAction<any>) {
      state.selectedItem = action.payload;
    },
    setSelectedLevel(state, action: PayloadAction<StructureLevel>) {
      state.selectedLevel = action.payload;
    },
    setStructure(state, action: PayloadAction<Record<StructureLevel, any>>) {
      state.structure = action.payload;
    },

    setOperationByLevel: (
      state,
      action: PayloadAction<{
        level: OperationalLevel;
        operation: keyof OperationFlags;
        value: boolean;
      }>
    ) => {
      const { level, operation, value } = action.payload;

      if (!state.operationsByLevel[level]) {
        state.operationsByLevel[level] = {};
      }
      // Set the requested operation
      state.operationsByLevel[level][operation] = value;
      // Exclusive operations (only one can be true at a time)
      const exclusiveOps: (keyof OperationFlags)[] = [
        "isCut",
        "isCopy",
        "isMove",
        "isPaste",
      ];

      if (value && exclusiveOps.includes(operation)) {
        exclusiveOps.forEach((op) => {
          if (op !== operation) {
            state.operationsByLevel[level][op] = false;
          }
        });
      }
    },
    setEnableDisableOptions: (
      state,
      action: PayloadAction<{
        level: OperationalLevel;
        baseEnabled: (keyof OperationFlags)[];
      }>
    ) => {
      const { level, baseEnabled } = action.payload;
      let enabled: (keyof OperationFlags)[] = baseEnabled;
      state.enabledOperationsByLevel[level] = enabled;
    },
    setGlbUrl(state, action: PayloadAction<null>) {
      state.glbUrl = action.payload;
    },
    setSvgUrl(state, action: PayloadAction<null>) {
      state.svgUrl = action.payload;
    },
    setBomCallouts(state, action: PayloadAction<any[]>) {
      state.bomCallouts = action.payload;
    },
    setArtCallouts(state, action: PayloadAction<any[]>) {
      state.artCallouts = action.payload;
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

    setCutItemInfo: (state, action) => {
      state.cutItemInfo = action.payload;
    },
    clearCutItemInfo: (state) => {
      state.cutItemInfo = null;
    },

    setPartsReset() {
      return initialState; // Reset to initial state
    },
  },
});

export const {
  setStructureTab,

  setIsAssemblySelected,
  setBomData,
  setSelectedBom,
  setSelectedStructureAttribute,
  setSelectedBomAttribute,
  setIsBomDataLoading,
  setStructureAttributesData,
  setIsStructureAttributesDataLoading,
  setBomAttributesData,
  setIsBomAttributesDataLoading,

  setIsUbomAssemblySelected,
  setSelectedUbomBom,
  setSelectedUbomStructureAttribute,
  setSelectedUbomBomAttribute,
  setUbomBomData,
  setIsUbomBomDataLoading,
  setUbomStructureAttributesData,
  setIsUbomStructureAttributesDataLoading,
  setUbomBomAttributesData,
  setIsUbomBomAttributesDataLoading,

  setSelectedItem,
  setSelectedLevel,
  setStructure,
  setOperationByLevel,
  setEnableDisableOptions,

  setGlbUrl,
  setSvgUrl,
  setBomCallouts,
  setArtCallouts,

  setHighlightParts,
  addHighlightPart,
  removeHighlightPart,
  toggleHighlightPart,
  clearHighlightParts,

  setCutItemInfo,
  clearCutItemInfo,
  setPartsReset,
} = partsSlice.actions;

export default partsSlice.reducer;
