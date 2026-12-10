"use client";
import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { getTranslations } from '@/lib/i18n';

export default function StatsSection() {
  const { language } = useLanguage();
  const t = getTranslations(language);

  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref?.current) observer?.observe(ref?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="py-20 relative overflow-hidden"
      style={{ backgroundColor: '#141210' }}
    >
      {/* Blurry chickens and cows background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1600&q=80')`,
          filter: 'blur(6px)',
          transform: 'scale(1.05)',
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(90,158,26,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(90,158,26,0.5) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden">
          {t?.stats?.map((stat, i) => (
            <div
              key={i}
              className={`bg-dark-light px-8 py-10 text-center transition-all duration-700 hover:bg-primary/10 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className="font-heading font-800 text-white text-4xl md:text-5xl mb-2 tracking-tight">
                {stat?.value}<span className="text-primary">{stat?.suffix}</span>
              </div>
              <div className="w-8 h-0.5 bg-primary/50 mx-auto mb-2" />
              <p className="font-body font-400 text-white/50 text-sm">{stat?.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
