export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  author: {
    name: string;
    id: string;
  };
  views: number;
  uploadedAt: string;
  videoUrl: string;
}

export interface FilterOptions {
  segment: string;
  modelType: string;
  sortBy: string;
  uploadedTime: string;
}

export interface ApiResponse {
  videos: Video[];
  totalCount: number;
}

type Topic = {
  tid: number;
  topic_name: string;
  app_id: number;
  model_id: number;
};

 export type TopicResponse = {
  success: boolean;
  data: Topic[];
};

export type TrainingVideo = {
  tid: number;
  division_name: string;
  emission_type: string;
  application_type: string;
  model_name: string;
  content_title: string;
  file_name: string;
  total_count: number;
  file_url: string;
};

export type TrainingVideoResponse = {
  data: TrainingVideo[];
  total_count: number;
};
