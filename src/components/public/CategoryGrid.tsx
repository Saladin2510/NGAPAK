'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Cookie, Shirt, PackageCheck, Sparkles } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function CategoryGrid() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      gsap.from('.category-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          once: true,
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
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
      gradientBg: 'from-[#A84428] via-[#D9531E] to-[#E5A93C]',
      iconColor: 'text-[#A84428]',
      badgeBg: 'bg-[#E5A93C] text-[#2A1F1D]',
      tagline: '5 Varian Rasa Lumer',
    },
    {
      title: 'Merchandise Lokal',
      slug: 'merchandise-lokal',
      icon: Shirt,
      badge: 'Identitas Budaya',
      desc: 'Kaos suvenir, gantungan kunci akrilik, & tote bag bertema slogan khas bahasa Ngapak Banyumasan dengan desain streetwear modern.',
      gradientBg: 'from-[#4A2E2B] via-[#86331C] to-[#D9531E]',
      iconColor: 'text-[#86331C]',
      badgeBg: 'bg-[#D9531E] text-white',
      tagline: 'Desain Streetwear Ngapak',
    },
    {
      title: 'Camilan Tradisional',
      slug: 'camilan-tradisional',
      icon: PackageCheck,
      badge: 'Kuliner Otentik',
      desc: 'Panganan otentik khas Purwokerto (Kripik Tempe Mendoan renyah, Gethuk Goreng Sokaraja, Nopia Klasik) dikemas higienis & elegan.',
      gradientBg: 'from-[#557A46] via-[#A84428] to-[#E5A93C]',
      iconColor: 'text-[#557A46]',
      badgeBg: 'bg-[#557A46] text-white',
      tagline: 'Resep Asli Banyumas',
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
                className="category-card group relative rounded-3xl p-6 sm:p-8 bg-white border border-[#E8E1D5] shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1.5 opacity-100"
              >
                {/* Visual Category Banner Thumbnail */}
                <div className={`w-full h-40 rounded-2xl bg-gradient-to-tr ${cat.gradientBg} p-1 shadow-md mb-6 relative overflow-hidden group-hover:scale-[1.02] transition-transform`}>
                  <div className="w-full h-full rounded-xl bg-[#FFFDF8] flex flex-col items-center justify-center p-4 text-center border border-[#E8E1D5] relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] flex items-center justify-center mb-2 shadow-inner">
                      <IconComp className={`w-6 h-6 ${cat.iconColor}`} />
                    </div>
                    <span className="text-xs font-black text-[#2A1F1D] tracking-wide uppercase">
                      {cat.tagline}
                    </span>
                  </div>
                  <div className="absolute top-2 right-2 z-20">
                    <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1 ${cat.badgeBg}`}>
                      <Sparkles className="w-3 h-3" />
                      {cat.badge}
                    </span>
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    {/* Title */}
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
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

