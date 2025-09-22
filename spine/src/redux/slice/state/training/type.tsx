interface video {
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

export interface trainingState {
  searchQuery: string;
  isVideoModalOpen: boolean;
  currentVideoId: string | null;
  filterOptions: {
    segment: string;
    modelType: string;
    sortBy: string;
    uploadedTime: string;
  };
  topic_id: number;
  search_term: string;
  selectedVideo: video | null;
}
