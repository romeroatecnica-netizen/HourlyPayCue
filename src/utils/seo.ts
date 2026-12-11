import { SupportedLang, SUPPORTED_LANGUAGES, TranslationBundle } from '../i18n/translations';

export const CANONICAL_ORIGIN = 'https://bastelar.com/us/hourlypaycue';
export const CANONICAL_URL = `${CANONICAL_ORIGIN}/`;

export function getCanonicalUrl(lang: SupportedLang): string {
  return lang === 'en' ? CANONICAL_URL : `${CANONICAL_URL}?lang=${lang}`;
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function syncHeadSeoAndSchema(lang: SupportedLang, t: TranslationBundle) {
  const meta = SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];
  document.documentElement.lang = meta.code;
  document.documentElement.dir = meta.dir;

  const canonicalUrl = getCanonicalUrl(lang);
  document.title = t.seo.title;

  upsertMeta('name', 'description', t.seo.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:title', t.seo.title);
  upsertMeta('property', 'og:description', t.seo.description);
  upsertMeta('name', 'twitter:title', t.seo.title);
  upsertMeta('name', 'twitter:description', t.seo.description);

  upsertLink('canonical', canonicalUrl);
  upsertLink('alternate', CANONICAL_URL, 'x-default');
  for (const item of SUPPORTED_LANGUAGES) {
    upsertLink('alternate', getCanonicalUrl(item.code), item.code);
  }

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      '@id': `${canonicalUrl}#webapp`,
      url: canonicalUrl,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      name: 'HourlyPayCue',
      inLanguage: lang,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires JavaScript',
      description: t.seo.description,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      '@id': `${canonicalUrl}#howto`,
      url: canonicalUrl,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      name: t.editorial.section1Title,
      inLanguage: lang,
      step: [
        {
          '@type': 'HowToStep',
          name: t.inputs.hourlyRate,
          text: t.editorial.section1Body1,
        },
        {
          '@type': 'HowToStep',
          name: t.inputs.overtimeHoursPerWeek,
          text: t.editorial.section2Body1,
        },
        {
          '@type': 'HowToStep',
          name: t.kpis.trueNetHourly,
          text: t.editorial.section3Body1,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      url: canonicalUrl,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      inLanguage: lang,
      mainEntity: t.editorial.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    },
  ];

  let ldScript = document.getElementById('hourlypaycue-jsonld') as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'hourlypaycue-jsonld';
    ldScript.type = 'application/ld+json';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(structuredData);
}
