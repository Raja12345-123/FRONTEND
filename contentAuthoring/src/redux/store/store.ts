import { configureStore } from "@reduxjs/toolkit";

//Reducers
import authSlice from "../slice/state/auth/authSlice";
import partsSlice from "../slice/state/parts/partsSlice";
import diagnosticSlice from "../slice/state/diagnostic/diagnosticSlice";
import servicesSlice from "../slice/state/service/serviceSlice";
import trainingSlice from "../slice/state/training/trainingSlice";
import { globalApi } from "../slice/api/global/globalApiSlice";
import { authApi } from "../slice/api/auth/authApi";
import { partsApi } from "../slice/api/parts/partsApiSlice";
import { serviceApi } from "../slice/api/service/serviceApiSlice";
import { trainingApi } from "../slice/api/training/trainingApiSlice";

export const store = configureStore({
  reducer: {
    auth: authSlice,
    parts: partsSlice,
    diagnostic: diagnosticSlice,
    service: servicesSlice,
    training: trainingSlice,

    [authApi.reducerPath]: authApi.reducer,
    [globalApi.reducerPath]: globalApi.reducer,
    [partsApi.reducerPath]: partsApi.reducer,
    [serviceApi.reducerPath]: serviceApi.reducer,
    [trainingApi.reducerPath]: trainingApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(globalApi.middleware)
      .concat(authApi.middleware)
      .concat(partsApi.middleware)
      .concat(serviceApi.middleware)
      .concat(trainingApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
