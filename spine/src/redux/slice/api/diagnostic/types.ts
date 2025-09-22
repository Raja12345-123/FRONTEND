export interface DiagnosticListResponse {
  total_records: number;
  current_page: number;
  total_pages: number;
  diagnostics: {
    id: number;
    dtc_code: string;
    control_unit: string;
    component: string;
    description: string;
  }[];
}

export interface DiagnosticDetailsResponse {
  id: number;
  dtc_code: string;
  component: string;
  control_unit: string;
  description: string;
  location: string;
  error_occuring_condition: string;
  effect_on_the_vehicle: string;
  probable_causes: string;
  steps_to_be_followed: string;
  sensor_image_path: string;
  circuit_image_path: string;
  video_link: string;
}
