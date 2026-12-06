import type { Metadata, Viewport } from 'next';
import { DM_Serif_Display, Inter, JetBrains_Mono } from 'next/font/google';
import '@/styles/tokens.css';
import '@/styles/styles.css';
import '@/styles/components.css';
import '@/styles/design-system.css';
import '@/styles/shell.css';
import '@/styles/footer-refrens.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Preloader } from '@/components/Preloader';
import { ScrollReveal } from '@/components/ScrollReveal';
import { FaqBinder } from '@/components/FaqBinder';
import { CountUpBinder } from '@/components/CountUpBinder';

const dmSerifDisplay = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
  variable: '--font-dm-serif',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500'],
  display: 'swap',
  variable: '--font-jetbrains',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B1628',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.nilakshithenterprise.com'),
  title: {
    default: 'IT, CCTV, Web & Solar Solutions in Silchar | Nilakshith',
    template: '%s',
  },
  description:
    'Network infrastructure, CCTV surveillance, website design, IT support & solar energy solutions in Silchar, Assam. 500+ customers. Request a free quote.',
  icons: {
    icon: [
      { url: '/assets/img/favicon.svg', type: 'image/svg+xml' },
      { url: '/assets/img/favicon.ico' },
      { url: '/assets/img/favicon.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/assets/img/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${dmSerifDisplay.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <Preloader />
        <ScrollReveal />
        <FaqBinder />
        <CountUpBinder />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
