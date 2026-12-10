"use client";
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import { useLanguage } from '@/context/LanguageContext';
import { getTranslations } from '@/lib/i18n';
import { getProductBySlug, productDetails, productDetailLabels } from '@/lib/productDetails';

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10">
      <div className="inline-flex items-center gap-2 mb-3">
        <div className="w-5 h-px bg-accent" />
        <span className="text-accent font-body font-600 text-xs tracking-[0.15em] uppercase italic">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-heading font-800 text-dark text-3xl md:text-[40px] tracking-tight leading-[1.1]">
        {title}
      </h2>
    </div>
  );
}

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = Array.isArray(params?.slug) ? params?.slug?.[0] : params?.slug;
  const { language } = useLanguage();
  const t = getTranslations(language);
  const labels = productDetailLabels[language];
  const product = slug ? getProductBySlug(slug) : undefined;
  const index = productDetails.findIndex((p) => p.slug === slug);
  const listItem = index >= 0 ? t?.products?.items?.[index] : undefined;
  const content = product?.content?.[language];

  if (!product || !content) {
    return (
      <main className="font-body">
        <Navbar />
        <section className="py-32 bg-white">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h1 className="font-heading font-800 text-dark text-3xl md:text-4xl mb-4">
              {labels.notFound}
            </h1>
            <p className="text-muted mb-8">{labels.notFoundText}</p>
            <Link
              href="/produits"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-body font-600 text-sm px-7 py-3.5 rounded-btn transition-all duration-300"
            >
              {labels.allProducts}
            </Link>
          </div>
        </section>
        <Footer />
        <ScrollToTop />
      </main>
    );
  }

  const others = productDetails.filter((p) => p.slug !== product.slug);

  return (
    <main className="font-body">
      <Navbar />

      {/* Hero */}
      <section className="relative w-full h-[60vh] min-h-[420px] overflow-hidden">
        <img
          src={product.image}
          alt={product.alt}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-primary to-transparent z-10 opacity-60" />
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
            <div className="max-w-2xl animate-fadeIn">
              <Link
                href="/produits"
                className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-body font-500 mb-6 transition-colors"
              >
                <svg
                  className="w-4 h-4 rtl:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                </svg>
                {labels.back}
              </Link>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-px bg-primary" />
                <span className="text-primary font-body font-600 text-xs tracking-[0.2em] uppercase">
                  {listItem?.category}
                </span>
                <span className="bg-primary text-white text-xs font-body font-600 px-2.5 py-1 rounded-full">
                  {listItem?.tag}
                </span>
              </div>
              <h1 className="font-heading font-800 text-white leading-[1.05] mb-5 text-4xl md:text-5xl lg:text-[60px] tracking-tight">
                {product.name}
              </h1>
              <p className="font-body font-400 text-white/70 text-base md:text-lg leading-relaxed max-w-xl">
                {content.intro}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <Reveal>
            <SectionHeader eyebrow={labels.specsSub} title={labels.specs} />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {content.specs.map((spec, i) => (
              <Reveal key={spec.label} delay={i * 0.08}>
                <div className="bg-surface rounded-xl2 border border-secondary hover:border-primary/30 hover:shadow-card-hover transition-all duration-300 p-6 h-full">
                  <p className="text-xs font-body font-600 text-primary uppercase tracking-wider mb-2">
                    {spec.label}
                  </p>
                  <p className="font-heading font-700 text-dark text-lg leading-snug">
                    {spec.value}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Usage */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <Reveal>
            <SectionHeader eyebrow={labels.usageSub} title={labels.usage} />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {content.usage.map((step, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="flex items-start gap-4 bg-white rounded-xl2 border border-secondary p-6 h-full">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-white font-heading font-700 flex items-center justify-center">
                    {i + 1}
                  </span>
                  <p className="font-body font-400 text-muted text-sm md:text-base leading-relaxed pt-1.5">
                    {step}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <Reveal>
            <SectionHeader eyebrow={labels.benefitsSub} title={labels.benefits} />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {content.benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08}>
                <div className="bg-surface rounded-xl2 border border-secondary hover:border-primary/30 hover:shadow-card-hover transition-all duration-300 p-6 h-full">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-heading font-700 text-dark text-lg mb-2">{b.title}</h3>
                  <p className="font-body font-400 text-muted text-sm leading-relaxed">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <Reveal>
          <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
            <p className="font-heading font-700 text-white text-xl md:text-2xl mb-6">
              {labels.contactText}
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 bg-white text-primary font-body font-600 text-sm px-7 py-3.5 rounded-btn transition-all duration-300 hover:-translate-y-0.5"
            >
              {labels.contactCta}
            </a>
          </div>
        </Reveal>
      </section>

      {/* Other products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <Reveal>
            <SectionHeader eyebrow={t?.products?.eyebrow} title={labels.otherProducts} />
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {others.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <Link
                  href={`/produits/${p.slug}`}
                  className="block bg-surface rounded-xl2 overflow-hidden border border-secondary hover:border-primary/30 hover:shadow-card-hover transition-all duration-300 group"
                >
                  <div className="h-32 overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="p-4 font-heading font-700 text-dark text-sm">{p.name}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
