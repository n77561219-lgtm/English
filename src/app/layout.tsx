import type { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import './globals.css';

// Nunito — округлый шрифт, идеален для детских интерфейсов
const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  variable: '--font-nunito',
});

export const metadata: Metadata = {
  title: 'LinguaKids — Learn English!',
  description: 'Fun English learning app for kids aged 5–7',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} font-nunito min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
