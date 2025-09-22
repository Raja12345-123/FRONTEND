import { createApi } from "@reduxjs/toolkit/query/react";

//Utils
import { customBaseQuery } from "@/utils/customBaseQuery";

//Types
import { GetTopicsResponse, GetTrainingVideosResponse } from "./types";

export const trainingApi = createApi({
  reducerPath: "trainingApi",
  baseQuery: customBaseQuery,
  tagTypes: ["Topics", "TrainingVideos"],

  endpoints: (builder) => ({
    getTopics: builder.mutation<GetTopicsResponse, any>({
      query: (body) => ({
        url: "/training/get_topics",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Topics"],
    }),

    getTrainingVideos: builder.mutation<GetTrainingVideosResponse, any>({
      query: ({ page, limit, ...body }) => ({
        url: `/training/get_training_videos?page=${page}&limit=${limit}`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["TrainingVideos"],
    }),
  }),
});

export const { useGetTopicsMutation, useGetTrainingVideosMutation } =
  trainingApi;
