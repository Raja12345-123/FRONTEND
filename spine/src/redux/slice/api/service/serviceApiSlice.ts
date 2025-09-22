import { createApi } from "@reduxjs/toolkit/query/react";

//Utils
import { customBaseQuery } from "@/utils/customBaseQuery";
import { AggregatesRequest, ChildAggregateRequest } from "./types";

export const serviceApi = createApi({
  reducerPath: "serviceApi",
  baseQuery: customBaseQuery,
  endpoints: (builder) => ({
    getServiceTopics: builder.query<any, number>({
      query: (model_id) => ({
        url: `get_topics_list/${model_id}`,
        method: "GET",
      }),
    }),
    getServiceManualSubTopics: builder.query<any, number>({
      query: (topic_id) => ({
        url: `get_subtopic_list/${topic_id}`,
        method: "GET",
      }),
    }),
    getServiceManuals: builder.query<any, any>({
      query: (sub_topic_id) => ({
        url: `get_sub_sub_topic/${sub_topic_id}`,
        method: "GET",
      }),
    }),
    postServiceAggregateSearch: builder.mutation<any, AggregatesRequest>({
      query: (data) => ({
        url: "/parts/get_aggregates",
        method: "POST",
        body: data,
      }),
    }),
    postChildAggregates: builder.mutation<any, ChildAggregateRequest>({
      query: (body) => ({
        url: "/service/get_shop_manuals",
        method: "POST",
        body,
      }),
    }),
    postSubchildAggregate: builder.mutation({
      query: (body) => ({
        url: "/get_subchild_aggregate",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useLazyGetServiceTopicsQuery,
  useLazyGetServiceManualSubTopicsQuery,
  useLazyGetServiceManualsQuery,
  usePostServiceAggregateSearchMutation,
  usePostChildAggregatesMutation,
  usePostSubchildAggregateMutation,
} = serviceApi;
