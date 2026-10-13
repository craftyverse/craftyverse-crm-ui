import { CrmButton } from '@/components/controls'
import styles from '@/components/elements/CrmDocumentUploader/CrmDocumentUploader.module.scss'
import { CrmDottedBorder } from '@/components/elements/CrmDottedBorder/CrmDottedBorder'
import { CrmIcon } from '@/components/elements/CrmIcon'
import { useUploadDocumentMutation } from '@/store/api/document-uploader/document-uploader.api'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'
import clsx from 'clsx'
import { useCallback, useState } from 'react'
import { useDropzone, type Accept, type FileRejection } from 'react-dropzone'

export interface CrmDocumentUploaderProps {
  accept?: Accept
  maxSize?: number
  maxFiles?: number
  multiple?: boolean
  disabled?: boolean
  label?: string
  subLabel?: string
  hint?: string
  className?: string
  bucketName: string
  userEmail: string
  folderPath: string
  onUploaded: (url: string) => void
  onReject?: (rejections: FileRejection[]) => void
}

type ShownDocument = {
  name: string
  url?: string
  isImage: boolean
}

const uploadErrorMessage = (error: unknown) => {
  if (typeof error !== 'object' || error === null || !('status' in error)) {
    return 'The document could not be uploaded'
  }

  const data = (error as FetchBaseQueryError).data
  if (typeof data === 'object' && data !== null && 'message' in data && typeof data.message === 'string') {
    return data.message
  }

  return 'The document could not be uploaded'
}

const DocumentRow: React.FC<{ documents: readonly ShownDocument[] }> = ({ documents }) => {
  return (
    <>
      {documents.map((document, index) => (
        <div className={styles.documentRowContianer} key={`${document.name}-${document.url ?? index}`}>
          <div className={styles.divider} />
          <div className={styles.documentRowInfo}>
            <div className={styles.uploadWrapper}>
              {document.isImage && document.url ? (
                <img className={styles.preview} src={document.url} alt={document.name} />
              ) : (
                <CrmIcon name='photo' size='large' color={'var(--color-greyscale-500)'} />
              )}
            </div>
            <div className={styles.fileInfoContent}>
              <span>{document.name}</span>
              {document.url ? <span className={styles.url}>{document.url}</span> : <span>Uploading…</span>}
            </div>
          </div>
        </div>
      ))}
    </>
  )
}

export const CrmDocumentUploader: React.FC<CrmDocumentUploaderProps> = ({
  accept,
  maxSize,
  maxFiles,
  multiple = false,
  disabled,
  label,
  subLabel,
  className,
  bucketName,
  userEmail,
  folderPath,
  onUploaded,
  onReject,
}) => {
  const [uploadDocument, { isLoading: isLoadingUpdateDocument }] = useUploadDocumentMutation()
  const [documents, setDocuments] = useState<ShownDocument[]>([])
  const [errorMessage, setErrorMessage] = useState<string>()
  const isDisabled = disabled || isLoadingUpdateDocument || !userEmail || !bucketName

  const uploadAcceptedFiles = useCallback(
    async (files: File[]) => {
      const pending = files.map((file) => ({
        file,
        document: { name: file.name, isImage: file.type.startsWith('image/') },
      }))

      setErrorMessage(undefined)
      setDocuments((current) => [...current, ...pending.map(({ document }) => document)])

      for (const { file, document } of pending) {
        try {
          const uploaded = await uploadDocument({ file, folderPath, userEmail, bucketName }).unwrap()
          setDocuments((current) => current.map((item) => (item === document ? { ...item, url: uploaded.url } : item)))
          onUploaded(uploaded.url)

          // TODO: Update Iustitution
        } catch (error) {
          setDocuments((current) => current.filter((item) => item !== document))
          setErrorMessage(uploadErrorMessage(error))
        }
      }
    },
    [bucketName, folderPath, onUploaded, uploadDocument, userEmail],
  )

  const handleDrop = useCallback(
    (accepted: File[], rejected: FileRejection[]) => {
      if (rejected.length > 0) onReject?.(rejected)
      if (accepted.length === 0) return

      void uploadAcceptedFiles(accepted)
    },
    [onReject, uploadAcceptedFiles],
  )

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    accept,
    maxSize,
    maxFiles,
    multiple,
    disabled: isDisabled,
    onDrop: handleDrop,
  })

  return (
    <CrmDottedBorder
      {...getRootProps({
        className: clsx(
          styles.container,
          isDragActive && styles.active,
          isDragReject && styles.reject,
          isDisabled && styles.disabled,
          className,
        ),
      })}
    >
      <input {...getInputProps()} />
      <div className={styles.uploadWrapper}>
        <CrmIcon name='photo' size='xxxlarge' color={'var(--color-greyscale-500)'} />
      </div>
      <div className={styles.labelContainer}>
        <span className={styles.label}>{label}</span>
        <span className={styles.subLabel}>{subLabel}</span>
      </div>
      <CrmButton
        type={'button'}
        variant='outlined'
        buttonColor={'alert'}
        buttonSize={'small'}
        isLoading={isLoadingUpdateDocument}
        disabled={isDisabled}
      >
        Browse
      </CrmButton>
      {errorMessage ? <span className={styles.error}>{errorMessage}</span> : null}
      <DocumentRow documents={documents} />
    </CrmDottedBorder>
  )
}
