import { createSlice, PayloadAction } from "@reduxjs/toolkit";

//Types
import {
  TrainingState,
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
  topic: {},
});

// Initialize enabled operations list
const createInitialEnabledOperations = (): Record<
  OperationalLevel,
  (keyof OperationFlags)[]
> => ({
  application: [],
  model: [],
  topic: [],
});

const initialState: TrainingState = {
  canvasReset: 0,

  isAssemblySelected: false,
  bomData: [],
  isBomDataLoading: false,
  structureAttributesData: [],
  isStructureAttributesLoading: false,
  bomAttributesData: [],
  isBomAttributesLoading: false,
  selectedPartId: 0,
  selectedRefId: 0,
  selectedStructureRefId: 0,

  selectedItem: {},
  glbUrl: null,
  svgUrl: null,
  highlightParts: [],
  selectedLevel: "division",
  structure: {
    division: {},
    emission: {},
    application: {},
    model: {},
    topic: {},
  },
  cutItemInfo: null,

  operationsByLevel: createInitialOperations(),
  enabledOperationsByLevel: createInitialEnabledOperations(),
  selectedTopicVideos: [],
};

const trainingSlice = createSlice({
  name: "training",
  initialState,
  reducers: {
    setCanvasReset(state) {
      state.canvasReset += 1;
    },

    setIsAssemblySelected(state, action: PayloadAction<boolean>) {
      state.isAssemblySelected = action.payload;
    },

    setSelectedPartId(state, action: PayloadAction<number>) {
      state.selectedPartId = action.payload;
    },
    setSelectedRefId(state, action: PayloadAction<number>) {
      state.selectedRefId = action.payload;
    },
    setSelectedStructureRefId(state, action: PayloadAction<number>) {
      state.selectedStructureRefId = action.payload;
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
    setGlbUrl(state, action: PayloadAction<string>) {
      state.glbUrl = action.payload;
    },
    setSvgUrl(state, action: PayloadAction<string>) {
      state.svgUrl = action.payload;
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

    setVideos(state, action) {
      state.selectedTopicVideos = action.payload;
    },
  },
});

export const {
  setCanvasReset,

  setBomData,
  setSelectedPartId,
  setSelectedRefId,
  setSelectedStructureRefId,
  setIsBomDataLoading,
  setStructureAttributesData,
  setIsStructureAttributesDataLoading,
  setBomAttributesData,
  setIsBomAttributesDataLoading,

  setSelectedItem,
  setSelectedLevel,
  setStructure,
  setIsAssemblySelected,
  setOperationByLevel,
  setEnableDisableOptions,

  setGlbUrl,
  setSvgUrl,
  setHighlightParts,
  addHighlightPart,
  removeHighlightPart,
  toggleHighlightPart,
  clearHighlightParts,

  setCutItemInfo,
  clearCutItemInfo,
  setPartsReset,
  setVideos,
} = trainingSlice.actions;

export default trainingSlice.reducer;
