"use client";
import React from 'react';
import Navbar from '@/components/Navbar';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

export default function ContactPage() {
  return (
    <main className="font-body">
      <Navbar />
      <ContactSection />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
