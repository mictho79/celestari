import { marked } from 'marked';

/**
 * Render an inline-only Markdown string to HTML.
 * Only bold (**), italic (*), and inline code (`) are parsed — no block-level
 * elements (no headers, lists, blockquotes, or raw HTML).
 */
export function renderInline(md: string): string {
  if (!md) return '';
  const result = marked.parseInline(md, { breaks: false, gfm: false });
  return typeof result === 'string' ? result : '';
}
