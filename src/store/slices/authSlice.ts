import { authApi } from '@/store/api/auth/auth.api'
import { createSlice } from '@reduxjs/toolkit'

type AuthState = {
  status: 'unknown' | 'authenticated' | 'anonymous'
}

const initialState: AuthState = {
  status: 'unknown',
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addMatcher(authApi.endpoints.login.matchFulfilled, (state) => {
        state.status = 'authenticated'
      })
      .addMatcher(authApi.endpoints.currentActiveUser.matchFulfilled, (state) => {
        state.status = 'authenticated'
      })
      .addMatcher(authApi.endpoints.currentActiveUser.matchRejected, (state, action) => {
        if (action.payload?.status === 401) {
          state.status = 'anonymous'
        }
      })
  },
})

export const authReducer = authSlice.reducer
