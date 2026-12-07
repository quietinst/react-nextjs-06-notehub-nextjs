import 'modern-normalize/modern-normalize.css';
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NoteHub',
  description: 'A simple app for managing personal notes.',
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
