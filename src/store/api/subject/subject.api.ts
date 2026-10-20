import { crmApi } from '@/store/api/index'
import type { CrmType } from '@craftyverse/types'

export const subjectApi = crmApi.injectEndpoints({
  endpoints: (builder) => ({
    createSubject: builder.mutation<CrmType.subject.CreateSubjectReply, CrmType.subject.CreateSubjectRequest>({
      query: (body) => ({
        method: 'POST',
        url: '/subject',
        body,
      }),
    }),
  }),
})

export const { useCreateSubjectMutation } = subjectApi
