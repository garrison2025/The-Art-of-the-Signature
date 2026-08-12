import React, { useState } from 'react';
import { FileText, ShieldCheck, Download, Upload, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import FAQ from '../FAQ';
import SignDocumentMode from '../SignDocumentMode';

const PdfSignatureToolPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'upload' | 'about'>('upload');

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "Free Online PDF Signature Tool",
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
            "name": "Sign PDF Online Free",
            "item": "https://handwrittensignaturegenerator.org/sign-pdf-online"
          }
        ]
      },
      {
        "@type": "HowTo",
        "name": "How to Sign a PDF Document Online for Free",
        "step": [
          {
            "@type": "HowToStep",
            "name": "Upload PDF Contract",
            "text": "Select or drag & drop any PDF document from your computer or mobile device."
          },
          {
            "@type": "HowToStep",
            "name": "Place Digital Signature",
            "text": "Click to drop your generated handwritten signature onto any page or line."
          },
          {
            "@type": "HowToStep",
            "name": "Download Signed PDF",
            "text": "Save your officially signed PDF file directly to your device without signups or watermarks."
          }
        ]
      }
    ]
  };

  const faqs = [
    {
      question: "Is this PDF signature tool 100% free with no watermarks?",
      answer: "Yes! SignCraft allows you to sign contracts, agreements, and PDF forms 100% free without adding any watermark or requiring a credit card."
    },
    {
      question: "Are my PDF documents uploaded to an external server?",
      answer: "No. Your PDF rendering and signature embedding are processed locally inside your web browser using HTML5 Canvas & WebAssembly technologies for maximum privacy and confidentiality."
    },
    {
      question: "Is an electronically signed PDF legally binding?",
      answer: "Yes. Under the US ESIGN Act and European Union eIDAS regulation, electronic signatures placed on PDF documents are legally recognized and admissible in court for most commercial contracts."
    }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <SEO
        title="Sign PDF Online Free - Add Handwritten Signature to PDF (No Watermark)"
        description="Sign PDF documents online for free. Upload any PDF contract, NDA, or offer letter and place your handwritten signature in seconds. 100% private, no signup required."
        canonicalUrl="https://handwrittensignaturegenerator.org/sign-pdf-online"
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumbs items={[{ label: 'Sign PDF Online' }]} />

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-4">
            <ShieldCheck size={14} /> 100% Private Client-Side Browser PDF Signing
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Sign PDF Documents Online Free
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
            Upload your PDF contract, NDA, or agreement. Drop your handwritten signature, date, or text onto any page and download the signed PDF instantly—no account needed.
          </p>
        </div>

        {/* Interactive PDF Signing Workspace */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xl overflow-hidden mb-12 p-6 md:p-8">
          <SignDocumentMode signatureDataUrl={null} />
        </div>

        {/* Informational Guide */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-8 md:p-12 mb-12">
          <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-6">
            Why Use SignCraft for Online PDF Signatures?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-slate-600 dark:text-slate-300">
            <div className="p-5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-gray-100 dark:border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold mb-3">
                1
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-base">Zero Server Storage</h3>
              <p>Unlike third-party cloud services that upload sensitive contracts to remote servers, SignCraft processes PDF pages entirely inside your device's browser memory.</p>
            </div>
            <div className="p-5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-gray-100 dark:border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold mb-3">
                2
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-base">No Paywalls or Limits</h3>
              <p>Sign as many pages or documents as you need without hitting artificial trial limits, monthly document quotas, or forced paid upgrades.</p>
            </div>
            <div className="p-5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-gray-100 dark:border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold mb-3">
                3
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-base">Multi-Element Support</h3>
              <p>Add not only your signature, but also sign dates, custom names, job titles, and checkbox marks anywhere on your document.</p>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <FAQ items={faqs} />
      </div>
    </div>
  );
};

export default PdfSignatureToolPage;
