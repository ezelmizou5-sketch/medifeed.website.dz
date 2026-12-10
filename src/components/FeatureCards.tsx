"use client";
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { getTranslations } from '@/lib/i18n';

const featureIcons = [
  (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
      <path d="M14 38V22l10-7 10 7v16" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <rect x="19" y="28" width="10" height="10" rx="1" stroke="white" strokeWidth="1.8" />
      <circle cx="24" cy="16" r="3.5" stroke="white" strokeWidth="1.8" />
      <path d="M8 38h32" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
      <circle cx="24" cy="24" r="16" stroke="white" strokeWidth="2" />
      <path d="M16 24l6 6 10-10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 8v4M24 36v4M8 24h4M36 24h4" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
      <rect x="6" y="20" width="36" height="22" rx="3" stroke="white" strokeWidth="2" />
      <path d="M6 26l18-14 18 14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="19" y="28" width="10" height="14" rx="1.5" stroke="white" strokeWidth="1.8" />
      <circle cx="34" cy="14" r="5" fill="white" opacity="0.25" stroke="white" strokeWidth="1.8" />
      <path d="M34 11.5v2.5l1.5 1.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
];

const cardAccents = ['from-primary to-primary-dark', 'from-primary-dark to-dark', 'from-accent to-earth'];

export default function FeatureCards() {
  const { language } = useLanguage();
  const t = getTranslations(language);

  return (
    <div className="relative z-20 -mt-14 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {t?.features?.map((feature, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-xl p-6 group cursor-default transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br ${cardAccents?.[i]}`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              {/* Background texture */}
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `radial-gradient(circle at 80% 20%, white 1px, transparent 1px)`,
                  backgroundSize: '24px 24px',
                }}
              />
              <div className="relative z-10 flex items-start gap-4">
                <div className="w-12 h-12 flex-shrink-0 bg-white/15 rounded-xl flex items-center justify-center p-2.5 group-hover:bg-white/25 transition-colors duration-300">
                  {featureIcons?.[i]}
                </div>
                <div>
                  <h3 className="font-heading font-700 text-white text-base leading-tight mb-0.5">
                    {feature?.title}
                  </h3>
                  <p className="font-body font-400 text-white/70 text-sm leading-snug">
                    {feature?.subtitle}
                  </p>
                </div>
              </div>
              <div className="absolute bottom-0 right-0 w-20 h-20 rounded-full bg-white/5 -mr-6 -mb-6" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
