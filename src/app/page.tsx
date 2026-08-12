import React from 'react';
import Link from 'next/link';
import { HeroSection } from '@/components/public/HeroSection';
import { CategoryGrid } from '@/components/public/CategoryGrid';
import { SignatureMinoSection } from '@/components/public/SignatureMinoSection';
import { WhyNgapakSection } from '@/components/public/WhyNgapakSection';
import { LocationWidget } from '@/components/public/LocationWidget';
import { Bus, ArrowRight, Phone } from 'lucide-react';

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Main Categories Highlight */}
      <CategoryGrid />

      {/* 3. Interactive Signature Mino Showcase */}
      <SignatureMinoSection />

      {/* 4. Why NGAPAK Positioning */}
      <WhyNgapakSection />

      {/* 5. Group Pre-Order Banner (Rombongan Bus Wisata / Instansi) */}
      <section className="py-12 bg-gradient-to-r from-[#A84428] via-[#D9531E] to-[#E5A93C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-left">
              <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                <Bus className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black">Pre-Order Oleh-Oleh Rombongan & Bus Wisata</h3>
                <p className="text-xs sm:text-sm text-white/90 font-medium">
                  Rencanakan kunjungan ke Purwokerto. Kami siap menyiapkan paket Mino Kukus & suvenir siap pakai.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/kontak"
                className="px-6 py-3 rounded-xl bg-white text-[#2A1F1D] font-extrabold text-sm hover:bg-[#F7F3EB] shadow-lg transition-colors flex items-center gap-2"
              >
                <span>Hubungi Layanan Rombongan</span>
                <ArrowRight className="w-4 h-4 text-[#A84428]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Location & Operating Hours Widget */}
      <LocationWidget />
    </>
  );
}
