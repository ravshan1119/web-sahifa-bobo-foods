import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'BOBO Foods - Tezkor va sifatli fast-food yetkazib berish!',
  description: 'Sevimli taomlaringizni BOBO Foods orqali bir teginishda buyurtma qiling. Tezkor yetkazib berish, jonli xarita va xavfsiz to\'lov.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" className="scroll-smooth">
      <body className={`${outfit.variable} font-sans bg-white text-dark-900`}>
        {children}
      </body>
    </html>
  );
}
