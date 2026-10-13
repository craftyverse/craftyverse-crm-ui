import { crmApi } from '@/store/api/index'
import type { CrmType } from '@craftyverse/types'

export const facultyApi = crmApi
  .enhanceEndpoints({
    addTagTypes: ['FacultyList'],
  })
  .injectEndpoints({
    endpoints: (builder) => ({
      listFaculty: builder.query<CrmType.faculty.ListFacultyReply, CrmType.faculty.ListFacultyParam>({
        providesTags: [{ type: 'FacultyList', id: 'LIST' }],
        query: (params) => ({
          url: `/faculty/institution/${encodeURIComponent(params.institutionId)}`,
        }),
      }),

      retrieveFaculty: builder.query<CrmType.faculty.RetrieveFacultyReply, CrmType.faculty.RetrieveFacultyParam>({
        query: (params) => ({
          url: `faculty/${encodeURIComponent(params.facultyId)}`,
        }),
      }),
    }),
  })

export const { useListFacultyQuery, useRetrieveFacultyQuery, useLazyRetrieveFacultyQuery } = facultyApi
