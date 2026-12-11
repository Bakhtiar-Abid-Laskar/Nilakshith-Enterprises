import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/ServicePageTemplate';
import { getServiceBySlug } from '@/content/services';
import { buildServiceMetadata } from '@/lib/seo';

const service = getServiceBySlug('website-design')!;

export const metadata: Metadata = buildServiceMetadata(service);

export default function WebsiteDesignPage() {
  return <ServicePageTemplate service={service} />;
}
