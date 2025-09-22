export type Manual = {
  shop_id: number;
  agg_name: string;
  is_leaf: boolean;
  pdf_file_name: string | null;
  pdf_file_unique_number: string | null;
  level_depth: number;
  signed_pdf_url: string | null;
};

export type ManualsResponse = {
  manuals: Manual[];
};

export type ShopManualRequest = {
  div_id: number;
  emission_id: number;
  app_id: number;
  model_id: number;
  parent_shop_id: number;
};
