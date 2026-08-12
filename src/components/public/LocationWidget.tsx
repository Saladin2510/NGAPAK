'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Clock, Phone, Navigation, ArrowRight } from 'lucide-react';
import { checkStoreOpenStatus } from '@/lib/utils';

export function LocationWidget() {
  const statusInfo = checkStoreOpenStatus('09:00', '21:00');

  return (
    <section className="py-16 lg:py-24 bg-cream-sand border-t border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#2D1A18] text-white shadow-2xl overflow-hidden relative border-4 border-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Store Info */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#E5A93C] text-xs font-mono font-bold">
                <MapPin className="w-3.5 h-3.5 text-[#D9531E]" />
                <span>LOKASI TOKO FISIK</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Mampir Langsung Ke Toko Fisik <span className="text-[#E5A93C]">NGAPAK</span>
              </h2>

              {/* Status Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/10 border border-white/15">
                <span
                  className={`w-3 h-3 rounded-full ${
                    statusInfo.isOpen ? 'bg-emerald-400 pulse-green' : 'bg-amber-400'
                  }`}
                />
                <span className={`text-sm font-extrabold ${statusInfo.isOpen ? 'text-emerald-300' : 'text-amber-300'}`}>
                  {statusInfo.statusText}
                </span>
                <span className="text-xs text-white/60">({statusInfo.message})</span>
              </div>

              {/* Detail Items */}
              <div className="space-y-4 pt-2 text-sm text-white/80">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D9531E] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-bold">Alamat Lengkap Toko:</strong>
                    <span>Jl. Pahlawan, Sawangan, Kedungwuluh, Kec. Purwokerto Barat, Kab. Banyumas, Jawa Tengah 53131</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#E5A93C] shrink-0" />
                  <div>
                    <strong className="text-white inline-block font-bold mr-2">Jam Buka:</strong>
                    <span>09.00 – 21.00 WIB (Setiap Hari Tanpa Libur)</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <strong className="text-white inline-block font-bold mr-2">WhatsApp Store:</strong>
                    <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="text-emerald-400 underline hover:text-emerald-300">
                      +62 812-3456-7890
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href="https://maps.google.com/?q=Jl.+Pahlawan+Sawangan+Purwokerto+Barat+Banyumas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-[#D9531E] hover:bg-[#A84428] text-white font-extrabold text-sm shadow-lg flex items-center gap-2 transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Buka Petunjuk Arah (Google Maps)</span>
                </a>
                <Link
                  href="/lokasi"
                  className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm flex items-center gap-1.5 transition-colors"
                >
                  <span>Halaman Lokasi Detail</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Map Embed Preview */}
            <div className="lg:col-span-6 h-72 lg:h-96 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl relative">
              <iframe
                title="Peta Lokasi NGAPAK Purwokerto"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.32675987342!2d109.22485!3d-7.42931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e655e1000000001%3A0x1!2sJl.+Pahlawan%2C+Sawangan%2C+Kedungwuluh%2C+Kec.+Purwokerto+Barat%2C+Kabupaten+Banyumas%2C+Jawa+Tengah!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                className="w-full h-full border-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
