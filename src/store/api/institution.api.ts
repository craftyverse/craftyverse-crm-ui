import { crmApi } from '@/store/api/index'
import type { CrmType } from '@craftyverse/types'

export const institutionApi = crmApi.injectEndpoints({
  endpoints: (builder) => ({
    createInstitution: builder.mutation<
      CrmType.institutionOnboarding.CreateInstitutionResponse,
      CrmType.institutionOnboarding.CreateInstitutionRequest
    >({
      query: (body) => ({
        url: '/institution',
        method: 'POST',
        body,
      }),
    }),

    listInstitution: builder.query<
      CrmType.institutionOnboarding.ListInstitutionResponse,
      CrmType.institutionOnboarding.ListInstitutionQueryString
    >({
      query: () => '/institution-onboarding',
    }),

    createFaculty: builder.mutation<
      CrmType.institutionOnboarding.CreateFacultyReply,
      CrmType.institutionOnboarding.CreateFacultyRequest
    >({
      query: (body) => ({
        url: '/institution-onboarding/create-faculty',
        method: 'POST',
        body,
      }),
    }),
  }),
})

export const { useCreateInstitutionMutation, useListInstitutionQuery, useCreateFacultyMutation } = institutionApi
