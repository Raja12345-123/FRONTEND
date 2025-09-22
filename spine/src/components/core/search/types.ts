// Redux
import { usePostPartsAggregateSearchMutation } from "@/redux/slice/api/parts/partsApiSlice";

export type MutationTrigger = ReturnType<
  typeof usePostPartsAggregateSearchMutation
>[0];

export type SearchProps = {
  handleSubmit: (params: {
    values: any;
    marketData: any[];
    emissionData: any[];
    modelData: any[];
    selectedMarketIds: string;
    selectedEmissionIds: string;
    selectedModelIds: string;
    form: any;
  }) => void;

  shouldSubmit: boolean;
};

export type TabName = "aggregate" | "graphical" | "collision";

export interface FormDefaults {
  select_market: string;
  select_emission: string;
  select_model: string;
}
