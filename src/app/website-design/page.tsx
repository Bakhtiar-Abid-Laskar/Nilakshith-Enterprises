import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/ServicePageTemplate';
import { getServiceBySlug } from '@/content/services';
import { SITE } from '@/content/site';

const service = getServiceBySlug('website-design')!;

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

export default function WebsiteDesignPage() {
  return <ServicePageTemplate service={service} />;
}
