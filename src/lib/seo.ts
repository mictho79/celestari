import type { AngelNumberEntry } from './content';

export function shouldNoindex(
  data: { status?: string; isPlaceholder?: boolean } | null,
): boolean {
  if (!data) return true;
  return data.status !== 'published' || data.isPlaceholder === true;
}

export function buildArticleSchema(entry: AngelNumberEntry, pageUrl: string): object {
  const { data } = entry;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: data.title,
    description: data.description,
    datePublished: data.publishedDate,
    dateModified: data.lastUpdated,
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    ...(data.author && {
      author: { '@type': 'Person', name: data.author.name },
    }),
    publisher: {
      '@type': 'Organization',
      name: 'Celestari',
    },
  };
}

export function buildFaqSchema(faq: Array<{ question: string; answer: string }>): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function buildBreadcrumbSchema(
  crumbs: Array<{ label: string; href?: string }>,
  siteUrl: string,
): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.label,
      ...(crumb.href && { item: new URL(crumb.href, siteUrl).href }),
    })),
  };
}
