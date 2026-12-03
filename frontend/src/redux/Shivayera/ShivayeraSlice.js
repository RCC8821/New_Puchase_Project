// frontend/src/redux/Shivayera/ShivayeraSlice.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const shivayeraApi = createApi({
  reducerPath: 'shivayeraApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_BACKEND_URL,
    prepareHeaders: (headers) => headers,
  }),
  tagTypes: ['ShivayeraProjectData', 'ShivayeraStoreInventory', 'ShivayeraBOQQty'],
  endpoints: (builder) => ({
    // ✅ Out Form Dropdown source API
    getShivayeraProjectData: builder.query({
      query: () => '/api/shivayera/project-data',
      providesTags: ['ShivayeraProjectData'],
    }),

    getShivayeraStoreInventory: builder.query({
      query: () => '/api/shivayera/store-inventory',
      providesTags: ['ShivayeraStoreInventory'],
    }),

    getShivayeraBOQQty: builder.query({
      query: () => '/api/shivayera/boq-qty',
      providesTags: ['ShivayeraBOQQty'],
    }),

    // ✅ NEW - Submit Requirement for Shivayera
    submitShivayeraRequirement: builder.mutation({
      query: (payload) => ({
        url: '/api/shivayera/submit-requirement',
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['ShivayeraStoreInventory', 'ShivayeraBOQQty'],
    }),
  }),
});

export const {
  useGetShivayeraProjectDataQuery,
  useGetShivayeraStoreInventoryQuery,
  useGetShivayeraBOQQtyQuery,
  useSubmitShivayeraRequirementMutation, // ✅ Export mutation
} = shivayeraApi;