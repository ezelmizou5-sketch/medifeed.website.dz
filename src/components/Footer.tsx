"use client";
import React from 'react';

import { useLanguage } from '@/context/LanguageContext';
import { getTranslations } from '@/lib/i18n';
import Link from 'next/link';

export default function Footer() {
  const { language } = useLanguage();
  const t = getTranslations(language);
  const footer = t?.footer;

  return (
    <footer style={{ backgroundColor: '#0E0C0A' }}>
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center shadow-green">
                <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none">
                  <circle cx="10" cy="20" r="6" fill="white" opacity="0.95" />
                  <circle cx="22" cy="14" r="5" fill="white" opacity="0.7" />
                  <circle cx="30" cy="22" r="4" fill="white" opacity="0.5" />
                  <path d="M10 20 Q16 10 22 14 Q26 18 30 22" stroke="white" strokeWidth="1.5" fill="none" />
                </svg>
              </div>
              <div>
                <span className="font-heading font-800 text-xl text-white leading-none tracking-tight">
                  MEDI<span className="text-primary">FEED</span>
                </span>
                <div className="text-[9px] font-body font-500 text-white/40 tracking-[0.15em] uppercase mt-0.5">{footer?.tagline}</div>
              </div>
            </div>

            <p className="font-body font-400 text-white/50 text-sm leading-relaxed mb-6">
              {footer?.description}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-2 mb-5">
              {[
              { label: 'Facebook', icon: <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /> }]?.map((social) =>
              <a key={social?.label} href="https://www.facebook.com/profile.php?id=61593373193530" target="_blank" rel="noopener noreferrer" aria-label={social?.label} className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center hover:bg-primary transition-colors duration-300">
                  <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">{social?.icon}</svg>
                </a>
              )}
            </div>

            <div className="flex items-center gap-2">
              <svg className="w-3.5 h-3.5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <span className="font-body font-400 text-white/50 text-sm">contact@medifeed.dz</span>
            </div>
          </div>

          {/* Products */}
          <div>
            <h2 className="font-heading font-700 text-white text-sm mb-4 tracking-tight">{footer?.ourProducts}</h2>
            <div className="w-6 h-0.5 bg-primary mb-5" />
            <ul className="space-y-2">
              {[
              { name: 'POULET DE CHAIR', slug: 'medibroil' },
              { name: 'POULE PONDEUSE', slug: 'medilayer' },
              { name: 'DINDE', slug: 'mediturkey' },
              { name: "BOVIN D'ENGRAISSEMENT", slug: 'medibeef' },
              { name: 'VACHE LAITIÈRE', slug: 'medidairy' },
              { name: "OVIN D'ENGRAISSEMENT", slug: 'medirepro' }]?.map((item) =>
              <li key={item?.slug}>
                  <Link
                  href={`/produits/${item?.slug}`}
                  className="flex items-center gap-2 font-body font-400 text-white/50 text-sm hover:text-primary transition-colors duration-200 group">

                    <svg className="w-3 h-3 text-primary/60 group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    {item?.name}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="font-heading font-700 text-white text-sm mb-4 tracking-tight">Contactez-Nous</h2>
            <div className="w-6 h-0.5 bg-primary mb-5" />
            <div className="space-y-5">
              {footer?.offices?.map((office, i) =>
              <div key={i}>
                  <div className="flex items-center gap-2">
                    <svg className="w-3.5 h-3.5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    <span className="font-body font-400 text-white/50 text-sm">{office?.phone}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-white/5 py-5">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="font-body font-400 text-white/30 text-xs">
            {footer?.copyright}
          </p>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
            <span className="font-body font-400 text-white/20 text-xs">MEDIFEED — Nutrition Animale</span>
          </div>
        </div>
      </div>
    </footer>
  );

}