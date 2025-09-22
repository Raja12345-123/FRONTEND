export interface EmissionProps {
  emissions: any[];
  marketId: number;
  isLoading: boolean;
}

export interface ModelProps {
  models: any[];
  emissionId: number;
  selectedAssemblyId: number | null;
  setSelectedAssemblyId: (id: number) => void;
  isLoading: boolean;
}

export interface AggregateProps {
  aggregates: any[];
  modelId: number;
  isLoading: boolean;
  selectedAssemblyId: number | null;
  setSelectedAssemblyId: (id: number) => void;
}

export interface AssemblyProps {
  assemblies: { id: number; assembly_name: string }[];
  isLoading: boolean;
  selectedAssemblyId: number | null;
  setSelectedAssemblyId: (id: number) => void;
}
