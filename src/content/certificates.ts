import { GENERATED_CERTIFICATES, type ProcessedCertificate } from '@/data/certificates';

export type CertificateKindLabel =
  | 'Authorised Partner Recognition'
  | 'Appointed Distributor Partner'
  | 'Verified Course Completion'
  | 'Completed Training Program (Grade A+)';

export interface CertificateItem extends ProcessedCertificate {
  readonly kindLabel: CertificateKindLabel;
  readonly displayDate: string;
  readonly customerMeaning: string;
  readonly holderDisplay: string;
}

const CERTIFICATE_META: Record<
  string,
  {
    readonly kindLabel: CertificateKindLabel;
    readonly displayDate: string;
    readonly customerMeaning: string;
    readonly relatedServiceSlug?: string;
  }
> = {
  'recognition-airtel-authorised-partner-poster': {
    kindLabel: 'Authorised Partner Recognition',
    displayDate: 'Active Recognition (Date not printed on card)',
    customerMeaning:
      'Confirms direct partnership with Bharti Airtel Ltd. (NE & Assam Circle) so enterprise and commercial clients receive authentic connectivity hardware and escalation support.',
    relatedServiceSlug: 'network-infrastructure',
  },
  'cert-apn-solar-distributor-appointment': {
    kindLabel: 'Appointed Distributor Partner',
    displayDate: 'Verified Partner Appointment (Date not printed on certificate)',
    customerMeaning:
      'Authorizes Nilakshith Enterprise as an official distributor partner for APN Solar Energy Pvt. Ltd., backing solar component sourcing and warranty continuity.',
    relatedServiceSlug: 'solar-energy',
  },
  'cert-cisco-networking-basics-2024': {
    kindLabel: 'Verified Course Completion',
    displayDate: 'Issued Jan 2024',
    customerMeaning:
      'Demonstrates structured grounding in Ethernet switching, IPv4/IPv6 addressing, router connectivity, and wireless security used in everyday office and campus LAN builds.',
    relatedServiceSlug: 'network-infrastructure',
  },
  'cert-tgm-network-infrastructure-2023': {
    kindLabel: 'Completed Training Program (Grade A+)',
    displayDate: 'Completed Dec 2023',
    customerMeaning:
      'Practical hands-on training in structured network infrastructure, rack organization, and fault isolation applied on client LAN/WAN installations.',
    relatedServiceSlug: 'network-infrastructure',
  },
  'cert-tgm-ccna-2023': {
    kindLabel: 'Completed Training Program (Grade A+)',
    displayDate: 'Completed Nov 2023 (3-Month Program)',
    customerMeaning:
      'Intensive 3-month CCNA curriculum covering VLAN segmentation, routing tables, and switch troubleshooting for multi-floor offices and institutions.',
    relatedServiceSlug: 'network-infrastructure',
  },
  'cert-tgm-palo-alto-firewall-2023': {
    kindLabel: 'Completed Training Program (Grade A+)',
    displayDate: 'Completed Nov 2023 (1-Month Program)',
    customerMeaning:
      'Focused training on enterprise firewall security zones, NAT/policy hygiene, and perimeter network protection concepts.',
    relatedServiceSlug: 'network-infrastructure',
  },
};

export const CERTIFICATES: readonly CertificateItem[] = GENERATED_CERTIFICATES.filter(
  (c) => c.expiryStatus !== 'expired'
).map((cert) => {
  const meta = CERTIFICATE_META[cert.id] ?? {
    kindLabel: 'Completed Training Program (Grade A+)',
    displayDate: cert.issueDate && cert.issueDate !== 'UNKNOWN' ? cert.issueDate : 'Date not stated',
    customerMeaning: cert.scope || cert.description,
  };

  return {
    ...cert,
    kindLabel: meta.kindLabel,
    displayDate: meta.displayDate,
    customerMeaning: meta.customerMeaning,
    holderDisplay: cert.recipient && cert.recipient !== 'UNKNOWN' ? cert.recipient : 'Nilakshith Enterprise',
  };
});

export function hasCertificates(): boolean {
  return CERTIFICATES.length > 0;
}
