import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const hoves = localFont({
  src: '../../public/fonts/tt-hoves-pro.ttf',
  variable: '--font-hoves',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'CDCC — Books & Publishing Content Developers and Creators Council',
  description: 'The central strategic and coordinating body for South Africa\'s content development and creation sector. A DSAC Cultural & Creative Industries Cluster.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${hoves.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
