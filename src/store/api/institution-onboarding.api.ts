import { crmApi } from '@/store/api/index'
import type { CrmType } from '@craftyverse/types'

export const institutionOnboardingApi = crmApi
  .enhanceEndpoints({
    addTagTypes: ['FacultyList'],
  })
  .injectEndpoints({
    endpoints: (builder) => ({
      listInstitution: builder.query<
        CrmType.institutionOnboarding.ListInstitutionResponse,
        CrmType.institutionOnboarding.ListInstitutionQueryString
      >({
        query: (params) => ({
          url: '/institution',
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

      createInstitution: builder.mutation<
        CrmType.institutionOnboarding.CreateInstitutionResponse,
        CrmType.institutionOnboarding.CreateInstitutionRequest
      >({
        query: (body) => ({
          url: '/institution-onboarding',
          method: 'POST',
          body,
        }),
      }),

      createFaculty: builder.mutation<
        CrmType.institutionOnboarding.CreateFacultyReply,
        CrmType.institutionOnboarding.CreateFacultyRequest
      >({
        invalidatesTags: (_result, error, { institutionId }) =>
          error ? [] : [{ type: 'FacultyList', id: institutionId }],
        query: (body) => ({
          url: '/institution-onboarding/create-faculty',
          method: 'POST',
          body,
        }),
      }),

      listFaculty: builder.query<
        CrmType.institutionOnboarding.ListFacultyReply,
        CrmType.institutionOnboarding.ListFacultyParam
      >({
        providesTags: (_result, _error, { institutionId }) => [{ type: 'FacultyList', id: institutionId }],
        query: (param) => ({
          url: `/institution-onboarding/faculty/${param.institutionId}`,
        }),
      }),
    }),
  })

export const {
  useListInstitutionQuery,
  useRetrieveInstitutionQuery,
  useCreateInstitutionMutation,
  useCreateFacultyMutation,
  useListFacultyQuery,
} = institutionOnboardingApi
