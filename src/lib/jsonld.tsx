import { CERTIFICATES } from '@/content/certificates';
import { PROJECTS } from '@/content/projects';
import { SITE } from '@/content/site';

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const SITE_AREA_SERVED = [
  {
    '@type': 'City',
    name: 'Silchar',
    containedInPlace: { '@type': 'AdministrativeArea', name: 'Cachar, Assam, IN' },
  },
  {
    '@type': 'AdministrativeArea',
    name: 'Cachar',
    containedInPlace: { '@type': 'State', name: 'Assam' },
  },
  {
    '@type': 'AdministrativeArea',
    name: 'Barak Valley',
    containedInPlace: { '@type': 'State', name: 'Assam' },
  },
];

export function buildCredentialsNodes() {
  return CERTIFICATES.map((cert) => ({
    '@type': 'EducationalOccupationalCredential',
    name: cert.title,
    credentialCategory: cert.kindLabel,
    description: cert.customerMeaning,
    recognizedBy: {
      '@type': 'Organization',
      name: cert.issuer,
    },
    ...(cert.issueDate && cert.issueDate !== 'UNKNOWN'
      ? { dateCreated: cert.issueDate }
      : {}),
  }));
}

export function buildLocalBusinessNode() {
  return {
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${SITE.url}/#business`,
    name: SITE.name,
    foundingDate: SITE.foundingYear,
    description: SITE.entitySummary,
    url: SITE.url,
    telephone: SITE.phone,
    email: SITE.email,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE.url}/assets/img/logo_trans.webp`,
    },
    image: `${SITE.url}/images/og-nilakshith.webp`,
    priceRange: '₹₹',
    hasCredential: buildCredentialsNodes(),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE.phone,
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['en', 'bn', 'hi'],
        hoursAvailable: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: SITE.hours.opens,
          closes: SITE.hours.closes,
        },
      },
      {
        '@type': 'ContactPoint',
        telephone: SITE.phone,
        contactType: 'emergency',
        areaServed: 'IN',
        availableLanguage: ['en', 'bn', 'hi'],
        description: SITE.hours.emergencyDisplay,
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Nilakshith Enterprise Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Network Infrastructure & IT Solutions' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'CCTV & Security Surveillance Solutions' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Website Design & Development' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mobile App Development' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'IT Support & Technical Services' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Solar Energy Solutions' } },
      ],
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.address.geo.latitude,
      longitude: SITE.address.geo.longitude,
    },
    hasMap: SITE.address.mapsUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: SITE.hours.opens,
        closes: SITE.hours.closes,
      },
    ],
    areaServed: SITE_AREA_SERVED,
    sameAs: [SITE.address.mapsUrl, SITE.whatsappBaseUrl],
  };
}

export function buildProjectImageObjects(limit?: number) {
  const photos = PROJECTS.flatMap((p) =>
    p.photos.map((photo) => ({
      '@type': 'ImageObject',
      url: `${SITE.url}${photo.src}`,
      contentUrl: `${SITE.url}${photo.src}`,
      name: photo.alt,
      caption: photo.caption || p.name,
      ...(photo.width ? { width: photo.width } : {}),
      ...(photo.height ? { height: photo.height } : {}),
    }))
  );
  return typeof limit === 'number' ? photos.slice(0, limit) : photos;
}

export function buildWebsiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    publisher: { '@id': `${SITE.url}/#business` },
  };
}

export function buildBreadcrumbNode(items: Array<{ name: string; url: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildFaqNode(faqs: ReadonlyArray<{ question: string; answer: string }>) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
