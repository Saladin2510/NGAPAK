'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { ArrowLeft, ShoppingBag, Check, Plus, Minus, ShieldCheck, Truck, Sparkles } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { formatRupiah } from '@/lib/utils';

interface Variant {
  id: string;
  name: string;
  priceOverride?: number | null;
  isAvailable: boolean;
}

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  basePrice: number;
  image: string;
  isSignature: boolean;
  isAvailable: boolean;
  category: {
    name: string;
    slug: string;
  };
  variants: Variant[];
}

export default function DetailProdukPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);

  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      try {
        const res = await fetch(`/api/products/${slug}`);
        const json = await res.json();
        if (json.success) {
          setProduct(json.data);
          if (json.data.variants && json.data.variants.length > 0) {
            setSelectedVariant(json.data.variants[0].name);
          }
        }
      } catch (err) {
        console.error('Error loading product detail:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="py-24 text-center space-y-4 min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-[#A84428] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm font-bold text-[#6E5F5A]">Memuat detail produk...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-20 text-center space-y-4 max-w-md mx-auto min-h-[60vh]">
        <h2 className="text-2xl font-black text-[#2A1F1D]">Produk Tidak Ditemukan</h2>
        <p className="text-sm text-[#6E5F5A]">Produk yang Anda cari tidak tersedia atau telah dihapus.</p>
        <Link
          href="/katalog"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#A84428] text-white font-bold text-sm"
        >
          &larr; Kembali ke Katalog
        </Link>
      </div>
    );
  }

  let activePrice = product.basePrice;
  if (selectedVariant && product.variants) {
    const v = product.variants.find((v) => v.name === selectedVariant);
    if (v && v.priceOverride) {
      activePrice = v.priceOverride;
    }
  }

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      variantName: selectedVariant,
      price: activePrice,
      image: product.image,
      quantity,
    });

    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2500);
  };

  return (
    <div className="py-10 lg:py-16 bg-[#FFFDF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb Back Link */}
        <Link
          href="/katalog"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#A84428] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Katalog Produk</span>
        </Link>

        {/* Detail Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Image Showcase Container */}
          <div className="lg:col-span-6">
            <div className="p-12 rounded-3xl bg-white border-2 border-[#E8E1D5] shadow-xl text-center relative overflow-hidden">
              {product.isSignature && (
                <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#E5A93C] text-[#2A1F1D] text-xs font-black uppercase tracking-wider shadow-md flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#A84428]" />
                  Signature Product
                </span>
              )}
              <div className="w-56 h-56 mx-auto rounded-3xl bg-gradient-to-br from-[#A84428] via-[#D9531E] to-[#E5A93C] p-2 shadow-2xl flex items-center justify-center">
                <div className="w-full h-full rounded-2xl bg-[#FFFDF8] flex flex-col items-center justify-center p-6 border border-[#E8E1D5]">
                  <span className="text-4xl font-black text-[#A84428]">NGAPAK</span>
                  <span className="text-xs font-bold text-[#6E5F5A] mt-2 uppercase tracking-widest">
                    {product.category.name}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Product Specs & Variant Picker */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-bold text-[#A84428] uppercase tracking-wider">
                {product.category.name}
              </span>
              <h1 className="text-3xl font-black text-[#2A1F1D] tracking-tight mt-1">
                {product.name}
              </h1>
              <div className="text-2xl font-black text-[#D9531E] mt-2">
                {formatRupiah(activePrice)}
              </div>
            </div>

            <p className="text-sm text-[#6E5F5A] leading-relaxed font-medium">
              {product.description}
            </p>

            {/* Variant Selector */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-[#E8E1D5]">
                <label className="text-xs font-bold text-[#2A1F1D] uppercase tracking-wider block">
                  Pilih Varian Rasa / Pilihan:
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => {
                    const isSelected = selectedVariant === v.name;
                    return (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVariant(v.name)}
                        className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all border shadow-sm ${
                          isSelected
                            ? 'bg-[#A84428] text-white border-[#A84428] ring-2 ring-offset-1 ring-[#A84428]'
                            : 'bg-white text-[#2A1F1D] border-[#E8E1D5] hover:bg-[#F7F3EB]'
                        }`}
                      >
                        {v.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="space-y-3 pt-4 border-t border-[#E8E1D5]">
              <label className="text-xs font-bold text-[#2A1F1D] uppercase tracking-wider block">
                Jumlah Pesanan:
              </label>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 border border-[#E8E1D5] rounded-xl p-1 bg-[#F7F3EB]">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2 rounded-lg bg-white hover:bg-[#E8E1D5] text-[#2A1F1D] font-bold"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-extrabold text-base text-[#2A1F1D]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-2 rounded-lg bg-white hover:bg-[#E8E1D5] text-[#2A1F1D] font-bold"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-xs text-[#6E5F5A]">
                  Total: <strong className="text-base text-[#A84428] font-black">{formatRupiah(activePrice * quantity)}</strong>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={handleAddToCart}
                className="w-full sm:flex-1 py-4 px-6 rounded-xl bg-[#A84428] hover:bg-[#86331C] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors"
              >
                {addedNotice ? (
                  <>
                    <Check className="w-5 h-5 text-emerald-300" />
                    <span>Sudah Masuk Keranjang!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>Tambah Ke Keranjang</span>
                  </>
                )}
              </button>
            </div>

            {/* Quality Guarantees */}
            <div className="grid grid-cols-2 gap-3 pt-6 border-t border-[#E8E1D5] text-xs font-bold text-[#4A2E2B]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D9531E]" />
                <span>Garansi Produk Fresh</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#D9531E]" />
                <span>Siap Ambil di Toko Fisik</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
