import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import formatArticleDate from '../../utils/formatArticleDate.js'

function ArticleModal({ article, onClose }) {
  const { i18n, t } = useTranslation()
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (article && !dialog.open) {
      dialog.showModal()
    } else if (!article && dialog.open) {
      dialog.close()
    }
  }, [article])

  function closeDialog() {
    const dialog = dialogRef.current
    if (dialog && dialog.open) dialog.close()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="article-dialog-title"
      aria-describedby="article-dialog-content"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault()
        closeDialog()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          closeDialog()
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeDialog()
      }}
      className="m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-3xl overflow-hidden rounded-3xl border-0 bg-transparent p-0 shadow-soft backdrop:bg-navy/70"
    >
      {article && (
        <div className="flex max-h-[85vh] flex-col bg-white">
          <div className="flex items-start justify-between gap-5 border-b border-border p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-teal/10 px-3 py-1 text-[10px] font-semibold text-navy">
                  {article.category}
                </span>
                <time
                  dateTime={article.date}
                  className="font-mono text-[10px] font-medium text-muted"
                >
                  {formatArticleDate(article.date, i18n.resolvedLanguage)}
                </time>
                <span className="font-mono text-[10px] font-medium text-muted">
                  {article.author}
                </span>
              </div>
              <h2
                id="article-dialog-title"
                className="mt-4 font-heading text-xl font-extrabold leading-snug text-navy sm:text-2xl"
              >
                {article.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={closeDialog}
              aria-label={t('articleModal.close')}
              autoFocus
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-navy transition hover:bg-background-light focus:outline-none focus:ring-4 focus:ring-teal/20"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <div
            id="article-dialog-content"
            className="min-h-0 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8"
          >
            {article.content.split('\n\n').map((paragraph, index) => (
              <p
                key={index}
                className="mb-5 text-sm leading-7 text-body last:mb-0 sm:text-base sm:leading-8"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      )}
    </dialog>
  )
}

export default ArticleModal
