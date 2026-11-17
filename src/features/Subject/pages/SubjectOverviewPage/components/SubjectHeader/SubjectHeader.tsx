import { CrmActionDropdown, CrmButton, CrmStatusBadge } from '@/components'
import styles from '@/features/Subject/pages/SubjectOverviewPage/components/SubjectHeader/SubjectHeader.module.scss'
import { Layers, Pencil } from 'lucide-react'

interface SubjectHeaderProps {
  name: string
  code: string
  description?: string
  status?: string
}

export const SubjectHeader: React.FC<SubjectHeaderProps> = (props) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.headerContentWrapper}>
        <div className={styles.headerContentTitles}>
          <div className={styles.iconWrapper}>
            <Layers size={24} color={'var(--color-primary-400)'} />
          </div>
          <div className={styles.headerContents}>
            <div className={styles.contents}>
              <span className={styles.code}>{props.code}</span>
              <CrmStatusBadge status={'new'} type={'draft'} isActive={true} />
            </div>
            <span className={styles.name}>{props.name}</span>
          </div>
        </div>
        <div className={styles.actionBtnWrapper}>
          <CrmButton
            type={'button'}
            buttonColor={'primary'}
            buttonSize={'large'}
            variant='filled'
            className={styles.editBtn}
          >
            <Pencil size={24} color={'var(--color-greyscale-0)'} />
            Edit Unit
          </CrmButton>
          <CrmActionDropdown items={[]} bordered />
        </div>
      </div>
      <span className={styles.description}>{props.description}</span>
    </div>
  )
}
