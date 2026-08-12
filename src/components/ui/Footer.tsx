import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Clock, Instagram, Heart, Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#2D1A18] text-[#F7F3EB] pt-16 pb-8 border-t-4 border-[#A84428]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#A84428] to-[#D9531E] flex items-center justify-center text-white font-extrabold text-xl shadow-md">
                N
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white">
                NGAPAK<span className="text-[#D9531E]">.</span>
              </span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Pusat Oleh-Oleh Khas Purwokerto modern & unik. Menghadirkan cita rasa otentik khas Banyumas seperti Mino Kukus lembut, camilan tradisional pilihan, hingga suvenir khas bahasa Ngapak.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-[#E5A93C] font-medium">
              <Sparkles className="w-4 h-4" />
              <span>&ldquo;Inyong Ora Popo, Sing Penting Madhang Mino!&rdquo;</span>
            </div>
          </div>

          {/* Nav Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 tracking-wide uppercase text-xs font-mono text-[#E5A93C]">
              Jelajahi Katalog
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/katalog?kategori=mino-kukus" className="hover:text-[#E5A93C] transition-colors">
                  Mino Kukus (Signature)
                </Link>
              </li>
              <li>
                <Link href="/katalog?kategori=merchandise-lokal" className="hover:text-[#E5A93C] transition-colors">
                  Merchandise & Kaos Ngapak
                </Link>
              </li>
              <li>
                <Link href="/katalog?kategori=camilan-tradisional" className="hover:text-[#E5A93C] transition-colors">
                  Camilan Tradisional Purwokerto
                </Link>
              </li>
              <li>
                <Link href="/tentang" className="hover:text-[#E5A93C] transition-colors">
                  Filosofi & Tentang NGAPAK
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-[#E5A93C] transition-colors">
                  Pre-Order Rombongan / Bus Wisata
                </Link>
              </li>
            </ul>
          </div>

          {/* Operating Hours & Location */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 tracking-wide uppercase text-xs font-mono text-[#E5A93C]">
              Kunjungi Toko Fisik
            </h3>
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9531E] shrink-0 mt-1" />
                <span>
                  Jl. Pahlawan, Sawangan, Kedungwuluh, Kec. Purwokerto Barat, Kab. Banyumas, Jawa Tengah 53131
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#E5A93C] shrink-0" />
                <span>Buka Setiap Hari: 09.00 – 21.00 WIB</span>
              </div>
              <div className="pt-2">
                <Link
                  href="/lokasi"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E5A93C] hover:underline"
                >
                  Lihat Embed Google Maps &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 tracking-wide uppercase text-xs font-mono text-[#E5A93C]">
              Layanan Pelanggan
            </h3>
            <div className="space-y-3 text-sm text-white/80">
              <p>Butuh bantuan pre-order, info ketersediaan stok, atau titip pesan oleh-oleh?</p>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400" />
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-emerald-400 hover:underline"
                >
                  +62 812-3456-7890 (WhatsApp Store)
                </a>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#D9531E] transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} NGAPAK — Pusat Oleh-Oleh Khas Purwokerto. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Dibuat dengan</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>untuk Budaya & Wisata Banyumas</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
