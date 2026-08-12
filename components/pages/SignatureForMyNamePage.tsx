import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Download, PenTool, Check, Copy, ArrowRight, RefreshCw, Layers } from 'lucide-react';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import FAQ from '../FAQ';
import { FONT_OPTIONS } from '../../constants';

const SignatureForMyNamePage: React.FC = () => {
  const [firstName, setFirstName] = useState('Alexander');
  const [lastName, setLastName] = useState('Hamilton');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const fullName = `${firstName} ${lastName}`.trim();

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "Personalized Signature Generator for My Name",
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
            "name": "Signature for My Name Generator",
            "item": "https://handwrittensignaturegenerator.org/signature-for-my-name"
          }
        ]
      },
      {
        "@type": "HowTo",
        "name": "How to Create a Unique Signature for Your Name",
        "step": [
          {
            "@type": "HowToStep",
            "name": "Type First & Last Name",
            "text": "Enter your first name and last name into the generator fields."
          },
          {
            "@type": "HowToStep",
            "name": "Compare Cursive & Monogram Styles",
            "text": "Preview full name cursive, executive initial scribbles, and flourish underlines side by side."
          },
          {
            "@type": "HowToStep",
            "name": "Download Transparent PNG / SVG",
            "text": "Click to export your high-resolution signature for documents, Gmail, and contracts."
          }
        ]
      }
    ]
  };

  const nameVariants = [
    { title: 'Full Name Executive Cursive', text: fullName, font: FONT_OPTIONS[0], desc: 'Classic executive cursive stroke with balanced slant.' },
    { title: 'First Name + Last Initial', text: `${firstName} ${lastName.charAt(0)}.`, font: FONT_OPTIONS[1], desc: 'Fast, casual signature ideal for email footers.' },
    { title: 'Initial Monogram Mark', text: `${firstName.charAt(0)}.${lastName.charAt(0)}.`, font: FONT_OPTIONS[2], desc: 'Compact monogram for document margins and watermarks.' },
    { title: 'Calligraphy Flourish', text: fullName, font: FONT_OPTIONS[4], desc: 'Ornate, high-contrast calligraphy loops for legal documents.' },
    { title: 'Authoritative CEO Scribble', text: `${firstName.charAt(0)}~~~~ ${lastName.charAt(0)}~~~`, font: FONT_OPTIONS[8] || FONT_OPTIONS[0], desc: 'Rapid, abstract executive mark for high-volume signing.' }
  ];

  const faqs = [
    {
      question: "How do I choose the best signature style for my name?",
      answer: "Consider your daily signing volume and profession. Lawyers and executives often prefer fast, abstract initial scribbles, while creative professionals and photographers favor full-name calligraphy or distinct cursive flourishes."
    },
    {
      question: "Can I use the generated name signature on legal documents?",
      answer: "Yes. Under the ESIGN Act and eIDAS regulations, any electronic mark representing your name that indicates your intent to acknowledge or sign a document is legally valid."
    },
    {
      question: "Is this signature for my name generator free?",
      answer: "100% free with no hidden fees, watermarks, or account registrations required."
    }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <SEO
        title="Signature Generator for My Name (Free Custom Cursive & Monogram Creator)"
        description="Type your first and last name to generate 40+ personalized signature styles. Preview full name cursive, executive initial scribbles, and calligraphy loops free."
        canonicalUrl="https://handwrittensignaturegenerator.org/signature-for-my-name"
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumbs items={[{ label: 'Signature for My Name' }]} />

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-4">
            <Sparkles size={14} /> Name-Focused Cursive & Monogram Studio
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Personalized Signature Generator for My Name
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
            Type your first and last name below to instantly generate customized cursive marks, initial monograms, and executive penmanship styles for your personal signature.
          </p>
        </div>

        {/* Name Inputs */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 shadow-xl mb-12 max-w-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">First Name</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                maxLength={25}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Last Name</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                maxLength={25}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Live Name Signature Gallery */}
        <div className="space-y-6 mb-16 max-w-4xl mx-auto">
          <h2 className="text-xl font-serif font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers size={20} className="text-blue-600 dark:text-blue-400" /> Signature Variations for <span className="text-blue-600 dark:text-blue-400">{fullName || 'Your Name'}</span>
          </h2>

          {nameVariants.map((variant, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 hover:border-blue-300 dark:hover:border-blue-700 transition-all"
            >
              <div className="flex-1">
                <div className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-1">
                  {variant.title}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-3">{variant.desc}</div>
                
                {/* Signature Preview Box */}
                <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-gray-100 dark:border-slate-800 flex items-center justify-center min-h-[90px]">
                  <span
                    style={{ fontFamily: variant.font.fontFamily, fontSize: '2.5rem' }}
                    className="text-slate-900 dark:text-white select-none whitespace-nowrap"
                  >
                    {variant.text}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                <Link
                  to="/"
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold rounded-xl transition-all text-center flex items-center justify-center gap-1.5"
                >
                  Customize Font & Slant <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* FAQs */}
        <FAQ items={faqs} />
      </div>
    </div>
  );
};

export default SignatureForMyNamePage;
