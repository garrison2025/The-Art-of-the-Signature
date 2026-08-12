import React, { useState } from 'react';
import { Mail, Copy, Check, Sparkles, User, Briefcase, Phone, Globe, MapPin } from 'lucide-react';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import FAQ from '../FAQ';
import { Link } from 'react-router-dom';

const EmailSignatureTemplatesPage: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: 'Sarah Jenkins',
    title: 'Senior Product Designer',
    company: 'Apex Digital Inc.',
    email: 'sarah.j@apexdigital.com',
    phone: '+1 (555) 234-5678',
    website: 'apexdigital.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
  });

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "Free HTML Email Signature Templates",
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
            "name": "Email Signature Templates",
            "item": "https://handwrittensignaturegenerator.org/email-signature-templates"
          }
        ]
      }
    ]
  };

  const handleCopy = (id: string, htmlContent: string) => {
    const listener = (e: ClipboardEvent) => {
      e.clipboardData?.setData('text/html', htmlContent);
      e.clipboardData?.setData('text/plain', htmlContent);
      e.preventDefault();
    };
    document.addEventListener('copy', listener);
    document.execCommand('copy');
    document.removeEventListener('copy', listener);

    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const templates = [
    {
      id: 'modern-corporate',
      name: 'Modern Corporate Template',
      desc: 'Clean two-column layout with circular profile avatar and distinct brand divider line.',
      renderHtml: () => `
        <table cellpadding="0" cellspacing="0" style="font-family: Arial, sans-serif; font-size: 14px; color: #1e293b; line-height: 1.4;">
          <tr>
            <td style="padding-right: 16px; border-right: 2px solid #3b82f6; vertical-align: top;">
              <img src="${formData.avatar}" width="65" height="65" style="border-radius: 50%; object-fit: cover; display: block;" alt="${formData.name}" />
            </td>
            <td style="padding-left: 16px; vertical-align: top;">
              <div style="font-weight: bold; font-size: 16px; color: #0f172a;">${formData.name}</div>
              <div style="color: #3b82f6; font-size: 13px; font-weight: 600; margin-bottom: 6px;">${formData.title} | ${formData.company}</div>
              <div style="font-size: 12px; color: #64748b;">
                📧 <a href="mailto:${formData.email}" style="color: #475569; text-decoration: none;">${formData.email}</a> &nbsp;|&nbsp; 
                📞 <a href="tel:${formData.phone}" style="color: #475569; text-decoration: none;">${formData.phone}</a><br/>
                🌐 <a href="https://${formData.website}" style="color: #3b82f6; text-decoration: none; font-weight: 600;">${formData.website}</a>
              </div>
            </td>
          </tr>
        </table>
      `
    },
    {
      id: 'executive-minimal',
      name: 'Executive Minimalist Template',
      desc: 'Sleek horizontal layout with dark accent typography, best for lawyers and CEOs.',
      renderHtml: () => `
        <div style="font-family: Georgia, serif; font-size: 14px; color: #0f172a; padding: 8px 0; border-top: 2px solid #0f172a; border-bottom: 1px solid #e2e8f0; max-width: 420px;">
          <div style="font-size: 18px; font-weight: bold; font-family: 'Playfair Display', Georgia, serif;">${formData.name}</div>
          <div style="font-size: 12px; font-style: italic; color: #64748b; margin-bottom: 8px;">${formData.title} &bull; ${formData.company}</div>
          <div style="font-size: 11px; font-family: Arial, sans-serif; color: #475569;">
            T: ${formData.phone} &nbsp;|&nbsp; E: ${formData.email} &nbsp;|&nbsp; W: ${formData.website}
          </div>
        </div>
      `
    },
    {
      id: 'creative-handwritten',
      name: 'Creative Signature Mark Template',
      desc: 'Includes an elegant cursive handwritten mark for artists, consultants, and founders.',
      renderHtml: () => `
        <table cellpadding="0" cellspacing="0" style="font-family: Arial, sans-serif; font-size: 13px; color: #334155;">
          <tr>
            <td style="padding-bottom: 8px;">
              <div style="font-family: 'Great Vibes', 'Cedarville Cursive', cursive; font-size: 28px; color: #1e3a8a; line-height: 1;">${formData.name}</div>
            </td>
          </tr>
          <tr>
            <td style="border-top: 1px solid #cbd5e1; padding-top: 8px;">
              <strong style="color: #0f172a;">${formData.name}</strong> &bull; <span style="color: #2563eb;">${formData.title}</span><br/>
              <span style="color: #64748b; font-size: 12px;">${formData.company} &bull; ${formData.email} &bull; ${formData.phone}</span>
            </td>
          </tr>
        </table>
      `
    }
  ];

  const faqs = [
    {
      question: "How do I add an HTML signature to Gmail?",
      answer: "1. Click Copy HTML Signature above.\n2. Open Gmail and go to Settings (gear icon) > See all settings.\n3. Scroll down to the Signature section.\n4. Click Create new, then paste (Ctrl+V or Cmd+V) directly into the signature box and save changes."
    },
    {
      question: "How do I install an HTML signature in Outlook?",
      answer: "In Outlook, go to File > Options > Mail > Signatures. Click New, paste your copied HTML signature into the Edit Signature area, select default accounts, and click Save."
    },
    {
      question: "Are these email signature templates free?",
      answer: "Yes! All templates are 100% free with no monthly subscriptions or watermarks."
    }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <SEO
        title="Free Email Signature Templates (Gmail, Outlook & Apple Mail HTML Footers)"
        description="Free HTML email signature templates. Customize your contact details, photo avatar, and handwritten signature mark for Gmail and Outlook. 100% free, copy & paste."
        canonicalUrl="https://handwrittensignaturegenerator.org/email-signature-templates"
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumbs items={[{ label: 'Email Signature Templates' }]} />

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-4">
            <Sparkles size={14} /> Gmail, Outlook & Apple Mail Compatible
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Free HTML Email Signature Templates
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
            Customize professional email footers in seconds. Copy & paste clean HTML directly into Gmail, Outlook, or Apple Mail.
          </p>
        </div>

        {/* Interactive Customizer Inputs */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 shadow-xl mb-12 max-w-4xl mx-auto">
          <h2 className="text-lg font-serif font-bold text-slate-900 dark:text-white mb-4 border-b border-gray-100 dark:border-slate-800 pb-2">
            Customize Your Details Below
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Job Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Company</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Phone</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Website</label>
              <input
                type="text"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Template Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {templates.map((tpl) => (
            <div
              key={tpl.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="font-bold text-slate-900 dark:text-white mb-1">{tpl.name}</div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">{tpl.desc}</p>

                {/* Rendered HTML Box */}
                <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-gray-100 dark:border-slate-800 mb-6 min-h-[120px] flex items-center justify-center overflow-x-auto">
                  <div dangerouslySetInnerHTML={{ __html: tpl.renderHtml() }} />
                </div>
              </div>

              <button
                onClick={() => handleCopy(tpl.id, tpl.renderHtml())}
                className={`w-full py-2.5 px-4 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 ${
                  copiedId === tpl.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900'
                }`}
              >
                {copiedId === tpl.id ? (
                  <>
                    <Check size={16} /> Copied HTML to Clipboard!
                  </>
                ) : (
                  <>
                    <Copy size={16} /> Copy HTML Signature
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Link to Full Generator */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 rounded-2xl text-center shadow-lg mb-12">
          <h3 className="text-2xl font-serif font-bold mb-2">Want to add a custom handwritten cursive mark?</h3>
          <p className="text-sm text-blue-100 mb-6 max-w-xl mx-auto">
            Use our full Email Signature Generator tool to draw or type a unique handwritten signature mark and embed it into your email footer.
          </p>
          <Link
            to="/email-signature-generator"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-700 font-bold rounded-xl shadow hover:bg-blue-50 transition-colors text-sm"
          >
            Launch Full Email Signature Generator
          </Link>
        </div>

        {/* FAQs */}
        <FAQ items={faqs} />
      </div>
    </div>
  );
};

export default EmailSignatureTemplatesPage;
