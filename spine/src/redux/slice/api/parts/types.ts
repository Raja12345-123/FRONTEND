export interface PartsMarketResponse {
  id: number;
  market_place_name: string;
}

export interface PartsEmissionResponse {
  id: number;
  emission_name: string;
}

export interface PartsModelResponse {
  id: number;
  model_no: string;
}

export interface PartsAdvanceSearchRequest {
  chassis_no: string;
  fert_no: string;
  registration_no: string;
  division: {
    div_id: number;
    emission_id: number;
    app_id: number;
    model_id: number;
    fert_id: number;
  };
  part_no: string;
  part_description: string;
}
export interface PartsAdvanceSearchResponse {
  chassis_number: string;
  registration_number: string;
  fert_number: string;
  market: string;
  emission: string;
  model: string;
  part_number: string;
  part_description: string;
}

export interface PartsAggregateSearchRequest {
  div_id: number;
  emission_id: number;
  app_id: number;
  model_id: number;
  fert_id: number;
}
export interface PartsAggregateSearchResponse {
  data: {
    id: number;
    aggregate_code: string;
    aggregate_description: string;
    aggregate_image_path: string;
  }[];
  pagination: {
    total_count: number;
    page: number;
    limit: number;
  };
}
export interface PartsGraphicalSearchRequest {
  model_id: number;
  fert_id: number;
}

export interface PartsAggregateListRequest {
  fert_no: string;
  chassis_no: string;
  registration_no: string;
}
export interface PartsAggregateListResponse {
  total: number;
  page: number;
  limit: number;
  data: {
    id: number;
    aggregate_code: string;
    aggregate_description: string;
    aggregate_image: any[];
    aggregate_infos: any[];
  }[];
}

export interface PartsAssemblyListRequest {
  aggregate_code: string;
}
export interface PartsAssemblyListResponse {
  total_count: number;
  page: number;
  limit: number;
  data: {
    id: number;
    assembly_name: string;
    assembly_no: string;
    assembly_image: string;
  }[];
}

export interface PartsAssemblyDetailResponse {
  assembly_gcs_image_path: string;
  assembly_image_content_type: string;
  assembly_image_name: string;
  parts_data: {
    part_no: string;
    name: string;
    part_type: string;
    qty: number;
    remark: string;
  }[];
}

export interface PartsAssemblyWhereUsedResponse {
  assembly_no: string;
  used_in: string;
}

export interface PartsAssemblyGroupInfoResponse {
  group_name: string;
  components: string[];
}

export interface PartsAssemblyChangeHistoryResponse {
  change_date: string;
  description: string;
}

export interface PartsFeedbackRequest {
  feedback_date: string;
  topic: string;
  sub_topic: string;
  feedback_description: string;
  assembly_no: string;
}

export interface PartsFeedbackResponse {
  message: string;
}
