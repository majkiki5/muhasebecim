export function Loading({ label = 'Yükleniyor…' }: { label?: string }) {
  return (
    <div className="status" role="status">
      <span className="spinner" aria-hidden />
      {label}
    </div>
  )
}

export function ErrorBox({ error, onRetry }: { error: string; onRetry?: () => void }) {
  return (
    <div className="status status-error" role="alert">
      <div>
        <strong>İçerik yüklenemedi.</strong>
        <div className="muted small">İnternet bağlantını kontrol et. ({error})</div>
      </div>
      {onRetry && (
        <button className="btn btn-ghost" onClick={onRetry}>
          Tekrar dene
        </button>
      )}
    </div>
  )
}
