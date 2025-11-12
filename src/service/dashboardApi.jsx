import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { AppKeys } from "./AppKeys";

export const dashboardApi = createApi({
    reducerPath: "dashboardApi",
    baseQuery: fetchBaseQuery({
        baseUrl: AppKeys.APPURL,
        prepareHeaders: ( headers, { getState } ) => {
            const state = getState()
            const token = state?.loginData?.login?.token
            if (token) {
                headers.set("Authorization", `Bearer ${token}`)
            }
            return headers     
        }
    }),

    endpoints: ( builder ) => ({
        getList: builder.mutation({
            query: ( data ) => ({
                url: AppKeys.GETLIST,
                method: "POST",
                body: data
            })
        })
    })
})

export const { useGetListMutation } = dashboardApi