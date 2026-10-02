import { authApi } from '@/store/api/auth/auth.api'
import type { CrmType } from '@craftyverse/types'
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

type UserState = {
  currentUser: CrmType.common.CurrentUser | null
}

const initialState: UserState = {
  currentUser: null,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    userLoaded: (state, action: PayloadAction<CrmType.common.CurrentUser>) => {
      state.currentUser = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(authApi.endpoints.login.matchFulfilled, (state, action) => {
        state.currentUser = action.payload.user
      })
      .addMatcher(authApi.endpoints.currentActiveUser.matchFulfilled, (state, action) => {
        state.currentUser = action.payload
      })
      .addMatcher(authApi.endpoints.currentActiveUser.matchRejected, (state) => {
        state.currentUser = null
      })
  },
})

export const { userLoaded } = userSlice.actions
export const userReducer = userSlice.reducer
