import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  ServicesState,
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
  aggregate: {},
  child: {},
  subChild: {},
});

// Initialize enabled operations list
const createInitialEnabledOperations = (): Record<
  OperationalLevel,
  (keyof OperationFlags)[]
> => ({
  application: [],
  model: [],
  aggregate: [],
  child: [],
  subChild: [],
});

const initialState: ServicesState = {
  canvasReset: 0,
  editAssembly: false,
  partsData: [],
  hasPartsData: false,
  assemblyInfoId: 0,
  showModal: false,

  selectedItem: {},
  selectedLevel: "division",
  structure: {
    division: {},
    emission: {},
    application: {},
    model: {},
    aggregate: {},
    child: {},
    subChild: {},
  },
  isAssembly: false,
  operationsByLevel: createInitialOperations(),
  enabledOperationsByLevel: createInitialEnabledOperations(),
  servicePdf: {},
};

const servicesSlice = createSlice({
  name: "services",
  initialState,
  reducers: {
    setEditAssembly(state) {
      state.editAssembly = !state.editAssembly;
    },
    setCanvasReset(state) {
      state.canvasReset += 1;
    },
    setPartsData(state, action: PayloadAction<any>) {
      state.partsData = action.payload;
    },
    setAssemblyInfoId(state, action: PayloadAction<number>) {
      state.assemblyInfoId = action.payload;
    },
    setShowModal(state, action: PayloadAction<boolean>) {
      state.showModal = action.payload;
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
    setIsAssembly(state, action: PayloadAction<boolean>) {
      state.isAssembly = action.payload;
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

    // Implemented reducer to set enabled/disabled UI options
    setEnableDisableOptions: (
      state,
      action: PayloadAction<{
        level: OperationalLevel;
        baseEnabled: (keyof OperationFlags)[];
      }>
    ) => {
      const { level, baseEnabled } = action.payload;
      // const ops = state.operationsByLevel[level];

      let enabled: (keyof OperationFlags)[] = baseEnabled;

      // if (ops?.isCut && !ops?.isCopy) {
      //   enabled = ["isMove"];
      // } else if (ops?.isCopy && !ops?.isCut) {
      //   enabled = ["isPaste"];
      // }

      state.enabledOperationsByLevel[level] = enabled;
    },

    setPdf(state, action) {
      state.servicePdf = action.payload;
    },
  },
});

export const {
  setEditAssembly,
  setCanvasReset,
  setPartsData,
  setAssemblyInfoId,
  setShowModal,
  setSelectedItem,
  setSelectedLevel,
  setStructure,
  setIsAssembly,
  setOperationByLevel,
  setEnableDisableOptions,
  setPdf, // ✅ Don't forget to export it
} = servicesSlice.actions;

export default servicesSlice.reducer;
