function formatArticleDate(date, language = 'id') {
  const locale = language === 'en' ? 'en-US' : 'id-ID'

  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`))
}

export default formatArticleDate
