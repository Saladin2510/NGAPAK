'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Trash2, Plus, Minus, CheckCircle, Send, ArrowLeft, Store } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { formatRupiah } from '@/lib/utils';

export default function CheckoutPage() {
  const { items, updateQuantity, removeFromCart, clearCart, totalPrice, totalItems } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [pickupTimeNotes, setPickupTimeNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [orderCompleted, setOrderCompleted] = useState<{
    orderNumber: string;
    whatsappUrl: string;
  } | null>(null);

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      setErrorMessage('Mohon isi nama dan nomor WhatsApp / telepon Anda');
      return;
    }
    if (items.length === 0) {
      setErrorMessage('Keranjang belanja Anda masih kosong');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerPhone,
          customerEmail,
          pickupTimeNotes,
          items: items.map((i) => ({
            productId: i.productId,
            productName: i.productName,
            variantName: i.variantName || null,
            price: i.price,
            quantity: i.quantity,
          })),
        }),
      });

      const json = await res.json();
      if (json.success) {
        setOrderCompleted({
          orderNumber: json.data.orderNumber,
          whatsappUrl: json.whatsappUrl,
        });
        clearCart();
      } else {
        setErrorMessage(json.error || 'Gagal mengirim pesanan');
      }
    } catch (err) {
      console.error('Error submitting order:', err);
      setErrorMessage('Terjadi kesalahan koneksi saat mengirim pesanan');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderCompleted) {
    return (
      <div className="py-16 bg-cream-sand min-h-[70vh] flex items-center justify-center">
        <div className="max-w-xl mx-auto px-4 w-full">
          <div className="p-8 rounded-3xl bg-white border border-[#E8E1D5] shadow-2xl text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-[#A84428] uppercase tracking-wider block">
                PESANAN BERHASIL DIBUAT
              </span>
              <h1 className="text-3xl font-black text-[#2A1F1D]">Terima Kasih!</h1>
              <p className="text-sm text-[#6E5F5A]">
                Pesanan Anda telah tercatat di sistem kami dengan Nomor Pesanan:
              </p>
              <div className="inline-block px-4 py-2 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] font-mono text-lg font-black text-[#A84428]">
                {orderCompleted.orderNumber}
              </div>
            </div>

            <p className="text-xs text-[#6E5F5A] leading-relaxed">
              Silakan klik tombol di bawah ini untuk mengonfirmasi pesanan dan melanjutkan konfirmasi pembayaran / waktu pengambilan langsung ke WhatsApp Admin toko NGAPAK.
            </p>

            <div className="pt-2 space-y-3">
              <a
                href={orderCompleted.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Konfirmasi via WhatsApp Toko &rarr;</span>
              </a>

              <Link
                href="/katalog"
                className="block text-xs font-bold text-[#A84428] hover:underline"
              >
                Kembali Belanja Lagi
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 lg:py-16 bg-[#FFFDF8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          href="/katalog"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#A84428] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali Pilih Produk Lain</span>
        </Link>

        <div className="text-left space-y-2">
          <h1 className="text-3xl font-black text-[#2A1F1D] tracking-tight">
            Keranjang & Form Checkout Pesanan
          </h1>
          <p className="text-sm text-[#6E5F5A]">
            Periksa ringkasan pesanan oleh-oleh Anda dan lengkapi data pembeli di bawah ini.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="py-16 text-center bg-white rounded-3xl border border-[#E8E1D5] p-8 max-w-lg mx-auto">
            <ShoppingBag className="w-12 h-12 text-[#A84428] mx-auto mb-3" />
            <h3 className="text-xl font-bold text-[#2A1F1D]">Keranjang Belanja Kosong</h3>
            <p className="text-sm text-[#6E5F5A] mt-1 mb-6">
              Anda belum menambahkan produk oleh-oleh khas Purwokerto ke keranjang.
            </p>
            <Link
              href="/katalog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#A84428] text-white font-extrabold text-sm shadow-md"
            >
              Lihat Katalog Produk
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Cart Items List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="p-6 rounded-3xl bg-white border border-[#E8E1D5] shadow-sm space-y-4">
                <h2 className="text-lg font-bold text-[#2A1F1D] pb-3 border-b border-[#F7F3EB]">
                  Item Pesanan ({totalItems})
                </h2>

                <div className="space-y-4">
                  {items.map((item, idx) => (
                    <div
                      key={`${item.productId}-${item.variantId}-${idx}`}
                      className="flex gap-4 p-3 rounded-2xl bg-[#F7F3EB] border border-[#E8E1D5] items-center"
                    >
                      <div className="w-14 h-14 rounded-xl bg-white border border-[#E8E1D5] flex items-center justify-center text-[#A84428] font-bold text-lg shrink-0">
                        N
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-[#2A1F1D] truncate">{item.productName}</h4>
                        {item.variantName && (
                          <span className="text-[11px] font-semibold text-[#86331C] block">
                            Varian: {item.variantName}
                          </span>
                        )}
                        <div className="text-xs font-black text-[#D9531E] mt-0.5">
                          {formatRupiah(item.price)}
                        </div>
                      </div>

                      {/* Qty Controls */}
                      <div className="flex items-center gap-2 border border-[#E8E1D5] rounded-xl p-1 bg-white">
                        <button
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                          className="p-1 rounded hover:bg-[#F7F3EB]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold px-2">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                          className="p-1 rounded hover:bg-[#F7F3EB]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.productId, item.variantId)}
                        className="text-red-500 hover:text-red-700 p-1"
                        title="Hapus item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#F7F3EB] flex items-center justify-between text-sm">
                  <span className="text-[#6E5F5A] font-bold">Subtotal Ringkasan:</span>
                  <span className="text-xl font-black text-[#A84428]">{formatRupiah(totalPrice)}</span>
                </div>
              </div>
            </div>

            {/* Right: Checkout Buyer Form */}
            <div className="lg:col-span-5">
              <form
                onSubmit={handleSubmitOrder}
                className="p-6 rounded-3xl bg-white border border-[#E8E1D5] shadow-lg space-y-4"
              >
                <div className="flex items-center gap-2 pb-3 border-b border-[#F7F3EB]">
                  <Store className="w-5 h-5 text-[#A84428]" />
                  <h2 className="text-lg font-bold text-[#2A1F1D]">Form Data Pembeli</h2>
                </div>

                {errorMessage && (
                  <div className="p-3 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold">
                    {errorMessage}
                  </div>
                )}

                <div>
                  <label className="text-xs font-bold text-[#2A1F1D] block mb-1">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Budi Santoso"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#A84428] text-[#2A1F1D]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#2A1F1D] block mb-1">
                    No. WhatsApp / HP Active *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Contoh: 081234567890"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#A84428] text-[#2A1F1D]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#2A1F1D] block mb-1">
                    Email (Opsional)
                  </label>
                  <input
                    type="email"
                    placeholder="budi@example.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#A84428] text-[#2A1F1D]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#2A1F1D] block mb-1">
                    Rencana Waktu Ambil / Catatan Khusus
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Contoh: Diambil hari Sabtu jam 14.00 WIB di toko fisik, tolong dipacking kotak suvenir."
                    value={pickupTimeNotes}
                    onChange={(e) => setPickupTimeNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#A84428] text-[#2A1F1D]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#A84428] to-[#D9531E] hover:from-[#86331C] hover:to-[#A84428] text-white font-black text-sm flex items-center justify-center gap-2 shadow-xl transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Memproses Pesanan...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Kirim Pesanan & Lanjut WA</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
