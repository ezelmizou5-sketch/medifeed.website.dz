"use client";
import React, { useState, useEffect } from 'react';

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Start fade-out after 2.2s, fully remove after 2.8s
    const fadeTimer = setTimeout(() => setFadeOut(true), 2200);
    const removeTimer = setTimeout(() => setVisible(false), 2900);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white transition-opacity duration-700 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}
      style={{ pointerEvents: fadeOut ? 'none' : 'all' }}
    >
      {/* Animated green circle background */}
      <div
        className="absolute rounded-full bg-[rgba(61,122,15,0.08)]"
        style={{
          width: '420px',
          height: '420px',
          animation: 'splashPulse 1.8s ease-in-out infinite',
        }}
      />
      <div
        className="absolute rounded-full bg-[rgba(61,122,15,0.05)]"
        style={{
          width: '560px',
          height: '560px',
          animation: 'splashPulse 1.8s ease-in-out 0.3s infinite',
        }}
      />

      {/* Logo container */}
      <div
        className="relative flex flex-col items-center"
        style={{ animation: 'splashLogoIn 0.8s cubic-bezier(0.34,1.56,0.64,1) forwards' }}
      >
        {/* Brand name */}
        <div
          className="mt-4 text-3xl font-bold tracking-[0.25em] text-[rgba(61,122,15,1)] uppercase"
          style={{
            fontFamily: 'Poppins, sans-serif',
            animation: 'splashTextIn 0.6s ease-out 0.5s both',
          }}
        >
          MEDIFEED
        </div>

        {/* Tagline */}
        <div
          className="mt-1 text-sm tracking-widest text-gray-400 uppercase"
          style={{
            fontFamily: 'Manrope, sans-serif',
            animation: 'splashTextIn 0.6s ease-out 0.8s both',
          }}
        >
          Nutrition Animale de Qualité
        </div>
      </div>

      {/* Loading bar */}
      <div
        className="absolute bottom-16 w-40 h-1 rounded-full bg-gray-100 overflow-hidden"
        style={{ animation: 'splashTextIn 0.4s ease-out 0.6s both' }}
      >
        <div
          className="h-full rounded-full bg-[rgba(61,122,15,1)]"
          style={{ animation: 'splashBar 1.8s ease-in-out forwards' }}
        />
      </div>

      <style>{`
        @keyframes splashLogoIn {
          0% { opacity: 0; transform: scale(0.6) translateY(20px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes splashTextIn {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes splashPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.06); opacity: 0.7; }
        }
        @keyframes splashBar {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
}
