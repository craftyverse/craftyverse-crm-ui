import { authApi } from '@/store/api/auth.api'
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
    builder.addMatcher(authApi.endpoints.login.matchFulfilled, (state) => {
      state.status = 'authenticated'
    })
  },
})

export const authReducer = authSlice.reducer
