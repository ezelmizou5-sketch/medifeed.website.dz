"use client";
import React from 'react';
import Navbar from '@/components/Navbar';
import ProductsSection from '@/components/ProductsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

export default function ProduitsPage() {
  return (
    <main className="font-body">
      <Navbar />
      <ProductsSection />
      <ContactSection />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
