'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, MessageSquare, Bus } from 'lucide-react';

export default function KontakPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    category: 'Pre-Order Rombongan',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-10 lg:py-16 bg-[#FFFDF8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold tracking-widest text-[#A84428] uppercase block">
            HUBUNGI TIM KAMI
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-[#2A1F1D] tracking-tight">
            Kontak & Pre-Order <span className="text-[#D9531E]">Rombongan</span>
          </h1>
          <p className="text-sm sm:text-base text-[#6E5F5A] font-medium">
            Punya pertanyaan seputar produk, penawaran harga rombongan bus wisata, atau kerja sama suvenir? Hubungi kami di sini.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-3xl bg-white border border-[#E8E1D5] shadow-md space-y-4">
              <h3 className="text-lg font-bold text-[#2A1F1D]">Layanan Fast Response</h3>

              <div className="space-y-4 text-sm text-[#6E5F5A]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-[#2A1F1D] block">WhatsApp Chat Admin:</strong>
                    <a
                      href="https://wa.me/6281234567890"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 font-bold hover:underline"
                    >
                      +62 812-3456-7890
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F7F3EB] text-[#A84428] flex items-center justify-center font-bold">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-[#2A1F1D] block">Email Resmi:</strong>
                    <span>halo@ngapak-purwokerto.com</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F7F3EB] text-[#D9531E] flex items-center justify-center font-bold shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-[#2A1F1D] block">Toko Fisik:</strong>
                    <span>Jl. Pahlawan, Sawangan, Purwokerto Barat, Kab. Banyumas</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#A84428] to-[#86331C] text-white shadow-lg space-y-3">
              <div className="flex items-center gap-2">
                <Bus className="w-5 h-5 text-[#E5A93C]" />
                <h4 className="text-base font-bold text-white">Layanan Spesial Rombongan</h4>
              </div>
              <p className="text-xs text-white/80 leading-relaxed font-medium">
                Dapatkan paket oleh-oleh box hemat khusus rombongan instansi atau rombongan bus pariwisata yang berkunjung ke Purwokerto.
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-white border border-[#E8E1D5] shadow-xl">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle className="w-14 h-14 text-emerald-500 mx-auto" />
                  <h3 className="text-2xl font-black text-[#2A1F1D]">Pesan Anda Terkirim!</h3>
                  <p className="text-sm text-[#6E5F5A] max-w-md mx-auto">
                    Terima kasih telah menghubungi NGAPAK. Tim admin kami akan segera merespons pesan Anda via WhatsApp / telepon.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-[#A84428] text-white font-bold text-xs"
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-xl font-black text-[#2A1F1D] pb-3 border-b border-[#F7F3EB]">
                    Formulir Pertanyaan & Inquiry
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-[#2A1F1D] block mb-1">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Nama Anda"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#A84428] text-[#2A1F1D]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-[#2A1F1D] block mb-1">
                        No. HP / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="081234567890"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#A84428] text-[#2A1F1D]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-[#2A1F1D] block mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#A84428] text-[#2A1F1D]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-[#2A1F1D] block mb-1">
                        Kategori Pertanyaan *
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#A84428] text-[#2A1F1D]"
                      >
                        <option value="Pre-Order Rombongan">Pre-Order Rombongan / Bus Wisata</option>
                        <option value="Tanya Produk & Stok">Tanya Produk & Stok</option>
                        <option value="Kerja Sama / Reseller">Kerja Sama / Reseller</option>
                        <option value="Lainnya">Lainnya</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#2A1F1D] block mb-1">
                      Pesan / Detail Inquiry *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tuliskan pertanyaan atau detail pesanan rombongan Anda..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#A84428] text-[#2A1F1D]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl bg-[#A84428] hover:bg-[#86331C] text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Kirim Pesan Sekarang</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
