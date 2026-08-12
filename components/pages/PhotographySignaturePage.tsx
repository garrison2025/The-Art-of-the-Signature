import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Sparkles, Download, Layers, ArrowRight, ShieldCheck, Image as ImageIcon } from 'lucide-react';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import FAQ from '../FAQ';
import { FONT_OPTIONS } from '../../constants';

const PhotographySignaturePage: React.FC = () => {
  const [photoText, setPhotoText] = useState('Elena Rostova Photography');
  const [inkColor, setInkColor] = useState('#ffffff'); // White default for photo overlay

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "Photography Signature Watermark Generator",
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
            "name": "Photography Signature Watermark",
            "item": "https://handwrittensignaturegenerator.org/photography-signature-generator"
          }
        ]
      }
    ]
  };

  const faqs = [
    {
      question: "How do I add a signature watermark to my photos in Lightroom or Photoshop?",
      answer: "Download your generated signature as a transparent PNG (in white or black ink). In Adobe Lightroom or Photoshop, import the PNG image and place it as a watermark layer on your photos."
    },
    {
      question: "Is white or black signature watermark better for photo overlays?",
      answer: "White ink signatures work best over dark or rich photo backgrounds, while dark black signatures are recommended for light portraits, wedding photography, or bright outdoor landscapes."
    },
    {
      question: "Is this photography watermark signature generator free?",
      answer: "Yes, 100% free with no watermarks added to your downloaded signature files."
    }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <SEO
        title="Photography Signature Generator (Free Watermark Logo Creator)"
        description="Create handwritten signature watermarks for photographers and digital artists. Export high-res transparent PNGs in white or black ink for Lightroom and Photoshop."
        canonicalUrl="https://handwrittensignaturegenerator.org/photography-signature-generator"
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumbs items={[{ label: 'Photography Signature Generator' }]} />

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800/60 text-purple-700 dark:text-purple-300 text-xs font-semibold mb-4">
            <Camera size={14} /> Photographer Watermark & Logo Studio
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Photography Signature Watermark Generator
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
            Design elegant cursive signature watermarks for your portrait, wedding, and landscape photos. Export transparent PNGs for Lightroom, Photoshop, or Canva.
          </p>
        </div>

        {/* Watermark Live Customizer */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 md:p-8 shadow-xl mb-12 max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Business / Artist Name</label>
              <input
                type="text"
                value={photoText}
                onChange={(e) => setPhotoText(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Watermark Color</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setInkColor('#ffffff')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${inkColor === '#ffffff' ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-100 text-slate-700 border-gray-200'}`}
                >
                  White Ink
                </button>
                <button
                  onClick={() => setInkColor('#0f172a')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${inkColor === '#0f172a' ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-100 text-slate-700 border-gray-200'}`}
                >
                  Black Ink
                </button>
              </div>
            </div>
          </div>

          {/* Simulated Photo Overlay Canvas */}
          <div
            className="p-8 rounded-2xl border border-gray-800 min-h-[180px] flex items-center justify-center relative overflow-hidden mb-6 shadow-inner"
            style={{
              backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <span
              style={{ fontFamily: FONT_OPTIONS[1].fontFamily, color: inkColor, fontSize: '2.5rem' }}
              className="select-none whitespace-nowrap drop-shadow-md"
            >
              {photoText || 'Your Photography Watermark'}
            </span>
          </div>

          <div className="text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-sm transition-all shadow-lg"
            >
              Open Full Studio & Download Transparent Watermark <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* FAQs */}
        <FAQ items={faqs} />
      </div>
    </div>
  );
};

export default PhotographySignaturePage;
