import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';

const poppins = Poppins({ subsets: ['latin'], weight: ['600', '500', '400'] });

export const metadata: Metadata = {
  title: '4401',
};

export default function RootLayout({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <html className="antialiased" lang="en">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}
