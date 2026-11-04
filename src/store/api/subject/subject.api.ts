import { crmApi } from '@/store/api/index'
import type { CrmType } from '@craftyverse/types'

export const subjectApi = crmApi.injectEndpoints({
  endpoints: (builder) => ({
    createSubject: builder.mutation<CrmType.subject.CreateSubjectReply, CrmType.subject.CreateSubjectRequest>({
      invalidatesTags: (_result, error) => (error ? [] : [{ type: 'SubjectList', id: 'LIST' }]),
      query: (body) => ({
        method: 'POST',
        url: '/subject',
        body,
      }),
    }),
    listSubjectsByFaculty: builder.query<
      CrmType.subject.ListSubjectByFacultyReply,
      CrmType.subject.ListSubjectByFacultyParams & CrmType.subject.ListSubjectByFacultyQuery
    >({
      providesTags: [{ type: 'SubjectList', id: 'LIST' }],
      query: ({ facultyId, ...params }) => ({
        url: `/subject/${encodeURIComponent(facultyId)}`,
        method: 'GET',
        params,
      }),
    }),
    retrieveSubjectOverview: builder.query<
      CrmType.subject.RetrieveSubjectOverviewReply,
      CrmType.subject.RetrieveSubjectOverviewParam
    >({
      query: ({ subjectId }) => ({
        method: 'GET',
        url: `/subject/${encodeURIComponent(subjectId)}/overview`,
      }),
    }),
  }),
})

export const { useCreateSubjectMutation, useListSubjectsByFacultyQuery, useRetrieveSubjectOverviewQuery } = subjectApi
