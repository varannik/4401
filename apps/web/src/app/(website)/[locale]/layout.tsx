import type { Metadata } from 'next';
import 'vanilla-cookieconsent/dist/cookieconsent.css';
import { GoogleTagManager } from '@next/third-parties/google';
import { SpeedInsights } from '@vercel/speed-insights/next';

export const metadata: Metadata = {
  title: '4401',
};

export default function RootLayout({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <html className="antialiased" lang="en">
      <GoogleTagManager gtmId="GTM-N96F2ZCH" />
      <body>
        {children}
        {/* Vercel-only analytics; skipped on other hosts. Remove after the AWS cutover. */}
        {process.env.VERCEL ? <SpeedInsights /> : null}
      </body>
    </html>
  );
}
