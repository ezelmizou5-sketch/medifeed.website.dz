"use client";
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { getTranslations } from '@/lib/i18n';
import { productDetails } from '@/lib/productDetails';

const productImages = [
{ image: "https://img.rocket.new/generatedImages/rocket_gen_img_10357265f-1783629318015.png", alt: 'Poulets de chair dans une ferme avicole moderne' },
{ image: "https://img.rocket.new/generatedImages/rocket_gen_img_18f7316c8-1772228590157.png", alt: "Poules pondeuses dans une installation de production d\'œufs en plein air" },
{ image: "/assets/images/AdobeStock_158632075-1920x1280-1790087279017.jpeg", alt: 'Troupeau de dindes dans une ferme avicole spécialisée' },
{ image: "/assets/images/WhatsApp_Image_2026-09-28_at_11.28.39-1790591378097.jpeg", alt: 'Moutons dans un environnement de reproduction contrôlé' },
{ image: "/assets/images/Vacheelevage-1790591620314.jpg", alt: 'Vaches laitières dans une installation de traite moderne' },
{ image: "/assets/images/bovin-1790592219718.webp", alt: "Bovins à viande dans un parc d\'engraissement" }];


export default function ProductsSection() {
  const { language } = useLanguage();
  const t = getTranslations(language);
  const products = t?.products;

  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {if (entry.isIntersecting) setVisible(true);},
      { threshold: 0.1 }
    );
    if (ref?.current) observer?.observe(ref?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="products" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <div className="w-5 h-px bg-accent" />
              <span className="text-accent font-body font-600 text-xs tracking-[0.15em] uppercase italic">{products?.eyebrow}</span>
            </div>
            <h2 className="font-heading font-800 text-dark text-3xl md:text-[40px] tracking-tight leading-[1.1]">
              {products?.heading}
            </h2>
          </div>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="hidden md:inline-flex items-center gap-2 border border-secondary hover:border-primary text-dark/70 hover:text-primary font-body font-500 text-sm px-5 py-2.5 rounded-btn transition-all duration-200">
            
            Voir tout
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products?.items?.map((product, i) =>
          <Link
            href={`/produits/${productDetails?.[i]?.slug ?? ''}`}
            key={product?.name}
            className={`block bg-surface rounded-xl2 overflow-hidden border border-secondary hover:border-primary/30 hover:shadow-card-hover transition-all duration-400 group cursor-pointer ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`
            }
            style={{ transitionDelay: `${i * 0.08}s` }}>
            
              {/* Image */}
              <div className="relative overflow-hidden h-52">
                <img
                src={productImages?.[i]?.image}
                alt={productImages?.[i]?.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-3 left-3 bg-primary text-white text-xs font-body font-600 px-2.5 py-1 rounded-full">
                  {product?.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-xs font-body font-600 text-primary uppercase tracking-wider mb-1.5">{product?.category}</p>
                <p className="font-body font-400 text-muted text-sm leading-relaxed mb-4">
                  {product?.description}
                </p>
                <span
                className="inline-flex items-center gap-1.5 text-primary font-body font-600 text-xs group-hover:gap-2.5 transition-all duration-200">
                
                  En savoir plus
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>);

}