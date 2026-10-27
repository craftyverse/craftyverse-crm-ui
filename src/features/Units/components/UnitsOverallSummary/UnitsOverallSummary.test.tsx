import { UnitsOverallSummary } from '@/features/Units/components/UnitsOverallSummary/UnitsOverallSummary'
import { render, screen, within } from '@/test'
import type { CrmType } from '@craftyverse/types'
import { describe, expect, it } from 'vitest'
import styles from './UnitsOverallSummary.module.scss'

const summary: CrmType.subject.OverallSummary = {
  totalSubjectCount: 12,
  totalResourcesCount: 45,
  totalCollectionCount: 7,
  totalPublishedCount: 30,
  totalReviewNeededCount: 9,
  totalProcessingCount: 6,
}

const expectedItems = [
  { title: 'Units', count: '12', description: 'Total units' },
  { title: 'Resources', count: '45', description: 'Total resources' },
  { title: 'Collections', count: '7', description: 'Total collections' },
  { title: 'Published', count: '30', description: 'Published resources' },
  { title: 'Review Needed', count: '9', description: 'Awaiting review' },
  { title: 'Processing', count: '6', description: 'Currently processing' },
]

describe('UnitsOverallSummary', () => {
  it('renders each metric with its corresponding count and description', () => {
    render(<UnitsOverallSummary summary={summary} />)

    for (const { title, count, description } of expectedItems) {
      const item = within(screen.getByText(title).closest(`.${styles.itemWrapper}`)!)

      expect(item.getByText(count)).toBeInTheDocument()
      expect(item.getByText(description)).toBeInTheDocument()
    }
  })

  it('displays zero for every metric when the summary is empty', () => {
    render(
      <UnitsOverallSummary
        summary={{
          totalSubjectCount: 0,
          totalResourcesCount: 0,
          totalCollectionCount: 0,
          totalPublishedCount: 0,
          totalReviewNeededCount: 0,
          totalProcessingCount: 0,
        }}
      />,
    )

    for (const { title } of expectedItems) {
      expect(within(screen.getByText(title).closest(`.${styles.itemWrapper}`)!).getByText('0')).toBeInTheDocument()
    }
  })

  it('updates the displayed counts when the summary changes', () => {
    const { rerender } = render(<UnitsOverallSummary summary={summary} />)

    rerender(
      <UnitsOverallSummary
        summary={{
          totalSubjectCount: 13,
          totalResourcesCount: 46,
          totalCollectionCount: 8,
          totalPublishedCount: 31,
          totalReviewNeededCount: 10,
          totalProcessingCount: 0,
        }}
      />,
    )

    const updatedCounts = ['13', '46', '8', '31', '10', '0']
    expectedItems.forEach(({ title, count, description }, index) => {
      const item = within(screen.getByText(title).closest(`.${styles.itemWrapper}`)!)

      expect(item.getByText(updatedCounts[index])).toBeInTheDocument()
      expect(item.queryByText(count)).not.toBeInTheDocument()
      expect(item.getByText(description)).toBeInTheDocument()
    })
  })
})
