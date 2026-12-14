import { Outlet } from 'react-router';
import Header from '../components/Header.jsx';
import { AuthProvider } from '../context/AuthContext.jsx';
import { ThemeProvider } from '../context/ThemeContext.jsx';

// The shell around every page. The providers live here, inside the router,
// so Header can use <NavLink> and the pages can use the auth context.
export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <main className="app">
          <Header />
          <Outlet />
        </main>
      </AuthProvider>
    </ThemeProvider>
  );
}
