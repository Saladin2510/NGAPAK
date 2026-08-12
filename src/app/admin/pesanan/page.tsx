'use client';

import React, { useState, useEffect } from 'react';
import { Search, Eye, Check, X, Phone, MessageSquare, Clock, Filter } from 'lucide-react';
import { formatRupiah } from '@/lib/utils';

interface OrderItem {
  id: string;
  productName: string;
  variantName?: string | null;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string | null;
  pickupTimeNotes?: string | null;
  totalPrice: number;
  status: string;
  internalNotes?: string | null;
  createdAt: string;
  items: OrderItem[];
}

export default function AdminPesananPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [editingStatus, setEditingStatus] = useState('PENDING');
  const [internalNotes, setInternalNotes] = useState('');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      let url = '/api/admin/orders?';
      if (statusFilter !== 'ALL') url += `status=${statusFilter}&`;
      if (searchQuery) url += `search=${searchQuery}&`;

      const res = await fetch(url);
      const json = await res.json();
      if (json.success) setOrders(json.data);
    } catch (err) {
      console.error('Error fetching admin orders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [statusFilter, searchQuery]);

  const handleOpenDetail = (order: Order) => {
    setSelectedOrder(order);
    setEditingStatus(order.status);
    setInternalNotes(order.internalNotes || '');
  };

  const handleUpdateStatus = async () => {
    if (!selectedOrder) return;
    try {
      const res = await fetch('/api/admin/orders', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: selectedOrder.id,
          status: editingStatus,
          internalNotes,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setSelectedOrder(null);
        fetchOrders();
      } else {
        alert(json.error || 'Gagal memperbarui status pesanan');
      }
    } catch (err) {
      alert('Terjadi kesalahan sistem');
    }
  };

  const statusBadges: { [key: string]: { label: string; bg: string } } = {
    PENDING: { label: 'BARU / PENDING', bg: 'bg-amber-100 text-amber-800' },
    PROCESSING: { label: 'DIPROSES', bg: 'bg-blue-100 text-blue-800' },
    READY: { label: 'SIAP DIAMBIL', bg: 'bg-purple-100 text-purple-800' },
    COMPLETED: { label: 'SELESAI', bg: 'bg-emerald-100 text-emerald-800' },
    CANCELLED: { label: 'BATAL', bg: 'bg-rose-100 text-rose-800' },
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-[#2A1F1D] tracking-tight">Manajemen Pesanan</h1>
        <p className="text-xs text-[#6E5F5A] mt-1 font-medium">
          Kelola pesanan masuk dari website, perbarui status order, dan catat instruksi internal.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-3xl bg-white border border-[#E8E1D5] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Status Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {['ALL', 'PENDING', 'PROCESSING', 'READY', 'COMPLETED', 'CANCELLED'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                statusFilter === st
                  ? 'bg-[#A84428] text-white shadow-sm'
                  : 'bg-[#F7F3EB] text-[#2A1F1D] hover:bg-[#E8E1D5]'
              }`}
            >
              {st === 'ALL' ? 'Semua Status' : statusBadges[st]?.label || st}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#A84428] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="No. Pesanan / Nama Pembeli..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#A84428] text-[#2A1F1D]"
          />
        </div>
      </div>

      {/* Orders Table */}
      {loading ? (
        <div className="py-20 text-center font-bold text-[#6E5F5A]">Memuat data pesanan...</div>
      ) : orders.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-[#E8E1D5]">
          <p className="text-sm font-bold text-[#6E5F5A]">Tidak ada pesanan ditemukan.</p>
        </div>
      ) : (
        <div className="p-6 rounded-3xl bg-white border border-[#E8E1D5] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E8E1D5] text-[11px] font-black text-[#6E5F5A] uppercase tracking-wider">
                  <th className="py-3 px-3">No. Pesanan</th>
                  <th className="py-3 px-3">Pembeli</th>
                  <th className="py-3 px-3">Jumlah Item</th>
                  <th className="py-3 px-3">Total Pembayaran</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3">Tanggal Waktu</th>
                  <th className="py-3 px-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F7F3EB] text-xs font-medium text-[#2A1F1D]">
                {orders.map((order) => {
                  const badgeInfo = statusBadges[order.status] || {
                    label: order.status,
                    bg: 'bg-gray-100 text-gray-800',
                  };
                  return (
                    <tr key={order.id} className="hover:bg-[#F7F3EB]/50">
                      <td className="py-3 px-3 font-mono font-bold text-[#A84428]">
                        {order.orderNumber}
                      </td>
                      <td className="py-3 px-3">
                        <span className="font-bold block">{order.customerName}</span>
                        <span className="text-[10px] text-[#6E5F5A] font-mono">{order.customerPhone}</span>
                      </td>
                      <td className="py-3 px-3 font-bold">
                        {order.items.reduce((sum, item) => sum + item.quantity, 0)} Pcs
                      </td>
                      <td className="py-3 px-3 font-black text-[#D9531E]">
                        {formatRupiah(order.totalPrice)}
                      </td>
                      <td className="py-3 px-3">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${badgeInfo.bg}`}>
                          {badgeInfo.label}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-[#6E5F5A]">
                        {new Date(order.createdAt).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="py-3 px-3 text-right">
                        <button
                          onClick={() => handleOpenDetail(order)}
                          className="px-3 py-1.5 rounded-lg bg-[#F7F3EB] hover:bg-[#E8E1D5] text-[#2A1F1D] font-bold text-xs flex items-center gap-1.5 ml-auto"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#A84428]" />
                          <span>Detail & Update</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail & Status Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FFFDF8] rounded-3xl max-w-xl w-full p-6 border border-[#E8E1D5] shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#F7F3EB]">
              <div>
                <span className="text-xs font-mono font-bold text-[#A84428] block">
                  {selectedOrder.orderNumber}
                </span>
                <h3 className="text-lg font-black text-[#2A1F1D]">Rincian Pesanan Masuk</h3>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="p-1 rounded hover:bg-[#F7F3EB]">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Customer Contact */}
            <div className="p-4 rounded-2xl bg-[#F7F3EB] border border-[#E8E1D5] space-y-2 text-xs text-[#2A1F1D]">
              <div>
                <strong>Nama Pembeli:</strong> {selectedOrder.customerName}
              </div>
              <div>
                <strong>No. WhatsApp / HP:</strong>{' '}
                <a
                  href={`https://wa.me/${selectedOrder.customerPhone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 font-bold underline"
                >
                  {selectedOrder.customerPhone} (Chat WA Direct)
                </a>
              </div>
              {selectedOrder.pickupTimeNotes && (
                <div className="pt-1 border-t border-[#E8E1D5] text-[#86331C]">
                  <strong>Waktu Ambil / Catatan:</strong> {selectedOrder.pickupTimeNotes}
                </div>
              )}
            </div>

            {/* Items List */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#2A1F1D] block">Item Dalam Pesanan:</span>
              <div className="space-y-2">
                {selectedOrder.items.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl bg-white border border-[#E8E1D5] flex items-center justify-between text-xs font-medium"
                  >
                    <div>
                      <span className="font-bold text-[#2A1F1D] block">{item.productName}</span>
                      {item.variantName && (
                        <span className="text-[10px] text-[#A84428] block">Varian: {item.variantName}</span>
                      )}
                    </div>
                    <div className="text-right">
                      <span className="text-[#6E5F5A]">
                        {item.quantity} x {formatRupiah(item.price)}
                      </span>
                      <strong className="block text-[#D9531E] font-bold">
                        {formatRupiah(item.price * item.quantity)}
                      </strong>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between pt-3 border-t border-[#F7F3EB] text-sm">
                <span className="font-bold text-[#6E5F5A]">Total Keseluruhan:</span>
                <span className="font-black text-[#A84428] text-base">{formatRupiah(selectedOrder.totalPrice)}</span>
              </div>
            </div>

            {/* Status Update Form */}
            <div className="pt-4 border-t border-[#F7F3EB] space-y-3">
              <div>
                <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Ubah Status Pesanan:</label>
                <select
                  value={editingStatus}
                  onChange={(e) => setEditingStatus(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-bold text-[#2A1F1D]"
                >
                  <option value="PENDING">BARU / PENDING</option>
                  <option value="PROCESSING">DIPROSES</option>
                  <option value="READY">SIAP DIAMBIL DI TOKO</option>
                  <option value="COMPLETED">SELESAI</option>
                  <option value="CANCELLED">BATAL</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Catatan Internal Admin:</label>
                <textarea
                  rows={2}
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  placeholder="Instruksi penyiapan stok atau catatan tambahan..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-medium text-[#2A1F1D]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="px-4 py-2 rounded-xl bg-[#F7F3EB] font-bold text-xs"
                >
                  Batal
                </button>
                <button
                  onClick={handleUpdateStatus}
                  className="px-5 py-2.5 rounded-xl bg-[#A84428] text-white font-extrabold text-xs shadow-md"
                >
                  Simpan Perubahan Status
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
