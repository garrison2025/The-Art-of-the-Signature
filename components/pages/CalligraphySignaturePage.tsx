import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Download, Sparkles, Check, PenTool, Copy, RefreshCw, Feather, ShieldCheck, HelpCircle } from 'lucide-react';
import { FONT_OPTIONS, SIGNATURE_COLORS } from '../../constants';
import { generateSignatureImage, downloadDataUrl } from '../../utils/canvasUtils';
import { TypeSignatureConfig } from '../../types';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import FAQ from '../FAQ';

// Filter for top Calligraphy & Elegant Fonts
const CALLIGRAPHY_FONTS = FONT_OPTIONS.filter(f => 
  f.styleTag === 'Elegant' || 
  ['Great Vibes', 'Pinyon Script', 'Alex Brush', 'Herr Von Muellerhoff', 'Italianno', 'Parisienne', 'Tangerine', 'Monsieur La Doulaise', 'Sacramento'].includes(f.name)
);

const CalligraphySignaturePage: React.FC = () => {
  const [inputText, setInputText] = useState('Alexander Vance');
  const [selectedColor, setSelectedColor] = useState('#1e293b');
  const [slant, setSlant] = useState(0);
  const [spacing, setSpacing] = useState(0);
  const [copiedFont, setCopiedFont] = useState<string | null>(null);
  const [downloadedFont, setDownloadedFont] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleDownload = (fontOption: typeof FONT_OPTIONS[0]) => {
    const config: TypeSignatureConfig = {
      text: inputText.trim() || 'Calligraphy Signature',
      color: selectedColor,
      slant,
      spacing,
      weight: 400,
      trim: true,
      texture: false,
      backgroundColor: 'transparent'
    };

    const dataUrl = generateSignatureImage(fontOption, config);
    const fileName = `calligraphy-signature-${fontOption.name.replace(/\s+/g, '-').toLowerCase()}.png`;
    downloadDataUrl(dataUrl, fileName);

    setDownloadedFont(fontOption.name);
    setTimeout(() => setDownloadedFont(null), 2500);
  };

  const handleCopyFont = (fontName: string) => {
    navigator.clipboard.writeText(fontName);
    setCopiedFont(fontName);
    setTimeout(() => setCopiedFont(null), 2000);
  };

  const faqs = [
    {
      question: "What makes a calligraphy signature unique compared to standard cursive?",
      answer: "Calligraphy signatures feature dramatic stroke contrast, sweeping flourishes, looping ascenders/descenders, and formal elegance derived from classic fountain pen calligraphy techniques."
    },
    {
      question: "Can I use a calligraphy signature for photography watermarks or wedding stationery?",
      answer: "Yes! High-resolution transparent PNG exports generated here are ideal for Lightroom photography watermarks, wedding invitations, luxury brand logos, and digital letterheads."
    },
    {
      question: "Are these calligraphy fonts free for commercial projects?",
      answer: "All calligraphy font styles hosted on our platform are open-source Google Fonts (OFL licensed), allowing unrestricted commercial and personal use."
    },
    {
      question: "How do I download my calligraphy signature with a transparent background?",
      answer: "Simply type your name into the generator input box, choose your preferred calligraphy script, and click the 'Download PNG' button. The output file has a 100% transparent background."
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "Free Calligraphy Signature Generator",
        "applicationCategory": "DesignApplication",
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
            "name": "Calligraphy Signature Generator",
            "item": "https://handwrittensignaturegenerator.org/calligraphy-signature-generator"
          }
        ]
      }
    ]
  };

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <SEO
        title="Free Calligraphy Signature Generator (Online Script & Flourish Creator)"
        description="Type your name to generate elegant calligraphy signatures online. Preview 15+ classical calligraphic script styles, customize ink colors, and download transparent PNG watermarks for free."
        canonicalUrl="https://handwrittensignaturegenerator.org/calligraphy-signature-generator"
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumbs items={[{ label: 'Calligraphy Signature Generator' }]} />

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800/60 text-purple-700 dark:text-purple-300 text-xs font-semibold mb-4">
            <Feather size={14} /> Free Calligraphic Script & Watermark Studio
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Free Calligraphy Signature Generator
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
            Create refined, sweeping calligraphy signatures with intricate loops and flourishes. Perfect for wedding stationery, photography logos, and executive branding.
          </p>
        </div>

        {/* Interactive Calligraphy Studio Toolbar */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 shadow-xl mb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Name Input */}
            <div className="md:col-span-8 relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <PenTool size={18} />
              </div>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Enter full name or initials..."
                maxLength={45}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-semibold text-base focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Ink Color Selector */}
            <div className="md:col-span-4 flex items-center justify-end gap-2 overflow-x-auto">
              {SIGNATURE_COLORS.map((c) => (
                <button
                  key={c.hex}
                  onClick={() => setSelectedColor(c.hex)}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                  className={`w-7 h-7 rounded-full transition-transform flex items-center justify-center ${
                    selectedColor === c.hex ? 'scale-110 ring-2 ring-offset-2 ring-purple-500 dark:ring-offset-slate-900' : 'hover:scale-105 opacity-90'
                  }`}
                >
                  {selectedColor === c.hex && <Check size={12} className="text-white drop-shadow" />}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Calligraphy Font Grid Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {CALLIGRAPHY_FONTS.map((font) => (
            <div
              key={font.name}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-100 dark:border-slate-800">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{font.name}</span>
                  <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
                    Calligraphy
                  </span>
                </div>

                <div className="py-8 px-2 flex items-center justify-center min-h-[140px] bg-slate-50/70 dark:bg-slate-950/70 rounded-xl mb-4 overflow-hidden">
                  <span
                    style={{
                      fontFamily: font.fontFamily,
                      color: selectedColor,
                      fontSize: `${2.3 * (font.fontSizeAdjust || 1)}rem`,
                      transform: `skewX(${slant * -1}deg)`,
                      letterSpacing: `${spacing}px`
                    }}
                    className="select-none text-center whitespace-nowrap block"
                  >
                    {inputText.trim() || 'Calligraphy Signature'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={() => handleDownload(font)}
                  className="flex-1 py-2.5 px-3 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm"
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
                  onClick={() => navigate(`/?font=${encodeURIComponent(font.name)}&text=${encodeURIComponent(inputText)}`)}
                  className="py-2.5 px-3 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1"
                >
                  <Sparkles size={14} /> Customize
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Content Section */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-8 md:p-12 mb-16 shadow-sm">
          <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-4">
            Mastering the Art of Calligraphy Signatures for Personal & Business Branding
          </h2>
          <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 text-sm leading-relaxed space-y-4">
            <p>
              Traditional calligraphy relies on dip pens, flexible nibs, and controlled pressure to create contrasting thick downstrokes and hair-thin upstrokes. Our <strong>Calligraphy Signature Generator</strong> digitizes this centuries-old art form into instant, high-resolution vector assets.
            </p>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white pt-2">Popular Use Cases for Calligraphy Watermarks:</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Photography Watermarks:</strong> Overlay delicate white calligraphy marks across portrait photography or art prints in Adobe Lightroom and Photoshop.</li>
              <li><strong>Wedding & Event Stationery:</strong> Create bespoke bride and groom monograms for RSVP cards, menus, and wax seal stamps.</li>
              <li><strong>Luxury Executive Branding:</strong> Add an undeniable touch of class to digital letterheads, CEO newsletters, and formal certificates.</li>
            </ul>
          </div>
        </div>

        {/* FAQs */}
        <FAQ items={faqs} />
      </div>
    </div>
  );
};

export default CalligraphySignaturePage;
