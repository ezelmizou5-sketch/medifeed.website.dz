"use client";
import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { getTranslations } from '@/lib/i18n';

export default function AboutSection() {
  const { language } = useLanguage();
  const t = getTranslations(language);
  const about = t?.about;

  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {if (entry.isIntersecting) setVisible(true);},
      { threshold: 0.2 }
    );
    if (ref?.current) observer?.observe(ref?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 bg-surface overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image Side */}
          <div
            className={`relative transition-all duration-700 ${
            visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`
            }>

            <div className="relative">
              {/* Decorative background block */}
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-secondary rounded-xl2 z-0" />
              <img
                src="/assets/images/MEDIFEED_ALIMENT_with_bgc-1790083771207.png"
                alt="MEDIFEED nutritionist inspecting poultry feed quality"
                className="relative z-10 w-full h-[460px] object-cover rounded-xl2" />


              {/* Decorative dot grid */}
              <div className="absolute -top-8 -left-8 w-24 h-24 opacity-30 z-0"
              style={{
                backgroundImage: 'radial-gradient(circle, #5A9E1A 1.5px, transparent 1.5px)',
                backgroundSize: '10px 10px'
              }} />

            </div>
          </div>

          {/* Content Side */}
          <div
            className={`transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`
            }>

            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-5 h-px bg-accent" />
              <span className="text-accent font-body font-600 text-xs tracking-[0.15em] uppercase italic">{about?.eyebrow}</span>
            </div>
            <h2 className="font-heading font-800 text-dark text-3xl md:text-[40px] leading-[1.1] tracking-tight mb-3">
              {about?.heading}
            </h2>
            <h3 className="font-heading font-700 text-primary text-xl md:text-2xl leading-snug mb-5">
              {about?.subheading}
            </h3>
            <p className="font-body font-400 text-muted text-base leading-relaxed mb-7">
              {about?.body}
            </p>

            {/* Feature Points */}
            <div className="space-y-3 mb-7">
              {about?.points?.map((point, i) =>
              <div key={i} className="flex items-start gap-3 p-3.5 bg-white rounded-xl border border-secondary hover:border-primary/30 transition-colors duration-200">
                  <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h4 className="font-body font-600 text-sm text-dark leading-snug" style={{ whiteSpace: 'pre-line' }}>{point?.title}</h4>
                </div>
              )}
            </div>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
              {about?.checklist?.map((item, i) =>
              <div key={i} className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-body font-500 text-muted text-sm">{item}</span>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>);

}