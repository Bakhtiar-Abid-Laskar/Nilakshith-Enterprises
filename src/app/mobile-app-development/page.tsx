import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/ServicePageTemplate';
import { getServiceBySlug } from '@/content/services';
import { SITE } from '@/content/site';

const service = getServiceBySlug('mobile-app-development')!;

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: `${SITE.url}/${service.slug}` },
  openGraph: {
    type: 'website',
    title: service.metaTitle,
    description: service.metaDescription,
    url: `${SITE.url}/${service.slug}`,
    siteName: SITE.name,
    locale: 'en_IN',
  },
};

export default function MobileAppDevelopmentPage() {
  return <ServicePageTemplate service={service} />;
}
