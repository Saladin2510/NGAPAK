'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ShoppingBag, Check, Info } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { formatRupiah } from '@/lib/utils';

export function SignatureMinoSection() {
  const { addToCart } = useCart();
  const [selectedFlavor, setSelectedFlavor] = useState('Cokelat Lumer');
  const [addedNotice, setAddedNotice] = useState(false);

  const flavors = [
    {
      name: 'Cokelat Lumer',
      color: '#5C3A21',
      bgTag: 'bg-[#5C3A21] text-white',
      borderTag: 'border-[#5C3A21]',
      desc: 'Isian pasta cokelat Belgia berkualitas yang lumer seketika saat digigit di atas adonan kukus empuk.',
      price: 35000,
    },
    {
      name: 'Keju Special',
      color: '#D99B00',
      bgTag: 'bg-[#D99B00] text-white',
      borderTag: 'border-[#D99B00]',
      desc: 'Perpaduan manis gurih keju cheddar melimpah yang pas untuk pecinta camilan rasa keju.',
      price: 35000,
    },
    {
      name: 'Matcha Uji Premium',
      color: '#4A7C59',
      bgTag: 'bg-[#4A7C59] text-white',
      borderTag: 'border-[#4A7C59]',
      desc: 'Aroma teh hijau matcha Jepang yang wangi dan lembut, tidak terlalu manis namun sangat menenangkan.',
      price: 37000,
    },
    {
      name: 'Red Velvet Cream',
      color: '#8E2435',
      bgTag: 'bg-[#8E2435] text-white',
      borderTag: 'border-[#8E2435]',
      desc: 'Sensasi rasa red velvet mewah diselingi cream lembut yang memanjakan lidah.',
      price: 37000,
    },
    {
      name: 'Kacang Hijau Authentic',
      color: '#6B8E23',
      bgTag: 'bg-[#6B8E23] text-white',
      borderTag: 'border-[#6B8E23]',
      desc: 'Isian pasta kacang hijau olahan resep tradisional khas nopia asli Purwokerto yang khas.',
      price: 35000,
    },
  ];

  const [realProductId, setRealProductId] = useState<string>('mino-kukus-premium-box');

  React.useEffect(() => {
    async function fetchSignatureProduct() {
      try {
        const res = await fetch('/api/products/mino-kukus-premium-box');
        const json = await res.json();
        if (json.success && json.data?.id) {
          setRealProductId(json.data.id);
        }
      } catch (err) {
        console.error('Error fetching signature product ID:', err);
      }
    }
    fetchSignatureProduct();
  }, []);

  const currentFlavorData = flavors.find((f) => f.name === selectedFlavor) || flavors[0];

  const handleAddToCart = () => {
    addToCart({
      productId: realProductId,
      productName: 'Mino Kukus Premium Box (Isi 10)',
      productSlug: 'mino-kukus-premium-box',
      variantName: currentFlavorData.name,
      price: currentFlavorData.price,
      image: '/images/mino-kukus-box.jpg',
      quantity: 1,
    });
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2500);
  };

  return (
    <section className="py-16 lg:py-24 bg-cream-sand border-y border-[#E8E1D5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Flavor Selector Interactive */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5A93C]/20 border border-[#E5A93C]/40 text-[#86331C] text-xs font-black">
              <Sparkles className="w-4 h-4 text-[#D9531E]" />
              <span>PRODUK SIGNATURE UTAMA</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-[#2A1F1D] tracking-tight">
              Mino Kukus Khas Purwokerto:<br />
              <span className="text-[#A84428]">5 Varian Rasa Lumer</span>
            </h2>

            <p className="text-base text-[#6E5F5A] leading-relaxed font-medium">
              Inovasi terbaru pusat oleh-oleh NGAPAK! Nopia mini kukus tekstur lembut yang disukai anak-anak hingga dewasa. Pilih varian rasa favoritmu di bawah ini untuk melihat detailnya:
            </p>

            {/* Flavor Buttons */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {flavors.map((flavor) => {
                const isSelected = selectedFlavor === flavor.name;
                return (
                  <button
                    key={flavor.name}
                    onClick={() => setSelectedFlavor(flavor.name)}
                    className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 border shadow-sm ${
                      isSelected
                        ? `${flavor.bgTag} ring-2 ring-offset-2 ring-[#A84428] scale-105`
                        : 'bg-white text-[#2A1F1D] border-[#E8E1D5] hover:bg-[#F7F3EB]'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full shrink-0 shadow-inner"
                      style={{ backgroundColor: flavor.color }}
                    />
                    <span>{flavor.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Flavor Card Detail */}
            <div className="p-6 rounded-2xl bg-white border border-[#E8E1D5] shadow-md space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#A84428]">
                  Detail Varian Terpilih
                </span>
                <span className="text-xl font-black text-[#D9531E]">
                  {formatRupiah(currentFlavorData.price)} / box
                </span>
              </div>
              <h3 className="text-xl font-black text-[#2A1F1D]">{currentFlavorData.name}</h3>
              <p className="text-sm text-[#6E5F5A]">{currentFlavorData.desc}</p>

              <div className="pt-3 flex items-center gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3 px-5 rounded-xl bg-[#A84428] hover:bg-[#86331C] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  {addedNotice ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-300" />
                      <span>Berhasil Ditambahkan!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Pesan Rasa Ini</span>
                    </>
                  )}
                </button>

                <Link
                  href="/produk/mino-kukus-premium-box"
                  className="py-3 px-4 rounded-xl bg-[#F7F3EB] hover:bg-[#E8E1D5] text-[#2A1F1D] font-bold text-xs border border-[#E8E1D5] flex items-center gap-1.5 transition-colors"
                >
                  <Info className="w-4 h-4 text-[#A84428]" />
                  <span>Detail Lengkap</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Box Mockup & Packaging Info */}
          <div className="lg:col-span-6">
            <div className="p-8 rounded-3xl bg-white border-2 border-[#E8E1D5] shadow-xl text-center space-y-6 relative overflow-hidden">
              <div className="w-48 h-48 mx-auto rounded-3xl bg-gradient-to-tr from-[#A84428] via-[#D9531E] to-[#E5A93C] p-2 shadow-2xl flex items-center justify-center">
                <div className="w-full h-full rounded-2xl bg-[#FFFDF8] flex flex-col items-center justify-center p-4 border border-[#E8E1D5]">
                  <span className="text-4xl font-black text-[#A84428] leading-none mb-1">MINO</span>
                  <span className="text-xs font-black tracking-widest text-[#D9531E] uppercase">KUKUS</span>
                  <span className="text-[10px] text-[#6E5F5A] mt-2">Isi 10 Pcs Mini Nopia</span>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-black text-[#2A1F1D]">Kemasan Premium & Higienis</h3>
                <p className="text-sm text-[#6E5F5A] mt-2 leading-relaxed font-medium">
                  Dilengkapi ziplock & sealed box khusus untuk menjaga kelembutan adonan kukus dan kesegaran isian rasa selama di perjalanan mudik/wisata.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#F7F3EB] text-left">
                <div className="p-3 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5]">
                  <span className="text-[11px] font-bold text-[#A84428] block">Daya Tahan Simpan</span>
                  <span className="text-sm font-extrabold text-[#2A1F1D]">S/d 14 Hari di Suhu Ruang</span>
                </div>
                <div className="p-3 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5]">
                  <span className="text-[11px] font-bold text-[#A84428] block">Opsi Pre-Order Rombongan</span>
                  <span className="text-sm font-extrabold text-[#2A1F1D]">Siap Kirim Ke Bus Wisata</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
