import { createApi } from "@reduxjs/toolkit/query/react";

//Utils
import { customBaseQuery } from "@/utils/customBaseQuery";

export const partsApi = createApi({
  reducerPath: "partsApi",
  baseQuery: customBaseQuery,
  tagTypes: [
    "postPartsAggregateList",
    "postPartsAssemblyList",
    "postPartsBomDetails",
    "postStructureAttributes",
  ],

  endpoints: (build) => ({
    postPartsAggregateList: build.mutation<any, any>({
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

    postPartsCreateStructure: build.mutation<any, any>({
      query: (data) => ({
        url: "/parts/create_structure",
        method: "POST",
        body: data,
      }),
    }),
    postPartsEdit: build.mutation<any, any>({
      query: (data) => ({
        url: "/parts/edit",
        method: "POST",
        body: data,
      }),
    }),
    postPartsSort: build.mutation<any, any>({
      query: (data) => ({
        url: "/parts/sort",
        method: "POST",
        body: data,
      }),
    }),
    postPartsCutAndMove: build.mutation<any, any>({
      query: (data) => ({
        url: "/parts/cut_move",
        method: "POST",
        body: data,
      }),
    }),
    postPartsCopyAndPaste: build.mutation<any, any>({
      query: (data) => ({
        url: "/parts/copy_paste",
        method: "POST",
        body: data,
      }),
    }),
    getPartsBulkDownload: build.mutation<Blob, string>({
      query: (fertNo) => ({
        url: `/parts/bulk_download?fert=${fertNo}`,
        method: "GET",
        responseHandler: (response: any) => response.blob(),
      }),
    }),

    getUbomAggregates: build.query<any, void>({
      query: () => ({
        url: `/parts/get_ubom_master_aggregates`,
        method: "GET",
      }),
    }),
    postUbomAssemblies: build.mutation<any, any>({
      query: (data) => ({
        url: "/parts/get_ubom_master_assemblies",
        method: "POST",
        body: data,
      }),
    }),

    postUbomParts: build.mutation<any, any>({
      query: (data) => ({
        url: "/parts/get_ubom_details_by_assembly",
        method: "POST",
        body: data,
      }),
    }),
    postAddAndEditUbomParts: build.mutation<any, any>({
      query: (data) => ({
        url: "/parts/update_add_bom_part_details",
        method: "POST",
        body: data,
      }),
    }),
    postStructureAttributes: build.mutation<any, any>({
      query: (data) => ({
        url: "/parts/get_all_attributes",
        method: "POST",
        body: data,
      }),
    }),

    getBomAttributes: build.query<any, any>({
      query: (prt_dtl_id) => ({
        url: `/parts/get_part_attributes/${prt_dtl_id}`,
        method: "GET",
      }),
    }),
    getAllAttributesList: build.query<any, void>({
      query: () => ({
        url: `/parts/get_attribute_list`,
        method: "GET",
      }),
    }),
    getAllStructureAttributesList: build.query<any, void>({
      query: () => ({
        url: `/parts/get_structure_type_list`,
        method: "GET",
      }),
    }),

    postAddAndEditStructureAttributes: build.mutation<any, any>({
      query: (data) => ({
        url: "/parts/add_update_structure_attribute",
        method: "POST",
        body: data,
      }),
    }),
    postAddAndEditBomAttributes: build.mutation<any, any>({
      query: (data) => ({
        url: "/parts/add_update_part_attribute",
        method: "POST",
        body: data,
      }),
    }),
    postGenerateSbom: build.mutation<Blob, { fert_no: string }>({
      query: ({ fert_no }) => {
        const params = new URLSearchParams();
        params.append("fert_no", fert_no);

        return {
          url: "/parts/generate_sbom",
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: params.toString(),
          responseHandler: (response: any) => response.blob(),
        };
      },
      transformResponse: (response: Blob) => response,
    }),
    postGenerateUbom: build.mutation<Blob, { fert_no: string; file: File }>({
      query: ({ fert_no, file }) => {
        const formData = new FormData();
        formData.append("fert_no", fert_no);
        formData.append("sbom_file", file);

        return {
          url: "/parts/generate_ubom",
          method: "POST",
          body: formData,
        };
      },
      transformResponse: (response: Blob) => response,
    }),

    // 1 (Structure Attribute-FERT AND UBOM)
    deleteStructureAttribute: build.mutation<any, any>({
      query: (body) => ({
        url: "parts/delete_attribute_structure",
        method: "POST",
        body,
      }),
    }),

    // 2. BOM Delete (Assembly part delete)
    deleteBomPart: build.mutation<any, { prt_dtl_id: number }>({
      query: (body) => ({
        url: "/parts/delete_part_from_assembly",
        method: "POST",
        body,
      }),
    }),

    // 3. BOM Attribute Delete
    deleteBomAttribute: build.mutation<any, { part_ref_id: number }>({
      query: (body) => ({
        url: "/parts/delete_part_attribute",
        method: "POST",
        body,
      }),
    }),
    getApplicationByBcr: build.query<any, void>({
      query: () => ({
        url: `/parts/bcr/applicable_by_bcr_no/BCR-25-00045607-001`,
        method: "GET",
      }),
    }),
    postExecuteByBcr: build.mutation<any, any>({
      query: (data) => ({
        url: "/parts/bcr/execute_by_bcr_no",
        method: "POST",
        body: data,
      }),
    }),
  }),
});
export const {
  usePostPartsAggregateListMutation,
  usePostPartsAssemblyListMutation,
  usePostPartsBomDetailsMutation,
  usePostAddAndEditUbomPartsMutation,
  usePostPartsCreateStructureMutation,
  usePostPartsEditMutation,
  usePostPartsSortMutation,
  useGetPartsBulkDownloadMutation,
  usePostPartsCopyAndPasteMutation,
  usePostPartsCutAndMoveMutation,
  useLazyGetUbomAggregatesQuery,
  // useGetUbomAggregatesQuery,
  usePostUbomAssembliesMutation,
  usePostUbomPartsMutation,
  usePostStructureAttributesMutation,

  usePostAddAndEditBomAttributesMutation,
  usePostAddAndEditStructureAttributesMutation,
  useLazyGetAllAttributesListQuery,
  useLazyGetAllStructureAttributesListQuery,
  useLazyGetBomAttributesQuery,
  usePostGenerateSbomMutation,
  usePostGenerateUbomMutation,
  useDeleteStructureAttributeMutation,
  useDeleteBomPartMutation,
  useDeleteBomAttributeMutation,
  useLazyGetApplicationByBcrQuery,
  usePostExecuteByBcrMutation,
} = partsApi;
