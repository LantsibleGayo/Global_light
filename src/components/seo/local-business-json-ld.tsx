import { site } from "@/config/site";

export function LocalBusinessJsonLd() {
  const baseUrl = site.url.replace(/\/$/, "");

  const geo = site.location.confirmed
    ? {
        "@type": "GeoCoordinates",
        latitude: site.location.lat,
        longitude: site.location.lng,
      }
    : undefined;

  const sameAs = [site.social.facebook].filter((url) => url.length > 0);

  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${baseUrl}/#business`,
    name: site.name,
    description: site.description,
    url: baseUrl,
    telephone: site.phones[0],
    email: site.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.city,
      addressCountry: "TG",
    },
    areaServed: {
      "@type": "City",
      name: site.address.city,
    },
    ...(geo ? { geo } : {}),
    ...(site.openingHours
      ? { openingHours: site.openingHours }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: site.services.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
          url: `${baseUrl}${service.href ?? "/services"}`,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
