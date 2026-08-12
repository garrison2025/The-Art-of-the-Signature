import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import styleMetadata from '../../data/style-metadata.json';
import blogMetadata from '../../data/blog-metadata.json';
import { Compass, PenTool, FileText, BookOpen, Layers, ShieldCheck } from 'lucide-react';

const HtmlSitemapPage: React.FC = () => {
  const schema = {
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
        "name": "HTML Sitemap",
        "item": "https://handwrittensignaturegenerator.org/sitemap"
      }
    ]
  };

  const stylePages = Object.entries(styleMetadata).map(([slug, data]) => ({
    title: data.h1 || data.title,
    path: `/style/${slug}`,
    description: data.description
  }));

  const tools = [
    { name: 'Email Signature Generator', path: '/email-signature-generator', desc: 'Create custom HTML email footers with handwritten signatures for Gmail & Outlook.' },
    { name: 'Transparent Signature Remover', path: '/transparent-signature-generator', desc: 'Convert uploaded signature photos into clean transparent PNG files.' },
    { name: '100+ Signature Ideas for My Name', path: '/signature-ideas', desc: 'Preview 40+ cursive, executive, and calligraphy signature styles instantly.' },
    { name: 'Printable Signature Practice Sheet Generator', path: '/signature-practice-sheet', desc: 'Generate A4/Letter dotted trace line practice sheets for your signature.' },
    { name: 'Free Online PDF Signature Tool', path: '/sign-pdf-online', desc: 'Sign PDF contracts, NDAs, and agreements directly in your browser.' },
    { name: 'Free DocuSign Alternative', path: '/docusign-alternative', desc: '100% free electronic signatures and PDF signing with zero monthly limits.' },
    { name: 'Free Email Signature Templates', path: '/email-signature-templates', desc: 'Ready-to-use HTML email signature layouts for Gmail, Outlook, and Apple Mail.' },
    { name: 'Signature Generator for My Name', path: '/signature-for-my-name', desc: 'Generate customized cursive marks, initial monograms, and executive penmanship.' },
    { name: 'Legal Electronic Signature Generator', path: '/legal-signature-generator', desc: 'Legally binding e-signatures compliant with ESIGN Act and eIDAS mandates.' },
    { name: 'Popular Names Signature Library', path: '/popular-name-signatures', desc: 'Browse pre-rendered cursive and calligraphy signatures for top popular names.' },
    { name: 'Sign PDF on iPhone & Android', path: '/sign-pdf-iphone-mobile', desc: 'How to sign PDF documents on mobile Safari & Chrome with touch finger or Apple Pencil.' },
    { name: 'Generador de Firmas Manuscritas (Español)', path: '/generador-de-firmas', desc: 'Crea tu firma digital o manuscrita gratis en español para documentos PDF.' },
    { name: 'Photography Signature Watermark Generator', path: '/photography-signature-generator', desc: 'Design cursive signature watermarks for Lightroom, Photoshop, and photo logos.' },
    { name: 'Calligraphy Signature Generator', path: '/calligraphy-signature-generator', desc: 'Create refined calligraphic script signatures and wedding watermarks.' },
    { name: 'Initial & Monogram Signature Generator', path: '/initial-signature-generator', desc: 'Design 2-letter monogram initial marks for multi-page contract margins.' },
    { name: 'Signature Font Gallery', path: '/fonts', desc: 'Browse and test 30+ Google cursive and calligraphy signature web fonts.' }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <SEO
        title="Site Index & HTML Sitemap | SignCraft"
        description="Comprehensive site map for SignCraft. Access all free handwritten signature generators, cursive style pages, email tools, PDF signers, and penmanship guides."
        canonicalUrl="https://handwrittensignaturegenerator.org/sitemap"
        schema={schema}
      />

      <div className="max-w-6xl mx-auto px-6">
        <Breadcrumbs items={[{ label: 'HTML Sitemap' }]} />

        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold mb-3">
            <Compass size={14} /> Full Index
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-3">
            SignCraft HTML Sitemap
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base">
            Explore all free tools, font categories, cursive generators, and signature guides available on our platform.
          </p>
        </div>

        <div className="space-y-10">
          {/* Main Pages & Tools */}
          <section className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <PenTool size={20} className="text-blue-600 dark:text-blue-400" /> Primary Signature Tools
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link to="/" className="p-4 bg-slate-50 dark:bg-slate-950 hover:bg-blue-50 dark:hover:bg-blue-950/60 rounded-xl border border-gray-100 dark:border-slate-800 transition-colors">
                <div className="font-bold text-slate-900 dark:text-white mb-1">Handwritten Signature Generator (Home)</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Our core online signature generator featuring type-to-sign and draw modes.</div>
              </Link>
              {tools.map((tool) => (
                <Link key={tool.path} to={tool.path} className="p-4 bg-slate-50 dark:bg-slate-950 hover:bg-blue-50 dark:hover:bg-blue-950/60 rounded-xl border border-gray-100 dark:border-slate-800 transition-colors">
                  <div className="font-bold text-slate-900 dark:text-white mb-1">{tool.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{tool.desc}</div>
                </Link>
              ))}
            </div>
          </section>

          {/* Signature Style Landing Pages */}
          <section className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <Layers size={20} className="text-emerald-600 dark:text-emerald-400" /> Signature Style Collections
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {stylePages.map((page) => (
                <Link key={page.path} to={page.path} className="p-4 bg-slate-50 dark:bg-slate-950 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 rounded-xl border border-gray-100 dark:border-slate-800 transition-colors">
                  <div className="font-bold text-slate-900 dark:text-white mb-1 text-sm">{page.title}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{page.description}</div>
                </Link>
              ))}
            </div>
          </section>

          {/* Educational Articles & Guides */}
          <section className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <BookOpen size={20} className="text-amber-600 dark:text-amber-400" /> Knowledge Base & Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {blogMetadata.map((post) => (
                <Link key={post.slug} to={`/blog/${post.slug}`} className="p-4 bg-slate-50 dark:bg-slate-950 hover:bg-amber-50 dark:hover:bg-amber-950/60 rounded-xl border border-gray-100 dark:border-slate-800 transition-colors">
                  <div className="font-bold text-slate-900 dark:text-white mb-1 text-sm">{post.title}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{post.excerpt}</div>
                </Link>
              ))}
            </div>
          </section>

          {/* Legal & Information */}
          <section className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <ShieldCheck size={20} className="text-purple-600 dark:text-purple-400" /> Platform & Governance
            </h2>
            <div className="flex flex-wrap gap-4 text-sm font-semibold">
              <Link to="/about" className="px-4 py-2 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-800 dark:text-slate-200">About SignCraft</Link>
              <Link to="/contact" className="px-4 py-2 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-800 dark:text-slate-200">Contact Us</Link>
              <Link to="/privacy" className="px-4 py-2 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-800 dark:text-slate-200">Privacy Policy</Link>
              <Link to="/terms" className="px-4 py-2 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-800 dark:text-slate-200">Terms of Service</Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default HtmlSitemapPage;
