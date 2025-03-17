import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { tatweerApi } from '@/app/_shared/lib/features/apiSlice';
import authReducer from '@/app/_shared/lib/features/authSlice';
import paginationSlice from '@/app/_shared/lib/features/paginationSlice'

export const store = configureStore({
  reducer: {
    [tatweerApi.reducerPath]: tatweerApi.reducer,
    auth: authReducer,
    pagination: paginationSlice
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }).concat(
      tatweerApi.middleware
    )
});

setupListeners(store.dispatch);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
