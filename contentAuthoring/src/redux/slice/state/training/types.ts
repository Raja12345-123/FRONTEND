export type OperationalLevel = "application" | "model" | "topic";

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
}

export type OperationsByLevel = {
  [key in OperationalLevel]: Partial<Record<keyof OperationFlags, boolean>>;
};

export interface TrainingState {
  canvasReset: number;

  bomData: any[];
  isAssemblySelected: boolean;
  isBomDataLoading: boolean;
  structureAttributesData: any[];
  isStructureAttributesLoading: boolean;
  bomAttributesData: [];
  isBomAttributesLoading: boolean;
  selectedPartId: number;
  selectedRefId: number;
  selectedStructureRefId: number;
  selectedItem: any;
  selectedLevel: StructureLevel;
  structure: Record<StructureLevel, any>;
  operationsByLevel: OperationsByLevel;
  enabledOperationsByLevel: any;
  glbUrl: string | null;
  svgUrl: string | null;
  highlightParts: number[];
  cutItemInfo: any;
  selectedTopicVideos: any[];
}
