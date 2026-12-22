import { useRouteError } from 'react-router';

// Shown when a page throws while rendering: a bug in our code, not a failed request.
export default function RouteError() {
  const error = useRouteError();
  console.error(error);
  return (
    <div role="alert">
      <h1>Something broke</h1>
      <p>This page crashed. Reloading may help.</p>
      <button type="button" onClick={() => window.location.reload()}>Reload</button>
    </div>
  );
}
