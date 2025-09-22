export interface DivisionResponse {
  div_id: number;
  div_name: string;
}

export interface EmissionsRequest {
  div_id: number;
}

export interface EmissionResponse {
  emission_id: number;
  emission_type: string;
}

export interface ApplicationsRequest {
  div_id: number;
  emission_id: number;
}

export interface ApplicationResponse {
  app_id: number;
  application_type: string;
}

export interface ModelsRequest {
  div_id: number;
  emission_id: number;
  app_id: number;
}

export interface ModelResponse {
  model_id: number;
  model_name: string;
}

export interface FertRequest {
  div_id: number;
  emission_id: number;
  app_id: number;
  model_id: number;
}

export interface FertResponse {
  fert_id: number;
  fert_no: string;
}

export interface AggregatesRequest {
  div_id: number;
  emission_id: number;
  app_id: number;
  model_id: number;
  fert_no: number;
}

export interface AggregateResponse {
  aggregate_id: number;
  aggregate_name: string;
}
