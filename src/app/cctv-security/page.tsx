import type { Metadata } from 'next';
import { ServicePageTemplate } from '@/components/ServicePageTemplate';
import { getServiceBySlug } from '@/content/services';
import { buildServiceMetadata } from '@/lib/seo';

const service = getServiceBySlug('cctv-security')!;

export const metadata: Metadata = buildServiceMetadata(service);

export default function CctvSecurityPage() {
  return <ServicePageTemplate service={service} />;
}
