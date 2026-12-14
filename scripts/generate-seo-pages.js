import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, '../dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('index.html not found in dist directory. Run build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

// Read metadata dynamically
const blogMetadata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../data/blog-metadata.json'), 'utf-8'));
const styleMetadata = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../data/style-metadata.json'), 'utf-8'));

const routes = [
  {
    path: '/about',
    title: 'About Us | SignCraft',
    description: 'Learn about SignCraft, our mission to bring elegant, secure, and privacy-first handwritten signatures to the digital world.'
  },
  {
    path: '/contact',
    title: 'Contact Us | SignCraft',
    description: 'Get in touch with the SignCraft team for support, feature requests, or general inquiries about our signature generator.'
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | SignCraft',
    description: 'Read our privacy policy. SignCraft operates with a privacy-first, client-side approach to secure your signatures.'
  },
  {
    path: '/terms',
    title: 'Terms & Conditions | SignCraft',
    description: 'Terms of service for using the SignCraft Handwritten Signature Generator.'
  },
  {
    path: '/blog',
    title: 'Blog & Guides | SignCraft',
    description: 'Expert advice on personal branding, digital security, and the art of professional signatures.'
  },
  {
    path: '/fonts',
    title: 'Signature Font Generator - Preview 40+ Cursive & Handwritten Fonts | SignCraft',
    description: 'Type your name and preview 40+ signature fonts side-by-side. Free online signature font maker with instant transparent PNG download.'
  },
  {
    path: '/email-signature-generator',
    title: 'Free HTML Email Signature Generator (Gmail & Outlook Compatible) | SignCraft',
    description: 'Create a professional HTML email signature with a handwritten signature mark in seconds. 100% free, no watermark, works with Gmail, Outlook, and Apple Mail.'
  },
  {
    path: '/transparent-signature-generator',
    title: 'Transparent Signature Generator - Remove Background from Signature Photo | SignCraft',
    description: 'Convert photos or scans of wet signatures into clean transparent PNGs online. 100% free, 100% private, no image uploads to external servers.'
  },
  {
    path: '/signature-ideas',
    title: '100+ Signature Ideas for My Name - Style Gallery & Generator | SignCraft',
    description: 'Looking for signature ideas for your name? Type your name to preview 40+ cursive, executive, and calligraphy signature styles instantly.'
  },
  {
    path: '/signature-practice-sheet',
    title: 'Printable Cursive Signature Practice Sheet Generator (Free Worksheets) | SignCraft',
    description: 'Generate printable cursive signature practice sheets for your name. Dotted trace lines build muscle memory for professional penmanship. Free A4/Letter PDF print.'
  },
  {
    path: '/sign-pdf-online',
    title: 'Sign PDF Online Free - Add Handwritten Signature to PDF (No Watermark) | SignCraft',
    description: 'Sign PDF documents online for free. Upload any PDF contract, NDA, or offer letter and place your handwritten signature in seconds. 100% private, no signup required.'
  },
  {
    path: '/docusign-alternative',
    title: 'Free DocuSign Alternative (No Credit Card & Unlimited PDF Signing) | SignCraft',
    description: 'Looking for a free DocuSign alternative? SignCraft offers 100% free electronic signatures, cursive generator, and PDF contract signing with zero monthly limits or signups.'
  },
  {
    path: '/email-signature-templates',
    title: 'Free Email Signature Templates (Gmail, Outlook & Apple Mail HTML Footers) | SignCraft',
    description: 'Free HTML email signature templates. Customize your contact details, photo avatar, and handwritten signature mark for Gmail and Outlook. 100% free, copy & paste.'
  },
  {
    path: '/signature-for-my-name',
    title: 'Signature Generator for My Name (Free Custom Cursive & Monogram Creator) | SignCraft',
    description: 'Type your first and last name to generate 40+ personalized signature styles. Preview full name cursive, executive initial scribbles, and calligraphy loops free.'
  },
  {
    path: '/legal-signature-generator',
    title: 'Legal Signature Generator (ESIGN & eIDAS Compliant E-Signatures) | SignCraft',
    description: 'Create legally binding electronic signatures online. Learn ESIGN Act & eIDAS compliance rules, sign PDF contracts, and export transparent PNG marks for free.'
  },
  {
    path: '/popular-name-signatures',
    title: 'Popular Names Signature Library (Free Cursive & Calligraphy Styles) | SignCraft',
    description: 'Browse pre-rendered cursive and calligraphy signatures for top popular names (John, Sarah, David, Emma, Alexander, etc.). Preview and download transparent PNGs free.'
  },
  {
    path: '/sign-pdf-iphone-mobile',
    title: 'How to Sign PDF on iPhone & Android (Free Mobile PDF Signer Tool) | SignCraft',
    description: 'Learn how to sign PDF documents on iPhone, iPad, and Android devices for free. Draw touch signatures with your finger or stylus—no app install required.'
  },
  {
    path: '/generador-de-firmas',
    title: 'Generador de Firmas Manuscritas Gratis (Firma Digital en Transparente PNG) | SignCraft',
    description: 'Crea tu firma manuscrita gratis online. Escribe o dibuja tu firma digital cursiva para documentos PDF, correo electrónico y contratos. Sin registro.'
  },
  {
    path: '/photography-signature-generator',
    title: 'Photography Signature Generator (Free Watermark Logo Creator) | SignCraft',
    description: 'Create handwritten signature watermarks for photographers and digital artists. Export high-res transparent PNGs in white or black ink for Lightroom and Photoshop.'
  },
  {
    path: '/calligraphy-signature-generator',
    title: 'Free Calligraphy Signature Generator (Online Script & Flourish Creator) | SignCraft',
    description: 'Type your name to generate elegant calligraphy signatures online. Preview 15+ classical calligraphic script styles, customize ink colors, and download transparent PNGs free.'
  },
  {
    path: '/initial-signature-generator',
    title: 'Free Initial Signature Generator & Monogram Maker (2-Letter Mark Creator) | SignCraft',
    description: 'Type your initials to create clean, professional initial signatures and monogram marks. Fast, 100% free transparent PNG export for doctors, realtors, and multi-page contract signing.'
  },
  {
    path: '/sitemap',
    title: 'Site Index & HTML Sitemap - Tools, Styles & Guides | SignCraft',
    description: 'Explore all free handwritten signature tools, cursive style categories, email footers, PDF signers, and penmanship guides.'
  }
];

