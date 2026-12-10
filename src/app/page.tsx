"use client";
import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeatureCards from '@/components/FeatureCards';
import AboutSection from '@/components/AboutSection';
import StatsSection from '@/components/StatsSection';
import VideoSection from '@/components/VideoSection';
import VisionSection from '@/components/VisionSection';
import GalleryStrip from '@/components/GalleryStrip';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

export default function HomePage() {
  return (
    <main className="font-body">
      <Navbar />
      <HeroSection />
      <FeatureCards />
      <AboutSection />
      <StatsSection />
      <VideoSection />
      <VisionSection />
      <GalleryStrip />
      <ContactSection />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
