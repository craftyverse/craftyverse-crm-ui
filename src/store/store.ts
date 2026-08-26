import { configureStore } from '@reduxjs/toolkit'

import { crmApi } from '@/store/api'
import { authReducer } from '@/store/slices/authSlice'
import { userReducer } from '@/store/slices/userSlice'

type DevPreloadedState = {
  auth: ReturnType<typeof authReducer>
  user: ReturnType<typeof userReducer>
}

const devPreloadedState = import.meta.env.DEV
  ? (import.meta.hot?.data.reduxState as DevPreloadedState | undefined)
  : undefined

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    [crmApi.reducerPath]: crmApi.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(crmApi.middleware),
  preloadedState: devPreloadedState,
})

if (import.meta.env.DEV && import.meta.hot) {
  import.meta.hot.dispose((data) => {
    const { auth, user } = store.getState()

    data.reduxState = { auth, user }
  })
}

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
