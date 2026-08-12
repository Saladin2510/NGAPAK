'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, ShoppingBag, FolderTree, ClipboardList, FileText, LogOut, Store } from 'lucide-react';

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { href: '/admin/dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
    { href: '/admin/produk', label: 'Kelola Produk & Varian', icon: ShoppingBag },
    { href: '/admin/kategori', label: 'Kategori Produk', icon: FolderTree },
    { href: '/admin/pesanan', label: 'Manajemen Pesanan', icon: ClipboardList },
    { href: '/admin/konten', label: 'Pengaturan Konten Toko', icon: FileText },
  ];

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      router.push('/admin/login');
      router.refresh();
    } catch (e) {
      console.error('Logout error:', e);
    }
  };

  return (
    <aside className="w-64 bg-[#2D1A18] text-[#F7F3EB] min-h-screen flex flex-col justify-between p-4 border-r border-[#4A2E2B] shrink-0">
      <div className="space-y-6">
        {/* Admin Header */}
        <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#A84428] text-white flex items-center justify-center font-black text-xl">
            N
          </div>
          <div className="min-w-0">
            <span className="text-sm font-black text-white block truncate">
              Admin NGAPAK
            </span>
            <span className="text-[10px] text-[#E5A93C] font-mono block">
              Pusat Oleh-Oleh
            </span>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-extrabold transition-colors ${
                  isActive
                    ? 'bg-[#A84428] text-white shadow-md'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 text-[#E5A93C]" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Actions */}
      <div className="space-y-2 pt-4 border-t border-white/10">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold text-white/70 hover:text-white hover:bg-white/10 transition-colors"
        >
          <Store className="w-4 h-4 text-emerald-400" />
          <span>Lihat Website Public &rarr;</span>
        </Link>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold text-rose-400 hover:bg-rose-500/20 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar (Logout)</span>
        </button>
      </div>
    </aside>
  );
}
