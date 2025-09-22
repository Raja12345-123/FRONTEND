export interface Manual {
  id: number;
  name: string;
}

export interface Aggregate {
  aggregate_id: number;
  aggregate_name: string;
}

export interface ChildAggregate {
  id: number;
  name: string;
}

export interface ChildAggregateArray {
  aggregate_id: number;
  aggregate_name: string;
}

export interface Manual {
  shop_id: number;
  agg_name: string;
  is_leaf: boolean;
  pdf_file_name: string | null;
  pdf_file_unique_number: string | null;
  level_depth: number;
  signed_pdf_url: string | null;
}
