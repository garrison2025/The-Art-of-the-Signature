import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Download, PenTool, Check, ArrowRight, ShieldCheck, FileText } from 'lucide-react';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import FAQ from '../FAQ';
import { FONT_OPTIONS } from '../../constants';

const GeneradorDeFirmasPage: React.FC = () => {
  const [typedName, setTypedName] = useState('Carlos Mendoza');

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "Generador de Firmas Manuscritas Gratis",
        "applicationCategory": "DesignApplication",
        "operatingSystem": "All",
        "inLanguage": "es",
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
            "name": "Inicio",
            "item": "https://handwrittensignaturegenerator.org"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Generador de Firmas",
            "item": "https://handwrittensignaturegenerator.org/generador-de-firmas"
          }
        ]
      }
    ]
  };

  const faqsEs = [
    {
      question: "¿Cómo crear una firma manuscrita digital gratis?",
      answer: "Escribe tu nombre en la casilla de arriba o dibuja tu firma con el ratón o la pantalla táctil de tu móvil. Elige el estilo de letra cursiva o caligrafía y descarga la imagen PNG con fondo transparente."
    },
    {
      question: "¿Es legal la firma digital generada en esta plataforma?",
      answer: "Sí. Bajo las normativas eIDAS en Europa y la ley ESIGN en EE.UU., las firmas electrónicas manuscritas tienen validez legal para contratos comerciales, cartas de oferta y documentos PDF."
    },
    {
      question: "¿Mis documentos y firmas están protegidos?",
      answer: "100% privados. Todo el procesamiento de la firma y lectura de archivos PDF se realiza localmente en tu navegador. Ninguna firma ni contrato se envía a servidores externos."
    }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors" lang="es">
      <SEO
        title="Generador de Firmas Manuscritas Gratis (Firma Digital en Transparente PNG)"
        description="Crea tu firma manuscrita gratis online. Escribe o dibuja tu firma digital cursiva para documentos PDF, correo electrónico y contratos. Sin registro."
        canonicalUrl="https://handwrittensignaturegenerator.org/generador-de-firmas"
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumbs items={[{ label: 'Generador de Firmas' }]} />

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold mb-4">
            <Sparkles size={14} /> 100% Gratis • Fondo Transparente PNG
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Generador de Firmas Manuscritas Gratis
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
            Escribe tu nombre o dibuja a mano alzada para crear una firma digital profesional en segundos. Descarga en alta resolución PNG sin marcas de agua.
          </p>
        </div>

        {/* Live Generator Input */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 shadow-xl mb-12 max-w-2xl mx-auto">
          <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Escribe tu Nombre para Probar Estilos</label>
          <input
            type="text"
            value={typedName}
            onChange={(e) => setTypedName(e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-semibold text-base focus:outline-none focus:ring-2 focus:ring-blue-500 mb-6"
            placeholder="Ejemplo: Carlos Mendoza"
          />

          <div className="p-6 bg-slate-50 dark:bg-slate-950 rounded-xl border border-gray-100 dark:border-slate-800 text-center min-h-[110px] flex items-center justify-center mb-6">
            <span
              style={{ fontFamily: FONT_OPTIONS[0].fontFamily, fontSize: '2.75rem' }}
              className="text-slate-900 dark:text-white select-none whitespace-nowrap"
            >
              {typedName || 'Tu Firma'}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/"
              className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all text-center flex items-center justify-center gap-2"
            >
              <PenTool size={16} /> Diseñar Firma Personalizada
            </Link>
            <Link
              to="/sign-pdf-online"
              className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-xl text-sm transition-all text-center flex items-center justify-center gap-2"
            >
              <FileText size={16} /> Firmar PDF Gratis
            </Link>
          </div>
        </div>

        {/* Benefits Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold mb-3">
              1
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">Sin Registro ni Pagos</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Sin suscripciones mensuales ni límites de uso. Crea firmas ilimitadas para tus documentos.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold mb-3">
              2
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">PNG Transparente HD</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Exporta tu firma con fondo transparente para pegar sobre cualquier archivo Word, Google Docs o PDF.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold mb-3">
              3
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">Privacidad Local Garantizada</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Tus datos no salen de tu ordenador. El procesamiento se ejecuta 100% en tu navegador.
            </p>
          </div>
        </div>

        {/* FAQs */}
        <FAQ items={faqsEs} />
      </div>
    </div>
  );
};

export default GeneradorDeFirmasPage;
