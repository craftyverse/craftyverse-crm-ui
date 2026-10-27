import { useEffect, useState } from 'react'

export const useDebounceValue = (fields: { initValue: string; delay: number }) => {
  // This is responsible for the reactive query inside CrmSearchInput
  const [searchQuery, setSearchQuery] = useState<string>(fields.initValue)

  // This state updated after the delay
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState<string>(fields.initValue)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery)
    }, fields.delay)

    return () => clearTimeout(timer)
  }, [searchQuery, fields.delay])

  return { searchQuery, setSearchQuery, debouncedSearchQuery }
}
