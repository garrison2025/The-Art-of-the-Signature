import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Read metadata dynamically
const blogMetadata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../data/blog-metadata.json'), 'utf-8'));
const styleMetadata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../data/style-metadata.json'), 'utf-8'));

const blogSlugs = blogMetadata.map(post => post.slug);
const styleSlugs = Object.keys(styleMetadata).map(slug => `style/${slug}`);

const baseUrl = 'https://handwrittensignaturegenerator.org';

const staticPages = [
    '',
    '/fonts',
    '/email-signature-generator',
    '/transparent-signature-generator',
    '/signature-ideas',
    '/signature-practice-sheet',
    '/sign-pdf-online',
    '/docusign-alternative',
    '/email-signature-templates',
    '/signature-for-my-name',
    '/legal-signature-generator',
    '/popular-name-signatures',
    '/sign-pdf-iphone-mobile',
    '/generador-de-firmas',
    '/photography-signature-generator',
    '/calligraphy-signature-generator',
    '/initial-signature-generator',
    '/sitemap',
    '/about',
    '/contact',
    '/blog',
    '/privacy',
    '/terms',
    ...styleSlugs.map(slug => `/${slug}`)
];

const generateSitemap = () => {
    const pages = [
        ...staticPages.map(url => ({
            url: `${baseUrl}${url}`,
            lastmod: new Date().toISOString(),
            changefreq: 'weekly',
            priority: url === '' ? '1.0' : (url === '/fonts' || url === '/email-signature-generator' ? '0.9' : '0.8')
        })),
        ...blogSlugs.map(slug => {
            const post = blogMetadata.find(b => b.slug === slug);
            const postDate = post && post.date ? new Date(post.date).toISOString() : new Date().toISOString();
            return {
                url: `${baseUrl}/blog/${slug}`,
                lastmod: postDate,
                changefreq: 'monthly',
                priority: '0.7'
            };
        })
    ];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${pages.map(page => `
    <url>
        <loc>${page.url}</loc>
        <lastmod>${page.lastmod}</lastmod>
        <changefreq>${page.changefreq}</changefreq>
        <priority>${page.priority}</priority>
    </url>`).join('')}
</urlset>`;

    // Generate RSS Feed for Blog Posts
    const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>SignCraft Handwritten Signature Generator Blog</title>
  <link>${baseUrl}/blog</link>
  <description>Guides on digital identity, handwritten signature creation, ESIGN compliance, and document signing.</description>
  <language>en-us</language>
  <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml" />
  ${blogMetadata.map(post => `
  <item>
    <title><![CDATA[${post.title}]]></title>
    <link>${baseUrl}/blog/${post.slug}</link>
    <guid>${baseUrl}/blog/${post.slug}</guid>
    <description><![CDATA[${post.excerpt}]]></description>
    <pubDate>${new Date(post.date).toUTCString()}</pubDate>
  </item>`).join('')}
</channel>
</rss>`;

    const publicDir = path.resolve(__dirname, '../public');
    const distDir = path.resolve(__dirname, '../dist');

    if (!fs.existsSync(publicDir)){
        fs.mkdirSync(publicDir);
    }

    fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap);
    fs.writeFileSync(path.join(publicDir, 'rss.xml'), rssFeed);
    console.log('✅ Sitemap & RSS Feed generated in public/sitemap.xml & public/rss.xml');

    if (fs.existsSync(distDir)) {
        fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);
        fs.writeFileSync(path.join(distDir, 'rss.xml'), rssFeed);
        console.log('✅ Sitemap & RSS Feed copied to dist/');
    }
};

generateSitemap();