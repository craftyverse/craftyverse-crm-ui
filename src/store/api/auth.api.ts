import { crmApi } from '@/store/api/index'
import { CrmType } from '@craftyverse/types'

export const authApi = crmApi.injectEndpoints({
  endpoints: (builder) => ({
    /**
     * Authenticates a user with the supplied login details.
     *
     * Sends a `POST` request to `/auth/login` and returns the authenticated
     * user's login response.
     */
    login: builder.mutation<CrmType.auth.LoginReply, CrmType.auth.LoginRequest>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
    }),
  }),
})

export const { useLoginMutation } = authApi
