import React from 'react';
import { Smartphone, ShieldCheck, FileText, CheckCircle2, ArrowRight, Download, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import FAQ from '../FAQ';
import SignDocumentMode from '../SignDocumentMode';

const MobilePdfSigningGuidePage: React.FC = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "Sign PDF on Mobile iPhone & Android",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "iOS, Android, All Mobile Browsers",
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
            "name": "Sign PDF on iPhone & Android",
            "item": "https://handwrittensignaturegenerator.org/sign-pdf-iphone-mobile"
          }
        ]
      },
      {
        "@type": "HowTo",
        "name": "How to Sign a PDF Document on iPhone & Android Mobile",
        "step": [
          {
            "@type": "HowToStep",
            "name": "Open Safari / Chrome on Mobile",
            "text": "Navigate to SignCraft's mobile PDF signing tool directly in Safari, Chrome, or Firefox without installing apps."
          },
          {
            "@type": "HowToStep",
            "name": "Upload PDF File",
            "text": "Tap to select any PDF contract from your iPhone Files app or Android Downloads."
          },
          {
            "@type": "HowToStep",
            "name": "Draw Signature with Touch Finger",
            "text": "Use your touchscreen finger or stylus (Apple Pencil) to draw a smooth, natural handwritten signature."
          },
          {
            "@type": "HowToStep",
            "name": "Save & Share Signed PDF",
            "text": "Tap Download to save the signed PDF directly to your camera roll or Files for instant email dispatch."
          }
        ]
      }
    ]
  };

  const mobileSteps = [
    { title: '1. No App Downloads Required', desc: 'Skip downloading heavy 100MB iOS or Android apps. SignCraft works 100% inside mobile Safari and Chrome.' },
    { title: '2. Touchscreen Finger & Stylus Precision', desc: 'Supports high-precision touch drawing for finger swipes, Apple Pencil, or Samsung S-Pen.' },
    { title: '3. Local iOS/Android Device Privacy', desc: 'PDF rendering and touch drawing happen locally inside browser RAM—your contracts remain private.' },
    { title: '4. Instant Mail & WhatsApp Share', desc: 'Once signed, export the PDF straight to Files, Mail, WhatsApp, or Google Drive in one tap.' }
  ];

  const faqs = [
    {
      question: "How do I sign a PDF on my iPhone without buying an app?",
      answer: "Simply open SignCraft on Safari on your iPhone, tap Upload PDF, draw your signature with your finger, and download the signed PDF for free."
    },
    {
      question: "Can I use Apple Pencil or Android Stylus to sign?",
      answer: "Yes! SignCraft touch canvas automatically optimizes stroke pressure and smoothing when using Apple Pencil, Samsung S-Pen, or finger swipes."
    },
    {
      question: "Will the signed PDF render correctly on desktop computers?",
      answer: "Yes. The embedded signature becomes a permanent standard vector/bitmap overlay inside the PDF, making it readable across Adobe Reader, Chrome, and desktop computers."
    }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <SEO
        title="How to Sign PDF on iPhone & Android (Free Mobile PDF Signer Tool)"
        description="Learn how to sign PDF documents on iPhone, iPad, and Android devices for free. Draw touch signatures with your finger or stylus—no app install required."
        canonicalUrl="https://handwrittensignaturegenerator.org/sign-pdf-iphone-mobile"
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumbs items={[{ label: 'Sign PDF on iPhone & Android' }]} />

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-4">
            <Smartphone size={14} /> iOS Safari & Android Chrome Optimized
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            How to Sign PDF Documents on iPhone & Android
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
            Need to sign an urgent contract on your phone? Upload any PDF, draw your touch signature with your finger, and export the signed document in under 15 seconds.
          </p>
        </div>

        {/* Mobile PDF Signer Component */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xl overflow-hidden mb-12 p-6 md:p-8">
          <SignDocumentMode signatureDataUrl={null} />
        </div>

        {/* Steps Grid */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-8 md:p-12 mb-12 shadow-sm">
          <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-6">
            Why Mobile Safari & Chrome Users Love SignCraft
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mobileSteps.map((step, idx) => (
              <div key={idx} className="p-5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-gray-100 dark:border-slate-800 flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">{step.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <FAQ items={faqs} />
      </div>
    </div>
  );
};

export default MobilePdfSigningGuidePage;
