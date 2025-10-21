import './globals.css';

export const metadata = {
  title: 'Sistema de Inventario',
  description: 'Gestión de productos con Spring Boot',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  );
}