// Add blog routes dynamically
blogMetadata.forEach(post => {
    routes.push({
        path: `/blog/${post.slug}`,
        title: `${post.title} | SignCraft`,
        description: post.excerpt
    });
});

// Add style routes dynamically
Object.entries(styleMetadata).forEach(([slug, data]) => {
    routes.push({
        path: `/style/${slug}`,
        title: `${data.title} | SignCraft`,
        description: data.description
    });
});

// Keep initial visible HTML specific to the real route while the React app loads.
// This is a loading shell, not a claim of full server-side rendering.
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
function routeShell(html, heading, description) {
  const h1 = /<h1 class="sh-h1">[\s\S]*?<\/h1>/;
  const summary = /<p class="sh-p">[\s\S]*?<\/p>/;
  if (!h1.test(html) || !summary.test(html)) throw new Error('Static route shell changed');
  return html
    .replace(/<div class="sh-badge">[\s\S]*?<\/div>/, '')
    .replace(h1, () => '<h1 class="sh-h1">' + escapeHtml(heading) + '</h1>')
    .replace(summary, () => '<p class="sh-p">' + escapeHtml(description) + '</p>');
}

// Mirror the existing HTML sitemap in the visible initial shell, without
// duplicating the React application or making a new indexable page.
function navigationShell(html, current) {
  const groups = [
    { title: 'Signature tools', items: routes.filter(r => !r.path.startsWith('/blog') && !r.path.startsWith('/style/') && !['/about','/contact','/privacy','/terms','/sitemap','/generador-de-firmas'].includes(r.path)) },
    { title: 'Signature styles', items: routes.filter(r => r.path.startsWith('/style/')) },
    { title: 'Guides', items: routes.filter(r => r.path.startsWith('/blog/')) },
    { title: 'Information', items: routes.filter(r => ['/about','/contact','/privacy','/terms','/blog','/generador-de-firmas'].includes(r.path)) }
  ];
  const anchor = r => '<li><a href="' + escapeHtml(r.path) + '">' + escapeHtml(r.title.replace(/\s*\|\s*SignCraft$/, '')) + '</a></li>';
  const all = current === '/sitemap';
  const links = all
    ? groups.map(group => '<section><h2>' + group.title + '</h2><ul>' + group.items.map(anchor).join('') + '</ul></section>').join('')
    : '<ul>' + (current === '/' ? ['/fonts','/signature-ideas','/sign-pdf-online','/email-signature-generator','/blog'] : current === '/generador-de-firmas' ? [] : current.startsWith('/blog/') ? ['/blog','/sign-pdf-online','/signature-ideas'] : ['/fonts','/signature-ideas','/blog']).filter(p => p !== current).map(p => routes.find(r => r.path === p)).filter(Boolean).map(anchor).join('') + '</ul>';
  const spanish = current === '/generador-de-firmas';
  const label = spanish ? 'Herramientas y guías (en inglés)' : 'Explore SignCraft';
  const sitemapLabel = spanish ? 'Mapa del sitio (en inglés)' : 'All tools, styles and guides';
  const nav = '<nav aria-label="' + label + '" style="max-width:72rem;margin:0 auto;padding:1.5rem;line-height:1.8;overflow-wrap:anywhere">' + (all ? links : '<h2>' + label + '</h2>' + links + '<p><a href="/sitemap">' + sitemapLabel + '</a></p>') + '</nav>';
  if (!html.includes('</main>')) throw new Error('Static navigation insertion point missing');
  return html.replace('</main>', () => nav + '</main>');
}

