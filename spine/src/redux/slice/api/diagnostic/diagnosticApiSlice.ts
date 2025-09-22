import { createApi } from "@reduxjs/toolkit/query/react";

//Types
import { DiagnosticListResponse, DiagnosticDetailsResponse } from "./types";

//Utils
import { customBaseQuery } from "@/utils/customBaseQuery";

export const diagnosticApi = createApi({
  reducerPath: "diagnosticApi",
  baseQuery: customBaseQuery,
  endpoints: (build) => ({
    getDiagnosticList: build.query<DiagnosticListResponse, void>({
      query: () => ({
        url: `get_all_diagnostics/?page=1&limit=10`,
        method: "GET",
      }),
    }),
    getDiagnosticDetails: build.query<DiagnosticDetailsResponse, string>({
      query: (diagnostic_id) => ({
        url: `get_diagnostic/${diagnostic_id}`,
        method: "GET",
      }),
    }),

    getEmissionType: build.query<DiagnosticListResponse, void>({
      query: () => ({
        url: `/diagnostic/emission-types`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetDiagnosticListQuery, useGetDiagnosticDetailsQuery } =
  diagnosticApi;
