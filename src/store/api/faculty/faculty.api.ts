import { crmApi } from '@/store/api/index'
import type { CrmType } from '@craftyverse/types'

/**
 * Faculty queries extending the shared CRM API, with cache tagging for faculty lists.
 */
export const facultyApi = crmApi.injectEndpoints({
  endpoints: (builder) => ({
    /**
     * Retrieves the faculties belonging to the supplied `institutionId`.
     *
     * Sends a `GET` request to `/faculty/institution/{institutionId}` with a
     * URL-encoded ID and provides the `FacultyList` cache tag scoped to that institution.
     */
    listFaculty: builder.query<CrmType.faculty.ListFacultyReply, CrmType.faculty.ListFacultyParam>({
      providesTags: (_result, _error, { institutionId }) => [{ type: 'FacultyList', id: institutionId }],
      query: (params) => ({
        url: `/faculty/institution/${encodeURIComponent(params.institutionId)}`,
        method: 'GET',
      }),
    }),

    /**
     * Retrieves a faculty by the supplied `facultyId`.
     *
     * Sends a `GET` request to `/faculty/{facultyId}` with a URL-encoded ID.
     */
    retrieveFaculty: builder.query<CrmType.faculty.RetrieveFacultyReply, CrmType.faculty.RetrieveFacultyParam>({
      query: (params) => ({
        url: `faculty/${encodeURIComponent(params.facultyId)}`,
        method: 'GET',
      }),
    }),

    /**
     * Retrieves the summary for the supplied `facultyId`.
     *
     * Sends a `GET` request to `/faculty/summary/{facultyId}` with a URL-encoded ID.
     */
    retrieveFacultySummary: builder.query<
      CrmType.faculty.RetrieveFacultySumaryReply,
      CrmType.faculty.RetrieveFacultySummaryParam
    >({
      query: (params) => ({
        url: `faculty/summary/${encodeURIComponent(params.facultyId)}`,
        method: 'GET',
      }),
    }),
  }),
})

/**
 * Generated React hooks for faculty queries, including a manually triggered
 * faculty retrieval hook (`useLazyRetrieveFacultyQuery`).
 */
export const {
  useListFacultyQuery,
  useRetrieveFacultyQuery,
  useLazyRetrieveFacultyQuery,
  useRetrieveFacultySummaryQuery,
} = facultyApi
