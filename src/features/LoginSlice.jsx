import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    login: [],
    signUpValue: 0
}

export const LoginSlice = createSlice({
    name: "loginSlice",
    initialState,
    reducers:{
        setLoginData: ( state, action ) => {
            state.login = action.payload
        },
        setSignUpValue: ( state, action ) => {
            state.signUpValue = action.payload
        },
        resetSignUpValue: ( state, action ) => {
            state.signUpValue = 0
        }
    }
})

export const { setLoginData, setSignUpValue, resetSignUpValue } = LoginSlice.actions

export default LoginSlice.reducer