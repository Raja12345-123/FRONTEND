// Types
export interface TopicRequest {
  app_id: number;
  model_id: number;
}

export interface Topic {
  tid: number;
  topic_name: string;
  app_id: number;
  model_id: number;
}

export interface GetTopicsResponse {
  success: boolean;
  data: Topic[];
  message: string;
}

export interface TrainingVideoRequest {
  app_id: number;
  model_id: number;
  topic_id: number;
  search_term: string;
}

export interface TrainingVideo {
  tid: number;
  division_name: string;
  emission_type: string;
  application_type: string;
  model_name: string;
  content_title: string;
  file_name: string;
  total_count: number;
  file_url: string;
}

export interface GetTrainingVideosResponse {
  data: TrainingVideo[];
  total_count: number;
}
