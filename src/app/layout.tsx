import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Car Microservice | Next.js',
  description: 'Car Data Management with Microservice Architecture',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="cyber-grid min-h-screen">
        {children}
      </body>
    </html>
  );
}
