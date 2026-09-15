import { describe, expect, it } from 'vitest'
import { ADVANCED_PARAM, isAdvancedRequested } from './advancedLink'

describe('isAdvancedRequested', () => {
  it.each([
    ['?advanced'],
    ['?advanced=1'],
    ['?advanced=true'],
    ['?advanced=TRUE'],
    ['?advanced=yes'],
    ['advanced=1'],
    ['?foo=bar&advanced=1'],
    ['?advanced=1&foo=bar'],
  ])('asks for advanced mode: %s', (search) => {
    expect(isAdvancedRequested(search)).toBe(true)
  })

  it.each([
    [''],
    ['?'],
    ['?advanced=0'],
    ['?advanced=false'],
    ['?advanced=FALSE'],
    ['?advance=1'],
    ['?ADVANCED=1'],
    ['?foo=bar'],
    ['%'],
    ['?%'],
  ])('does not: %s', (search) => {
    expect(isAdvancedRequested(search)).toBe(false)
  })

  it('names the parameter the links carry', () => {
    expect(ADVANCED_PARAM).toBe('advanced')
    expect(isAdvancedRequested(`?${ADVANCED_PARAM}=1`)).toBe(true)
  })
})
