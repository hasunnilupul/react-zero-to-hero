import Notes from './components/Notes.tsx';
import Weather from './components/Weather.tsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header>
        <h1>Accessible and resilient</h1>
      </header>
      <main id="main" tabIndex={-1}>
        <Notes />
        <Weather />
      </main>
    </>
  );
}
