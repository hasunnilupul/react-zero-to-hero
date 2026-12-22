import type { Metric } from 'web-vitals';

type Report = { error: unknown; source: string };
type Send = (report: Report) => void;

const queue: Report[] = [];
let send: Send | null = null;

export function reportError(source: string, error: unknown) {
  console.error(`[${source}]`, error);
  if (send) send({ source, error });
  else queue.push({ source, error });
}

// Called after the first render. Without a DSN (on your own machine) nothing is sent.
export async function startMonitoring() {
  const { onCLS, onINP, onLCP } = await import('web-vitals');
  const dsn = import.meta.env.VITE_SENTRY_DSN;

  let sendMetric = (metric: Metric) => console.info(metric.name, Math.round(metric.value), metric.rating);

  if (dsn) {
    const Sentry = await import('./sentry.ts');
    Sentry.init({ dsn, environment: import.meta.env.VITE_APP_ENV });
    send = ({ source, error }) => Sentry.captureException(error, { tags: { source } });
    queue.splice(0).forEach(send);
    sendMetric = (metric) => {
      if (metric.rating !== 'good') Sentry.captureMessage(`${metric.name} is ${metric.rating}`);
    };
  }

  onCLS(sendMetric);
  onINP(sendMetric);
  onLCP(sendMetric);
}
