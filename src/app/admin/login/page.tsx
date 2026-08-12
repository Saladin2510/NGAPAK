'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, User, KeyRound, AlertCircle, ArrowRight } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const json = await res.json();
      if (json.success) {
        router.push('/admin/dashboard');
        router.refresh();
      } else {
        setError(json.error || 'Username atau password salah');
      }
    } catch (err) {
      console.error('Error logging in:', err);
      setError('Terjadi kesalahan jaringan saat mencoba login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-wood-dark flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#A84428] to-[#D9531E] flex items-center justify-center text-white text-3xl font-black mx-auto shadow-2xl border-2 border-white/20">
            N
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">
            Portal Admin <span className="text-[#E5A93C]">NGAPAK</span>
          </h1>
          <p className="text-xs text-white/70">
            Masuk untuk mengelola produk, varian, pesanan, dan konten toko.
          </p>
        </div>

        {/* Card Form */}
        <form
          onSubmit={handleLogin}
          className="p-8 rounded-3xl bg-[#FFFDF8] border border-[#E8E1D5] shadow-2xl space-y-5"
        >
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{error}</span>
            </div>
          )}

          <div className="p-3 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-[11px] text-[#6E5F5A] space-y-1">
            <div className="font-bold text-[#A84428]">Akun Demo Standar:</div>
            <div>Username: <code className="font-mono bg-white px-1.5 py-0.5 rounded font-bold">admin</code></div>
            <div>Password: <code className="font-mono bg-white px-1.5 py-0.5 rounded font-bold">adminngapak123</code></div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#2A1F1D] block mb-1.5">
              Username Admin
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#A84428] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#A84428] text-[#2A1F1D]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#2A1F1D] block mb-1.5">
              Password
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-[#A84428] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#A84428] text-[#2A1F1D]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#A84428] to-[#D9531E] hover:from-[#86331C] hover:to-[#A84428] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50"
          >
            {loading ? (
              <span>Memverifikasi...</span>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>Masuk Ke Admin Dashboard</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
