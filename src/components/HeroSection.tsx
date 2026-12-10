"use client";
import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { getTranslations } from '@/lib/i18n';

const slideImages = [
{
  image: "https://cdn.create.vista.com/api/media/medium/54063485/stock-photo-dutch-cow?token=",
  alt: 'Troupeau de volailles en bonne santé dans une installation agricole moderne',
  ctaHref: '#products'
},
{
  image: "/assets/images/shutterstock_632478177-1788864367979.jpeg",
  alt: 'Poulets dans un élevage avicole moderne',
  ctaHref: '#products'
},
{
  image: "/assets/images/WhatsApp_Image_2026-11-15_at_14.56.00-1794751005811.jpeg",
  alt: "Usine moderne de fabrication d\'aliments pour bétail",
  ctaHref: '#about'
}];


export default function HeroSection() {
  const { language } = useLanguage();
  const t = getTranslations(language);
  const hero = t.hero;

  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      goToNext();
    }, 5500);
    return () => clearInterval(timer);
  }, [current]);

  const goToNext = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slideImages.length);
      setAnimating(false);
    }, 400);
  };

  const goToPrev = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent((prev) => (prev - 1 + slideImages.length) % slideImages.length);
      setAnimating(false);
    }, 400);
  };

  const handleCtaClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const slide = hero.slides[current];
  const slideImg = slideImages[current];

  return (
    <section id="home" className="relative w-full h-[88vh] min-h-[600px] overflow-hidden">
      {/* Background Images */}
      {slideImages.map((s, i) =>
      <div
        key={i}
        className={`absolute inset-0 transition-opacity duration-700 ${i === current ? 'opacity-100' : 'opacity-0'}`}>
        
          <img src={s.image} alt={s.alt} className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
      )}

      {/* Decorative accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-primary to-transparent z-10 opacity-60" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
          <div className="max-w-2xl">
            <div
              key={`tag-${current}-${language}`}
              className="inline-flex items-center gap-2 mb-5 animate-fadeIn">
              
              <div className="w-6 h-px bg-primary" />
              <span className="text-primary font-body font-600 text-xs tracking-[0.2em] uppercase">
                {slide.tagline}
              </span>
            </div>
            <h1
              key={`h1-${current}-${language}`}
              className={`font-heading font-800 text-white leading-[1.05] mb-5 text-4xl md:text-5xl lg:text-[60px] tracking-tight transition-all duration-500 ${
              animating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`
              }>
              
              {slide.heading}
            </h1>
            <p
              key={`desc-${current}-${language}`}
              className={`font-body font-400 text-white/70 text-base md:text-lg leading-relaxed mb-9 max-w-xl transition-all duration-500 delay-100 ${
              animating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`
              }>
              
              {slide.description}
            </p>
          </div>
        </div>
      </div>

      {/* Slide Controls */}
      <div className="absolute right-6 bottom-1/2 translate-y-1/2 z-20 flex flex-col gap-2">
        <button
          onClick={goToPrev}
          className="w-10 h-10 rounded-full border border-white/25 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300"
          aria-label={hero.prevLabel}>
          
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12l6-6M5 12l6 6" />
          </svg>
        </button>
        <button
          onClick={goToNext}
          className="w-10 h-10 rounded-full border border-white/25 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300"
          aria-label={hero.nextLabel}>
          
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5m14 0l-6 6m6-6l-6-6" />
          </svg>
        </button>
      </div>

      {/* Slide Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2 items-center">
        {slideImages.map((_, i) =>
        <button
          key={i}
          onClick={() => setCurrent(i)}
          className={`transition-all duration-300 rounded-full ${
          i === current ? 'w-7 h-1.5 bg-primary' : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/70'}`
          }
          aria-label={`${hero.dotLabel} ${i + 1}`} />

        )}
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-8 right-8 z-20 text-white/40 font-body font-500 text-xs tabular-nums">
        {String(current + 1).padStart(2, '0')} / {String(slideImages.length).padStart(2, '0')}
      </div>
    </section>);

}