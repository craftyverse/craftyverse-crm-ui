import { crmApi } from '@/store/api/index'
import type { CrmType } from '@craftyverse/types'

export const institutionApi = crmApi.injectEndpoints({
  endpoints: (builder) => ({
    createInstituttion: builder.mutation<
      CrmType.institution.CreateInstitutionResponse,
      CrmType.institution.CreateInstitutionRequest
    >({
      query: (body) => ({
        url: '/institution',
        method: 'POST',
        body,
      }),
    }),
  }),
})

export const { useCreateInstituttionMutation } = institutionApi
