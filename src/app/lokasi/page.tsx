'use client';

import React from 'react';
import { MapPin, Clock, Phone, Navigation, Bus, Car, Store } from 'lucide-react';
import { checkStoreOpenStatus } from '@/lib/utils';

export default function LokasiPage() {
  const statusInfo = checkStoreOpenStatus('09:00', '21:00');

  return (
    <div className="py-10 lg:py-16 bg-[#FFFDF8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold tracking-widest text-[#A84428] uppercase block">
            KUNJUNGI TOKO FISIK
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-[#2A1F1D] tracking-tight">
            Lokasi & Jam Operasional <span className="text-[#D9531E]">NGAPAK</span>
          </h1>
          <p className="text-sm sm:text-base text-[#6E5F5A] font-medium">
            Temukan lokasi toko kami di pusat Purwokerto Barat dan cek status operasional terkini secara real-time.
          </p>
        </div>

        {/* Live Status Card */}
        <div className="p-6 rounded-3xl bg-white border border-[#E8E1D5] shadow-lg max-w-2xl mx-auto text-center space-y-3">
          <span className="text-xs font-bold text-[#6E5F5A] uppercase tracking-wider block">
            Status Operasional Toko Hari Ini:
          </span>
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#F7F3EB] border border-[#E8E1D5]">
            <span
              className={`w-3.5 h-3.5 rounded-full ${
                statusInfo.isOpen ? 'bg-emerald-500 pulse-green' : 'bg-amber-500'
              }`}
            />
            <span className={`text-base font-black ${statusInfo.isOpen ? 'text-emerald-700' : 'text-amber-700'}`}>
              {statusInfo.statusText}
            </span>
          </div>
          <p className="text-xs text-[#6E5F5A] font-medium">{statusInfo.message}</p>
        </div>

        {/* Details & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Store Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-3xl bg-white border border-[#E8E1D5] shadow-md space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-[#F7F3EB]">
                <Store className="w-5 h-5 text-[#A84428]" />
                <h3 className="text-lg font-bold text-[#2A1F1D]">Alamat Lengkap Toko</h3>
              </div>
              <p className="text-sm text-[#6E5F5A] leading-relaxed font-medium">
                Jl. Pahlawan, Sawangan, Kedungwuluh, Kec. Purwokerto Barat, Kab. Banyumas, Jawa Tengah 53131
              </p>
              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=Jl.+Pahlawan+Sawangan+Purwokerto+Barat+Banyumas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-[#A84428] hover:bg-[#86331C] text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Buka di Aplikasi Google Maps</span>
                </a>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-[#E8E1D5] shadow-md space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-[#F7F3EB]">
                <Clock className="w-5 h-5 text-[#E5A93C]" />
                <h3 className="text-lg font-bold text-[#2A1F1D]">Jam Buka Toko</h3>
              </div>
              <div className="space-y-2 text-sm text-[#6E5F5A]">
                <div className="flex justify-between py-1 border-b border-[#F7F3EB]">
                  <span className="font-bold text-[#2A1F1D]">Senin – Minggu</span>
                  <span className="font-mono font-bold text-[#A84428]">09.00 – 21.00 WIB</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="font-bold text-[#2A1F1D]">Hari Libur / Tanggal Merah</span>
                  <span className="font-extrabold text-emerald-600">TETAP BUKA</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-[#2D1A18] text-white shadow-md space-y-4">
              <h3 className="text-base font-bold text-[#E5A93C] uppercase tracking-wider text-xs">
                Akses & Fasilitas Parkir
              </h3>
              <div className="space-y-3 text-xs text-white/80">
                <div className="flex items-start gap-2">
                  <Car className="w-4 h-4 text-[#D9531E] shrink-0 mt-0.5" />
                  <span>Area parkir mobil & motor luas dan aman di depan area toko fisik.</span>
                </div>
                <div className="flex items-start gap-2">
                  <Bus className="w-4 h-4 text-[#E5A93C] shrink-0 mt-0.5" />
                  <span>Akses jalan lebar mudah dilalui Bus Pariwisata rombongan wisata.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Map Embed Container */}
          <div className="lg:col-span-7 h-[450px] rounded-3xl overflow-hidden border-2 border-[#E8E1D5] shadow-xl relative">
            <iframe
              title="Map Lokasi NGAPAK Sawangan Purwokerto"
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
  );
}
