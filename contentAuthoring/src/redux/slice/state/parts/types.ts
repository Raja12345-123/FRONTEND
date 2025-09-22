export type OperationalLevel =
  | "application"
  | "model"
  | "fert"
  | "aggregate"
  | "assembly";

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

export interface PartsState {
  structureTab: any;

  //Fert List
  isAssemblySelected: boolean;
  selectedBom: any;
  bomData: any;
  isBomDataLoading: boolean;
  selectedStructureAttribute: any;
  structureAttributesData: any;
  isStructureAttributesLoading: boolean;
  selectedBomAttribute: any;
  bomAttributesData: any;
  isBomAttributesLoading: boolean;

  //Ubom
  isUbomAssemblySelected: boolean;
  selectedUbomBom: any;
  ubomBomData: any;
  isUbomDataLoading: boolean;
  selectedUbomStructureAttribute: any;
  ubomStructureAttributesData: any;
  isUbomStructureAttributesLoading: boolean;
  selectedUbomBomAttribute: any;
  ubomBomAttributesData: any;
  isUbomBomAttributesLoading: boolean;

  selectedItem: any;
  selectedLevel: StructureLevel;
  structure: Record<StructureLevel, any>;
  operationsByLevel: OperationsByLevel;
  enabledOperationsByLevel: any;
  glbUrl: string | null;
  svgUrl: string | null;
  highlightParts: number[];
  bomCallouts: any[];
  artCallouts: any[];
  cutItemInfo: any;
}
