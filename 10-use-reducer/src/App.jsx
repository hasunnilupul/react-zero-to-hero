import Header from './components/Header.jsx';
import RequireAuth from './components/RequireAuth.jsx';
import Tracker from './components/Tracker.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { TasksProvider } from './context/TasksContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';

// The tasks provider sits inside RequireAuth, so the task list is only loaded
// once someone has signed in.
export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <main className="app">
          <Header />
          <RequireAuth>
            <TasksProvider>
              <Tracker />
            </TasksProvider>
          </RequireAuth>
        </main>
      </AuthProvider>
    </ThemeProvider>
  );
}
