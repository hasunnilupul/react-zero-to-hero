// One place that decides what "loading" and "failed" look like.
export function Loading({ label = 'Loading…' }) {
  return <p className="muted" role="status">{label}</p>;
}

export function LoadError({ error, onRetry }) {
  return (
    <div className="load-error" role="alert">
      <p>{error.message}</p>
      <button type="button" onClick={onRetry}>Try again</button>
    </div>
  );
}
