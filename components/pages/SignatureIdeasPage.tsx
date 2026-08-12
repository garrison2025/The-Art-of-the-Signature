import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, PenTool, Check, ArrowRight, Lightbulb, Search } from 'lucide-react';
import { FONT_OPTIONS } from '../../constants';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import FAQ from '../FAQ';

const SignatureIdeasPage: React.FC = () => {
  const [nameInput, setNameInput] = useState('Alexander');
  const [selectedLetter, setSelectedLetter] = useState('All');
  const navigate = useNavigate();

  const alphabet = ['All', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

  const handleUseIdea = (fontName: string) => {
    navigate(`/?font=${encodeURIComponent(fontName)}&text=${encodeURIComponent(nameInput)}`);
  };

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "name": "100+ Signature Ideas for My Name - Style Gallery & Generator",
        "description": "Explore 100+ signature design ideas for your name. Preview cursive, calligraphy, minimalist, and executive CEO signature styles.",
        "url": "https://handwrittensignaturegenerator.org/signature-ideas"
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
            "name": "Signature Ideas for My Name",
            "item": "https://handwrittensignaturegenerator.org/signature-ideas"
          }
        ]
      }
    ]
  };

  const faqs = [
    {
      question: "How can I make my signature look cool and professional?",
      answer: "Start with an exaggerated first letter (capital letter), keep the middle letters concise or slightly simplified, and finish with an energetic underline, loop, or dot. Executive signatures emphasize speed and confidence."
    },
    {
      question: "Is it legal to change my signature?",
      answer: "Yes! Your signature is legally binding as long as you intend to sign the document. You can change your signature design at any time for your personal brand or business contracts."
    },
    {
      question: "Can I generate a signature for my name for free?",
      answer: "Yes, use our interactive tool above to type your name, experiment with over 40 distinct signature styles, and download transparent PNGs completely free."
    }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <SEO
        title="100+ Signature Ideas for My Name - Style Gallery & Generator"
        description="Looking for signature ideas for your name? Type your name to preview 40+ cursive, executive, and calligraphy signature styles instantly."
        canonicalUrl="https://handwrittensignaturegenerator.org/signature-ideas"
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumbs items={[{ label: 'Signature Ideas' }]} />

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-4">
            <Lightbulb size={14} /> Signature Design Inspiration
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            100+ Signature Ideas for Your Name
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
            Stuck on how to design your personal mark? Type your name below to instantly preview executive scribbles, cursive flows, and calligraphy styles.
          </p>
        </div>

        {/* Name Input Bar */}
        <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-lg mb-8">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <PenTool size={18} />
            </div>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Type your name (e.g. Alexander)..."
              maxLength={40}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white text-base font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Alphabet Filter Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto pt-4 border-t border-gray-100 dark:border-slate-800 mt-4 pb-1">
            <span className="text-xs font-bold text-slate-400 mr-1 uppercase">Letter:</span>
            {alphabet.map((letter) => (
              <button
                key={letter}
                onClick={() => {
                  setSelectedLetter(letter);
                  if (letter !== 'All') setNameInput(`${letter} sample`);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                  selectedLetter === letter
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {letter}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {FONT_OPTIONS.slice(0, 15).map((font) => (
            <div
              key={font.name}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-100 dark:border-slate-800">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {font.name} Style
                  </span>
                  <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                    {font.styleTag}
                  </span>
                </div>

                <div className="py-8 px-2 flex items-center justify-center min-h-[110px] bg-slate-50/50 dark:bg-slate-950/50 rounded-xl mb-4 overflow-hidden">
                  <span
                    style={{
                      fontFamily: font.fontFamily,
                      fontSize: `${2.2 * (font.fontSizeAdjust || 1)}rem`
                    }}
                    className="select-none text-slate-900 dark:text-white text-center whitespace-nowrap"
                  >
                    {nameInput || 'Your Name'}
                  </span>
                </div>
              </div>

              <button
                onClick={() => handleUseIdea(font.name)}
                className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5"
              >
                <Sparkles size={14} /> Use This Idea in Generator
              </button>
            </div>
          ))}
        </div>

        {/* Informational SEO Guide */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-8 md:p-12 mb-12">
          <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-4">
            4 Core Signature Styles & How to Choose One
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-600 dark:text-slate-300">
            <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-gray-100 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-base">1. The CEO Scribble</h3>
              <p>Characterized by fast, fluid strokes with minimal letter detail. Communicates velocity, executive confidence, and high workload efficiency.</p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-gray-100 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-base">2. Calligraphy & Formal Loops</h3>
              <p>Features dramatic contrast between thick and thin strokes with ornate swashes. Perfect for official certifications and luxury brand marks.</p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-gray-100 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-base">3. Modern Cursive</h3>
              <p>Balances traditional penmanship with clean readability. Excellent for everyday email footers and routine contract signing.</p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-gray-100 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-base">4. Minimalist & Initial-Only</h3>
              <p>Uses sharp, clean line work, often focusing on stylized first and last name initials (e.g. J.S.). Great for digital-first professionals.</p>
            </div>
          </div>
        </div>

        <FAQ items={faqs} />
      </div>
    </div>
  );
};

export default SignatureIdeasPage;
