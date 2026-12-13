import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  type?: 'website' | 'article';
  image?: string;
  schema?: object;
  ignoreSiteName?: boolean;
}

const SEO: React.FC<SEOProps> = ({ 
  title, 
  description, 
  canonicalUrl, 
  type = 'website', 
  image = 'https://handwrittensignaturegenerator.org/icon-512.png',
  schema,
  ignoreSiteName = false
}) => {
  const siteName = 'SignCraft';
  const fullTitle = ignoreSiteName ? title : `${title} | ${siteName}`;
  const path = typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') || '/' : '/';
  const currentUrl = canonicalUrl || 'https://handwrittensignaturegenerator.org' + path;
  const language = new URL(currentUrl, 'https://handwrittensignaturegenerator.org').pathname.replace(/\/+$/, '') === '/generador-de-firmas' ? 'es' : 'en';

  return (
    <Helmet htmlAttributes={{ lang: language }}>
      {/* Standard Metadata */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={currentUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:site_name" content={siteName} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Structured Data (JSON-LD) */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;