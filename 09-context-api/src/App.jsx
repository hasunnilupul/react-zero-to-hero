import Header from './components/Header.jsx';
import RequireAuth from './components/RequireAuth.jsx';
import Tracker from './components/Tracker.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';

// Providers wrap the part of the tree that needs them. Order matters only when
// one provider reads another. Here neither does.
export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <main className="app">
          <Header />
          <RequireAuth>
            <Tracker />
          </RequireAuth>
        </main>
      </AuthProvider>
    </ThemeProvider>
  );
}
