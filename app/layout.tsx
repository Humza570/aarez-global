import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aarez Global | Your Gateway to Global Opportunities',
  description: 'Explore international education, skilled immigration, business migration and investment migration with Aarez Global.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
