import { CrmButton } from '@/components/controls/CrmButton'
import styles from '@/components/elements/CrmDocumentUploader/CrmDocumentUploader.module.scss'
import { CrmDottedBorder } from '@/components/elements/CrmDottedBorder'
import { useUploadDocumentMutation } from '@/store/api/document-uploader/document-uploader.api'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'
import clsx from 'clsx'
import { Image } from 'lucide-react'
import type { IconName } from 'lucide-react/dynamic'
import { DynamicIcon } from 'lucide-react/dynamic'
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
  layout?: 'compact' | 'default'
  showDocumentRow?: boolean
  bucketName: string
  userEmail: string
  folderPath: string
  onUploaded: (url: string) => void
  onReject?: (rejections: FileRejection[]) => void
  onAddLink?: () => void
  icon: IconName
}

type ShownDocument = {
  name: string
  type: string
  size: string
  url?: string
  status: string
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
                <Image size={24} color={'var(--color-greyscale-500)'} />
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
  label = 'Drop files here or upload',
  subLabel,
  hint,
  layout = 'compact',
  showDocumentRow = true,
  className,
  bucketName,
  userEmail,
  folderPath,
  onUploaded,
  onReject,
  onAddLink,
  icon,
}) => {
  const [uploadDocument, { isLoading: isLoadingUpdateDocument }] = useUploadDocumentMutation()
  const [documents, setDocuments] = useState<ShownDocument[]>([])
  const [errorMessage, setErrorMessage] = useState<string>()
  const isDisabled = disabled || isLoadingUpdateDocument || !userEmail || !bucketName

  const uploadAcceptedFiles = useCallback(
    async (files: File[]) => {
      const pending = files.map((file) => ({
        file,
        document: {
          name: file.name,
          type: file.type,
          size: String(file.size),
          status: 'uploading',
          isImage: file.type.startsWith('image/'),
        },
      }))

      setErrorMessage(undefined)
      setDocuments((current) => [...current, ...pending.map(({ document }) => document)])

      for (const { file, document } of pending) {
        try {
          const uploaded = await uploadDocument({ file, folderPath, userEmail, bucketName }).unwrap()
          setDocuments((current) =>
            current.map((item) => (item === document ? { ...item, url: uploaded.url, status: 'uploaded' } : item)),
          )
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
          layout === 'default' && styles.stacked,
          isDragActive && styles.active,
          isDragReject && styles.reject,
          isDisabled && styles.disabled,
          className,
        ),
      })}
    >
      <input {...getInputProps()} />
      <div className={styles.uploadContent}>
        <div className={styles.uploadWrapper}>
          <DynamicIcon name={icon} size={layout === 'default' ? 36 : 24} color={'var(--color-greyscale-500)'} />
        </div>
        <div className={styles.labelContainer}>
          <span className={styles.label}>{label}</span>
          {subLabel || hint ? <span className={styles.subLabel}>{subLabel || hint}</span> : null}
        </div>
        <div className={styles.actions}>
          <CrmButton
            type='button'
            variant='outlined'
            buttonColor='primary'
            buttonSize='small'
            isLoading={isLoadingUpdateDocument}
            disabled={isDisabled}
          >
            Upload files
          </CrmButton>
          {onAddLink ? (
            <CrmButton
              type='button'
              variant='tertiary'
              buttonColor='primary'
              buttonSize='small'
              disabled={disabled}
              onClick={(event) => {
                event.stopPropagation()
                onAddLink()
              }}
            >
              Add link
            </CrmButton>
          ) : null}
        </div>
      </div>
      {errorMessage ? <span className={styles.error}>{errorMessage}</span> : null}
      {showDocumentRow && <DocumentRow documents={documents} />}
    </CrmDottedBorder>
  )
}
