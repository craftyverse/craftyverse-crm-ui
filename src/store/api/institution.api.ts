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
  }),
})

export const { useListInstitutionQuery } = institutionApi
