import { customBaseQuery } from "@/utils/customBaseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";

export const aiApi = createApi({
  reducerPath: "aiApi",
  baseQuery: customBaseQuery,

  endpoints: (build) => ({
    getPostById: build.query<any, number>({
      query: (id) => ({
        url: `posts/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetPostByIdQuery } = aiApi;
