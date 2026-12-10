"use client";
import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { getTranslations } from '@/lib/i18n';

const newsImages = [
  { image: "https://img.rocket.new/generatedImages/rocket_gen_img_48f08616d-1788784596031.png", alt: "Stand MEDIFEED au Salon International de l\'Élevage et de l\'Agro-Business 2025" },
  { image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d2e5d377-1783435685333.png", alt: 'Présentation MEDIFEED au Congrès National de Médecine Vétérinaire' },
  { image: "https://img.rocket.new/generatedImages/rocket_gen_img_40373a784-1788784598110.png", alt: 'Lancement du nouveau produit MEDIBROIL Pro de MEDIFEED' },
  { image: "https://img.rocket.new/generatedImages/rocket_gen_img_4256c20b7-1788784598366.png", alt: "Session de formation technique MEDIFEED avec l\'association régionale des éleveurs" },
];

export default function NewsSection() {
  const { language } = useLanguage();
  const t = getTranslations(language);
  const news = t?.news;

  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref?.current) observer?.observe(ref?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="news" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <div className="w-5 h-px bg-accent" />
              <span className="text-accent font-body font-600 text-xs tracking-[0.15em] uppercase italic">{news?.eyebrow}</span>
            </div>
            <h2 className="font-heading font-800 text-dark text-3xl md:text-[40px] tracking-tight leading-[1.1]">
              {news?.heading}
            </h2>
          </div>
        </div>

        {/* News Grid — asymmetric layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {news?.items?.map((item, i) => (
            <div
              key={i}
              className={`group cursor-pointer rounded-xl2 overflow-hidden bg-surface border border-secondary hover:border-primary/30 hover:shadow-card-hover transition-all duration-400 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } ${i === 0 ? 'md:col-span-2 lg:col-span-2' : ''}`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              {/* Image */}
              <div className={`relative overflow-hidden ${i === 0 ? 'h-56 md:h-64' : 'h-44'}`}>
                <img
                  src={newsImages?.[i]?.image}
                  alt={newsImages?.[i]?.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span className="absolute top-3 right-3 bg-white/90 text-dark text-xs font-body font-600 px-2.5 py-1 rounded-full">
                  {item?.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-center gap-1.5 mb-2">
                  <div className="w-1 h-1 rounded-full bg-primary" />
                  <span className="font-body font-500 text-primary text-xs">{item?.month} {item?.date}, {item?.year}</span>
                </div>
                <h3 className={`font-heading font-700 text-dark leading-snug group-hover:text-primary transition-colors duration-200 tracking-tight ${i === 0 ? 'text-base' : 'text-sm'}`}>
                  {item?.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}