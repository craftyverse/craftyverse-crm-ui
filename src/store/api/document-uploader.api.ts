import { crmApi } from '@/store/api/index'
import type { CrmType } from '@craftyverse/types'

export type UploadDocumentRequest = Pick<
  CrmType.documentUploader.UploadDocumentRequest,
  'bucketName' | 'folderPath'
> & {
  file: File
  userEmail: string
}

export type UploadDocumentReply = Pick<
  CrmType.documentUploader.UploadDocumentReply,
  'objectKey' | 'messageId' | 'fileSize' | 'url'
>

export const documentUploaderApi = crmApi.injectEndpoints({
  endpoints: (builder) => ({
    uploadDocument: builder.mutation<UploadDocumentReply, UploadDocumentRequest>({
      query: ({ file, folderPath, userEmail, bucketName }) => {
        const body = new FormData()
        body.append('bucketName', bucketName)
        body.append('folderPath', folderPath)
        body.append('userEmail', userEmail)
        body.append('file', file, file.name)

        return {
          url: '/document-uploader/upload',
          method: 'POST',
          timeout: 300_000,
          body,
        }
      },
    }),
  }),
})

export const { useUploadDocumentMutation } = documentUploaderApi
