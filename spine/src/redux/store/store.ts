import { configureStore } from "@reduxjs/toolkit";

//Feature slices
import authSlice from "../slice/state/auth/authSlice";
import diagnosticSlice from "../slice/state/diagnostic/diagnosticSlice";
import aiSlice from "../slice/state/ai/aiSlice";
import globalSlice from "../slice/state/global/globalSlice";
import homeSlice from "../slice/state/home/homeSlice";
import partsSlice from "../slice/state/parts/partsSlice";
import navigationSlice from "../slice/state/parts/navigationSlice";
import serviceSlice from "../slice/state/service/serviceSlice";
import trainingSlice from "../slice/state/training/trainingSlice";
//RTK Query APIs
import { globalApi } from "../slice/api/global/globalApiSlice";
import { authApi } from "../slice/api/auth/authApiSlice";
import { diagnosticApi } from "../slice/api/diagnostic/diagnosticApiSlice";
import { aiApi } from "../slice/api/ai/aiApiSlice";
import { partsApi } from "../slice/api/parts/partsApiSlice";
import { serviceApi } from "../slice/api/service/serviceApiSlice";
import { trainingApi } from "../slice/api/training/trainingApiSlice";

//create store
export const store = configureStore({
  reducer: {
    auth: authSlice,
    home: homeSlice,
    diagnostic: diagnosticSlice,
    ai: aiSlice,
    parts: partsSlice,
    navigation: navigationSlice,
    global: globalSlice,
    service: serviceSlice,
    training: trainingSlice,
    [globalApi.reducerPath]: globalApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [partsApi.reducerPath]: partsApi.reducer,
    [diagnosticApi.reducerPath]: diagnosticApi.reducer,
    [aiApi.reducerPath]: aiApi.reducer,
    [serviceApi.reducerPath]: serviceApi.reducer,
    [trainingApi.reducerPath]: trainingApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "partsApi/executeQuery/fulfilled",
          "partsApi/executeMutation/fulfilled",
        ],
        ignoredPaths: ["partsApi.queries"],
      },
    }).concat(
      globalApi.middleware,
      authApi.middleware,
      partsApi.middleware,
      diagnosticApi.middleware,
      aiApi.middleware,
      serviceApi.middleware,
      trainingApi.middleware
    ),
});

//types for app
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
