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
import { MotionRoot } from '@/components/motion/MotionRoot';
import { PageTransition } from '@/components/motion/PageTransition';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider';
import { SITE } from '@/content/site';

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
  themeColor: '#071B4D',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Nilakshith Enterprise | CCTV & IT Networking Services in Silchar',
    template: '%s',
  },
  description:
    'Professional CCTV camera installation, AMC maintenance, IT networking, web & app development, IT support, and solar solutions in Silchar, Cachar & Barak Valley.',
  openGraph: {
    type: 'website',
    siteName: 'Nilakshith Enterprise',
    locale: 'en_IN',
    images: [
      {
        url: '/images/og-nilakshith.webp',
        width: 1200,
        height: 630,
        alt: 'Nilakshith Enterprise — Network Infrastructure, CCTV, Web, App & Solar Solutions in Silchar, Assam',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/og-nilakshith.webp'],
  },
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
      suppressHydrationWarning
      className={`no-js ${dmSerifDisplay.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.remove('no-js');",
          }}
        />
        <noscript>
          <style>{'[data-reveal]{opacity:1!important;transform:none!important}.stripe-band .stripe,[data-strip-bar],.ne-timeline-rail__fill,.ne-stepped-process__bar{transform:none!important}.ne-curtain-wrap__curtain{display:none!important}'}</style>
        </noscript>
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionRoot>
          <SmoothScrollProvider>
            <ScrollProgress />
            <Header />
            <PageTransition>{children}</PageTransition>
            <Footer />
          </SmoothScrollProvider>
        </MotionRoot>
      </body>
    </html>
  );
}
