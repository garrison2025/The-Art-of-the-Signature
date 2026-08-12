import React, { useState, useEffect, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import FontLoader from './components/FontLoader';
import { Loader2 } from 'lucide-react';
import Home from './components/pages/Home'; // Imported directly to prevent LCP flash

// Lazy Load Secondary Pages to reduce initial bundle size
const About = React.lazy(() => import('./components/pages/About'));
const Contact = React.lazy(() => import('./components/pages/Contact'));
const Privacy = React.lazy(() => import('./components/pages/Privacy'));
const Terms = React.lazy(() => import('./components/pages/Terms'));
const BlogList = React.lazy(() => import('./components/pages/BlogList'));
const BlogPost = React.lazy(() => import('./components/pages/BlogPost'));
const NotFound = React.lazy(() => import('./components/pages/NotFound'));
const StyleLandingPage = React.lazy(() => import('./components/pages/StyleLandingPage'));
const FontGallery = React.lazy(() => import('./components/pages/FontGallery'));
const EmailSignatureGenerator = React.lazy(() => import('./components/pages/EmailSignatureGenerator'));
const TransparentSignaturePage = React.lazy(() => import('./components/pages/TransparentSignaturePage'));
const SignatureIdeasPage = React.lazy(() => import('./components/pages/SignatureIdeasPage'));
const SignaturePracticePage = React.lazy(() => import('./components/pages/SignaturePracticePage'));
const PdfSignatureToolPage = React.lazy(() => import('./components/pages/PdfSignatureToolPage'));
const HtmlSitemapPage = React.lazy(() => import('./components/pages/HtmlSitemapPage'));
const DocuSignAlternativePage = React.lazy(() => import('./components/pages/DocuSignAlternativePage'));
const EmailSignatureTemplatesPage = React.lazy(() => import('./components/pages/EmailSignatureTemplatesPage'));
const SignatureForMyNamePage = React.lazy(() => import('./components/pages/SignatureForMyNamePage'));
const LegalSignatureGeneratorPage = React.lazy(() => import('./components/pages/LegalSignatureGeneratorPage'));
const PopularNamesSignaturesPage = React.lazy(() => import('./components/pages/PopularNamesSignaturesPage'));
const MobilePdfSigningGuidePage = React.lazy(() => import('./components/pages/MobilePdfSigningGuidePage'));
const GeneradorDeFirmasPage = React.lazy(() => import('./components/pages/GeneradorDeFirmasPage'));
const PhotographySignaturePage = React.lazy(() => import('./components/pages/PhotographySignaturePage'));
const CalligraphySignaturePage = React.lazy(() => import('./components/pages/CalligraphySignaturePage'));
const InitialSignaturePage = React.lazy(() => import('./components/pages/InitialSignaturePage'));

// Lazy load non-critical UI components
const OnboardingTour = React.lazy(() => import('./components/OnboardingTour'));

// Loading Fallback Component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <Loader2 className="animate-spin text-slate-300" size={32} />
  </div>
);

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Check local storage or system preference
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDarkMode(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-slate-200 dark:selection:bg-slate-700 flex flex-col justify-between transition-colors duration-300">
      <FontLoader />
      
      {/* Defer loading of tour logic */}
      <Suspense fallback={null}>
        <OnboardingTour />
      </Suspense>

      <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      <main className="flex-grow">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/style/:slug" element={<StyleLandingPage />} />
            <Route path="/fonts" element={<FontGallery />} />
            <Route path="/email-signature-generator" element={<EmailSignatureGenerator />} />
            <Route path="/transparent-signature-generator" element={<TransparentSignaturePage />} />
            <Route path="/signature-ideas" element={<SignatureIdeasPage />} />
            <Route path="/signature-practice-sheet" element={<SignaturePracticePage />} />
            <Route path="/sign-pdf-online" element={<PdfSignatureToolPage />} />
            <Route path="/docusign-alternative" element={<DocuSignAlternativePage />} />
            <Route path="/email-signature-templates" element={<EmailSignatureTemplatesPage />} />
            <Route path="/signature-for-my-name" element={<SignatureForMyNamePage />} />
            <Route path="/legal-signature-generator" element={<LegalSignatureGeneratorPage />} />
            <Route path="/popular-name-signatures" element={<PopularNamesSignaturesPage />} />
            <Route path="/sign-pdf-iphone-mobile" element={<MobilePdfSigningGuidePage />} />
            <Route path="/generador-de-firmas" element={<GeneradorDeFirmasPage />} />
            <Route path="/photography-signature-generator" element={<PhotographySignaturePage />} />
            <Route path="/calligraphy-signature-generator" element={<CalligraphySignaturePage />} />
            <Route path="/initial-signature-generator" element={<InitialSignaturePage />} />
            <Route path="/sitemap" element={<HtmlSitemapPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default App;