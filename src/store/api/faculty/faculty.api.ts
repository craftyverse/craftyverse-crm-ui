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
          url: `/faculty/${encodeURIComponent(params.institutionId)}`,
        }),
      }),
    }),
  })

export const { useListFacultyQuery } = facultyApi
