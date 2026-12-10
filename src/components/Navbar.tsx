"use client";
import React, { useState, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { getTranslations, SUPPORTED_LANGUAGES } from '@/lib/i18n';

export default function Navbar() {
  const { language, setLanguage } = useLanguage();
  const t = getTranslations(language);
  const nav = t.nav;

  const navItems = [
  { label: nav.home, href: '#home' },
  { label: nav.about, href: '#about' },
  {
    label: nav.products,
    href: '/produits',
    children: nav.productsChildren.map((label) => ({ label, href: '/produits' }))
  },
  { label: nav.contact, href: '#contact' }];

  const router = useRouter();
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 80);
      if (currentY > lastScrollY.current && currentY > 80) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setActiveDropdown(null);
    if (href.startsWith('/')) {
      router.push(href);
      return;
    }
    if (pathname === '/') {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (href === '#contact') {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else router.push('/' + href);
    } else {
      router.push('/' + href);
    }
  };

  return (
    <div className={`sticky top-0 z-50 transition-transform duration-300 ${hidden ? '-translate-y-full' : 'translate-y-0'}`}>
      {/* Top Bar */}
      <div className="text-white/70 text-xs py-2.5 px-4 hidden md:block border-b border-white/5 bg-[rgba(61,122,15,1)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between border-neutral-50 border-solid">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <svg className="w-3.5 h-3.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="font-body font-500 tracking-wide text-white">{nav.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-3.5 h-3.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <span className="font-body font-500 tracking-wide text-white">{nav.email}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <div className="flex items-center bg-white/8 border border-white/10 rounded-full p-0.5 gap-0.5">
              {SUPPORTED_LANGUAGES.map((lang) =>
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`px-3 py-1 rounded-full text-xs font-body font-600 transition-all duration-200 ${
                language === lang.code ?
                'bg-primary text-white shadow-sm' : 'text-white/60 hover:text-white'}`
                }
                aria-label={`Switch to ${lang.code === 'fr' ? 'French' : 'Arabic'}`}>

                  {lang.label}
                </button>
              )}
            </div>
            <div className="w-px h-4 bg-white/10" />
<a href="https://www.facebook.com/profile.php?id=61593373193530" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-7 h-7 rounded-full bg-white/8 flex items-center justify-center hover:bg-primary/80 transition-colors duration-200">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-card py-2.5 border-b border-secondary' : 'bg-white py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }} className="flex items-center gap-2.5 group">
            <div className="flex flex-col items-center">
              <img
                src="/assets/images/WhatsApp_Image_2026-09-07_at_11.10.16-1788858869449.jpeg"
                alt="MEDIFEED Logo"
                className="h-16 w-auto object-contain" />

              <div className="text-[11px] font-body font-600 text-muted tracking-[0.15em] uppercase mt-0.5 border-[rgba(229,231,235,0)]">{nav.tagline}</div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5" ref={dropdownRef}>
            {navItems.map((item) =>
            <div key={item.label} className="relative group">
                <button
                onClick={() => {
                  if (item.children) {
                    setActiveDropdown(activeDropdown === item.label ? null : item.label);
                  } else {
                    handleNavClick(item.href);
                  }
                }}
                className="flex items-center gap-1 px-4 py-2.5 font-body font-500 text-[14px] text-dark/80 hover:text-primary transition-all duration-200 rounded-lg hover:bg-secondary-light hover:scale-105 hover:shadow-sm active:scale-95 font-bold">

                  {item.label}
                  {item.children &&
                <svg className="w-3 h-3 transition-transform duration-200 group-hover:rotate-180 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                }
                </button>
                {item.children &&
              <div className="absolute top-full left-0 mt-2 w-52 bg-white shadow-card-hover rounded-card border border-secondary opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="p-1.5">
                      {item.children.map((child) =>
                  <button
                    key={child.label}
                    onClick={() => handleNavClick(child.href)}
                    className="w-full text-left px-3.5 py-2.5 font-body font-500 text-sm text-dark/70 hover:text-primary hover:bg-secondary-light rounded-lg transition-colors duration-150">

                          {child.label}
                        </button>
                  )}
                    </div>
                  </div>
              }
              </div>
            )}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            {/* Mobile Language Toggle */}
            <div className="flex lg:hidden items-center bg-secondary-light rounded-full p-0.5 gap-0.5">
              {SUPPORTED_LANGUAGES.map((lang) =>
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`px-2.5 py-1 rounded-full text-xs font-body font-600 transition-all duration-200 ${
                language === lang.code ?
                'bg-primary text-white shadow-sm' : 'text-dark/60 hover:text-dark'}`
                }>

                  {lang.label}
                </button>
              )}
            </div>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-secondary-light transition-colors"
              aria-label={nav.menuLabel}>

              <span className={`block w-5 h-0.5 bg-dark transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-dark transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-dark transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-96' : 'max-h-0'}`}>
          <div className="bg-white border-t border-secondary px-4 py-3 space-y-1">
            {navItems.map((item) =>
            <button
              key={item.label}
              onClick={() => handleNavClick(item.href)}
              className="w-full text-left px-4 py-3 font-body font-500 text-sm text-dark/80 hover:text-primary hover:bg-secondary-light rounded-lg transition-colors">

                {item.label}
              </button>
            )}
          </div>
        </div>
      </header>
    </div>
  );

}