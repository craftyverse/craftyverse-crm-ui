import { authApi } from '@/store/api/auth/auth.api'
import type { CrmType } from '@craftyverse/types'
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

type UserState = CrmType.common.CurrentUser | null

const initialState = (): UserState => null

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    userLoaded: (_state, action: PayloadAction<CrmType.common.CurrentUser>) => {
      return action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(authApi.endpoints.login.matchFulfilled, (_state, action) => {
        return action.payload.user
      })
      .addMatcher(authApi.endpoints.currentActiveUser.matchFulfilled, (_state, action) => {
        return action.payload
      })
      .addMatcher(authApi.endpoints.currentActiveUser.matchRejected, () => {
        return null
      })
  },
})

export const { userLoaded } = userSlice.actions
export const userReducer = userSlice.reducer
