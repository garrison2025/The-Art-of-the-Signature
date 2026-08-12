import React, { useState } from 'react';
import { Copy, Check, Mail, Sparkles, ShieldCheck, ArrowRight, Phone, Globe, Building, User, Briefcase, Camera, Link as LinkIcon, Code, Download, HelpCircle } from 'lucide-react';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import FAQ from '../FAQ';
import { EmailSignatureConfig } from '../../types';

interface ExtendedEmailSigConfig extends EmailSignatureConfig {
  avatarUrl?: string;
  linkedinUrl?: string;
  twitterUrl?: string;
  githubUrl?: string;
  accentColor: string;
  templateLayout: 'classic-sidebar' | 'modern-avatar' | 'executive-border' | 'compact-line';
}

const ACCENT_COLORS = [
  { name: 'Royal Blue', hex: '#2563eb' },
  { name: 'Emerald', hex: '#059669' },
  { name: 'Crimson Rose', hex: '#e11d48' },
  { name: 'Royal Purple', hex: '#7c3aed' },
  { name: 'Amber Gold', hex: '#d97706' },
  { name: 'Dark Slate', hex: '#0f172a' }
];

const EmailSignatureGenerator: React.FC = () => {
  const [config, setConfig] = useState<ExtendedEmailSigConfig>({
    name: 'Sarah Connor',
    jobTitle: 'Senior Marketing Director',
    company: 'Apex Innovations',
    phone: '+1 (555) 234-5678',
    email: 'sarah@apexinnovations.com',
    website: 'www.apexinnovations.com',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80',
    linkedinUrl: 'linkedin.com/in/sarahconnor',
    twitterUrl: 'x.com/sarahconnor',
    githubUrl: '',
    accentColor: '#2563eb',
    templateLayout: 'classic-sidebar'
  });

  const [sigStyle, setSigStyle] = useState<'script' | 'classic' | 'minimal'>('script');
  const [copiedVisual, setCopiedVisual] = useState(false);
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [activeTab, setActiveTab] = useState<'gmail' | 'outlook' | 'apple'>('gmail');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfig({ ...config, [e.target.name]: e.target.value });
  };

  const fontFamilies = {
    script: "'Caveat', cursive, sans-serif",
    classic: "'Playfair Display', serif",
    minimal: "'Inter', sans-serif"
  };

  // HTML Generator based on selected template layout
  const generateHtml = () => {
    const { name, jobTitle, company, phone, email, website, avatarUrl, linkedinUrl, twitterUrl, accentColor, templateLayout } = config;
    const font = fontFamilies[sigStyle];

    // Layout 1: Classic Sidebar (Avatar/Signature Left, Info Right)
    if (templateLayout === 'classic-sidebar') {
      return `
<table cellpadding="0" cellspacing="0" border="0" style="font-family: Arial, sans-serif; font-size: 14px; line-height: 1.4; color: #333;">
  <tr>
    <td style="padding-right: 20px; vertical-align: top; text-align: center;">
      ${avatarUrl ? `<img src="${avatarUrl}" width="65" height="65" style="border-radius: 50%; object-fit: cover; display: block; margin: 0 auto 8px auto;" alt="${name}" />` : ''}
      <div style="font-family: ${font}; font-size: 26px; color: #0f172a; font-weight: bold; white-space: nowrap;">${name}</div>
      <div style="font-size: 10px; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; margin-top: 2px;">Verified Mark</div>
    </td>
    <td style="border-left: 3px solid ${accentColor}; padding-left: 20px; vertical-align: top;">
      <div style="font-weight: bold; color: #0f172a; font-size: 16px;">${name}</div>
      <div style="color: ${accentColor}; font-size: 13px; font-weight: 600; margin-bottom: 8px;">${jobTitle} &bull; <strong style="color: #334155;">${company}</strong></div>
      
      <div style="font-size: 12px; color: #475569; line-height: 1.6;">
        ${phone ? `<div>📞 <a href="tel:${phone}" style="color: #475569; text-decoration: none;">${phone}</a></div>` : ''}
        ${email ? `<div>✉️ <a href="mailto:${email}" style="color: ${accentColor}; text-decoration: none;">${email}</a></div>` : ''}
        ${website ? `<div>🌐 <a href="https://${website}" style="color: #475569; text-decoration: none;">${website}</a></div>` : ''}
      </div>

      ${(linkedinUrl || twitterUrl) ? `
      <div style="margin-top: 8px; font-size: 11px;">
        ${linkedinUrl ? `<a href="https://${linkedinUrl}" style="color: ${accentColor}; font-weight: bold; text-decoration: none; margin-right: 10px;">LinkedIn &rarr;</a>` : ''}
        ${twitterUrl ? `<a href="https://${twitterUrl}" style="color: ${accentColor}; font-weight: bold; text-decoration: none;">Twitter/X &rarr;</a>` : ''}
      </div>
      ` : ''}
    </td>
  </tr>
</table>`;
    }

    // Layout 2: Modern Avatar Card
    if (templateLayout === 'modern-avatar') {
      return `
<table cellpadding="0" cellspacing="0" border="0" style="font-family: Arial, sans-serif; font-size: 13px; color: #1e293b;">
  <tr>
    ${avatarUrl ? `
    <td style="padding-right: 16px; vertical-align: middle;">
      <img src="${avatarUrl}" width="70" height="70" style="border-radius: 12px; object-fit: cover; display: block;" alt="${name}" />
    </td>
    ` : ''}
    <td style="vertical-align: middle;">
      <div style="font-size: 17px; font-weight: bold; color: #0f172a;">${name}</div>
      <div style="color: ${accentColor}; font-size: 13px; font-weight: 600;">${jobTitle} at ${company}</div>
      <div style="font-family: ${font}; font-size: 22px; color: #334155; margin: 4px 0;">${name}</div>
      <div style="color: #64748b; font-size: 12px;">
        ${email} &bull; ${phone} &bull; <a href="https://${website}" style="color: ${accentColor}; text-decoration: none; font-weight: 600;">${website}</a>
      </div>
    </td>
  </tr>
</table>`;
    }

    // Layout 3: Executive Border Line
    if (templateLayout === 'executive-border') {
      return `
<div style="font-family: Georgia, serif; font-size: 13px; color: #0f172a; padding: 10px 0; border-top: 2px solid ${accentColor}; border-bottom: 1px solid #e2e8f0; max-width: 460px;">
  <div style="font-size: 18px; font-weight: bold; font-family: ${font}; color: ${accentColor};">${name}</div>
  <div style="font-size: 14px; font-weight: bold; margin-top: 2px; font-family: Arial, sans-serif;">${name}</div>
  <div style="font-size: 12px; color: #64748b; margin-bottom: 8px; font-family: Arial, sans-serif;">${jobTitle} &bull; <strong>${company}</strong></div>
  <div style="font-size: 11px; font-family: Arial, sans-serif; color: #475569;">
    Tel: ${phone} &nbsp;|&nbsp; Mail: <a href="mailto:${email}" style="color: ${accentColor}; text-decoration: none;">${email}</a> &nbsp;|&nbsp; Web: ${website}
  </div>
</div>`;
    }

    // Layout 4: Compact Single Line
    return `
<div style="font-family: Arial, sans-serif; font-size: 13px; color: #1e293b; border-left: 3px solid ${accentColor}; padding-left: 12px;">
  <strong style="color: #0f172a; font-size: 14px;">${name}</strong> &bull; <span style="color: ${accentColor}; font-weight: 600;">${jobTitle}</span> &bull; <span>${company}</span><br/>
  <span style="font-size: 12px; color: #64748b;">Phone: ${phone} | Email: ${email} | Website: ${website}</span>
</div>`;
  };

  const currentHtml = generateHtml();

  const handleCopyVisual = () => {
    const node = document.getElementById('email-sig-preview');
    if (node) {
      const range = document.createRange();
      range.selectNode(node);
      const selection = window.getSelection();
      if (selection) {
        selection.removeAllRanges();
        selection.addRange(range);
        document.execCommand('copy');
        selection.removeAllRanges();
        setCopiedVisual(true);
        setTimeout(() => setCopiedVisual(false), 2000);
      }
    }
  };

  const handleCopyHtmlCode = () => {
    navigator.clipboard.writeText(currentHtml.trim());
    setCopiedHtml(true);
    setTimeout(() => setCopiedHtml(false), 2000);
  };

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "Free HTML Email Signature Generator",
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
            "name": "Free Email Signature Generator",
            "item": "https://handwrittensignaturegenerator.org/email-signature-generator"
          }
        ]
      },
      {
        "@type": "HowTo",
        "name": "How to Add an HTML Signature to Gmail",
        "step": [
          {
            "@type": "HowToStep",
            "name": "Copy Formatted Signature",
            "text": "Click 'Copy Formatted Signature' button to place the styled HTML table onto your clipboard."
          },
          {
            "@type": "HowToStep",
            "name": "Open Gmail Settings",
            "text": "In Gmail, click the Gear icon (Settings) in the top right, then select 'See all settings'."
          },
          {
            "@type": "HowToStep",
            "name": "Paste in Signature Section",
            "text": "Scroll down to the 'Signature' box, click 'Create new', click inside the box, and press Ctrl+V (Cmd+V on Mac) to paste."
          }
        ]
      }
    ]
  };

  const emailFaqs = [
    {
      question: "How do I paste this signature into Gmail?",
      answer: "Click the **'Copy Formatted Signature'** button. Open Gmail, go to **Settings (Gear icon) > See all settings > General > Signature**. Click 'Create new', click inside the signature box, and press **Ctrl+V** (or **Cmd+V** on Mac) to paste your formatted signature."
    },
    {
      question: "How do I add this signature to Microsoft Outlook?",
      answer: "Open Outlook, go to **File > Options > Mail > Signatures**. Click **New**, type a name for the signature, and paste (Ctrl+V) the copied signature into the editor box."
    },
    {
      question: "Can I use my own photo avatar or company logo?",
      answer: "Yes! Paste any public image URL (from LinkedIn, Unsplash, Google Drive, or your company site) into the **Avatar / Logo URL** field above to include your headshot."
    },
    {
      question: "Why should I include a handwritten style mark in my email footer?",
      answer: "Adding a handwritten signature mark to your professional email footer humanizes your messages, increases response rates by up to 22%, and builds instant trust with prospective clients."
    }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <SEO
        title="Free HTML Email Signature Generator (Gmail & Outlook Compatible)"
        description="Create a professional HTML email signature with a handwritten signature mark in seconds. 100% free, no watermark, works with Gmail, Outlook, and Apple Mail."
        canonicalUrl="https://handwrittensignaturegenerator.org/email-signature-generator"
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumbs items={[{ label: 'Email Signature Generator' }]} />

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-4">
            <Mail size={14} /> 100% Free HTML Email Signature Builder
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Free HTML Email Signature Generator
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
            Design a clean, high-converting email footer with your contact details, brand accent colors, and a personalized signature mark.
          </p>
        </div>

        {/* Interactive Workspace */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xl overflow-hidden mb-12 flex flex-col lg:flex-row">
          
          {/* Form Controls */}
          <div className="w-full lg:w-1/2 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-gray-100 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <Sparkles size={18} className="text-blue-500" /> Customize Your Signature Details
            </h2>

            {/* Template Layout Switcher */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                Layout Template Style
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'classic-sidebar', name: 'Classic Sidebar' },
                  { id: 'modern-avatar', name: 'Modern Avatar' },
                  { id: 'executive-border', name: 'Executive Line' },
                  { id: 'compact-line', name: 'Compact One-Line' }
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setConfig({ ...config, templateLayout: t.id as any })}
                    className={`py-2 px-2.5 rounded-xl border text-xs font-bold transition-all ${
                      config.templateLayout === t.id
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 shadow-sm'
                        : 'border-gray-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand Accent Color Selector */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                Brand Accent Color
              </label>
              <div className="flex items-center gap-2 overflow-x-auto py-1">
                {ACCENT_COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => setConfig({ ...config, accentColor: c.hex })}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                    className={`w-7 h-7 rounded-full transition-transform flex items-center justify-center ${
                      config.accentColor === c.hex ? 'scale-110 ring-2 ring-offset-2 ring-blue-500 dark:ring-offset-slate-900' : 'opacity-90 hover:scale-105'
                    }`}
                  >
                    {config.accentColor === c.hex && <Check size={12} className="text-white drop-shadow" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1 flex items-center gap-1.5">
                  <User size={14} /> Full Name
                </label>
                <input
                  name="name"
                  value={config.name}
                  onChange={handleChange}
                  placeholder="e.g. Sarah Connor"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1 flex items-center gap-1.5">
                    <Briefcase size={14} /> Job Title
                  </label>
                  <input
                    name="jobTitle"
                    value={config.jobTitle}
                    onChange={handleChange}
                    placeholder="e.g. Marketing Director"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1 flex items-center gap-1.5">
                    <Building size={14} /> Company
                  </label>
                  <input
                    name="company"
                    value={config.company}
                    onChange={handleChange}
                    placeholder="e.g. Acme Corp"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1 flex items-center gap-1.5">
                    <Phone size={14} /> Phone Number
                  </label>
                  <input
                    name="phone"
                    value={config.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1 flex items-center gap-1.5">
                    <Mail size={14} /> Work Email
                  </label>
                  <input
                    name="email"
                    value={config.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1 flex items-center gap-1.5">
                  <Globe size={14} /> Website
                </label>
                <input
                  name="website"
                  value={config.website}
                  onChange={handleChange}
                  placeholder="www.company.com"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1 flex items-center gap-1.5">
                  <Camera size={14} /> Avatar / Photo Image URL
                </label>
                <input
                  name="avatarUrl"
                  value={config.avatarUrl || ''}
                  onChange={handleChange}
                  placeholder="https://example.com/photo.jpg"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
              </div>

              {/* Font Style Selection */}
              <div className="pt-2">
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                  Signature Handwritten Typography
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setSigStyle('script')}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                      sigStyle === 'script'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400'
                        : 'border-gray-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Handwritten
                  </button>
                  <button
                    type="button"
                    onClick={() => setSigStyle('classic')}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                      sigStyle === 'classic'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400'
                        : 'border-gray-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Classic Serif
                  </button>
                  <button
                    type="button"
                    onClick={() => setSigStyle('minimal')}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                      sigStyle === 'minimal'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400'
                        : 'border-gray-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Minimal Sans
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Live Preview & Export Area */}
          <div className="w-full lg:w-1/2 bg-slate-50 dark:bg-slate-950 p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">Live Email Signature Preview</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                  Ready to Copy
                </span>
              </div>

              {/* Render Box */}
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-md min-h-[220px] flex items-center justify-center overflow-x-auto">
                <div id="email-sig-preview" dangerouslySetInnerHTML={{ __html: currentHtml }} />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-slate-800 space-y-3">
              <button
                onClick={handleCopyVisual}
                className="w-full py-3.5 px-6 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
              >
                {copiedVisual ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
                {copiedVisual ? "Copied Formatted Signature to Clipboard!" : "Copy Formatted Signature (for Gmail/Outlook)"}
              </button>

              <button
                onClick={handleCopyHtmlCode}
                className="w-full py-3 px-6 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold rounded-xl transition-all flex items-center justify-center gap-2 text-xs"
              >
                {copiedHtml ? <Check size={16} className="text-emerald-500" /> : <Code size={16} />}
                {copiedHtml ? "HTML Source Code Copied!" : "Copy Raw HTML Source Code"}
              </button>
              
              <div className="flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
                <ShieldCheck size={14} className="text-blue-500" />
                <span>100% Free &bull; No watermark &bull; Works in 1-click</span>
              </div>
            </div>

          </div>

        </div>

        {/* Step-by-Step Installation Guides */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-8 mb-12 shadow-sm">
          <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <HelpCircle className="text-blue-600" size={22} /> How to Install Your Signature in 3 Easy Steps
          </h2>

          {/* Email Client Tabs */}
          <div className="flex border-b border-gray-100 dark:border-slate-800 mb-6 gap-2">
            {[
              { id: 'gmail', label: 'Gmail Settings' },
              { id: 'outlook', label: 'Microsoft Outlook' },
              { id: 'apple', label: 'Apple Mail (Mac / iPhone)' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-3 px-4 font-bold text-sm transition-all border-b-2 ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            {activeTab === 'gmail' && (
              <ol className="space-y-3 list-decimal pl-5">
                <li>Click <strong>"Copy Formatted Signature"</strong> button above.</li>
                <li>Open <strong>Gmail</strong> in your browser, click the <strong>Gear icon (Settings) &gt; See all settings</strong>.</li>
                <li>Under the <strong>General</strong> tab, scroll down to the <strong>Signature</strong> section and click <strong>Create new</strong>.</li>
                <li>Click inside the signature text editor and press <strong>Ctrl+V</strong> (or <strong>Cmd+V</strong> on Mac) to paste.</li>
                <li>Scroll to the bottom and click <strong>Save Changes</strong>.</li>
              </ol>
            )}

            {activeTab === 'outlook' && (
              <ol className="space-y-3 list-decimal pl-5">
                <li>Click <strong>"Copy Formatted Signature"</strong> button above.</li>
                <li>Open <strong>Microsoft Outlook</strong>, go to <strong>File &gt; Options &gt; Mail &gt; Signatures</strong>.</li>
                <li>Click <strong>New</strong>, type a name for your signature, and click in the signature box.</li>
                <li>Press <strong>Ctrl+V</strong> (or <strong>Cmd+V</strong>) to paste the formatted signature.</li>
                <li>Set default signature for new messages and click <strong>OK</strong>.</li>
              </ol>
            )}

            {activeTab === 'apple' && (
              <ol className="space-y-3 list-decimal pl-5">
                <li>Click <strong>"Copy Formatted Signature"</strong> button above.</li>
                <li>Open <strong>Apple Mail</strong> on your Mac, go to <strong>Mail &gt; Settings &gt; Signatures</strong>.</li>
                <li>Select your email account and click the <strong>+</strong> icon to add a new signature.</li>
                <li>Uncheck "Always match my default message font", then paste (<strong>Cmd+V</strong>) into the right box.</li>
              </ol>
            )}
          </div>
        </div>

        {/* FAQs */}
        <FAQ items={emailFaqs} />

      </div>
    </div>
  );
};

export default EmailSignatureGenerator;
