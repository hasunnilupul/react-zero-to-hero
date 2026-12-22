// Shown when a query fails (after its automatic retries).
export default function LoadError({ error, onRetry }) {
  return (
    <div className="load-error" role="alert">
      <p>Could not load: {error.message}</p>
      <button type="button" onClick={onRetry}>Try again</button>
    </div>
  );
}
