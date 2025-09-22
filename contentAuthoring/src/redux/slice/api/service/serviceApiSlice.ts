import { createApi } from "@reduxjs/toolkit/query/react";

//Utils
import { customBaseQuery } from "@/utils/customBaseQuery";
import { ManualsResponse, ShopManualRequest } from "./types";

export const serviceApi = createApi({
  reducerPath: "shopManualApi",
  baseQuery: customBaseQuery,

  tagTypes: [
    "Division",
    "Emission",
    "Application",
    "Model",
    "Aggregate",
    "ChildAggregate",
    "ShopManuals",
  ],
  endpoints: (builder) => ({
    // GET /division_list
    getDivisions: builder.query<any[], void>({
      query: () => "/parts/division_list",
      providesTags: ["Division"],
    }),

    // POST /get_emissions
    getEmissions: builder.mutation<any[], { div_id: number }>({
      query: (body) => ({
        url: "/parts/get_emissions",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Emission"],
    }),

    // POST /get_applications
    getApplications: builder.mutation<
      any[],
      { div_id: number; emission_id: number }
    >({
      query: (body) => ({
        url: "/parts/get_applications",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Application"],
    }),

    // POST /get_models
    getModels: builder.mutation<
      any[],
      { div_id: number; emission_id: number; app_id: number }
    >({
      query: (body) => ({
        url: "/parts/get_models",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Model"],
    }),

    // POST /get_aggregates
    getAggregates: builder.mutation<
      any[],
      { div_id: number; emission_id: number; app_id: number; model_id: number }
    >({
      query: (body) => ({
        url: "/parts/get_aggregates",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Aggregate"],
    }),

    // POST /service/get_child_aggregates
    getChildAggregates: builder.mutation<
      { child_aggregates: any[]; pdf_file_name: string },
      {
        div_id: number;
        emission_id: number;
        app_id: number;
        model_id: number;
        parent_shop_id: number;
      }
    >({
      query: (body) => ({
        url: "/service/get_child_aggregates",
        method: "POST",
        body,
      }),
      invalidatesTags: ["ChildAggregate"],
    }),

    // POST /service/get_subchild_aggregates
    getSubChildAggregates: builder.mutation<
      { child_aggregates: any[]; pdf_file_name: string },
      {
        div_id: number;
        emission_id: number;
        app_id: number;
        model_id: number;
        parent_shop_id: number;
      }
    >({
      query: (body) => ({
        url: "/service/get_subchild_aggregates",
        method: "POST",
        body,
      }),
      invalidatesTags: ["ChildAggregate"],
    }),
    postShopManuals: builder.mutation<ManualsResponse, ShopManualRequest>({
      query: (body) => ({
        url: "/service/get_shop_manuals",
        method: "POST",
        body,
      }),
      invalidatesTags: ["ShopManuals"],
    }),

    editModel: builder.mutation<any, any>({
      query: (body) => ({
        url: "/service/edit",
        method: "POST",
        body,
      }),
    }),
    sortModel: builder.mutation<any, any>({
      query: (body) => ({
        url: "service/sort",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetDivisionsQuery,
  useGetEmissionsMutation,
  useGetApplicationsMutation,
  useGetModelsMutation,
  useGetAggregatesMutation,
  useGetChildAggregatesMutation,
  useGetSubChildAggregatesMutation,
  usePostShopManualsMutation,
  useEditModelMutation,
  useSortModelMutation,
} = serviceApi;
