'use client'; // error files must be Client Components

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert">
      <h1>Something broke</h1>
      <button type="button" onClick={reset}>Try again</button>
    </div>
  );
}
