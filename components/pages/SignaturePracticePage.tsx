import React, { useState } from 'react';
import { Printer, Download, Sparkles, PenTool, Check, RefreshCw } from 'lucide-react';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import FAQ from '../FAQ';
import { FONT_OPTIONS } from '../../constants';

const SignaturePracticePage: React.FC = () => {
  const [name, setName] = useState('Jonathan Sterling');
  const [selectedFont, setSelectedFont] = useState(FONT_OPTIONS[0]);
  const [mode, setMode] = useState<'dotted' | 'light' | 'solid'>('dotted');
  const [rows, setRows] = useState(6);

  const handlePrint = () => {
    window.print();
  };

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "Printable Cursive Signature Practice Sheet Generator",
        "applicationCategory": "EducationalApplication",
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
            "name": "Cursive Signature Practice Sheet",
            "item": "https://handwrittensignaturegenerator.org/signature-practice-sheet"
          }
        ]
      },
      {
        "@type": "HowTo",
        "name": "How to Create a Printable Signature Practice Sheet",
        "step": [
          {
            "@type": "HowToStep",
            "name": "Type Your Name",
            "text": "Enter your full name or signature wording into the practice worksheet generator."
          },
          {
            "@type": "HowToStep",
            "name": "Select a Cursive Font",
            "text": "Choose from over 40 cursive, calligraphy, and executive penmanship font styles."
          },
          {
            "@type": "HowToStep",
            "name": "Print & Practice",
            "text": "Click Print Practice Sheet to generate an A4/Letter tracing page and trace over the guidelines with a real pen."
          }
        ]
      }
    ]
  };

  const faqs = [
    {
      question: "How does tracing help improve my handwritten signature?",
      answer: "Tracing over dotted or light guide lines builds muscle memory in your hand and wrist. Consistent muscle memory allows you to sign documents naturally, rapidly, and uniformly."
    },
    {
      question: "Can I print this practice sheet on standard A4 or Letter paper?",
      answer: "Yes! Our practice sheet generator is formatted with CSS print styles that fit perfectly on standard Letter and A4 printer paper."
    },
    {
      question: "Is this signature worksheet generator free?",
      answer: "100% free! You can generate unlimited practice sheets for your name or students without signing up or paying."
    }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <SEO
        title="Printable Cursive Signature Practice Sheet Generator (Free Tracing Worksheets)"
        description="Generate printable cursive signature practice sheets for your name. Dotted trace lines build muscle memory for professional penmanship. Free A4/Letter PDF print."
        canonicalUrl="https://handwrittensignaturegenerator.org/signature-practice-sheet"
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-6 print:p-0 print:m-0 print:max-w-none">
        <div className="print:hidden">
          <Breadcrumbs items={[{ label: 'Signature Practice Sheet' }]} />

          {/* Hero Header */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-4">
              <Sparkles size={14} /> Printable Tracing Worksheet Generator
            </div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
              Cursive Signature Practice Sheet Generator
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
              Build penmanship muscle memory. Type your name, pick a cursive font, and print a custom dotted tracing sheet to practice your physical signature on paper.
            </p>
          </div>

          {/* Control Bar */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 shadow-xl mb-10 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                  Your Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <PenTool size={16} />
                  </div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={35}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                  Font Style
                </label>
                <select
                  value={selectedFont.name}
                  onChange={(e) => {
                    const found = FONT_OPTIONS.find(f => f.name === e.target.value);
                    if (found) setSelectedFont(found);
                  }}
                  className="w-full py-2.5 px-3 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {FONT_OPTIONS.map(f => (
                    <option key={f.name} value={f.name}>{f.name} ({f.styleTag})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                  Line Style
                </label>
                <div className="grid grid-cols-3 gap-1">
                  <button
                    onClick={() => setMode('dotted')}
                    className={`py-2 px-2 text-xs font-bold rounded-lg border ${
                      mode === 'dotted' ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-transparent'
                    }`}
                  >
                    Dotted
                  </button>
                  <button
                    onClick={() => setMode('light')}
                    className={`py-2 px-2 text-xs font-bold rounded-lg border ${
                      mode === 'light' ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-transparent'
                    }`}
                  >
                    Light Gray
                  </button>
                  <button
                    onClick={() => setMode('solid')}
                    className={`py-2 px-2 text-xs font-bold rounded-lg border ${
                      mode === 'solid' ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-transparent'
                    }`}
                  >
                    Solid Ink
                  </button>
                </div>
              </div>

            </div>

            <button
              onClick={handlePrint}
              className="w-full py-3.5 px-6 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Printer size={18} /> Print Practice Sheet (or Save as PDF)
            </button>
          </div>
        </div>

        {/* Printable Paper Canvas Area */}
        <div className="bg-white text-slate-900 rounded-2xl border border-gray-300 shadow-2xl p-8 md:p-12 max-w-4xl mx-auto print:border-none print:shadow-none print:p-0 print:max-w-none">
          
          <div className="border-b-2 border-slate-900 pb-4 mb-8 flex justify-between items-end">
            <div>
              <h2 className="text-2xl font-serif font-bold tracking-tight">Signature Practice Sheet</h2>
              <p className="text-xs text-slate-500">SignCraft Penmanship & Muscle Memory Worksheet</p>
            </div>
            <div className="text-right text-xs text-slate-400">
              Name: ______________________
            </div>
          </div>

          <div className="space-y-8">
            {Array.from({ length: rows }).map((_, idx) => (
              <div key={idx} className="relative pb-4 border-b border-dashed border-slate-300">
                
                {/* Guidelines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
                  <div className="border-b border-red-400 w-full h-1/2"></div>
                </div>

                <div className="flex items-center justify-around overflow-hidden py-2">
                  <span
                    style={{
                      fontFamily: selectedFont.fontFamily,
                      fontSize: '2.5rem',
                      opacity: mode === 'light' ? 0.25 : mode === 'dotted' ? 0.4 : 0.9,
                      filter: mode === 'dotted' ? 'contrast(200%) grayscale(100%)' : 'none'
                    }}
                    className={`select-none whitespace-nowrap ${
                      mode === 'dotted' ? 'tracking-wider' : ''
                    }`}
                  >
                    {name || 'Your Name'}
                  </span>
                  
                  <span
                    style={{
                      fontFamily: selectedFont.fontFamily,
                      fontSize: '2.5rem',
                      opacity: mode === 'light' ? 0.2 : mode === 'dotted' ? 0.3 : 0.8
                    }}
                    className="select-none whitespace-nowrap hidden sm:inline opacity-30"
                  >
                    {name || 'Your Name'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-4 border-t border-slate-200 text-center text-[10px] text-slate-400">
            Generated via SignCraft Handwritten Signature Generator &bull; https://handwrittensignaturegenerator.org
          </div>

        </div>

        {/* Content & FAQs */}
        <div className="mt-16 print:hidden">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-8 md:p-12 mb-12">
            <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-4">
              3 Steps to Master Your Physical Handwritten Signature
            </h2>
            <ol className="list-decimal pl-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <li><strong>Develop Wrist Motion:</strong> Instead of moving only your fingers, pivot your stroke from your wrist and elbow for smooth cursive flow.</li>
              <li><strong>Trace Daily:</strong> Print out this practice sheet and spend 5 minutes tracing over the guide lines to lock in letter shapes.</li>
              <li><strong>Accelerate Pace:</strong> Once comfortable with the stroke shape, gradually increase your signing speed to give your signature executive energy.</li>
            </ol>
          </div>

          <FAQ items={faqs} />
        </div>

      </div>
    </div>
  );
};

export default SignaturePracticePage;
