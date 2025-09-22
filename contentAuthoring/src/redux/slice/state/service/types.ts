export type OperationalLevel =
  | "application"
  | "model"
  | "aggregate"
  | "child"
  | "subChild";

export type StructureLevel = "division" | "emission" | OperationalLevel;

export interface OperationFlags {
  isCopy?: boolean;
  isPaste?: boolean;
  isCut?: boolean;
  isMove?: boolean;
  isEditable?: boolean;
  isSortable?: boolean;
  isBulkUpload?: boolean;
  isBulkDownload?: boolean;
  isCreateStructure?: boolean;
  isEditStructure?: boolean;
  isHotSpotAudit?: boolean;
  isCreateContent?: boolean;
}

export type OperationsByLevel = {
  [key in OperationalLevel]: Partial<Record<keyof OperationFlags, boolean>>;
};

export interface ServicesState {
  canvasReset: number;
  editAssembly: boolean;
  partsData: any[];
  hasPartsData: boolean;
  assemblyInfoId: number;
  showModal: boolean;

  selectedItem: any;
  selectedLevel: StructureLevel;
  structure: Record<StructureLevel, any>;
  isAssembly: boolean;

  operationsByLevel: OperationsByLevel;
  enabledOperationsByLevel: any;
  servicePdf: any;
}
