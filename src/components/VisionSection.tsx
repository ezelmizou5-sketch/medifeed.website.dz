"use client";
import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { getTranslations } from '@/lib/i18n';

const visionIcons = [
<svg key="heart" className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
  </svg>,
<svg key="bolt" className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
  </svg>,
<svg key="group" className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
  </svg>];


export default function VisionSection() {
  const { language } = useLanguage();
  const t = getTranslations(language);
  const vision = t?.vision;

  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number>(0);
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
    <section className="py-24 bg-surface" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          {/* Image Side */}
          <div
            className={`relative transition-all duration-700 ${
            visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`
            }>

            <div className="relative">
              <div className="absolute -top-4 -right-4 w-full h-full bg-secondary rounded-xl2 z-0" />
              <img
                src="/assets/images/elevage-de-poules-strasbourg-1794752155644.jpg"
                alt="Poultry farm with hens raised in a breeding facility"
                className="relative z-10 w-full h-[420px] object-cover rounded-xl2" />

            </div>
          </div>

          {/* Content Side */}
          <div
            className={`transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`
            }>

            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-5 h-px bg-accent" />
              <span className="text-accent font-body font-600 text-xs tracking-[0.15em] uppercase italic">{vision?.eyebrow}</span>
            </div>
            <h2 className="font-heading font-800 text-dark text-3xl md:text-[40px] leading-[1.1] tracking-tight mb-4">
              {vision?.heading}
            </h2>
            <p className="font-body font-400 text-muted text-base leading-relaxed mb-8">
              {vision?.body}
            </p>

            {/* Accordion */}
            <div className="space-y-2">
              {vision?.points?.map((point, i) =>
              <div key={i} className={`rounded-xl overflow-hidden border transition-colors duration-200 ${openIndex === i ? 'border-primary/30 bg-white' : 'border-secondary bg-white hover:border-secondary-dark'}`}>
                  <button
                  onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                  className="w-full flex items-center gap-3 px-5 py-4 text-left">

                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${
                  openIndex === i ? 'bg-primary text-white' : 'bg-secondary text-primary'}`
                  }>
                      {visionIcons?.[i]}
                    </div>
                    <h3 className="font-heading font-600 text-dark text-sm flex-1 tracking-tight">{point?.title}</h3>
                    <svg
                    className={`w-4 h-4 text-muted transition-transform duration-200 flex-shrink-0 ${openIndex === i ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24">

                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openIndex === i ? 'max-h-40' : 'max-h-0'}`}>
                    <p className="px-5 pb-4 font-body font-400 text-muted text-sm leading-relaxed">
                      {point?.description}
                    </p>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>);

}