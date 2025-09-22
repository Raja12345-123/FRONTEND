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
  AggregatesRequest,
  AggregateResponse,
  // FertResponse,
  FertRequest,
} from "./types";

//Utils
import { customBaseQuery } from "@/utils/customBaseQuery";

export const globalApi = createApi({
  reducerPath: "globalApi",
  baseQuery: customBaseQuery,
  tagTypes: ["Modules", "Files"],

  endpoints: (build) => ({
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
    postFert: build.mutation<any, FertRequest>({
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
    //  Get all modules
    getAllModules: build.query<
      { status: string; data: { module_id: number; module_name: string }[] },
      void
    >({
      query: () => ({
        url: "parts/get_all_modules",
        method: "GET",
      }),
      providesTags: ["Modules"],
    }),

    //  Download file master data (Excel)
    downloadFileMasterExcel: build.query<Blob, void>({
      query: () => ({
        url: "parts/download_file_master_excel",
        method: "GET",
        responseHandler: async (response: any) => response.blob(), // ensure file download
      }),
      providesTags: ["Files"],
    }),

    //  Upload file
    uploadPartsFile: build.mutation<
      {
        status: string;
        module: string;
        bucket_path: string;
        db_message: string;
      },
      { module_id: number; module_name: string; file: File }
    >({
      query: ({ module_id, module_name, file }) => {
        const formData = new FormData();
        formData.append("module_id", String(module_id));
        formData.append("module_name", module_name);
        formData.append("file", file);

        return {
          url: `/parts/cms_upload_file`,
          method: "POST",
          body: formData,
        };
      },
      invalidatesTags: ["Files", "Modules"],
    }),
  }),
});

export const {
  useGetDivisionQuery,
  usePostEmissionMutation,
  usePostApplicationMutation,
  usePostModelMutation,
  usePostFertMutation,
  usePostAggregateMutation,
  useGetAllModulesQuery,
  useDownloadFileMasterExcelQuery,
  useUploadPartsFileMutation,
} = globalApi;
