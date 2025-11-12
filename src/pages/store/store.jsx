import { configureStore } from "@reduxjs/toolkit";
import { chartApi } from "../../service/chartApi";
import { loginApi } from "../../service/loginApi";
import LoginReducer from "../../features/LoginSlice";
import DashboardReducer  from "../../features/DashboardSlice";
import { dashboardApi } from "../../service/dashboardApi";

// Load state from sessionStorage
const loadState = () => {
    const stored = sessionStorage.getItem("UserData");
    return stored ? JSON.parse(stored) : undefined;
};

// Save state to sessionStorage
const saveState = (state) => {
    sessionStorage.setItem("UserData", JSON.stringify(state));
};

const persistedState = loadState();

const store = configureStore({
    reducer: {
        [chartApi.reducerPath]: chartApi.reducer,
        [loginApi.reducerPath]: loginApi.reducer,
        [dashboardApi.reducerPath]: dashboardApi.reducer,

        loginData: LoginReducer,
        dashboard: DashboardReducer, 
    },
    preloadedState: persistedState,
    middleware: ( getValue ) => getValue().concat(
        chartApi.middleware,
        loginApi.middleware,
        dashboardApi.middleware,
    )
});

// Subscribe to save state changes
store.subscribe(() => saveState(store.getState()));

export default store
