import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Search, Layers, ArrowRight, Download, PenTool } from 'lucide-react';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import FAQ from '../FAQ';
import { FONT_OPTIONS } from '../../constants';

const POPULAR_NAMES = [
  'Alexander', 'Amelia', 'Andrew', 'Anna', 'Anthony',
  'Benjamin', 'Charlotte', 'Daniel', 'David', 'Emma',
  'Ethan', 'Grace', 'Hannah', 'Henry', 'Isabella',
  'Jack', 'Jackson', 'James', 'Jessica', 'John',
  'Joseph', 'Joshua', 'Liam', 'Lucas', 'Matthew',
  'Mia', 'Michael', 'Noah', 'Oliver', 'Olivia',
  'Penelope', 'Rachel', 'Robert', 'Samuel', 'Sarah',
  'Sophia', 'Thomas', 'Victoria', 'William', 'Zoe'
];

const PopularNamesSignaturesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFont, setSelectedFont] = useState(FONT_OPTIONS[0]);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "Popular Names Signature Style Library",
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
            "name": "Popular Names Signature Library",
            "item": "https://handwrittensignaturegenerator.org/popular-name-signatures"
          }
        ]
      }
    ]
  };

  const filteredNames = POPULAR_NAMES.filter(name =>
    name.toLowerCase().includes(searchTerm.toLowerCase().trim())
  );

  const faqs = [
    {
      question: "Can I find a handwritten signature style for my specific name?",
      answer: "Yes! Use our search bar above to type your name or browse top popular names. You can preview full cursive, calligraphy, and executive initial marks for any name instantly."
    },
    {
      question: "Are these name signatures free to download as transparent PNGs?",
      answer: "100% free! Select any name, adjust the font style or ink color, and click download to receive a high-resolution transparent PNG with no watermarks."
    },
    {
      question: "What if my name is not listed in the popular list?",
      answer: "Simply use our main Handwritten Signature Generator or 'Signature for My Name' tool to type any custom name, word, or initial sequence."
    }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <SEO
        title="Popular Names Signature Library (Free Cursive & Calligraphy Styles for A-Z Names)"
        description="Browse pre-rendered cursive and calligraphy signatures for top popular names (John, Sarah, David, Emma, Alexander, etc.). Preview and download transparent PNGs free."
        canonicalUrl="https://handwrittensignaturegenerator.org/popular-name-signatures"
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumbs items={[{ label: 'Popular Names Signature Library' }]} />

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-4">
            <Sparkles size={14} /> Top 40+ Popular Name Cursive Gallery
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Popular Names Signature Design Library
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
            Find ideas for your name. Preview how your first name looks in executive cursive, calligraphy loops, and handwritten penmanship.
          </p>
        </div>

        {/* Search Bar & Font Switcher */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 shadow-xl mb-12 max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-4">
          <div className="relative w-full flex-1">
            <Search className="absolute left-3.5 top-3 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search your name (e.g. David, Sarah, Alex)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="w-full md:w-auto">
            <select
              value={selectedFont.name}
              onChange={(e) => {
                const found = FONT_OPTIONS.find(f => f.name === e.target.value);
                if (found) setSelectedFont(found);
              }}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-900 dark:text-white"
            >
              {FONT_OPTIONS.map(f => (
                <option key={f.name} value={f.name}>{f.name} ({f.category})</option>
              ))}
            </select>
          </div>
        </div>

        {/* Name Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredNames.length > 0 ? (
            filteredNames.map((name) => (
              <div
                key={name}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-slate-900 dark:text-white text-base">{name}</span>
                    <span className="text-[10px] uppercase font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded-full">
                      {selectedFont.category}
                    </span>
                  </div>

                  {/* Rendered Canvas Box */}
                  <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-gray-100 dark:border-slate-800 min-h-[100px] flex items-center justify-center mb-4">
                    <span
                      style={{ fontFamily: selectedFont.fontFamily, fontSize: '2.5rem' }}
                      className="text-slate-900 dark:text-white select-none whitespace-nowrap"
                    >
                      {name}
                    </span>
                  </div>
                </div>

                <Link
                  to={`/signature-for-my-name?name=${encodeURIComponent(name)}`}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  Customize Signature for {name} <ArrowRight size={14} />
                </Link>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800">
              <p className="text-slate-500 mb-4">No pre-set name found matching "{searchTerm}".</p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-xl text-sm"
              >
                Create Custom Signature for "{searchTerm}"
              </Link>
            </div>
          )}
        </div>

        {/* FAQs */}
        <FAQ items={faqs} />
      </div>
    </div>
  );
};

export default PopularNamesSignaturesPage;
