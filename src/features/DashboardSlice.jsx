import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    wallet: [],
    assetBal: []
}

export const DashboardSlice = createSlice({
    name: "dashboard",
    initialState,
    reducers: {
        setWalletData: ( state, action ) => {
            state.wallet = action.payload
        },
        assetBalance: ( state, action ) => {
            state.assetBal = action.payload
        }
    }
})

export const { 
    setWalletData,
    assetBalance
} = DashboardSlice.actions

export default DashboardSlice.reducer