routes.forEach(route => {
  const routeDir = path.join(distDir, route.path.substring(1)); // Remove leading slash
  fs.mkdirSync(routeDir, { recursive: true });
  const canonicalUrl = `https://handwrittensignaturegenerator.org${route.path}`;
  
  let html = routeShell(baseHtml, route.title.replace(/\s*\|\s*SignCraft$/, ''), route.description);
  // Replace title
  html = html.replace(/<title>.*?<\/title>/, `<title>${route.title}</title>`);
  // Replace description
  html = html.replace(/<meta name="description" content=".*?">/, `<meta name="description" content="${route.description}">`);
  // Replace Open Graph Tags
  html = html.replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${route.title}" />`);
  html = html.replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${route.description}" />`);
  html = html.replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`);
  // Replace Twitter Card Tags
  html = html.replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${route.title}" />`);
  html = html.replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${route.description}" />`);

  // Handle Spanish Language HTML tag attribute if applicable
  if (route.path === '/generador-de-firmas') {
    html = html.replace('<html lang="en">', '<html lang="es">');
  }

  // Do not declare language alternates for unrelated pages. The Spanish landing
  // page currently previews a style and links to the English full generator.
  // Keep it independently indexable until an equivalent translation exists.

  // Generate BreadcrumbList Schema for Google Search Console
  const breadcrumbName = route.path.replace(/^\/(blog\/|style\/)?/, '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Home';
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://handwrittensignaturegenerator.org"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": breadcrumbName,
        "item": canonicalUrl
      }
    ]
  };

  const breadcrumbScript = `\n  <script type="application/ld+json">\n  ${JSON.stringify(breadcrumbSchema, null, 2)}\n  </script>`;

  // Replace the inherited home canonical; Helmet owns the static tag on hydration.
  html = html.replace(/<link\s+rel="canonical"[^>]*>/gi, '');
  html = html.replace('</head>', `  <link rel="canonical" href="${canonicalUrl}" data-rh="true" />${breadcrumbScript}\n  </head>`);
  
  fs.writeFileSync(path.join(routeDir, 'index.html'), navigationShell(html, route.path));
  console.log(`✅ Generated SEO page for ${route.path}`);
});

// The homepage links to the real, existing sitemap and core tools before JS loads.
fs.writeFileSync(indexHtmlPath, navigationShell(baseHtml, '/'));

// Generate 404.html for static host fallback
const fallback404Html = routeShell(baseHtml, 'Page Not Found', 'The page you are looking for does not exist. Return to SignCraft homepage.')
  .replace(/<link\s+rel="canonical"[^>]*>/gi, '')
  .replace('</head>', '  <meta name="robots" content="noindex, follow" />\n</head>')
  .replace(/<title>.*?<\/title>/, '<title>Page Not Found | SignCraft</title>')
  .replace(/<meta name="description" content=".*?">/, '<meta name="description" content="The page you are looking for does not exist. Return to SignCraft homepage.">');
fs.writeFileSync(path.join(distDir, '404.html'), fallback404Html);
console.log('✅ Generated 404.html fallback');

console.log('🎉 All SEO pages generated successfully!');
