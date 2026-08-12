'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Cookie, Shirt, PackageCheck } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function CategoryGrid() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.category-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      });
    },
    { scope: containerRef }
  );

  const categories = [
    {
      title: 'Mino Kukus (Signature)',
      slug: 'mino-kukus',
      icon: Cookie,
      badge: 'Produk Andalan',
      desc: 'Nopia mini kukus tekstur super lembut lumer di mulut. Hadir dalam 5 rasa favorit kekinian: Cokelat, Keju, Matcha, Red Velvet, & Kacang Hijau.',
      colorTheme: 'from-[#A84428] to-[#86331C]',
      badgeBg: 'bg-[#E5A93C] text-[#2A1F1D]',
    },
    {
      title: 'Merchandise Lokal',
      slug: 'merchandise-lokal',
      icon: Shirt,
      badge: 'Identitas Budaya',
      desc: 'Kaos suvenir, gantungan kunci akrilik, & tote bag bertema slogan khas bahasa Ngapak Banyumasan dengan desain streetwear modern.',
      colorTheme: 'from-[#4A2E2B] to-[#2D1A18]',
      badgeBg: 'bg-[#D9531E] text-white',
    },
    {
      title: 'Camilan Tradisional',
      slug: 'camilan-tradisional',
      icon: PackageCheck,
      badge: 'Kuliner Otentik',
      desc: 'Panganan otentik khas Purwokerto (Kripik Tempe Mendoan renyah, Gethuk Goreng Sokaraja, Nopia Klasik) dikemas higienis & elegan.',
      colorTheme: 'from-[#86331C] to-[#4A2E2B]',
      badgeBg: 'bg-[#557A46] text-white',
    },
  ];

  return (
    <section ref={containerRef} className="py-16 lg:py-24 bg-[#FFFDF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono font-bold tracking-widest text-[#A84428] uppercase block mb-2">
            PILIHAN KOLEKSI OLEH-OLEH
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#2A1F1D] tracking-tight">
            3 Kategori Utama Di <span className="text-[#D9531E]">NGAPAK</span>
          </h2>
          <p className="text-base text-[#6E5F5A] mt-3 font-medium">
            Temukan sajian kuliner khas Purwokerto dan suvenir berkarakter Banyumas untuk buah tangan sanak saudara.
          </p>
        </div>

        {/* Categories Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat) => {
            const IconComp = cat.icon;
            return (
              <Link
                key={cat.slug}
                href={`/katalog?kategori=${cat.slug}`}
                className="category-card group relative rounded-3xl p-8 bg-white border border-[#E8E1D5] shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1.5"
              >
                {/* Background Hover Accent */}
                <div
                  className={`absolute top-0 right-0 w-36 h-36 bg-gradient-to-br ${cat.colorTheme} opacity-5 group-hover:opacity-10 rounded-full blur-2xl transition-opacity`}
                />

                <div>
                  {/* Card Header Row */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#F7F3EB] border border-[#E8E1D5] text-[#A84428] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <IconComp className="w-7 h-7" />
                    </div>
                    <span className={`text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${cat.badgeBg}`}>
                      {cat.badge}
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="text-2xl font-black text-[#2A1F1D] mb-3 group-hover:text-[#A84428] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-[#6E5F5A] leading-relaxed mb-6 font-medium">
                    {cat.desc}
                  </p>
                </div>

                {/* Card Footer CTA */}
                <div className="pt-4 border-t border-[#F7F3EB] flex items-center justify-between text-sm font-extrabold text-[#A84428]">
                  <span>Lihat Produk {cat.title.split(' ')[0]}</span>
                  <div className="w-8 h-8 rounded-full bg-[#F7F3EB] group-hover:bg-[#A84428] group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
