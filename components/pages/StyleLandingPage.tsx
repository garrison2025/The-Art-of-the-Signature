import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Star } from 'lucide-react';
import SignatureGenerator from '../SignatureGenerator';
import Features from '../Features';
import HowToUse from '../HowToUse';
import FAQ, { FAQItem } from '../FAQ';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import { SignatureStyle } from '../../types';

interface StyleConfig {
    title: string;
    description: string;
    h1: string;
    intro: string;
    defaultCategory: SignatureStyle;
    faqs: FAQItem[];
}

import styleMetadata from '../../data/style-metadata.json';

const STYLE_MAP: Record<string, StyleConfig> = styleMetadata as Record<string, StyleConfig>;

const StyleLandingPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const config = slug ? STYLE_MAP[slug] : null;

  if (!config) {
      return <Navigate to="/404" replace />;
  }

  // Dynamic Schema Construction with HowTo, FAQPage, and BreadcrumbList
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": config.title,
        "applicationCategory": "DesignApplication",
        "operatingSystem": "Web Browser",
        "url": `https://handwrittensignaturegenerator.org/style/${slug}`,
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
            "name": config.h1,
            "item": `https://handwrittensignaturegenerator.org/style/${slug}`
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": config.faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer.replace(/\*\*/g, '')
          }
        }))
      },
      {
        "@type": "HowTo",
        "name": `How to Generate a ${config.h1.replace('Generator', 'Signature').replace('Maker', 'Signature')}`,
        "description": `A simple guide to creating a ${config.defaultCategory.toLowerCase()} style signature using our free tool.`,
        "step": [
          {
            "@type": "HowToStep",
            "name": "Enter Name",
            "text": `Type your name into the input field to see it rendered in various ${config.defaultCategory.toLowerCase()} fonts.`,
            "url": `https://handwrittensignaturegenerator.org/style/${slug}`
          },
          {
            "@type": "HowToStep",
            "name": "Select Style",
            "text": `Browse the ${config.defaultCategory} category and pick the font that best matches your personal brand.`,
            "url": `https://handwrittensignaturegenerator.org/style/${slug}`
          },
          {
            "@type": "HowToStep",
            "name": "Customize & Download",
            "text": "Adjust color and size, then click 'PNG' to download your transparent signature asset.",
            "url": `https://handwrittensignaturegenerator.org/style/${slug}`
          }
        ]
      }
    ]
  };

  return (
    <>
      <SEO 
        title={config.title} 
        description={config.description}
        schema={schema}
        canonicalUrl={`https://handwrittensignaturegenerator.org/style/${slug}`}
      />
      
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <Breadcrumbs items={[{ label: config.h1, path: `/style/${slug}` }]} />
      </div>

      {/* Hero Section */}
      <div className="relative pt-12 pb-24 px-6 text-center animate-fade-in transition-colors duration-300">
        <div className="inline-flex items-center gap-1.5 bg-blue-50/80 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800/50 px-4 py-1.5 rounded-full mb-8 shadow-sm backdrop-blur-sm transition-colors">
          <Star size={14} className="text-blue-500 fill-blue-500" />
          <span className="text-[11px] font-bold text-blue-700 dark:text-blue-400 tracking-wide uppercase">Specialized Tool</span>
        </div>
        
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-slate-900 dark:text-white mb-6 tracking-tight transition-colors">
          {config.h1}
        </h1>
        
        <p className="max-w-2xl mx-auto text-slate-500 dark:text-slate-400 text-lg leading-relaxed mb-8 transition-colors">
          {config.intro}
        </p>
      </div>

      {/* Generator Tool - Pre-configured */}
      <SignatureGenerator initialCategory={config.defaultCategory} />

      {/* Informational Sections (Reused) */}
      <div className="mt-20">
          <Features />
          <HowToUse />
          {/* Inject Custom FAQs for SEO Relevance */}
          <FAQ customItems={config.faqs} title={`FAQ: ${config.h1}`} />
      </div>
    </>
  );
};

export default StyleLandingPage;