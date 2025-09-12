import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'BYS KOCA İTHALAT & İHRACAAT - Sınırları Aşan Tedarik',
  description: 'Avrupa pazarına güvenilir ithalat-ihracat çözümleri. Doğru ürün, doğru pazar, doğru zaman.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
