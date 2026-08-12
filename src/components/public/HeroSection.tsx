'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(badgeRef.current, { y: -20, opacity: 0, duration: 0.6 })
        .from(headingRef.current, { y: 30, opacity: 0, duration: 0.8 }, '-=0.3')
        .from(subtextRef.current, { y: 20, opacity: 0, duration: 0.6 }, '-=0.4')
        .from(ctaRef.current, { y: 20, opacity: 0, duration: 0.6 }, '-=0.4')
        .from(visualRef.current, { scale: 0.9, opacity: 0, duration: 1, ease: 'back.out(1.4)' }, '-=0.8');
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative overflow-hidden bg-cream-sand pt-8 pb-16 lg:py-24 border-b border-[#E8E1D5]">
      {/* Decorative Ngapak Pattern Backdrop */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#A84428]/5 rounded-full blur-3xl -z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#E5A93C]/10 rounded-full blur-3xl -z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Cultural Badge */}
            <div ref={badgeRef} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#A84428]/10 border border-[#A84428]/20 text-[#A84428] text-xs font-extrabold tracking-wide">
              <Sparkles className="w-4 h-4 text-[#D9531E]" />
              <span>PUSAT OLEH-OLEH MODERN KHAS PURWOKERTO</span>
            </div>

            {/* Main Headline */}
            <h1 ref={headingRef} className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#2A1F1D] tracking-tight leading-[1.1]">
              Pilihan Sedulur,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A84428] via-[#D9531E] to-[#E5A93C]">
                Modern & Unique
              </span>{' '}
              Khas Banyumas.
            </h1>

            {/* Subtext */}
            <p ref={subtextRef} className="text-base sm:text-lg text-[#6E5F5A] leading-relaxed max-w-2xl font-medium">
              Bukan toko oleh-oleh konvensional biasa. <strong className="text-[#2A1F1D]">NGAPAK</strong> menghadirkan inovasi <strong className="text-[#A84428]">Mino Kukus</strong> super lembut, Merchandise bertema bahasa Ngapak yang kekinian, serta camilan tradisional khas Purwokerto ber kemasan premium.
            </p>

            {/* Quick Benefits Bullet */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1 text-xs font-bold text-[#4A2E2B]">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#D9531E]" />
                <span>Mino Kukus 5 Varian</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#D9531E]" />
                <span>Kemasan Premium</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#D9531E]" />
                <span>Buka Setiap Hari</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div ref={ctaRef} className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="/katalog"
                className="px-7 py-4 rounded-xl bg-gradient-to-r from-[#A84428] to-[#D9531E] hover:from-[#86331C] hover:to-[#A84428] text-white font-extrabold text-base shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all flex items-center gap-2.5 group"
              >
                <span>Lihat Katalog Produk</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/lokasi"
                className="px-6 py-4 rounded-xl bg-white text-[#2A1F1D] hover:bg-[#F7F3EB] font-bold text-base border border-[#E8E1D5] shadow-sm flex items-center gap-2 transition-colors"
              >
                <MapPin className="w-5 h-5 text-[#A84428]" />
                <span>Lokasi Toko</span>
              </Link>
            </div>
          </div>

          {/* Right Hero Visual Feature (Signature Mino Showcase) */}
          <div ref={visualRef} className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Frame Card */}
              <div className="relative rounded-3xl bg-gradient-to-br from-[#A84428] to-[#4A2E2B] p-6 text-white shadow-2xl overflow-hidden border-4 border-white">
                {/* Visual Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="px-3 py-1 rounded-full bg-[#E5A93C] text-[#2A1F1D] text-xs font-black uppercase tracking-wider">
                    Signature Product
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-white/70 block">Mulai dari</span>
                    <span className="text-xl font-extrabold text-white">Rp 35.000</span>
                  </div>
                </div>

                {/* Hero Product Visual Display */}
                <div className="relative rounded-2xl bg-white/10 backdrop-blur-md p-6 border border-white/20 my-4 text-center group hover:bg-white/15 transition-all">
                  <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-tr from-[#E5A93C] to-[#FFFDF8] p-1.5 shadow-xl mb-4 group-hover:scale-105 transition-transform">
                    <div className="w-full h-full rounded-full bg-[#A84428] flex items-center justify-center text-white text-3xl font-black shadow-inner">
                      MINO
                    </div>
                  </div>
                  <h3 className="text-2xl font-black text-white tracking-tight">Mino Kukus Purwokerto</h3>
                  <p className="text-xs text-white/80 mt-1">
                    Mini nopia kukus tekstur lembut lumer 5 rasa: Cokelat, Keju, Matcha, Red Velvet, & Kacang Hijau.
                  </p>

                  {/* Flavor Color Dots */}
                  <div className="flex items-center justify-center gap-2 mt-4 pt-4 border-t border-white/15">
                    <span className="text-[11px] font-bold text-white/70">Varian:</span>
                    <span className="w-4 h-4 rounded-full bg-[#5C3A21] ring-2 ring-white/50" title="Cokelat" />
                    <span className="w-4 h-4 rounded-full bg-[#D99B00] ring-2 ring-white/50" title="Keju" />
                    <span className="w-4 h-4 rounded-full bg-[#4A7C59] ring-2 ring-white/50" title="Matcha" />
                    <span className="w-4 h-4 rounded-full bg-[#8E2435] ring-2 ring-white/50" title="Red Velvet" />
                    <span className="w-4 h-4 rounded-full bg-[#6B8E23] ring-2 ring-white/50" title="Kacang Hijau" />
                  </div>
                </div>

                {/* Cultural Quote Floating Card */}
                <div className="mt-4 p-3 rounded-xl bg-black/40 backdrop-blur-sm border border-white/10 text-center">
                  <p className="text-xs italic font-medium text-[#E5A93C]">
                    &ldquo;Nyicip Mino Kukus NGAPAK sepisan, rasane kepengin maning terus!&rdquo;
                  </p>
                </div>
              </div>

              {/* Floating Badge Accent */}
              <div className="absolute -bottom-5 -left-5 bg-white p-3.5 rounded-2xl shadow-xl border border-[#E8E1D5] flex items-center gap-3 hidden sm:flex">
                <div className="w-10 h-10 rounded-xl bg-[#E5A93C]/20 text-[#D9531E] flex items-center justify-center font-bold text-lg">
                  ★
                </div>
                <div>
                  <div className="text-xs font-black text-[#2A1F1D]">Rating 4.9/5.0</div>
                  <div className="text-[11px] text-[#6E5F5A]">Pilihan Utama Wisatawan</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
