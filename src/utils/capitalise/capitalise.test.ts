import { capitalise } from '@/utils/capitalise/capitalise'
import { describe, expect, it } from 'vitest'

describe('capitalise', () => {
  it.each([
    { scenario: 'capitalizes a lowercase word', input: 'university', expected: 'University' },
    { scenario: 'handles an empty string', input: '', expected: '' },
    { scenario: 'capitalizes a single letter', input: 'a', expected: 'A' },
    { scenario: 'preserves an uppercase first letter', input: 'University', expected: 'University' },
    { scenario: 'preserves an uppercase word', input: 'UNIVERSITY', expected: 'UNIVERSITY' },
    { scenario: 'preserves the casing of the remaining letters', input: 'uNiVERSity', expected: 'UNiVERSity' },
    { scenario: 'only capitalizes the first word', input: 'hello world', expected: 'Hello world' },
    { scenario: 'preserves leading whitespace', input: ' university', expected: ' university' },
    { scenario: 'preserves trailing whitespace', input: 'university ', expected: 'University ' },
    { scenario: 'leaves a leading digit unchanged', input: '1 university', expected: '1 university' },
    { scenario: 'leaves leading punctuation unchanged', input: '!hello', expected: '!hello' },
    { scenario: 'capitalizes an accented first letter', input: 'école', expected: 'École' },
    { scenario: 'preserves a leading emoji', input: '🎓 university', expected: '🎓 university' },
  ])('$scenario', ({ input, expected }) => {
    expect(capitalise(input)).toBe(expected)
  })
})
