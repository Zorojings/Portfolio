import '../styles/globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Lika Y Sangtam - Portfolio',
  description: 'Mobile & Web Developer — React Native, React.js, Appwrite'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
