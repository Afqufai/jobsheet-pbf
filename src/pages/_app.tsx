import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import AppShell from '@/components/layout/Appshell'
import Navbar from '@/components/layout/navbar';
import { SessionProvider } from 'next-auth/react';
import Script from 'next/script';

export default function App({ Component, pageProps: {session, ...pageProps} }: AppProps) {
  return (
    <SessionProvider session={pageProps.session}>
      <AppShell>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX" // << DUMMY LINK.
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XXXXXXX');
        `} {/* << STILL DUMMY LINK/CODE/CONFIG */}
      </Script>
        <Component {...pageProps} />
      </AppShell>
    </SessionProvider>
  )
}
