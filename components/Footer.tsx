import React from 'react';
import { PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="col-span-1 md:col-span-1">
            <Link 
              to="/" 
              className="flex items-center gap-2 mb-4 cursor-pointer group"
            >
               <div className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 p-1 rounded-md transition-colors">
                <PenTool size={16} />
              </div>
              <span className="font-serif font-bold text-slate-900 dark:text-white transition-colors">SignCraft</span>
            </Link>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              The professional standard for digital identity. Create secure, beautiful signatures in seconds.
            </p>
          </div>

          <div className="col-span-1">
            <h4 className="font-serif font-bold text-slate-900 dark:text-white mb-4 text-sm transition-colors">Tools & Fonts</h4>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li><Link to="/fonts" className="hover:text-slate-900 dark:hover:text-slate-200 font-semibold text-blue-600 dark:text-blue-400 transition-colors">Signature Font Gallery</Link></li>
              <li><Link to="/email-signature-generator" className="hover:text-slate-900 dark:hover:text-slate-200 font-semibold text-emerald-600 dark:text-emerald-400 transition-colors">Email Signature Generator</Link></li>
              <li><Link to="/transparent-signature-generator" className="hover:text-slate-900 dark:hover:text-slate-200 font-semibold text-purple-600 dark:text-purple-400 transition-colors">Transparent Signature Remover</Link></li>
              <li><Link to="/signature-ideas" className="hover:text-slate-900 dark:hover:text-slate-200 font-semibold text-amber-600 dark:text-amber-400 transition-colors">Signature Ideas for My Name</Link></li>
              <li><Link to="/signature-practice-sheet" className="hover:text-slate-900 dark:hover:text-slate-200 font-semibold text-indigo-600 dark:text-indigo-400 transition-colors">Cursive Signature Practice Sheet</Link></li>
              <li><Link to="/sign-pdf-online" className="hover:text-slate-900 dark:hover:text-slate-200 font-semibold text-teal-600 dark:text-teal-400 transition-colors">Sign PDF Online Free</Link></li>
              <li><Link to="/docusign-alternative" className="hover:text-slate-900 dark:hover:text-slate-200 font-semibold text-rose-600 dark:text-rose-400 transition-colors">Free DocuSign Alternative</Link></li>
              <li><Link to="/email-signature-templates" className="hover:text-slate-900 dark:hover:text-slate-200 font-semibold text-sky-600 dark:text-sky-400 transition-colors">Email Signature Templates</Link></li>
              <li><Link to="/signature-for-my-name" className="hover:text-slate-900 dark:hover:text-slate-200 font-semibold text-emerald-600 dark:text-emerald-400 transition-colors">Signature for My Name</Link></li>
              <li><Link to="/legal-signature-generator" className="hover:text-slate-900 dark:hover:text-slate-200 font-semibold text-amber-600 dark:text-amber-400 transition-colors">Legal Signature Generator</Link></li>
              <li><Link to="/popular-name-signatures" className="hover:text-slate-900 dark:hover:text-slate-200 font-semibold text-indigo-600 dark:text-indigo-400 transition-colors">Popular Name Signatures</Link></li>
              <li><Link to="/sign-pdf-iphone-mobile" className="hover:text-slate-900 dark:hover:text-slate-200 font-semibold text-blue-600 dark:text-blue-400 transition-colors">Sign PDF on iPhone & Android</Link></li>
              <li><Link to="/generador-de-firmas" className="hover:text-slate-900 dark:hover:text-slate-200 font-semibold text-emerald-600 dark:text-emerald-400 transition-colors">Generador de Firmas (Español)</Link></li>
              <li><Link to="/photography-signature-generator" className="hover:text-slate-900 dark:hover:text-slate-200 font-semibold text-purple-600 dark:text-purple-400 transition-colors">Photography Watermark Signature</Link></li>
              <li><Link to="/calligraphy-signature-generator" className="hover:text-slate-900 dark:hover:text-slate-200 font-semibold text-purple-600 dark:text-purple-400 transition-colors">Calligraphy Signature Generator</Link></li>
              <li><Link to="/initial-signature-generator" className="hover:text-slate-900 dark:hover:text-slate-200 font-semibold text-blue-600 dark:text-blue-400 transition-colors">Initial & Monogram Signature Generator</Link></li>
              <li><Link to="/style/handwriting-signature-generator" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Handwriting Generator</Link></li>
              <li><Link to="/style/cursive-signature-generator" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Cursive Signature</Link></li>
              <li><Link to="/style/calligraphy-signature-generator" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Calligraphy Maker</Link></li>
              <li><Link to="/style/wet-ink-signature-generator" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Wet Ink Style</Link></li>
              <li><Link to="/style/autograph-maker" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Autograph Maker</Link></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-serif font-bold text-slate-900 dark:text-white mb-4 text-sm transition-colors">Popular Guides</h4>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li><Link to="/blog/how-to-add-signature-in-google-docs" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Signature in Google Docs</Link></li>
              <li><Link to="/blog/how-to-add-signature-in-word" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Add Signature in Word</Link></li>
              <li><Link to="/blog/how-to-sign-a-pdf-online-free" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Sign PDF Online Free</Link></li>
              <li><Link to="/blog/how-to-create-email-signature-gmail-outlook" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Gmail & Outlook Signature</Link></li>
              <li><Link to="/blog/signature-ideas-for-my-name-design-guide" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">100+ Signature Ideas</Link></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-serif font-bold text-slate-900 dark:text-white mb-4 text-sm transition-colors">Resources</h4>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li><Link to="/blog" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Blog & Guides</Link></li>
              <li><Link to="/sitemap" className="hover:text-slate-900 dark:hover:text-slate-200 font-semibold text-blue-600 dark:text-blue-400 transition-colors">HTML Sitemap</Link></li>
              <li><Link to="/about" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Contact Support</Link></li>
              <li><Link to="/privacy" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-serif font-bold text-slate-900 dark:text-white mb-4 text-sm transition-colors">Company</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
               SignCraft is a privacy-first, client-side signature tool. We do not store your data.
            </p>
            <div className="text-xs text-slate-400">
                &copy; {new Date().getFullYear()} SignCraft.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;