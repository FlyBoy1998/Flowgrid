import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getCurrentUser, login } from "../../src/api/authApi";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "/",
  }),

  endpoints: (builder) => ({
    getCurrentUser: builder.query({
      queryFn: async () => {
        try {
          const user = await getCurrentUser();

          return { data: user };
        } catch (error) {
          return {
            error: {
              status: "CUSTOM_ERROR",
              error: error.message || "Failed to fetch current user.",
            },
          };
        }
      },
    }),

    login: builder.mutation({
      queryFn: async (data) => {
        try {
          const response = await login(data);

          return { data: response };
        } catch (error) {
          return {
            error: {
              status: "CUSTOM_ERROR",
              error:
                error.message ||
                "An orror occurred while trying to log in to your account. Please try again.",
            },
          };
        }
      },
    }),
  }),
});

export const { useGetCurrentUserQuery, useLoginMutation } = authApi;
