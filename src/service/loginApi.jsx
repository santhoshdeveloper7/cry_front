import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { AppKeys } from "./AppKeys"

export const loginApi = createApi({
    reducerPath: "loginApi",
    baseQuery: fetchBaseQuery({
        baseUrl: AppKeys.APPURL
    }),

    endpoints: ( builder ) => ({
        submitLogin: builder.mutation({
            query: ( data ) => ({
                url: AppKeys.SIGNIN,
                method: "POST",
                body: data
            })            
        }),
        emailOtp: builder.mutation({
            query: ( data ) => ({
                url: AppKeys.LOGINOTPVERIFY,
                method: "POST",
                body: data
            })
        }),
        createEmail: builder.mutation({
            query: ( data ) => ({
                url: AppKeys.CREATEEMAIL,
                method: "POST",
                body: data
            })
        }),
        emailVerifyOtp: builder.mutation({
            query: ( data ) => ({
                url: AppKeys.EMAILOTP,
                method: "POST",
                body: data
            })
        }),
        createPass: builder.mutation({
            query: ( data ) => ({
                url: AppKeys.CREATEPASSWORD,
                method: "POST",
                body: data
            })
        })
    })
})

export const {
    useSubmitLoginMutation,
    useEmailOtpMutation,
    useCreateEmailMutation,
    useEmailVerifyOtpMutation,
    useCreatePassMutation
} = loginApi