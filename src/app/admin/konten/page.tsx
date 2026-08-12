'use client';

import React, { useState, useEffect } from 'react';
import { Save, Check, AlertCircle } from 'lucide-react';

export default function AdminKontenPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  const [storeData, setStoreData] = useState({
    name: 'NGAPAK — Pusat Oleh-Oleh Khas Purwokerto',
    address: 'Jl. Pahlawan, Sawangan, Kedungwuluh, Kec. Purwokerto Barat, Kab. Banyumas, Jawa Tengah',
    operatingHours: '09.00 – 21.00 WIB',
    openTime: '09:00',
    closeTime: '21:00',
    daysOpen: 'Setiap Hari (Senin – Minggu)',
    phone: '0812-3456-7890',
    whatsapp: '6281234567890',
    googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.32675987342!2d109.22485!3d-7.42931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e655e1000000001%3A0x1!2sJl.+Pahlawan%2C+Sawangan%2C+Kedungwuluh%2C+Kec.+Purwokerto+Barat%2C+Kabupaten+Banyumas%2C+Jawa+Tengah!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid',
    aboutHeadline: 'Mengangkat Identitas Banyumas dengan Sentuhan Modern & Unik',
    aboutStory: 'NGAPAK lahir dari semangat memperkenalkan kekayaan kuliner dan budaya Banyumas ke tingkat nasional. Kami mengombinasikan kehangatan dialek Ngapak yang ramah dan membumi dengan standar produk modern, higienis, serta kemasan premium. Dari kreasi Mino Kukus lembut hingga suvenir lokal bertema bahasa Ngapak, kami berkomitmen menyajikan pengalaman beroleh-oleh yang berkesan bagi wisatawan maupun warga Purwokerto.',
  });

  useEffect(() => {
    async function fetchContent() {
      setLoading(true);
      try {
        const res = await fetch('/api/admin/content');
        const json = await res.json();
        if (json.success && json.data) {
          setStoreData((prev) => ({ ...prev, ...json.data }));
        }
      } catch (err) {
        console.error('Error loading content:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchContent();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice('');

    try {
      const res = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(storeData),
      });

      const json = await res.json();
      if (json.success) {
        setNotice('Konten informasi toko berhasil diperbarui!');
        setTimeout(() => setNotice(''), 3000);
      } else {
        alert(json.error || 'Gagal menyimpan konten');
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="py-20 text-center font-bold text-[#6E5F5A]">Memuat pengaturan konten...</div>;
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-black text-[#2A1F1D] tracking-tight">Pengaturan Konten Toko</h1>
        <p className="text-xs text-[#6E5F5A] mt-1 font-medium">
          Ubah informasi alamat, jam operasional, link Google Maps, dan teks tentang NGAPAK tanpa perlu sentuh kode.
        </p>
      </div>

      {notice && (
        <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600" />
          <span>{notice}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="p-8 rounded-3xl bg-white border border-[#E8E1D5] shadow-sm space-y-6">
        <h2 className="text-lg font-black text-[#2A1F1D] pb-3 border-b border-[#F7F3EB]">
          Informasi Utama & Operasional Toko
        </h2>

        <div>
          <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Nama Toko / Brand</label>
          <input
            type="text"
            required
            value={storeData.name}
            onChange={(e) => setStoreData({ ...storeData, name: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-bold text-[#2A1F1D]"
          />
        </div>

        <div>
          <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Alamat Lengkap Toko</label>
          <textarea
            rows={2}
            required
            value={storeData.address}
            onChange={(e) => setStoreData({ ...storeData, address: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-medium text-[#2A1F1D]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Jam Operasional (Teks)</label>
            <input
              type="text"
              value={storeData.operatingHours}
              onChange={(e) => setStoreData({ ...storeData, operatingHours: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-bold text-[#2A1F1D]"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Jam Buka System (HH:MM)</label>
            <input
              type="text"
              value={storeData.openTime}
              onChange={(e) => setStoreData({ ...storeData, openTime: e.target.value })}
              placeholder="09:00"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-mono font-bold text-[#2A1F1D]"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Jam Tutup System (HH:MM)</label>
            <input
              type="text"
              value={storeData.closeTime}
              onChange={(e) => setStoreData({ ...storeData, closeTime: e.target.value })}
              placeholder="21:00"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-mono font-bold text-[#2A1F1D]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Nomor WhatsApp Store</label>
            <input
              type="text"
              value={storeData.whatsapp}
              onChange={(e) => setStoreData({ ...storeData, whatsapp: e.target.value })}
              placeholder="6281234567890"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-mono font-bold text-[#2A1F1D]"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Nomor Telepon Toko</label>
            <input
              type="text"
              value={storeData.phone}
              onChange={(e) => setStoreData({ ...storeData, phone: e.target.value })}
              placeholder="0812-3456-7890"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-bold text-[#2A1F1D]"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Link Embed Google Maps (Iframe Src)</label>
          <input
            type="text"
            value={storeData.googleMapsEmbed}
            onChange={(e) => setStoreData({ ...storeData, googleMapsEmbed: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-mono font-medium text-[#2A1F1D]"
          />
        </div>

        <h2 className="text-lg font-black text-[#2A1F1D] pt-4 pb-3 border-b border-[#F7F3EB]">
          Teks & Profil &ldquo;Tentang NGAPAK&rdquo;
        </h2>

        <div>
          <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Judul Headline Utama</label>
          <input
            type="text"
            value={storeData.aboutHeadline}
            onChange={(e) => setStoreData({ ...storeData, aboutHeadline: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-bold text-[#2A1F1D]"
          />
        </div>

        <div>
          <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Cerita Filosofi & Konsep Toko</label>
          <textarea
            rows={4}
            value={storeData.aboutStory}
            onChange={(e) => setStoreData({ ...storeData, aboutStory: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-medium text-[#2A1F1D]"
          />
        </div>

        <div className="pt-4 border-t border-[#F7F3EB] flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="py-3 px-6 rounded-xl bg-[#A84428] hover:bg-[#86331C] text-white font-black text-xs flex items-center gap-2 shadow-md transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Menyimpan...' : 'Simpan Perubahan Konten'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
