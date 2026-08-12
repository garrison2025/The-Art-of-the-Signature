import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Download, Sparkles, Check, PenTool, Copy, Stamp, ShieldCheck, UserCheck } from 'lucide-react';
import { FONT_OPTIONS, SIGNATURE_COLORS } from '../../constants';
import { generateSignatureImage, downloadDataUrl } from '../../utils/canvasUtils';
import { TypeSignatureConfig } from '../../types';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import FAQ from '../FAQ';

const InitialSignaturePage: React.FC = () => {
  const [initials, setInitials] = useState('JS');
  const [fullName, setFullName] = useState('Jonathan Sterling');
  const [selectedColor, setSelectedColor] = useState('#1e293b');
  const [layoutMode, setLayoutMode] = useState<'initials-only' | 'monogram-stamp' | 'initial-slash'>('initials-only');
  const [downloadedFont, setDownloadedFont] = useState<string | null>(null);
  const navigate = useNavigate();

  // Top executive & initial-focused fonts
  const initialFonts = FONT_OPTIONS.filter(f => 
    ['Dr Sugiyama', 'WindSong', 'Monsieur La Doulaise', 'Herr Von Muellerhoff', 'Great Vibes', 'Caveat', 'Dancing Script', 'Alex Brush'].includes(f.name)
  );

  const getDisplayText = () => {
    if (layoutMode === 'initials-only') return initials.toUpperCase();
    if (layoutMode === 'initial-slash') return `${initials.toUpperCase()} / ${fullName}`;
    return `${initials.toUpperCase()} - ${fullName}`;
  };

  const handleDownload = (fontOption: typeof FONT_OPTIONS[0]) => {
    const textToDraw = getDisplayText();
    const config: TypeSignatureConfig = {
      text: textToDraw,
      color: selectedColor,
      slant: 0,
      spacing: 1,
      weight: 400,
      trim: true,
      texture: false,
      backgroundColor: 'transparent'
    };

    const dataUrl = generateSignatureImage(fontOption, config);
    const fileName = `initial-signature-${initials.toLowerCase()}.png`;
    downloadDataUrl(dataUrl, fileName);

    setDownloadedFont(fontOption.name);
    setTimeout(() => setDownloadedFont(null), 2500);
  };

  const faqs = [
    {
      question: "What is an initial signature used for?",
      answer: "Initial signatures (or 2-letter monogram marks) are condensed signatures commonly used by executives, medical doctors, real estate brokers, and lawyers to quickly sign multi-page contracts, consent forms, and document margins."
    },
    {
      question: "Are initial signatures legally binding on contracts?",
      answer: "Yes! In contract law (under ESIGN and eIDAS acts), initialing contract pages or using an initial signature mark demonstrates legal intent and consent, binding the signatory to the terms of the page."
    },
    {
      question: "How do I download my initial signature as a transparent PNG?",
      answer: "Type your initials (e.g. 'JS' or 'DR') into the input field above, select your favorite cursive font style, and click 'Download PNG'. You will instantly receive a high-resolution transparent image."
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "Free Initial Signature Generator & Monogram Maker",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        }
      },
      {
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
            "name": "Initial Signature Generator",
            "item": "https://handwrittensignaturegenerator.org/initial-signature-generator"
          }
        ]
      }
    ]
  };

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <SEO
        title="Free Initial Signature Generator & Monogram Maker (2-Letter Mark Creator)"
        description="Type your initials to create clean, professional initial signatures and monogram marks. Fast, 100% free transparent PNG export for doctors, realtors, and multi-page contract signing."
        canonicalUrl="https://handwrittensignaturegenerator.org/initial-signature-generator"
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumbs items={[{ label: 'Initial Signature Generator' }]} />

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-4">
            <Stamp size={14} /> Fast Monogram & Margin Signatures
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Free Initial Signature Generator
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
            Design executive 2-letter monogram signatures for fast contract margin approvals, medical charts, and legal agreements.
          </p>
        </div>

        {/* Input Controls */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 md:p-8 shadow-xl mb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Initials Input */}
            <div className="md:col-span-3">
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                Your Initials (2-3 Letters)
              </label>
              <input
                type="text"
                value={initials}
                onChange={(e) => setInitials(e.target.value.toUpperCase())}
                maxLength={4}
                placeholder="e.g. JS"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-bold text-lg text-center tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Full Name Input */}
            <div className="md:col-span-5">
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                Full Name (Optional Subtitle)
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Jonathan Sterling"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Layout Style Switcher */}
            <div className="md:col-span-4">
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                Display Format
              </label>
              <div className="flex rounded-xl border border-gray-200 dark:border-slate-700 overflow-hidden">
                <button
                  onClick={() => setLayoutMode('initials-only')}
                  className={`flex-1 py-2.5 text-xs font-bold transition-colors ${
                    layoutMode === 'initials-only' ? 'bg-blue-600 text-white' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Initials Only
                </button>
                <button
                  onClick={() => setLayoutMode('initial-slash')}
                  className={`flex-1 py-2.5 text-xs font-bold transition-colors ${
                    layoutMode === 'initial-slash' ? 'bg-blue-600 text-white' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Initials / Name
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Font Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {initialFonts.map((font) => (
            <div
              key={font.name}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-100 dark:border-slate-800">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{font.name}</span>
                  <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                    Monogram Style
                  </span>
                </div>

                <div className="py-8 px-2 flex items-center justify-center min-h-[140px] bg-slate-50/70 dark:bg-slate-950/70 rounded-xl mb-4 overflow-hidden">
                  <span
                    style={{
                      fontFamily: font.fontFamily,
                      color: selectedColor,
                      fontSize: layoutMode === 'initials-only' ? '3.5rem' : '1.8rem',
                      fontWeight: 700
                    }}
                    className="select-none text-center whitespace-nowrap block"
                  >
                    {getDisplayText()}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={() => handleDownload(font)}
                  className="flex-1 py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  {downloadedFont === font.name ? (
                    <>
                      <Check size={14} className="text-emerald-300" /> Downloaded!
                    </>
                  ) : (
                    <>
                      <Download size={14} /> Download PNG
                    </>
                  )}
                </button>

                <button
                  onClick={() => navigate(`/?font=${encodeURIComponent(font.name)}&text=${encodeURIComponent(getDisplayText())}`)}
                  className="py-2.5 px-3 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1"
                >
                  <Sparkles size={14} /> Studio
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Information Section */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-8 md:p-12 mb-16 shadow-sm">
          <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-4">
            Why Professionals & Executives Use Initial Signatures
          </h2>
          <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 text-sm leading-relaxed space-y-4">
            <p>
              When executing lengthy commercial leases, multi-page legal contracts, or hospital chart approvals, signing a full cursive name on every single page becomes tedious. An <strong>Initial Signature</strong> provides a fast, legally recognized mark that confirms review and assent across all intermediate document pages.
            </p>
          </div>
        </div>

        {/* FAQs */}
        <FAQ items={faqs} />
      </div>
    </div>
  );
};

export default InitialSignaturePage;
