export function formatDisplayDate(dateStr?: string, locale = 'en'): string {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (!isNaN(date.getTime())) {
    return date.toLocaleDateString(locale === 'en' ? 'en-US' : locale, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    })
  }
  return dateStr
}

export function formatLongDate(date: Date | string, locale = 'en'): string {
  const value = date instanceof Date ? date : new Date(date)
  if (isNaN(value.getTime())) return typeof date === 'string' ? date : ''
  return value.toLocaleDateString(locale === 'en' ? 'en-US' : locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}
