import { useState } from 'react';
import { ErrorBoundary, type FallbackProps } from 'react-error-boundary';

function Forecast({ data }: { data: { city: string } | null }) {
  // A bug: nobody handled null.
  return <p>Sunny in {data!.city}</p>;
}

function Fallback({ resetErrorBoundary }: FallbackProps) {
  return (
    <div role="alert">
      <p>The forecast isn't available right now.</p>
      <button type="button" onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
}

export default function Weather() {
  const [data, setData] = useState<{ city: string } | null>({ city: 'Colombo' });

  return (
    <section aria-labelledby="weather-heading">
      <h2 id="weather-heading">Weather</h2>
      <ErrorBoundary
        FallbackComponent={Fallback}
        onReset={() => setData({ city: 'Colombo' })} // fix the cause, then render again
      >
        <Forecast data={data} />
      </ErrorBoundary>
      <button type="button" onClick={() => setData(null)}>Break the forecast</button>
    </section>
  );
}
