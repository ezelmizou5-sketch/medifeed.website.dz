"use client";
import React, { useEffect, useState } from 'react';

const VIDEO_ID = 'wKtrsn6oe_w';

export default function VideoSection() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e?.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{
        backgroundImage: "url('/assets/images/MEDIFEED-1790084906001.jpeg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Diagonal lines pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)',
          backgroundSize: '20px 20px'
        }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl">
            <h2 className="font-heading font-700 text-white text-3xl md:text-4xl lg:text-5xl leading-tight">
              Nutrition Animale pour l'Avenir du Développement Agricole
            </h2>
          </div>
          <div className="flex-shrink-0">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="group w-20 h-20 rounded-full border-2 border-white flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 hover:scale-110"
              aria-label="Regarder la vidéo MEDIFEED">
              
              <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open &&
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 px-4"
        onClick={() => setOpen(false)}
        role="dialog"
        aria-modal="true">
        
          <div
          className="relative w-full max-w-4xl aspect-video"
          onClick={(e) => e?.stopPropagation()}>
          
            <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute -top-12 right-0 text-white text-4xl leading-none hover:text-primary transition-colors"
            aria-label="Fermer la vidéo">
            
              &times;
            </button>
            <iframe
            className="w-full h-full rounded-lg"
            src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
            title="Vidéo MEDIFEED"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen />
          
          </div>
        </div>
      }
    </section>
  );

}