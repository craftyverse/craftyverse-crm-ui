import { combineReducers, configureStore } from '@reduxjs/toolkit'

import { crmApi } from '@/store/api'
import { authReducer } from '@/store/slices/authSlice'
import { userReducer } from '@/store/slices/userSlice'
import { facultyReducer } from './slices/facultySlice'

const rootReducer = combineReducers({
  auth: authReducer,
  user: userReducer,
  faculty: facultyReducer,
  [crmApi.reducerPath]: crmApi.reducer,
})

export type RootState = ReturnType<typeof rootReducer>
export type AppPreloadedState = Partial<RootState>

const devPreloadedState = import.meta.env.DEV
  ? (import.meta.hot?.data?.reduxState as AppPreloadedState | undefined)
  : undefined

export const createAppStore = (preloadedState?: AppPreloadedState) =>
  configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(crmApi.middleware),
    preloadedState,
  })

export const store = createAppStore(devPreloadedState)

/*
 * Keep the API middleware on every store created by createAppStore so test
 * stores behave like the production store when components use RTK Query.
 */
export type AppStore = ReturnType<typeof createAppStore>
export type AppDispatch = AppStore['dispatch']

if (import.meta.env.DEV && import.meta.hot) {
  import.meta.hot.dispose((data) => {
    const { auth, user, faculty } = store.getState()

    data.reduxState = { auth, user, faculty }
  })
}
