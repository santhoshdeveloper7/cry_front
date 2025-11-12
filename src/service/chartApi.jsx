import { createApi,fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { AppKeys } from "./AppKeys"

export const chartApi = createApi({
    reducerPath: "chartApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://api.binance.com/"
    }),

    endpoints: ( builder ) => ({
        getData: builder.mutation({
            query: () => AppKeys.GRAPHCHART,
        })
    })
})

export const {
    useGetDataMutation
} = chartApi