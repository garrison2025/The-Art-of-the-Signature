import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Download, Sparkles, Search, Check, PenTool, Heart, Sliders, Italic, MoveHorizontal, Bold, RefreshCw, Copy } from 'lucide-react';
import { FONT_OPTIONS, SIGNATURE_COLORS } from '../../constants';
import { generateSignatureImage, downloadDataUrl } from '../../utils/canvasUtils';
import { TypeSignatureConfig } from '../../types';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import FAQ from '../FAQ';

const FontGallery: React.FC = () => {
  const [inputText, setInputText] = useState('Jonathan Sterling');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [selectedColor, setSelectedColor] = useState('#1e293b');
  
  // Customization controls
  const [slant, setSlant] = useState(0); // -20 to 20
  const [spacing, setSpacing] = useState(0); // -2 to 10
  const [weight, setWeight] = useState(400); // 400 or 700
  const [favorites, setFavorites] = useState<string[]>([]);
  
  const [copiedFont, setCopiedFont] = useState<string | null>(null);
  const [downloadedFont, setDownloadedFont] = useState<string | null>(null);
  const navigate = useNavigate();

  const categories = ['All', 'Favorites', 'Handwriting', 'Elegant', 'CEO Scribble', 'Casual'];

  // Filtering
  const filteredFonts = FONT_OPTIONS.filter((f) => {
    // Tag Filter
    if (selectedTag === 'Favorites') {
      if (!favorites.includes(f.name)) return false;
    } else if (selectedTag !== 'All' && f.styleTag !== selectedTag) {
      return false;
    }

    // Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchName = f.name.toLowerCase().includes(q);
      const matchTag = f.styleTag.toLowerCase().includes(q);
      const matchCat = f.category.toLowerCase().includes(q);
      if (!matchName && !matchTag && !matchCat) return false;
    }

    return true;
  });

  const toggleFavorite = (fontName: string) => {
    setFavorites(prev => 
      prev.includes(fontName) ? prev.filter(n => n !== fontName) : [...prev, fontName]
    );
  };

  const handleUseFont = (fontName: string) => {
    navigate(`/?font=${encodeURIComponent(fontName)}&text=${encodeURIComponent(inputText)}`);
  };

  const handleCopyFontName = (fontName: string) => {
    navigator.clipboard.writeText(fontName);
    setCopiedFont(fontName);
    setTimeout(() => setCopiedFont(null), 2000);
  };

  const handleDirectDownload = (fontOption: typeof FONT_OPTIONS[0]) => {
    const config: TypeSignatureConfig = {
      text: inputText.trim() || 'Your Signature',
      color: selectedColor,
      slant,
      spacing,
      weight,
      trim: true,
      texture: false,
      backgroundColor: 'transparent'
    };

    const dataUrl = generateSignatureImage(fontOption, config);
    const fileName = `signature-${fontOption.name.replace(/\s+/g, '-').toLowerCase()}.png`;
    downloadDataUrl(dataUrl, fileName);

    setDownloadedFont(fontOption.name);
    setTimeout(() => setDownloadedFont(null), 2500);
  };

  const resetControls = () => {
    setSlant(0);
    setSpacing(0);
    setWeight(400);
    setSelectedColor('#1e293b');
    setSearchQuery('');
    setSelectedTag('All');
  };

  const faqs = [
    {
      question: "Are all the signature fonts in this gallery free for commercial use?",
      answer: "Yes! All fonts featured in our gallery are open-source Google Fonts (OFL license), meaning you can safely use them for personal signatures, commercial documents, company logos, and email footers without licensing worries."
    },
    {
      question: "How do I download a signature with a transparent background?",
      answer: "Type your name in the input box, select your favorite cursive font, and click the 'Download PNG' button on any font card. The resulting image will be exported instantly as a high-resolution transparent PNG."
    },
    {
      question: "Can I adjust the slant, line weight, or letter spacing of these fonts?",
      answer: "Yes! Use the customization controls in the toolbar above to tilt the font slant, adjust letter spacing, or switch between normal and bold font weights across all 40+ signature fonts simultaneously."
    },
    {
      question: "How do I install these fonts in Microsoft Word or Adobe Photoshop?",
      answer: "Click the 'Copy' button on any font card to copy the exact font family name (e.g., 'Great Vibes' or 'Caveat'). You can search and download the font file directly from Google Fonts (fonts.google.com) to install on Windows or macOS."
    }
  ];

  // Schema for Font Collection
  const fontGallerySchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "name": "Free Signature Font Generator & Preview Gallery",
        "description": "Preview your name in 40+ professional cursive, handwritten, and calligraphy signature fonts for free. Download transparent PNG signatures.",
        "url": "https://handwrittensignaturegenerator.org/fonts"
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
            "name": "Signature Fonts Gallery",
            "item": "https://handwrittensignaturegenerator.org/fonts"
          }
        ]
      }
    ]
  };

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <SEO 
        title="Signature Font Generator - Preview 40+ Cursive & Handwritten Fonts"
        description="Type your name and preview 40+ signature fonts side-by-side. Free online signature font maker with instant transparent PNG download, slant controls, and style filters."
        canonicalUrl="https://handwrittensignaturegenerator.org/fonts"
        schema={fontGallerySchema}
      />

      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumbs items={[{ label: 'Signature Fonts' }]} />

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-4">
            <Sparkles size={14} /> 40+ Cursive & Script Fonts Library
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Signature Font Generator & Gallery
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
            Type your name below to preview over 40 handwritten, cursive, and calligraphy fonts in real time. Adjust slant and colors, or download transparent PNGs directly.
          </p>
        </div>

        {/* Sticky Control Toolbar */}
        <div className="sticky top-20 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-5 md:p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xl mb-10 transition-all">
          
          {/* Top Inputs Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Live Name Input */}
            <div className="md:col-span-6 relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <PenTool size={18} />
              </div>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type your name here..."
                maxLength={45}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-base"
              />
            </div>

            {/* Font Search Filter Input */}
            <div className="md:col-span-3 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search size={16} />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search font name..."
                className="w-full pl-9 pr-3 py-3 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Ink Color Selector */}
            <div className="md:col-span-3 flex items-center justify-end gap-1.5 overflow-x-auto py-1">
              {SIGNATURE_COLORS.map((c) => (
                <button
                  key={c.hex}
                  onClick={() => setSelectedColor(c.hex)}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                  className={`w-7 h-7 rounded-full transition-transform flex items-center justify-center ${
                    selectedColor === c.hex ? 'scale-110 ring-2 ring-offset-2 ring-blue-500 dark:ring-offset-slate-900' : 'hover:scale-105 opacity-90'
                  }`}
                >
                  {selectedColor === c.hex && <Check size={12} className="text-white drop-shadow" />}
                </button>
              ))}
            </div>
          </div>

          {/* Sliders & Style Adjustments Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 mt-4 border-t border-gray-100 dark:border-slate-800">
            
            {/* Slant Slider */}
            <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800/60 px-3.5 py-2 rounded-xl border border-gray-100 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1 min-w-[65px]">
                <Italic size={14} /> Slant
              </span>
              <input
                type="range"
                min="-20"
                max="20"
                value={slant}
                onChange={(e) => setSlant(Number(e.target.value))}
                className="w-full accent-blue-600 h-1.5 bg-gray-200 dark:bg-slate-700 rounded-lg cursor-pointer"
              />
              <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 min-w-[28px] text-right">
                {slant}°
              </span>
            </div>

            {/* Letter Spacing Slider */}
            <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800/60 px-3.5 py-2 rounded-xl border border-gray-100 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1 min-w-[70px]">
                <MoveHorizontal size={14} /> Spacing
              </span>
              <input
                type="range"
                min="-2"
                max="10"
                value={spacing}
                onChange={(e) => setSpacing(Number(e.target.value))}
                className="w-full accent-blue-600 h-1.5 bg-gray-200 dark:bg-slate-700 rounded-lg cursor-pointer"
              />
              <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 min-w-[28px] text-right">
                {spacing}px
              </span>
            </div>

            {/* Font Weight & Reset Group */}
            <div className="flex items-center justify-between gap-2 bg-slate-50 dark:bg-slate-800/60 px-3.5 py-1.5 rounded-xl border border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <Bold size={14} /> Weight:
                </span>
                <button
                  onClick={() => setWeight(weight === 700 ? 400 : 700)}
                  className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors ${
                    weight === 700
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {weight === 700 ? 'Bold (700)' : 'Normal (400)'}
                </button>
              </div>

              <button
                onClick={resetControls}
                title="Reset Slant & Spacing"
                className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center gap-1 transition-colors"
              >
                <RefreshCw size={12} /> Reset
              </button>
            </div>
          </div>

          {/* Style Filter Tabs & Font Counter */}
          <div className="flex flex-wrap items-center justify-between gap-2 mt-4 pt-4 border-t border-gray-100 dark:border-slate-800">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-1">Style:</span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedTag(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1 ${
                    selectedTag === cat
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat === 'Favorites' && <Heart size={12} className={favorites.length > 0 ? "fill-rose-500 text-rose-500" : ""} />}
                  {cat === 'All' ? 'All Styles' : cat}
                  {cat === 'Favorites' && favorites.length > 0 && ` (${favorites.length})`}
                </button>
              ))}
            </div>

            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Showing <span className="text-blue-600 dark:text-blue-400 font-bold">{filteredFonts.length}</span> fonts
            </div>
          </div>
        </div>

        {/* Font Grid Display */}
        {filteredFonts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {filteredFonts.map((fontOption) => {
              const isFav = favorites.includes(fontOption.name);

              return (
                <div 
                  key={fontOption.name}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group relative"
                >
                  <div>
                    {/* Header Row */}
                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-100 dark:border-slate-800">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleFavorite(fontOption.name)}
                          title={isFav ? "Remove from Favorites" : "Add to Favorites"}
                          className="text-slate-300 hover:text-rose-500 transition-colors"
                        >
                          <Heart size={16} className={isFav ? "fill-rose-500 text-rose-500" : ""} />
                        </button>
                        <span className="font-sans text-xs font-bold text-slate-700 dark:text-slate-300">
                          {fontOption.name}
                        </span>
                      </div>

                      <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                        {fontOption.styleTag}
                      </span>
                    </div>

                    {/* Render Signature Text Box */}
                    <div className="py-8 px-2 flex items-center justify-center min-h-[130px] bg-slate-50/70 dark:bg-slate-950/70 rounded-xl mb-4 overflow-hidden relative">
                      <span 
                        style={{ 
                          fontFamily: fontOption.fontFamily,
                          color: selectedColor,
                          fontSize: `${2.2 * (fontOption.fontSizeAdjust || 1)}rem`,
                          transform: `skewX(${slant * -1}deg)`,
                          letterSpacing: `${spacing}px`,
                          fontWeight: weight
                        }}
                        className="select-none text-center whitespace-nowrap transition-all block"
                      >
                        {inputText.trim() || 'Your Signature'}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() => handleDirectDownload(fontOption)}
                      className="flex-1 py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      {downloadedFont === fontOption.name ? (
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
                      onClick={() => handleUseFont(fontOption.name)}
                      title="Open in Full Generator Studio"
                      className="py-2.5 px-3 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1"
                    >
                      <Sparkles size={14} /> Customize
                    </button>

                    <button
                      onClick={() => handleCopyFontName(fontOption.name)}
                      title="Copy Font Family Name"
                      className="p-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl transition-colors text-xs font-semibold"
                    >
                      {copiedFont === fontOption.name ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 mb-16">
            <p className="text-slate-500 dark:text-slate-400 font-medium mb-4">
              {selectedTag === 'Favorites'
                ? "You haven't added any fonts to your favorites list yet. Click the heart icon on any font to bookmark it."
                : `No signature fonts match "${searchQuery}".`}
            </p>
            <button
              onClick={resetControls}
              className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl text-xs"
            >
              Show All Signature Fonts
            </button>
          </div>
        )}

        {/* Informational Content Section */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-8 md:p-12 mb-16 shadow-sm">
          <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-4">
            How to Choose the Best Signature Font for Your Personal Brand
          </h2>
          <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 text-sm leading-relaxed space-y-4">
            <p>
              Your signature is a reflection of your professional identity. Whether you need a <strong>Cursive Signature</strong> for business agreements, an <strong>Executive CEO Scribble</strong> for quick document approvals, or a <strong>Calligraphy Mark</strong> for photography watermarks and wedding invitations, picking the right font style establishes instant credibility.
            </p>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white pt-2">Signature Font Categories Explained:</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>CEO Scribble:</strong> Fast, sweeping, and abstract strokes (like <em>Dr Sugiyama</em> or <em>WindSong</em>) that convey authority and velocity.</li>
              <li><strong>Handwriting:</strong> Natural, pen-on-paper look (like <em>Cedarville Cursive</em> or <em>Bad Script</em>) that feels authentic and personal.</li>
              <li><strong>Calligraphy & Elegant:</strong> High-end looped scripts (like <em>Great Vibes</em> or <em>Pinyon Script</em>) perfect for formal certificates and luxury branding.</li>
              <li><strong>Casual:</strong> Relaxed, legible modern cursive scripts (like <em>Caveat</em> or <em>Dancing Script</em>) ideal for everyday email footers.</li>
            </ul>
          </div>
        </div>

        {/* Frequently Asked Questions */}
        <FAQ items={faqs} />
      </div>
    </div>
  );
};

export default FontGallery;
