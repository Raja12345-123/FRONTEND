export interface Topic {
  id: number;
  title: string;
}

export interface SubTopic {
  id: number;
  name: string;
}
export interface ResSubTopic {
  id: number;
  name: string;
}

export interface AggregatesRequest {
  div_id: Number;
  emission_id: Number;
  app_id: Number;
  model_id: Number;
}

export interface AggregateResponse {
  aggregate_id: number;
  aggregate_name: string;
}

export interface ChildAggregateRequest {
  div_id: number;
  emission_id: number;
  app_id: number;
  model_id: number;
  parent_shop_id: number;
}
