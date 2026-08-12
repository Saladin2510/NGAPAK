'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  _count?: { products: number };
}

export default function AdminKategoriPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/categories');
      const json = await res.json();
      if (json.success) setCategories(json.data);
    } catch (err) {
      console.error('Error fetching admin categories:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleOpenAdd = () => {
    setEditingCategory(null);
    setName('');
    setSlug('');
    setDescription('');
    setErrorMsg('');
    setModalOpen(true);
  };

  const handleOpenEdit = (c: Category) => {
    setEditingCategory(c);
    setName(c.name);
    setSlug(c.slug);
    setDescription(c.description || '');
    setErrorMsg('');
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      setErrorMsg('Nama kategori wajib diisi');
      return;
    }

    try {
      const method = editingCategory ? 'PUT' : 'POST';
      const res = await fetch('/api/admin/categories', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editingCategory?.id,
          name,
          slug,
          description,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setModalOpen(false);
        fetchCategories();
      } else {
        setErrorMsg(json.error || 'Gagal menyimpan kategori');
      }
    } catch (err) {
      setErrorMsg('Terjadi kesalahan jaringan');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus kategori ini? Semua produk di dalamnya juga akan terpengaruh.')) return;
    try {
      const res = await fetch(`/api/admin/categories?id=${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        fetchCategories();
      } else {
        alert(json.error || 'Gagal menghapus kategori');
      }
    } catch (err) {
      alert('Terjadi kesalahan sistem');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-[#2A1F1D] tracking-tight">Kategori Produk</h1>
          <p className="text-xs text-[#6E5F5A] mt-1 font-medium">
            Kelola pengelompokan produk (Mino Kukus, Merchandise Lokal, Camilan Tradisional).
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 rounded-xl bg-[#A84428] hover:bg-[#86331C] text-white font-black text-xs flex items-center gap-2 shadow-md transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Kategori Baru</span>
        </button>
      </div>

      {loading ? (
        <div className="py-20 text-center font-bold text-[#6E5F5A]">Memuat kategori...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((c) => (
            <div
              key={c.id}
              className="p-6 rounded-3xl bg-white border border-[#E8E1D5] shadow-sm space-y-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-black text-[#2A1F1D]">{c.name}</h3>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#F7F3EB] text-[#A84428] border border-[#E8E1D5]">
                    {c._count?.products || 0} Produk
                  </span>
                </div>
                <span className="text-xs font-mono text-[#6E5F5A] block mb-3">{c.slug}</span>
                <p className="text-xs text-[#6E5F5A] leading-relaxed font-medium">{c.description}</p>
              </div>

              <div className="pt-4 border-t border-[#F7F3EB] flex items-center justify-end gap-2">
                <button
                  onClick={() => handleOpenEdit(c)}
                  className="p-2 rounded-lg bg-[#F7F3EB] hover:bg-[#E8E1D5] text-[#2A1F1D]"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(c.id)}
                  className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Category Form */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FFFDF8] rounded-3xl max-w-md w-full p-6 border border-[#E8E1D5] shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#F7F3EB]">
              <h3 className="text-lg font-black text-[#2A1F1D]">
                {editingCategory ? 'Edit Kategori' : 'Tambah Kategori'}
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
              <div>
                <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Nama Kategori *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Mino Kukus"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-bold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Slug URL</label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="mino-kukus"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-mono font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#2A1F1D] block mb-1">Deskripsi Kategori</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Deskripsi singkat kategori..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-medium"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-[#F7F3EB]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-[#F7F3EB] font-bold text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#A84428] text-white font-extrabold text-xs shadow-md"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
