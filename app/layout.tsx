import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Food Delivery App',
  description: 'Order your favorite food',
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
