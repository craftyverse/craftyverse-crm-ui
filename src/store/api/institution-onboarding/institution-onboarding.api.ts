import { crmApi } from '@/store/api/index'
import type { CrmType } from '@craftyverse/types'

export const institutionOnboardingApi = crmApi
  .enhanceEndpoints({
    addTagTypes: ['FacultyList', 'InstitutionList'],
  })
  .injectEndpoints({
    endpoints: (builder) => ({
      listInstitution: builder.query<
        CrmType.institutionOnboarding.ListInstitutionResponse,
        CrmType.institutionOnboarding.ListInstitutionQueryString
      >({
        providesTags: [{ type: 'InstitutionList', id: 'LIST' }],
        query: (params) => ({
          url: '/institution-onboarding',
          params,
        }),
      }),

      retrieveInstitution: builder.query<
        CrmType.institutionOnboarding.RetrieveInstitutionReply,
        CrmType.institutionOnboarding.RetrieveInstitutionRequest
      >({
        providesTags: [{ type: 'FacultyList', id: 'LIST' }],
        query: (param) => ({
          url: `/institution-onboarding/${encodeURIComponent(param.institutionId)}`,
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

      listOnboardingFaculty: builder.query<
        CrmType.institutionOnboarding.ListFacultyReply,
        CrmType.institutionOnboarding.ListFacultyParam
      >({
        providesTags: (_result, error, { institutionId }) =>
          error
            ? []
            : [
                { type: 'FacultyList', id: institutionId },
                { type: 'FacultyList', id: 'LIST' },
              ],
        query: (param) => ({
          url: `/institution-onboarding/faculty/${param.institutionId}`,
        }),
      }),

      updateInstitution: builder.mutation<
        CrmType.institutionOnboarding.RetrieveInstitutionReply,
        {
          body: CrmType.institutionOnboarding.UpdateInstitutionRequest
          params: CrmType.institutionOnboarding.UpdateInstitutionParam
        }
      >({
        invalidatesTags: (_result, error, { params }) =>
          error
            ? []
            : [
                { type: 'InstitutionList', id: params.institutionId },
                { type: 'InstitutionList', id: 'LIST' },
              ],
        query: ({ body, params }) => ({
          url: `/institution-onboarding/institution/${encodeURIComponent(params.institutionId)}`,
          method: 'PATCH',
          body,
        }),
      }),
    }),
  })

export const {
  useListInstitutionQuery,
  useRetrieveInstitutionQuery,
  useCreateInstitutionMutation,
  useCreateFacultyMutation,
  useListOnboardingFacultyQuery,
  useUpdateInstitutionMutation,
} = institutionOnboardingApi
