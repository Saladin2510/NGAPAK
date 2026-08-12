'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ClipboardList, DollarSign, Clock, Package, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { formatRupiah } from '@/lib/utils';

interface StatsData {
  totalOrders: number;
  pendingOrders: number;
  processingOrders: number;
  completedOrders: number;
  totalProducts: number;
  totalRevenue: number;
  recentOrders: Array<{
    id: string;
    orderNumber: string;
    customerName: string;
    customerPhone: string;
    totalPrice: number;
    status: string;
    createdAt: string;
  }>;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      setLoading(true);
      try {
        const res = await fetch('/api/admin/stats');
        const json = await res.json();
        if (json.success) {
          setStats(json.data);
        }
      } catch (err) {
        console.error('Error fetching admin dashboard stats:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="py-24 text-center space-y-4">
        <div className="w-12 h-12 border-4 border-[#A84428] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm font-bold text-[#6E5F5A]">Memuat statistik dashboard admin...</p>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PENDING':
        return <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[11px] font-extrabold">BARU / PENDING</span>;
      case 'PROCESSING':
        return <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 text-[11px] font-extrabold">DIPROSES</span>;
      case 'READY':
        return <span className="px-2.5 py-1 rounded-full bg-purple-100 text-purple-800 text-[11px] font-extrabold">SIAP DIAMBIL</span>;
      case 'COMPLETED':
        return <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">SELESAI</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-800 text-[11px] font-extrabold">{status}</span>;
    }
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-black text-[#2A1F1D] tracking-tight">Dashboard Overview</h1>
        <p className="text-xs text-[#6E5F5A] mt-1 font-medium">
          Ringkasan statistik penjualan, pesanan terbaru, dan ketersediaan katalog NGAPAK.
        </p>
      </div>

      {/* Stats Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-3xl bg-white border border-[#E8E1D5] shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6E5F5A] uppercase tracking-wider">Total Penjualan</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#2A1F1D]">
            {formatRupiah(stats?.totalRevenue || 0)}
          </div>
          <span className="text-[11px] text-[#6E5F5A] block">Total nilai pesanan masuk</span>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-[#E8E1D5] shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6E5F5A] uppercase tracking-wider">Total Pesanan</span>
            <div className="w-10 h-10 rounded-xl bg-[#F7F3EB] text-[#A84428] flex items-center justify-center font-bold">
              <ClipboardList className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#2A1F1D]">{stats?.totalOrders || 0}</div>
          <span className="text-[11px] text-[#6E5F5A] block">Pesanan tercatat di database</span>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-[#E8E1D5] shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6E5F5A] uppercase tracking-wider">Pesanan Baru (Pending)</span>
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-700">{stats?.pendingOrders || 0}</div>
          <span className="text-[11px] text-[#6E5F5A] block">Perlu dikonfirmasi admin</span>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-[#E8E1D5] shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6E5F5A] uppercase tracking-wider">Total Produk</span>
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#2A1F1D]">{stats?.totalProducts || 0}</div>
          <span className="text-[11px] text-[#6E5F5A] block">Produk aktif dalam katalog</span>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="p-6 rounded-3xl bg-white border border-[#E8E1D5] shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#F7F3EB]">
          <h2 className="text-lg font-black text-[#2A1F1D]">Pesanan Terbaru Masuk</h2>
          <Link
            href="/admin/pesanan"
            className="text-xs font-bold text-[#A84428] hover:underline flex items-center gap-1"
          >
            <span>Semua Pesanan</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {!stats?.recentOrders || stats.recentOrders.length === 0 ? (
          <p className="text-sm text-[#6E5F5A] py-6 text-center">Belum ada pesanan masuk.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E8E1D5] text-[11px] font-black text-[#6E5F5A] uppercase tracking-wider">
                  <th className="py-3 px-3">No. Pesanan</th>
                  <th className="py-3 px-3">Nama Pembeli</th>
                  <th className="py-3 px-3">No. WhatsApp</th>
                  <th className="py-3 px-3">Total Harga</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3">Tanggal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F7F3EB] text-xs font-medium text-[#2A1F1D]">
                {stats.recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-[#F7F3EB]/60">
                    <td className="py-3 px-3 font-mono font-bold text-[#A84428]">
                      {order.orderNumber}
                    </td>
                    <td className="py-3 px-3 font-bold">{order.customerName}</td>
                    <td className="py-3 px-3 font-mono text-[#6E5F5A]">{order.customerPhone}</td>
                    <td className="py-3 px-3 font-bold text-[#D9531E]">
                      {formatRupiah(order.totalPrice)}
                    </td>
                    <td className="py-3 px-3">{getStatusBadge(order.status)}</td>
                    <td className="py-3 px-3 text-[#6E5F5A]">
                      {new Date(order.createdAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
