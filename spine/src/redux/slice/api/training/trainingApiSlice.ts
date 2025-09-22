import { createApi } from "@reduxjs/toolkit/query/react";

//Types
import {
  Video,
  FilterOptions,
  ApiResponse,
  TrainingVideoResponse,
  TopicResponse,
} from "./types";

//Utils
import { customBaseQuery } from "@/utils/customBaseQuery";

export const trainingApi = createApi({
  reducerPath: "videoApi",
  baseQuery: customBaseQuery,
  endpoints: (builder) => ({
    getVideos: builder.query<ApiResponse, FilterOptions>({
      query: (filters) => ({
        url: "/videos",
        params: {
          segment:
            filters.segment !== "all-segment" ? filters.segment : undefined,
          modelType:
            filters.modelType !== "all" ? filters.modelType : undefined,
          sortBy: filters.sortBy !== "all" ? filters.sortBy : undefined,
          uploadedTime:
            filters.uploadedTime !== "all-time"
              ? filters.uploadedTime
              : undefined,
        },
      }),
    }),
    searchVideos: builder.query<ApiResponse, string>({
      query: (searchTerm) => ({
        url: "/videos/search",
        params: { q: searchTerm },
      }),
    }),
    getVideoById: builder.query<Video, string>({
      query: (id) => `/videos/${id}`,
    }),
    // 1. Get Topics
    getTopics: builder.mutation<TopicResponse, any>({
      query: (body) => ({
        url: "/training/get_topics",
        method: "POST",
        body,
      }),
    }),

    // 2. Get Training Videos
    getTrainingVideos: builder.mutation<TrainingVideoResponse, any>({
      query: ({ page, limit, ...body }) => ({
        url: `/training/get_training_videos?page=${page}&limit=${limit}`,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetVideosQuery,
  useSearchVideosQuery,
  useGetVideoByIdQuery,
  useGetTopicsMutation,
  useGetTrainingVideosMutation,
} = trainingApi;
