export const ADVANCED_PARAM = 'advanced'

const DENIED = ['0', 'false']

export function isAdvancedRequested(search: string): boolean {
  let value: string | null
  try {
    value = new URLSearchParams(search).get(ADVANCED_PARAM)
  } catch {
    return false
  }

  if (value === null) return false
  return !DENIED.includes(value.toLowerCase())
}
