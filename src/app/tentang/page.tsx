import React from 'react';
import Metadata from 'next';
import Link from 'next/link';
import { Sparkles, Heart, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Tentang Kami — NGAPAK Pusat Oleh-Oleh Khas Purwokerto',
  description: 'Mengenal konsep toko NGAPAK, filosofi nama Ngapak, serta nilai budaya Banyumas dalam sajian kuliner & suvenir modern.',
};

export default function TentangPage() {
  return (
    <div className="py-12 lg:py-20 bg-cream-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#A84428]/10 text-[#A84428] text-xs font-black">
            <Sparkles className="w-4 h-4 text-[#D9531E]" />
            <span>CERITA & FILOSOFI BRAND</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-[#2A1F1D] tracking-tight">
            Identitas Banyumas Dalam Balutan <span className="text-[#A84428]">Sentuhan Modern & Unik</span>
          </h1>
          <p className="text-base text-[#6E5F5A] leading-relaxed font-medium">
            NGAPAK hadir bukan sekadar menjadi tempat berbelanja, tetapi sebagai jendela apresiasi terhadap hangatnya budaya, bahasa, dan keunikan kuliner Purwokerto.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="p-8 rounded-3xl bg-white border border-[#E8E1D5] shadow-lg space-y-4">
              <h2 className="text-2xl font-black text-[#2A1F1D]">Mengapa Bernama &ldquo;NGAPAK&rdquo;?</h2>
              <p className="text-sm text-[#6E5F5A] leading-relaxed font-medium">
                Dialek <strong className="text-[#2A1F1D]">&ldquo;Ngapak&rdquo;</strong> (bahasa Banyumasan) identik dengan karakter masyarakat Purwokerto & sekitarnya yang jujur, terbuka, hangat, dan apa adanya. Ungkapan khas seperti <em>&ldquo;Ora Ngapak Ora Kepenak&rdquo;</em> memicu semangat kami untuk mengangkat nama ini menjadi simbol kebanggaan oleh-oleh lokal.
              </p>
              <p className="text-sm text-[#6E5F5A] leading-relaxed font-medium">
                Kami percaya bahwa oleh-oleh khas Purwokerto berhak memiliki positioning yang sejajar dengan brand F&B modern tingkat nasional — lewat packaging yang estetik, standar higienis tinggi, serta kreasi produk signature seperti <strong className="text-[#A84428]">Mino Kukus</strong>.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-8 rounded-3xl bg-[#2D1A18] text-white shadow-2xl space-y-6 border-4 border-white">
              <span className="text-xs font-mono font-bold text-[#E5A93C] uppercase block">
                NILAI UTAMA (OUR VALUES)
              </span>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#A84428] text-white flex items-center justify-center shrink-0 font-bold mt-1">
                    1
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Autentisitas Rasa Lokal</h3>
                    <p className="text-xs text-white/70 mt-1">
                      Menjaga cita rasa asli bahan baku Banyumas (gula jawa asli Sokaraja, tempe berkualitas, kacang pilihan).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#D9531E] text-white flex items-center justify-center shrink-0 font-bold mt-1">
                    2
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Inovasi Tekstur & Kemasan</h3>
                    <p className="text-xs text-white/70 mt-1">
                      Menghadirkan adonan kukus lembut dan packaging ziplock premium yang tahan lama untuk perjalanan luar kota.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#E5A93C] text-[#2A1F1D] flex items-center justify-center shrink-0 font-bold mt-1">
                    3
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Keramahan Pelayanan Sedulur</h3>
                    <p className="text-xs text-white/70 mt-1">
                      Memberikan pengalaman menyambut wisatawan bagaikan menyambut keluarga sendiri.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA To Catalog */}
        <div className="p-8 rounded-3xl bg-white border border-[#E8E1D5] shadow-lg text-center max-w-3xl mx-auto space-y-4">
          <h3 className="text-2xl font-black text-[#2A1F1D]">Siap Mencicipi Produk Kebanggaan NGAPAK?</h3>
          <p className="text-sm text-[#6E5F5A]">
            Jelajahi seluruh varian Mino Kukus, suvenir khas Banyumas, dan camilan tradisional kami sekarang.
          </p>
          <div className="pt-2">
            <Link
              href="/katalog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#A84428] hover:bg-[#86331C] text-white font-extrabold text-sm shadow-md transition-colors"
            >
              <span>Jelajahi Katalog Produk</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
