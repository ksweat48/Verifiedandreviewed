import { createClient } from '@supabase/supabase-js';
import { writeFileSync, mkdirSync } from 'node:fs';

// Build-time sitemap generator: fetches published article slugs and
// writes public/sitemap.xml before the Vite build runs.
const url = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
const key = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
const siteUrl = (process.env.VITE_SITE_URL || 'https://www.verifiedandreviewed.com').replace(/\/$/, '');

async function main() {
  let articleEntries = '';
  try {
    const supabase = createClient(url, key);
    const { data, error } = await supabase
      .from('articles')
      .select('slug, updated_at')
      .eq('status', 'published')
      .order('published_at', { ascending: false })
      .limit(5000);
    if (error) throw error;
    articleEntries = (data ?? [])
      .map(
        (a) => `  <url>
    <loc>${siteUrl}/reviews/${a.slug}</loc>
    <lastmod>${new Date(a.updated_at).toISOString()}</lastmod>
  </url>`
      )
      .join('\n');
  } catch (err) {
    console.warn('Sitemap: could not fetch articles, generating static sitemap only.', err?.message ?? err);
  }

  const staticPaths = ['', '/reviews', '/about', '/get-featured', '/privacy', '/terms']
    .map(
      (p) => `  <url>
    <loc>${siteUrl}${p || '/'}</loc>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPaths}
${articleEntries}
</urlset>
`;

  mkdirSync('public', { recursive: true });
  writeFileSync('public/sitemap.xml', xml);
  console.log('Sitemap written to public/sitemap.xml');
}

main();
