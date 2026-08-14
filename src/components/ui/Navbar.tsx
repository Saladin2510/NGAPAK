'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, MapPin, Clock, Menu, X, ShieldAlert } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { checkStoreOpenStatus } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [storeStatus, setStoreStatus] = useState<{
    isOpen: boolean;
    statusText: string;
    message: string;
  }>({
    isOpen: true,
    statusText: 'BUKA SEKARANG',
    message: 'Toko Buka (Pukul 09:00 – 21:00 WIB)',
  });

  useEffect(() => {
    setStoreStatus(checkStoreOpenStatus('09:00', '21:00'));

    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Beranda' },
    { href: '/katalog', label: 'Katalog Produk' },
    { href: '/tentang', label: 'Tentang Kami' },
    { href: '/lokasi', label: 'Lokasi & Jam Buka' },
    { href: '/kontak', label: 'Kontak' },
  ];

  return (
    <>
      {/* Top Banner Store Info */}
      <div className="bg-[#2D1A18] text-[#F7F3EB] text-xs py-2 px-4 border-b border-[#4A2E2B]/50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#E5A93C]" />
              Jl. Pahlawan, Sawangan, Purwokerto Barat
            </span>
            <span className="hidden md:inline text-white/30">|</span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-white/80">
              <Clock className="w-3.5 h-3.5 text-[#E5A93C]" />
              09.00 – 21.00 WIB (Setiap Hari)
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Realtime Open/Close Indicator */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-black/40 border border-white/10">
              <span
                className={`w-2 h-2 rounded-full ${
                  storeStatus.isOpen ? 'bg-emerald-500 pulse-green' : 'bg-amber-500'
                }`}
              />
              <span className={storeStatus.isOpen ? 'text-emerald-400' : 'text-amber-400'}>
                {storeStatus.statusText}
              </span>
            </div>

            <Link
              href="/admin/login"
              className="text-white/60 hover:text-white transition-colors text-[11px] flex items-center gap-1 ml-2 underline underline-offset-2"
            >
              Portal Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FFFDF8]/95 backdrop-blur-md shadow-md py-3 border-b border-[#E8E1D5]'
            : 'bg-[#FFFDF8] py-4 border-b border-[#E8E1D5]/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Brand */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#A84428] to-[#D9531E] flex items-center justify-center text-white font-extrabold text-xl shadow-md group-hover:scale-105 transition-transform">
              N
            </div>
            <div>
              <span className="font-extrabold text-2xl tracking-tight text-[#2A1F1D] block leading-none">
                NGAPAK<span className="text-[#D9531E]">.</span>
              </span>
              <span className="text-[10px] font-bold tracking-widest text-[#86331C] uppercase block mt-0.5">
                Pusat Oleh-Oleh Purwokerto
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold transition-colors relative py-1 ${
                    isActive
                      ? 'text-[#A84428]'
                      : 'text-[#4A2E2B] hover:text-[#A84428]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#A84428] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-[#F7F3EB] hover:bg-[#E8E1D5] text-[#2A1F1D] transition-colors border border-[#E8E1D5] group"
              aria-label="Keranjang Belanja"
            >
              <ShoppingBag className="w-5 h-5 text-[#A84428] group-hover:scale-110 transition-transform" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#D9531E] text-white text-xs font-bold flex items-center justify-center shadow-sm animate-pulse">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-[#F7F3EB] text-[#2A1F1D] border border-[#E8E1D5]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FFFDF8] border-b border-[#E8E1D5] px-4 pt-3 pb-6 mt-3 space-y-2 shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-base font-semibold ${
                  pathname === link.href
                    ? 'bg-[#A84428]/10 text-[#A84428]'
                    : 'text-[#4A2E2B] hover:bg-[#F7F3EB]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
