import type { AstroIntegration } from 'astro';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

/**
 * Custom Astro integration: scans src/content/ at dev server startup,
 * logs each JSON entry with isPlaceholder: true. One-shot per dev run.
 *
 * Part of the 7-guardrail defense against accidental publication of
 * placeholder content. This is the "human-in-the-loop" awareness layer.
 */
export function placeholderWarning(): AstroIntegration {
  return {
    name: 'placeholder-warning',
    hooks: {
      'astro:server:setup': ({ logger }) => {
        const root = process.cwd();
        const contentDir = join(root, 'src', 'content');
        const found: Array<{ file: string; status: string }> = [];

        walk(contentDir, (file) => {
          if (!file.endsWith('.json')) return;
          try {
            const data = JSON.parse(readFileSync(file, 'utf-8'));
            if (data?.isPlaceholder === true) {
              found.push({
                file: relative(root, file).replace(/\\/g, '/'),
                status: String(data.status ?? 'unknown'),
              });
            }
          } catch {
            // skip files that don't parse as JSON
          }
        });

        if (found.length === 0) {
          logger.info('✅ No placeholder content files detected.');
          return;
        }

        for (const { file, status } of found) {
          logger.warn(
            `⚠️  [CONTENT] ${file} — status: "${status}", isPlaceholder: true, will be noindexed`,
          );
        }
        logger.warn(
          `${found.length} placeholder file(s) will be noindexed at build. Flip isPlaceholder=false and status="published" per file when content is finalized.`,
        );
      },
    },
  };
}

function walk(dir: string, visit: (file: string) => void): void {
  let entries: string[];
  try {
    entries = readdirSync(dir);
  } catch {
    return;
  }
  for (const entry of entries) {
    const path = join(dir, entry);
    let s;
    try {
      s = statSync(path);
    } catch {
      continue;
    }
    if (s.isDirectory()) walk(path, visit);
    else visit(path);
  }
}
