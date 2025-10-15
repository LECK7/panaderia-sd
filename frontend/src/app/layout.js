import './globals.css';
import { AuthProvider } from '../context/AuthContext';

export const metadata = {
  title: 'Panadería App',
  description: 'Gestión de panadería',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
