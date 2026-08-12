import React from 'react';
import { ShieldCheck, Lock, CheckCircle2, FileText, ArrowRight, Zap, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import FAQ from '../FAQ';

const LegalSignatureGeneratorPage: React.FC = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "Legal Electronic Signature Generator",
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
            "name": "Legal Signature Generator",
            "item": "https://handwrittensignaturegenerator.org/legal-signature-generator"
          }
        ]
      }
    ]
  };

  const checklistItems = [
    { title: 'Intent to Sign', desc: 'The signer must explicitly take an action (typing, drawing, or attaching a mark) demonstrating clear consent to execute the document.' },
    { title: 'Consent to Electronic Records', desc: 'The parties involved must agree to conduct business electronically under ESIGN or eIDAS mandates.' },
    { title: 'Signature Association', desc: 'The electronic signature mark must be embedded into or logically associated with the underlying document.' },
    { title: 'Document Integrity & Non-Tampering', desc: 'The final signed PDF document must remain tamper-evident once signatures are finalized.' }
  ];

  const faqs = [
    {
      question: "What makes an electronic signature legally binding?",
      answer: "Under the US ESIGN Act (2000), UETA, and EU eIDAS regulations, electronic signatures carry equal legal standing to traditional wet-ink signatures as long as intent to sign, consent, and document association are present."
    },
    {
      question: "Are signatures drawn or typed on SignCraft accepted in court?",
      answer: "Yes. Courts evaluate the signer's intent rather than the physical ink composition. Drawn or typed handwritten signatures attached to agreements, NDAs, or invoices satisfy legal signature requirements for standard commercial transactions."
    },
    {
      question: "Is SignCraft compliant with GDPR and client privacy regulations?",
      answer: "100% compliant. SignCraft operates purely on client-side browser technology (HTML5 Canvas & WebAssembly), meaning your documents and signatures never travel to or reside on external cloud servers."
    }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <SEO
        title="Legal Signature Generator (ESIGN & eIDAS Compliant E-Signatures)"
        description="Create legally binding electronic signatures online. Learn ESIGN Act & eIDAS compliance rules, sign PDF contracts, and export transparent PNG marks for free."
        canonicalUrl="https://handwrittensignaturegenerator.org/legal-signature-generator"
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumbs items={[{ label: 'Legal Signature Generator' }]} />

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold mb-4">
            <ShieldCheck size={14} /> ESIGN Act & eIDAS Compliant E-Signatures
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Legally Binding Electronic Signature Generator
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed mb-8">
            Create valid, legally recognized electronic signatures for commercial contracts, NDAs, employment agreements, and invoices with complete client-side privacy.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/sign-pdf-online"
              className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <FileText size={18} /> Sign PDF Contract Now
            </Link>
            <Link
              to="/"
              className="w-full sm:w-auto px-8 py-3.5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              Draw/Type Legal Signature
            </Link>
          </div>
        </div>

        {/* Legal Requirements Grid */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-8 md:p-12 shadow-xl mb-16">
          <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-2">
            The 4 Pillars of a Legally Binding Electronic Signature
          </h2>
          <p className="text-xs text-slate-500 mb-8">How electronic signatures maintain legal enforceability under US and EU legislation.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {checklistItems.map((item, idx) => (
              <div key={idx} className="p-5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-gray-100 dark:border-slate-800 flex gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy Highlight Box */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-8 md:p-10 rounded-2xl shadow-xl mb-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold mb-3">
              <Lock size={14} /> Zero Cloud Storage • 100% Client-Side
            </div>
            <h3 className="text-2xl font-serif font-bold mb-2">Maximum Contract Privacy</h3>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Unlike cloud services that store copies of your confidential agreements on remote servers, SignCraft executes all PDF signatures locally inside your browser. No contract details or signature PNGs are ever transmitted to an external server.
            </p>
          </div>
          <Link
            to="/docusign-alternative"
            className="px-6 py-3.5 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-100 transition-colors text-xs whitespace-nowrap flex-shrink-0"
          >
            Compare DocuSign vs. SignCraft
          </Link>
        </div>

        {/* FAQs */}
        <FAQ items={faqs} />
      </div>
    </div>
  );
};

export default LegalSignatureGeneratorPage;
