import { Outlet } from 'react-router';
import Header from '../components/Header.jsx';
import { AuthProvider } from '../context/AuthContext.jsx';
import { ThemeProvider } from '../context/ThemeContext.jsx';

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
