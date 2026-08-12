import React, { useState } from 'react';
import { Sparkles, Check, ArrowRight, X, PenTool, Shield, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface SignatureStyleQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SignatureStyleQuizModal: React.FC<SignatureStyleQuizModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [profession, setProfession] = useState('');
  const [vibe, setVibe] = useState('');
  const [speed, setSpeed] = useState('');
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleFinish = (targetStylePath: string) => {
    onClose();
    navigate(targetStylePath);
  };

  const getRecommendation = () => {
    if (vibe === 'executive' || profession === 'ceo') {
      return {
        title: 'Executive CEO Scribble',
        desc: 'Authoritative, fast, and confidential. Ideal for high-level agreements and corporate leadership.',
        path: '/style/executive-signature-generator',
        font: 'Great Vibes'
      };
    }
    if (vibe === 'formal' || profession === 'artist') {
      return {
        title: 'Calligraphy & Formal Loop',
        desc: 'Elegant, ornate, and high-contrast. Perfect for wedding stationery, certifications, and photography watermarks.',
        path: '/style/calligraphy-signature-generator',
        font: 'Pinyon Script'
      };
    }
    if (vibe === 'casual') {
      return {
        title: 'Cool Handwriting Cursive',
        desc: 'Natural, friendly, and authentic. Mimics everyday pen-on-paper signing.',
        path: '/style/cool-signature-generator',
        font: 'Caveat'
      };
    }
    return {
      title: 'Modern Cursive Script',
      desc: 'Balanced, legible, and highly versatile for everyday contracts and email signatures.',
      path: '/style/cursive-signature-generator',
      font: 'Cedarville Cursive'
    };
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-2xl max-w-lg w-full p-6 md:p-8 relative overflow-hidden">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X size={20} />
        </button>

        {step <= 3 && (
          <div className="mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-xs font-bold mb-3">
              <Sparkles size={14} /> Step {step} of 3
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              ></div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h3 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-2">
              What is your primary profession or goal?
            </h3>
            <p className="text-xs text-slate-500 mb-6">We'll tailor font weight and stroke speed recommendations for your field.</p>

            <div className="space-y-2.5">
              {[
                { id: 'business', label: 'Business Professional / Management' },
                { id: 'ceo', label: 'Executive, Lawyer, or Founder' },
                { id: 'artist', label: 'Creative, Photographer, or Designer' },
                { id: 'daily', label: 'General / Personal Use' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => {
                    setProfession(opt.id);
                    setStep(2);
                  }}
                  className="w-full p-3.5 text-left bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/60 border border-gray-200 dark:border-slate-700 hover:border-blue-500 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 transition-all flex items-center justify-between"
                >
                  <span>{opt.label}</span>
                  <ArrowRight size={16} className="text-slate-400" />
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-2">
              What vibe best describes your personal style?
            </h3>
            <p className="text-xs text-slate-500 mb-6">Select the aesthetic impression you want your signature to leave.</p>

            <div className="space-y-2.5">
              {[
                { id: 'executive', label: 'Executive & Fast Scribble (High Velocity)' },
                { id: 'formal', label: 'Formal & Decorative Calligraphy' },
                { id: 'casual', label: 'Casual, Friendly & Organic' },
                { id: 'minimal', label: 'Clean & Minimalist' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => {
                    setVibe(opt.id);
                    setStep(3);
                  }}
                  className="w-full p-3.5 text-left bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/60 border border-gray-200 dark:border-slate-700 hover:border-blue-500 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 transition-all flex items-center justify-between"
                >
                  <span>{opt.label}</span>
                  <ArrowRight size={16} className="text-slate-400" />
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 className="text-xl font-serif font-bold text-slate-900 dark:text-white mb-2">
              How do you prefer your signature layout?
            </h3>
            <p className="text-xs text-slate-500 mb-6">Choose between full name cursive or compact initials.</p>

            <div className="space-y-2.5">
              {[
                { id: 'fullname', label: 'Full Name Cursive (Standard)' },
                { id: 'initials', label: 'Compact Initials (e.g. J.S.)' },
                { id: 'flourish', label: 'Full Name with Underline Flourish' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => {
                    setSpeed(opt.id);
                    setStep(4);
                  }}
                  className="w-full p-3.5 text-left bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/60 border border-gray-200 dark:border-slate-700 hover:border-blue-500 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 transition-all flex items-center justify-between"
                >
                  <span>{opt.label}</span>
                  <ArrowRight size={16} className="text-slate-400" />
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="text-center py-2">
            <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-200 dark:border-emerald-800">
              <Check size={28} />
            </div>

            <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-2">
              Your Recommended Style:
            </h3>

            <div className="bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl border border-gray-200 dark:border-slate-700 mb-6 text-left">
              <h4 className="font-bold text-blue-600 dark:text-blue-400 text-lg mb-1 flex items-center gap-2">
                <PenTool size={18} /> {getRecommendation().title}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                {getRecommendation().desc}
              </p>
              <div className="text-[11px] font-bold text-slate-400 uppercase">
                Recommended Font: <span className="text-slate-700 dark:text-slate-200">{getRecommendation().font}</span>
              </div>
            </div>

            <button
              onClick={() => handleFinish(getRecommendation().path)}
              className="w-full py-3.5 px-6 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Sparkles size={18} /> Try This Signature Style Now
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default SignatureStyleQuizModal;
