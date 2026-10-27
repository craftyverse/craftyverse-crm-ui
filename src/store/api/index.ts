import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const crmApi = createApi({
  reducerPath: 'crmApi',
  tagTypes: ['FacultyList', 'InstitutionList', 'Institution', 'SubjectList'],
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_CRM_API_URL,
    credentials: 'include',
    timeout: 10_000,
  }),
  endpoints: () => ({}),
})
