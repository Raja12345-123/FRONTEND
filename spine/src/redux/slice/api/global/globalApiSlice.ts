import { createApi } from "@reduxjs/toolkit/query/react";

//Types
import {
  DivisionResponse,
  EmissionsRequest,
  EmissionResponse,
  ApplicationsRequest,
  ApplicationResponse,
  ModelsRequest,
  ModelResponse,
  FertRequest,
  FertResponse,
  AggregatesRequest,
  AggregateResponse,
} from "./types";

//Utils
import { customBaseQuery } from "@/utils/customBaseQuery";

export const globalApi = createApi({
  reducerPath: "globalApi",
  baseQuery: customBaseQuery,
  endpoints: (build) => ({
    getMarket: build.query<any[], void>({
      query: () => ({
        url: `market_place_list`,
        method: "GET",
      }),
    }),
    getEmission: build.query<any[], string>({
      query: (market_place_ids) => ({
        url: `emission_list/${market_place_ids}`,
        method: "GET",
      }),
    }),
    getModel: build.query<any[], string>({
      query: (emission_ids) => ({
        url: `model_list/${emission_ids}`,
        method: "GET",
      }),
    }),

    getDivision: build.query<DivisionResponse[], void>({
      query: () => ({
        url: `/parts/division_list`,
        method: "GET",
      }),
    }),
    postEmission: build.mutation<EmissionResponse[], EmissionsRequest>({
      query: (data) => ({
        url: `/parts/get_emissions`,
        method: "POST",
        body: data,
      }),
    }),
    postApplication: build.mutation<ApplicationResponse[], ApplicationsRequest>(
      {
        query: (data) => ({
          url: `/parts/get_applications`,
          method: "POST",
          body: data,
        }),
      }
    ),
    postModel: build.mutation<ModelResponse[], ModelsRequest>({
      query: (data) => ({
        url: `/parts/get_models`,
        method: "POST",
        body: data,
      }),
    }),
    postFert: build.mutation<FertResponse[], FertRequest>({
      query: (data) => ({
        url: `/parts/get_fert_list/`,
        method: "POST",
        body: data,
      }),
    }),
    postAggregate: build.mutation<AggregateResponse[], AggregatesRequest>({
      query: (data) => ({
        url: `/parts/get_aggregates`,
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  useGetMarketQuery,
  useGetEmissionQuery,
  useGetModelQuery,

  useLazyGetDivisionQuery,
  usePostEmissionMutation,
  usePostApplicationMutation,
  usePostModelMutation,
  usePostFertMutation,
  usePostAggregateMutation,
} = globalApi;
