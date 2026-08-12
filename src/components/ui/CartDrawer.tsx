'use client';

import React from 'react';
import Link from 'next/link';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { formatRupiah } from '@/lib/utils';

export function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-fade-in"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FFFDF8] shadow-2xl flex flex-col border-l border-[#E8E1D5]">
          {/* Drawer Header */}
          <div className="p-5 bg-[#2D1A18] text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#E5A93C]" />
              <h2 className="text-lg font-bold text-white">Keranjang Pesanan ({totalItems})</h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-colors"
              aria-label="Tutup keranjang"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-12 px-4">
                <div className="w-16 h-16 rounded-2xl bg-[#F7F3EB] text-[#A84428] flex items-center justify-center mx-auto mb-4 border border-[#E8E1D5]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-[#2A1F1D] mb-1">Keranjang Masih Kosong</h3>
                <p className="text-sm text-[#6E5F5A] mb-6">
                  Pilih produk oleh-oleh khas Purwokerto pilihanmu di katalog dan tambahkan ke keranjang.
                </p>
                <Link
                  href="/katalog"
                  onClick={() => setIsCartOpen(false)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#A84428] text-white font-bold text-sm shadow-md hover:bg-[#86331C] transition-colors"
                >
                  Lihat Katalog Produk &rarr;
                </Link>
              </div>
            ) : (
              items.map((item, idx) => (
                <div
                  key={`${item.productId}-${item.variantId || 'default'}-${idx}`}
                  className="p-3.5 rounded-xl bg-white border border-[#E8E1D5] flex gap-3 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Item Image Thumbnail / Fallback */}
                  <div className="w-16 h-16 rounded-lg bg-[#F7F3EB] border border-[#E8E1D5] flex items-center justify-center shrink-0 overflow-hidden relative">
                    <span className="text-xl font-bold text-[#A84428]">N</span>
                  </div>

                  {/* Item Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-[#2A1F1D] truncate">{item.productName}</h4>
                    {item.variantName && (
                      <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded bg-[#F7F3EB] text-[#86331C] border border-[#E8E1D5] mt-0.5">
                        Varian: {item.variantName}
                      </span>
                    )}
                    <div className="text-sm font-extrabold text-[#D9531E] mt-1">
                      {formatRupiah(item.price)}
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#F7F3EB]">
                      <div className="flex items-center gap-1.5 border border-[#E8E1D5] rounded-lg p-0.5 bg-[#F7F3EB]">
                        <button
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                          className="p-1 rounded hover:bg-white text-[#2A1F1D] transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold px-2 text-[#2A1F1D]">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                          className="p-1 rounded hover:bg-white text-[#2A1F1D] transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.productId, item.variantId)}
                        className="text-red-500 hover:text-red-700 p-1 transition-colors"
                        title="Hapus dari keranjang"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer Summary */}
          {items.length > 0 && (
            <div className="p-5 bg-[#F7F3EB] border-t border-[#E8E1D5] space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#6E5F5A] font-semibold">Total Ringkasan:</span>
                <span className="text-lg font-black text-[#A84428]">{formatRupiah(totalPrice)}</span>
              </div>
              <p className="text-[11px] text-[#6E5F5A] leading-tight">
                *Pesanan akan disimpan ke database & dapat dikonfirmasi langsung via WhatsApp toko.
              </p>
              <Link
                href="/keranjang"
                onClick={() => setIsCartOpen(false)}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#A84428] to-[#D9531E] hover:from-[#86331C] hover:to-[#A84428] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition-all group"
              >
                <span>Lanjut ke Checkout</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
