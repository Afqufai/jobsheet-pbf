import '@/styles/globals.css'
import type { AppProps } from 'next/app'
//import Navbar from '@/components/layout/navbar'
import AppShell from '@/components/layout/Appshell'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <AppShell>
      <Component {...pageProps} />
    </AppShell>
  )
}
