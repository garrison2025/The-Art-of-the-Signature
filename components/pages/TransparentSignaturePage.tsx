import React, { useState, useRef } from 'react';
import { Upload, Sliders, Download, Sparkles, ShieldCheck, RefreshCw, FileImage, Check } from 'lucide-react';
import SEO from '../SEO';
import Breadcrumbs from '../Breadcrumbs';
import FAQ from '../FAQ';
import { processScannedImage, downloadDataUrl } from '../../utils/canvasUtils';

const TransparentSignaturePage: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [threshold, setThreshold] = useState(160);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      await runProcessing(selectedFile, threshold);
    }
  };

  const runProcessing = async (imgFile: File, thresh: number) => {
    setIsProcessing(true);
    try {
      const dataUrl = await processScannedImage(imgFile, thresh);
      setProcessedImage(dataUrl);
    } catch (err) {
      console.error(err);
      alert('Error removing image background.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleThresholdChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setThreshold(val);
    if (file) {
      await runProcessing(file, val);
    }
  };

  const handleDownload = () => {
    if (processedImage) {
      downloadDataUrl(processedImage, 'transparent-signature.png');
    }
  };

  const handleClear = () => {
    setFile(null);
    setProcessedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "Free Transparent Signature Background Remover",
        "applicationCategory": "DesignApplication",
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
            "name": "Transparent Signature Generator",
            "item": "https://handwrittensignaturegenerator.org/transparent-signature-generator"
          }
        ]
      },
      {
        "@type": "HowTo",
        "name": "How to Convert a Paper Signature Photo to a Transparent PNG",
        "step": [
          {
            "@type": "HowToStep",
            "name": "Upload Signature Photo",
            "text": "Take a photo or scan of your handwritten wet-ink signature on white paper and upload it."
          },
          {
            "@type": "HowToStep",
            "name": "Adjust Contrast Threshold",
            "text": "Use the contrast threshold slider to sharpen pen lines and eliminate paper background shadow."
          },
          {
            "@type": "HowToStep",
            "name": "Download Transparent PNG",
            "text": "Click Download Transparent PNG to save a crisp vector-like signature file for Word, Google Docs, or PDFs."
          }
        ]
      }
    ]
  };

  const faqs = [
    {
      question: "How do I make a scanned signature transparent?",
      answer: "Simply upload a photo or scan of your paper signature using our tool above. Our client-side image processing algorithm automatically converts paper background white/gray pixels into 100% transparent PNG pixels."
    },
    {
      question: "Is my signature photo uploaded to any server?",
      answer: "No! All image processing happens 100% locally inside your web browser using HTML5 Canvas. Your signature photo never leaves your computer or phone."
    },
    {
      question: "What file formats work best for transparent signatures?",
      answer: "PNG is the ideal format because it supports alpha-channel transparency. Our tool outputs a high-resolution, transparent PNG ready to overlay onto Word documents, PDFs, or contracts."
    }
  ];

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors">
      <SEO
        title="Transparent Signature Generator - Remove Background from Signature Photo"
        description="Convert photos or scans of wet signatures into clean transparent PNGs online. 100% free, 100% private, no image uploads to external servers."
        canonicalUrl="https://handwrittensignaturegenerator.org/transparent-signature-generator"
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumbs items={[{ label: 'Transparent Signature Generator' }]} />

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-4">
            <Sparkles size={14} /> 100% Client-Side Privacy Protection
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Transparent Signature Background Remover
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">
            Convert a paper signature photo or scan into a clean, transparent PNG in seconds. Perfect for inserting wet-ink signatures into Word, Google Docs, and PDFs.
          </p>
        </div>

        {/* Converter Tool Card */}
        <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 md:p-8 shadow-xl mb-12">
          {!file ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-gray-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 rounded-2xl p-10 text-center cursor-pointer transition-all bg-slate-50/50 dark:bg-slate-950/50 group"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-md">
                <Upload size={28} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Upload Paper Signature Photo
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-4">
                Drag & drop a photo of your signature or click to browse (JPG, PNG, WEBP)
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <FileImage size={14} /> White background paper works best
              </span>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Preview Canvas Display */}
              <div className="relative rounded-2xl border border-gray-200 dark:border-slate-800 p-8 flex items-center justify-center min-h-[220px] bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]">
                {isProcessing ? (
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 font-medium">
                    <RefreshCw className="animate-spin text-blue-500" size={20} />
                    <span>Removing paper background...</span>
                  </div>
                ) : processedImage ? (
                  <img
                    src={processedImage}
                    alt="Transparent Signature"
                    className="max-h-48 object-contain drop-shadow-md"
                  />
                ) : null}
              </div>

              {/* Threshold Controls */}
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-gray-200 dark:border-slate-800">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase flex items-center gap-1.5">
                    <Sliders size={14} /> Threshold / Ink Sharpening: {threshold}
                  </label>
                  <span className="text-[11px] text-slate-400">Slide to remove faint paper shadows</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="230"
                  value={threshold}
                  onChange={handleThresholdChange}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleDownload}
                  disabled={!processedImage}
                  className="flex-1 py-3.5 px-6 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Download size={18} /> Download Transparent PNG
                </button>
                <button
                  onClick={handleClear}
                  className="py-3.5 px-5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-xl transition-colors"
                >
                  Upload New Photo
                </button>
              </div>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-gray-100 dark:border-slate-800 flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <ShieldCheck size={14} className="text-emerald-500" />
            <span>100% Private Client-Side Canvas Processing • Zero Server Uploads</span>
          </div>
        </div>

        {/* Informational Guide */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-8 md:p-12 mb-12">
          <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-4">
            Why Do You Need a Transparent PNG Signature?
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">
            When you take a photo of a signature on paper with a smartphone, the background is rarely pure white—it usually has gray shadows, yellow lighting, or paper texture. If you paste that image directly over a contract signature line in Microsoft Word, Google Docs, or a PDF, the solid white rectangle creates an awkward white block that obscures document text.
          </p>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            By removing the background and saving as an <strong>alpha-channel transparent PNG</strong>, your digital signature rests naturally directly over the signature line, preserving document professionalism.
          </p>
        </div>

        {/* FAQs */}
        <FAQ items={faqs} />
      </div>
    </div>
  );
};

export default TransparentSignaturePage;
