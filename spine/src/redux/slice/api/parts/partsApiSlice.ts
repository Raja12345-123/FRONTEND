import { createApi } from "@reduxjs/toolkit/query/react";

//Types
import {
  // PartsAdvanceSearchRequest,
  // PartsAdvanceSearchResponse,
  PartsAggregateSearchRequest,
  // PartsAggregateSearchResponse,
  PartsGraphicalSearchRequest,
  PartsAggregateListRequest,
  PartsAggregateListResponse,
  // PartsAssemblyListRequest,
  // PartsAssemblyListResponse,
  PartsFeedbackRequest,
  PartsFeedbackResponse,
  PartsAssemblyDetailResponse,
  // PartsAssemblyWhereUsedResponse,
  // PartsAssemblyGroupInfoResponse,
  PartsAssemblyChangeHistoryResponse,
} from "./types";

//Utils
import { encodeFormData } from "@/utils/encodeFormData";
import { customBaseQuery } from "@/utils/customBaseQuery";

export const partsApi = createApi({
  reducerPath: "partsApi",
  baseQuery: customBaseQuery,
  endpoints: (build) => ({
    postPartsAdvanceSearch: build.mutation<any, any>({
      query: ({ data, page, limit }) => ({
        url: `/parts/parts_advance_search/?page=${page}&limit=${limit}`,
        method: "POST",
        body: data,
      }),
    }),
    postPartsAggregateSearch: build.mutation<any, PartsAggregateSearchRequest>({
      query: (data) => ({
        url: "/parts/parts_aggregate_search_by_fert/",
        method: "POST",
        body: data,
      }),
    }),
    postPartsGraphicalSearch: build.mutation<any, PartsGraphicalSearchRequest>({
      query: (data) => ({
        url: "/parts/graphical_search/",
        method: "POST",
        body: data,
      }),
    }),
    postPartsAdvanceSearchAggregateList: build.mutation<any, any>({
      query: (data) => ({
        url: "/parts/aggregate_list_by_fert_chassis_registration/",
        method: "POST",
        body: data,
      }),
    }),
    postPartsAssemblyList: build.mutation<any, any>({
      query: (data) => ({
        url: "/parts/assemblies_by_aggregate",
        method: "POST",
        body: data,
      }),
    }),
    postPartsBomDetails: build.mutation<any, any>({
      query: (data) => ({
        url: "/parts/get_bom_details/",
        method: "POST",
        body: data,
      }),
    }),
    postPartsAssemblyWhereUsedList: build.mutation<any, any>({
      query: (data) => ({
        url: `/parts/get_bom_where_used/`,
        method: "POST",
        body: data,
      }),
    }),
    postPartsAssemblyGroupInfoList: build.mutation<any, any>({
      query: (data) => ({
        url: `parts/get_group_info_bom/`,
        method: "POST",
        body: data,
      }),
    }),

    postPartsAggregateList: build.mutation<
      PartsAggregateListResponse,
      PartsAggregateListRequest
    >({
      query: (data) => ({
        url: `parts_aggregate_list/`,
        method: "POST",
        body: data,
      }),
    }),
    getPartsAggregateDownloadExcel: build.query<Blob, string>({
      query: (fert_no) => ({
        url: `/parts_aggregate_download_excel/${fert_no}`,
        method: "GET",
        responseHandler: (response: Response) => response.blob(),
        headers: {
          Accept:
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        },
      }),
    }),
    getPartsAssemblyDetails: build.query<PartsAssemblyDetailResponse, string>({
      query: (assembly_no) => ({
        url: `parts_assembly_detail/${assembly_no}`,
        method: "GET",
      }),
    }),

    getPartsAssemblyChangeHistory: build.query<
      PartsAssemblyChangeHistoryResponse[],
      string
    >({
      query: (assembly_no) => ({
        url: `parts_assembly_change_history/${assembly_no}`,
        method: "GET",
      }),
    }),
    getPartsAssemblyDownloadExcel: build.query<Blob, string>({
      query: (assemblyNo) => ({
        url: `/parts_assembly_download_excel/${assemblyNo}`,
        method: "GET",
        responseHandler: (response: Response) => response.blob(),
        headers: {
          Accept:
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        },
      }),
    }),
    postPartsFeedback: build.mutation<
      PartsFeedbackResponse,
      PartsFeedbackRequest
    >({
      query: (data) => ({
        url: `parts_feedback_post/`,
        method: "POST",
        body: encodeFormData({
          feedback_date: data.feedback_date,
          topic: data.topic,
          sub_topic: data.sub_topic,
          feedback_description: data.feedback_description,
          assembly_no: data.assembly_no,
        }),
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }),
    }),

    postObSbSpApDetails: build.mutation<any, any>({
      query: (data) => ({
        url: "parts/get_ob_sb_sp_ap_details",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  usePostPartsAdvanceSearchMutation,
  usePostPartsAggregateSearchMutation,
  usePostPartsGraphicalSearchMutation,
  usePostPartsAdvanceSearchAggregateListMutation,
  usePostPartsAssemblyListMutation,
  usePostPartsBomDetailsMutation,
  usePostPartsAssemblyWhereUsedListMutation,
  usePostPartsAssemblyGroupInfoListMutation,

  usePostPartsAggregateListMutation,
  useLazyGetPartsAggregateDownloadExcelQuery,
  useGetPartsAssemblyDetailsQuery,
  useLazyGetPartsAssemblyChangeHistoryQuery,
  useLazyGetPartsAssemblyDownloadExcelQuery,
  usePostPartsFeedbackMutation,
  usePostObSbSpApDetailsMutation,
} = partsApi;
