import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/ServicePageTemplate';
import { getServiceBySlug } from '@/content/services';
import { buildServiceMetadata } from '@/lib/seo';

const service = getServiceBySlug('mobile-app-development')!;

export const metadata: Metadata = buildServiceMetadata(service);

export default function MobileAppDevelopmentPage() {
  return <ServicePageTemplate service={service} />;
}
