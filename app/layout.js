import './globals.css';

export const metadata = {
  title: 'Feyzant Habana · Skincare clínico de Cuba',
  description:
    'Feyzant Habana — skincare clínico y tratamientos faciales en La Habana. Cosmética MB Dermik MD. De nuestra tierra a tu piel. Reserva por WhatsApp.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
