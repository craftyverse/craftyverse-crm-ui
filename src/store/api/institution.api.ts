import { crmApi } from '@/store/api/index'
import type { CrmType } from '@craftyverse/types'

export const institutionApi = crmApi.injectEndpoints({
  endpoints: (builder) => ({
    listInstitution: builder.query<
      CrmType.institutionOnboarding.ListInstitutionResponse,
      CrmType.institutionOnboarding.ListInstitutionQueryString
    >({
      query: (params) => ({
        url: '/institutions',
        params,
      }),
    }),

    retrieveInstitution: builder.query<
      CrmType.institutionOnboarding.RetrieveInstitutionReply,
      CrmType.institutionOnboarding.RetrieveInstitutionRequest
    >({
      query: (param) => ({
        url: `/institution/${encodeURIComponent(param.institutionId)}`,
      }),
    }),
  }),
})

export const { useListInstitutionQuery, useRetrieveInstitutionQuery } = institutionApi
