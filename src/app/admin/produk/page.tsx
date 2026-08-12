'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Check, X, Sparkles, AlertCircle, ShoppingBag } from 'lucide-react';
import { formatRupiah } from '@/lib/utils';

interface Variant {
  id?: string;
  name: string;
  priceOverride?: number | null;
  isAvailable?: boolean;
}

interface Category {
  id: string;
  name: string;
}

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  basePrice: number;
  image: string;
  categoryId: string;
  isSignature: boolean;
  isAvailable: boolean;
  category: Category;
  variants: Variant[];
}

export default function AdminProdukPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [basePrice, setBasePrice] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [isSignature, setIsSignature] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);
  const [variants, setVariants] = useState<Array<{ name: string; priceOverride: string }>>([]);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/products');
      const json = await res.json();
      if (json.success) setProducts(json.data);

      const catRes = await fetch('/api/admin/categories');
      const catJson = await catRes.json();
      if (catJson.success) {
        setCategories(catJson.data);
        if (catJson.data.length > 0 && !categoryId) {
          setCategoryId(catJson.data[0].id);
        }
      }
    } catch (err) {
      console.error('Error fetching admin products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setName('');
    setSlug('');
    setDescription('');
    setBasePrice('');
    setIsSignature(false);
    setIsAvailable(true);
    setVariants([]);
    setErrorMsg('');
    setModalOpen(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setName(p.name);
    setSlug(p.slug);
    setDescription(p.description);
    setBasePrice(p.basePrice.toString());
    setCategoryId(p.categoryId);
    setIsSignature(p.isSignature);
    setIsAvailable(p.isAvailable);
    setVariants(
      p.variants
        ? p.variants.map((v) => ({
            name: v.name,
            priceOverride: v.priceOverride ? v.priceOverride.toString() : '',
          }))
        : []
    );
    setErrorMsg('');
    setModalOpen(true);
  };

  const handleAddVariantRow = () => {
    setVariants((prev) => [...prev, { name: '', priceOverride: '' }]);
  };

  const handleRemoveVariantRow = (idx: number) => {
    setVariants((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description || !basePrice || !categoryId) {
      setErrorMsg('Mohon isi seluruh field wajib');
      return;
    }

    const payload = {
      id: editingProduct?.id,
      name,
      slug,
      description,
      basePrice: parseFloat(basePrice),
      categoryId,
      isSignature,
      isAvailable,
      image: editingProduct?.image || '/images/placeholder.jpg',
      variants: variants.filter((v) => v.name.trim() !== ''),
    };

    try {
      const method = editingProduct ? 'PUT' : 'POST';
      const res = await fetch('/api/admin/products', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.success) {
        setModalOpen(false);
        fetchProducts();
      } else {
        setErrorMsg(json.error || 'Gagal menyimpan produk');
      }
    } catch (err) {
      setErrorMsg('Terjadi kesalahan jaringan');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus produk ini?')) return;
    try {
      const res = await fetch(`/api/admin/products?id=${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        fetchProducts();
      } else {
        alert(json.error || 'Gagal menghapus produk');
      }
    } catch (err) {
      alert('Terjadi kesalahan sistem');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-[#2A1F1D] tracking-tight">Kelola Produk & Varian</h1>
          <p className="text-xs text-[#6E5F5A] mt-1 font-medium">
            Tambah, ubah data produk, kelola varian rasa Mino Kukus, dan atur stok ketersediaan.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 rounded-xl bg-[#A84428] hover:bg-[#86331C] text-white font-black text-xs flex items-center gap-2 shadow-md transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Produk Baru</span>
        </button>
      </div>

      {/* Products Table */}
      {loading ? (
        <div className="py-20 text-center font-bold text-[#6E5F5A]">Memuat produk...</div>
      ) : (
        <div className="p-6 rounded-3xl bg-white border border-[#E8E1D5] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E8E1D5] text-[11px] font-black text-[#6E5F5A] uppercase tracking-wider">
                  <th className="py-3 px-3">Produk</th>
                  <th className="py-3 px-3">Kategori</th>
                  <th className="py-3 px-3">Harga Dasar</th>
                  <th className="py-3 px-3">Varian Rasa / Pilihan</th>
                  <th className="py-3 px-3">Status Stok</th>
                  <th className="py-3 px-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F7F3EB] text-xs font-medium text-[#2A1F1D]">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-[#F7F3EB]/50">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] flex items-center justify-center font-bold text-[#A84428] shrink-0">
                          N
                        </div>
                        <div>
                          <span className="font-bold text-[#2A1F1D] block flex items-center gap-1.5">
                            {p.name}
                            {p.isSignature && (
                              <span className="px-1.5 py-0.5 rounded bg-[#E5A93C] text-[#2A1F1D] text-[10px] font-black uppercase">
                                Signature
                              </span>
                            )}
                          </span>
                          <span className="text-[10px] text-[#6E5F5A] font-mono">{p.slug}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 font-bold text-[#6E5F5A]">{p.category?.name}</td>
                    <td className="py-3 px-3 font-extrabold text-[#D9531E]">{formatRupiah(p.basePrice)}</td>
                    <td className="py-3 px-3">
                      {p.variants && p.variants.length > 0 ? (
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {p.variants.map((v) => (
                            <span
                              key={v.id}
                              className="px-2 py-0.5 rounded bg-[#F7F3EB] text-[10px] font-bold border border-[#E8E1D5]"
                            >
                              {v.name}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-[#6E5F5A] italic text-[11px]">- Standard -</span>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      {p.isAvailable ? (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                          Tersedia (Ready)
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 text-[10px] font-extrabold">
                          Stok Habis
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEdit(p)}
                          className="p-1.5 rounded-lg bg-[#F7F3EB] hover:bg-[#E8E1D5] text-[#2A1F1D]"
                          title="Edit produk"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600"
                          title="Hapus produk"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal Product Form */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FFFDF8] rounded-3xl max-w-2xl w-full p-6 border border-[#E8E1D5] shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-[#F7F3EB]">
              <h3 className="text-xl font-black text-[#2A1F1D]">
                {editingProduct ? 'Edit Produk' : 'Tambah Produk Baru'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="p-1 rounded hover:bg-[#F7F3EB]">
                <X className="w-5 h-5" />
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Nama Produk *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Mino Kukus Special Box"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Slug URL</label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="mino-kukus-special-box"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-mono font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Kategori Produk *</label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-bold"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Harga Dasar (Rp) *</label>
                  <input
                    type="number"
                    required
                    value={basePrice}
                    onChange={(e) => setBasePrice(e.target.value)}
                    placeholder="35000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Deskripsi Produk *</label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tuliskan deskripsi lengkap produk..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-medium"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isSignature}
                    onChange={(e) => setIsSignature(e.target.checked)}
                    className="w-4 h-4 rounded text-[#A84428]"
                  />
                  <span>Tandai Sebagai Produk Signature</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isAvailable}
                    onChange={(e) => setIsAvailable(e.target.checked)}
                    className="w-4 h-4 rounded text-[#A84428]"
                  />
                  <span>Stok Tersedia (Ready)</span>
                </label>
              </div>

              {/* Variant Rows Manager */}
              <div className="pt-4 border-t border-[#F7F3EB] space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#2A1F1D]">
                    Kelola Varian Rasa / Pilihan (Opsional):
                  </label>
                  <button
                    type="button"
                    onClick={handleAddVariantRow}
                    className="text-xs font-bold text-[#A84428] hover:underline flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>+ Baris Varian</span>
                  </button>
                </div>

                {variants.map((v, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Nama Varian (misal: Cokelat Lumer)"
                      value={v.name}
                      onChange={(e) => {
                        const val = e.target.value;
                        setVariants((prev) =>
                          prev.map((row, i) => (i === idx ? { ...row, name: val } : row))
                        );
                      }}
                      className="flex-1 px-3 py-2 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-bold"
                    />
                    <input
                      type="number"
                      placeholder="Override Harga (Opsional)"
                      value={v.priceOverride}
                      onChange={(e) => {
                        const val = e.target.value;
                        setVariants((prev) =>
                          prev.map((row, i) => (i === idx ? { ...row, priceOverride: val } : row))
                        );
                      }}
                      className="w-36 px-3 py-2 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-bold"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveVariantRow(idx)}
                      className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#F7F3EB]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-[#F7F3EB] font-bold text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#A84428] text-white font-extrabold text-xs shadow-md"
                >
                  Simpan Produk
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
