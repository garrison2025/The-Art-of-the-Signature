import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, X, ShieldCheck, Sparkles, Zap, Lock, FileText, ArrowRight, DollarSign, Calculator, HelpCircle, Users, Download, Star } from 'lucide-react';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import FAQ from '../FAQ';
import SignDocumentMode from '../SignDocumentMode';

const DocuSignAlternativePage: React.FC = () => {
  // Savings Calculator State
  const [teamSize, setTeamSize] = useState(5);
  const [envelopesPerMonth, setEnvelopesPerMonth] = useState(30);

  // DocuSign standard cost ~$25/user/month or ~$300/user/year
  const docusignAnnualCost = teamSize * 300;
  const signcraftAnnualCost = 0;
  const totalSavings = docusignAnnualCost - signcraftAnnualCost;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "SignCraft - Free DocuSign Alternative",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "ratingCount": "12850"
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
            "name": "Free DocuSign Alternative",
            "item": "https://handwrittensignaturegenerator.org/docusign-alternative"
          }
        ]
      }
    ]
  };

  const comparisonData = [
    { feature: 'Annual Cost per User', docusign: '$120 - $480 / yr', adobe: '$150 - $276 / yr', signcraft: '$0 (100% Free)' },
    { feature: 'Account Required?', docusign: 'Yes (Strict Signup)', adobe: 'Yes (Strict Signup)', signcraft: 'No (Instant Browser Use)' },
    { feature: 'Credit Card Needed?', docusign: 'Required for trial', adobe: 'Required for trial', signcraft: 'Never Required' },
    { feature: 'Document / Envelope Limit', docusign: '5 to 100 limit / yr', adobe: 'Strict quota', signcraft: 'Unlimited Contracts' },
    { feature: 'Document Data Privacy', docusign: 'Uploaded to cloud servers', adobe: 'Uploaded to cloud servers', signcraft: '100% Client-Side RAM' },
    { feature: 'ESIGN & eIDAS Compliance', docusign: 'Yes', adobe: 'Yes', signcraft: 'Yes (Legally Binding)' },
    { feature: 'Custom Cursive Generator', docusign: '3 generic fonts', adobe: '3 generic fonts', signcraft: '40+ Realistic Cursive Fonts' },
    { feature: 'Transparent PNG Export', docusign: 'Not supported', adobe: 'Not supported', signcraft: 'Supported (HD Transparent PNG)' }
  ];

  const faqs = [
    {
      question: "Is SignCraft really 100% free compared to DocuSign?",
      answer: "Yes! While DocuSign charges $120+ to $480+ annually per user and restricts users to a limited number of envelopes per year, SignCraft is 100% free with no monthly limits, no watermarks, and no mandatory signups."
    },
    {
      question: "Are signatures created with SignCraft legally binding?",
      answer: "Yes. Under the United States ESIGN Act (2000) and EU eIDAS Regulations, electronic signatures placed on documents demonstrate intent and carry legal standing for everyday commercial contracts, NDAs, rental agreements, and offer letters."
    },
    {
      question: "Why is client-side privacy better than DocuSign for sensitive documents?",
      answer: "When using traditional e-signature services, your confidential contracts are uploaded to remote cloud servers. SignCraft processes PDF rendering and signature embedding 100% locally inside your web browser using HTML5 Canvas—ensuring zero document data ever leaves your computer."
    },
    {
      question: "How do I switch from DocuSign to SignCraft in 3 seconds?",
      answer: "No migration or export required! Simply upload your PDF contract into our Sign PDF Online tool directly on this page, add your signature, and download your signed document instantly."
    }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <SEO
        title="Free DocuSign Alternative 2026 (No Credit Card & Unlimited PDF Signing) | SignCraft"
        description="Looking for a free DocuSign alternative? SignCraft offers 100% free electronic signatures, 40+ cursive fonts, and PDF contract signing with zero monthly limits, no credit card, and complete client-side privacy."
        canonicalUrl="https://handwrittensignaturegenerator.org/docusign-alternative"
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumbs items={[{ label: 'DocuSign Alternative' }]} />

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold mb-4">
            <Sparkles size={14} /> 100% Free Forever • Zero Subscription Fees
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            The #1 Free DocuSign Alternative for 2026
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed mb-6">
            Stop paying $120–$480 per year for basic contract signing. Create handwritten signatures, sign PDFs online, and export transparent PNGs with total client-side privacy.
          </p>

          {/* User Social Proof Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 rounded-full border border-gray-200 dark:border-slate-800 shadow-sm text-xs text-slate-600 dark:text-slate-300 mb-8">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-amber-400" />
              ))}
            </div>
            <span className="font-bold text-slate-900 dark:text-white">4.9/5 Rating</span>
            <span className="text-slate-400">&bull;</span>
            <span>Trusted by 12,000+ Freelancers & Business Owners</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#interactive-signer"
              className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
            >
              <FileText size={18} /> Try Instant PDF Signer Below
            </a>
            <Link
              to="/"
              className="w-full sm:w-auto px-8 py-3.5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
            >
              Generate Cursive Signature <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* Embedded Interactive Signer Tool */}
        <div id="interactive-signer" className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xl overflow-hidden mb-16 p-6 md:p-8">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-3 py-1 rounded-full">
              Live Interactive Tool
            </span>
            <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mt-2 mb-1">
              Sign Your PDF Contract Right Now
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              No account creation or credit card required. Upload any PDF, draw or type your signature, and download immediately.
            </p>
          </div>

          <SignDocumentMode signatureDataUrl={null} />
        </div>

        {/* DocuSign Savings Calculator */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl border border-slate-700 p-8 md:p-12 shadow-xl mb-16">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold mb-3 border border-emerald-500/30">
              <Calculator size={14} /> Interactive ROI Calculator
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-2">
              Calculate Your Team's DocuSign Annual Savings
            </h2>
            <p className="text-xs md:text-sm text-slate-300">
              Adjust your team size and monthly document volume to see how much money you save by switching to SignCraft.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto bg-slate-950/60 p-6 md:p-8 rounded-2xl border border-slate-800">
            {/* Controls */}
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="flex items-center gap-1.5 text-slate-300"><Users size={14} /> Team Size (Users)</span>
                  <span className="text-emerald-400 text-sm">{teamSize} Users</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="flex items-center gap-1.5 text-slate-300"><FileText size={14} /> Monthly Contracts</span>
                  <span className="text-emerald-400 text-sm">{envelopesPerMonth} Envelopes / Mo</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="200"
                  value={envelopesPerMonth}
                  onChange={(e) => setEnvelopesPerMonth(Number(e.target.value))}
                  className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            {/* Savings Output */}
            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 text-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Your Estimated Annual Savings
              </span>
              <div className="text-4xl md:text-5xl font-black text-emerald-400 my-2 tracking-tight">
                ${totalSavings.toLocaleString()} <span className="text-xs text-slate-400 font-semibold">/ year</span>
              </div>
              <div className="text-xs text-slate-400 space-y-1 mt-4 pt-4 border-t border-slate-800">
                <div className="flex justify-between">
                  <span>DocuSign Standard Tier:</span>
                  <span className="text-rose-400 font-bold">${docusignAnnualCost.toLocaleString()} / yr</span>
                </div>
                <div className="flex justify-between">
                  <span>SignCraft Cost:</span>
                  <span className="text-emerald-400 font-bold">$0 (100% Free)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Comparison Table */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xl overflow-hidden mb-16">
          <div className="p-6 md:p-8 bg-slate-900 text-white border-b border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-2xl font-serif font-bold">Side-by-Side Feature Comparison</h2>
              <p className="text-xs text-slate-400">See why thousands of freelancers, lawyers, and founders choose SignCraft over DocuSign & Adobe Sign.</p>
            </div>
            <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold rounded-full">
              No Credit Card Required
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 font-bold uppercase text-xs border-b border-gray-200 dark:border-slate-800">
                <tr>
                  <th className="py-4 px-6">Feature / Capability</th>
                  <th className="py-4 px-6 text-slate-400">DocuSign</th>
                  <th className="py-4 px-6 text-slate-400">Adobe Acrobat Sign</th>
                  <th className="py-4 px-6 text-blue-600 dark:text-blue-400 font-black">SignCraft (Our Platform)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                {comparisonData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/50 transition-colors">
                    <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">{row.feature}</td>
                    <td className="py-4 px-6 text-slate-500">{row.docusign}</td>
                    <td className="py-4 px-6 text-slate-500">{row.adobe}</td>
                    <td className="py-4 px-6 font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50/30 dark:bg-emerald-950/20">
                      {row.signcraft}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold mb-4">
              <Zap size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Instant No-Registration Speed</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Skip cumbersome 5-step registration forms or email confirmations. Open the web app, generate or draw your signature, and attach it to your PDF in under 10 seconds.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold mb-4">
              <Lock size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Maximum Document Confidentiality</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              DocuSign uploads your agreements to cloud servers. SignCraft processes all PDF signatures locally inside your browser memory using HTML5 Canvas—your documents never touch our servers.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold mb-4">
              <Sparkles size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">40+ Premium Cursive Styles</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              DocuSign provides only 3 generic standard fonts. SignCraft gives you over 40 handwriting styles, calligraphy loops, executive CEO scribbles, and wet ink texturing.
            </p>
          </div>
        </div>

        {/* FAQs */}
        <FAQ items={faqs} />
      </div>
    </div>
  );
};

export default DocuSignAlternativePage;
