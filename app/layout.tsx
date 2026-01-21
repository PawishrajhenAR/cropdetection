import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Crop Disease Detection',
  description: 'AI-powered crop disease detection and fertilizer recommendations',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
