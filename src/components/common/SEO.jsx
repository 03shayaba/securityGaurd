import React from 'react';
import { Helmet } from 'react-helmet-async';
import { COMPANY } from '@/data/company';

export function SEO({
  title,
  description = 'NCR Guarding Solutions provides trained security guards, housekeeping, pantry services, event security and facility management across Delhi NCR, Jaipur and Agra.',
  path = '/',
  breadcrumbs = [],
  includeBusinessSchema = false,
}) {
  const fullTitle = title
    ? `${title} | ${COMPANY.name}`
    : `${COMPANY.name} | Security & Facility Management Services`;
  const canonical = `${COMPANY.website}${path}`;

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: COMPANY.name,
    url: COMPANY.website,
    email: COMPANY.email,
    telephone: '+91-87449-24190',
    foundingDate: '2022',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'KH-118, A-208, 2nd Floor, Silver Homes, Tigri',
      addressLocality: 'Gautam Buddha Nagar',
      addressRegion: 'Uttar Pradesh',
      postalCode: '201301',
      addressCountry: 'IN',
    },
    areaServed: ['Noida', 'Greater Noida', 'Ghaziabad', 'Faridabad', 'East Delhi', 'Jaipur', 'Agra'],
  };

  const breadcrumbSchema =
    breadcrumbs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.label,
            item: `${COMPANY.website}${item.to || path}`,
          })),
        }
      : null;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      {includeBusinessSchema && (
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
      )}
      {breadcrumbSchema && (
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      )}
    </Helmet>
  );
}
