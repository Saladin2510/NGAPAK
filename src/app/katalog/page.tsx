'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, ShoppingBag, Check, Sparkles, Filter, Info } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { formatRupiah } from '@/lib/utils';

interface ProductVariant {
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
  variants: ProductVariant[];
}

function CatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('kategori') || 'semua';

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVariants, setSelectedVariants] = useState<{ [productId: string]: string }>({});
  const [addedNoticeId, setAddedNoticeId] = useState<string | null>(null);

  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        const res = await fetch('/api/products');
        const json = await res.json();
        if (json.success) {
          setProducts(json.data);

          // Set default selected variant for products with variants
          const initialVariantMap: { [productId: string]: string } = {};
          json.data.forEach((p: Product) => {
            if (p.variants && p.variants.length > 0) {
              initialVariantMap[p.id] = p.variants[0].name;
            }
          });
          setSelectedVariants(initialVariantMap);
        }
      } catch (err) {
        console.error('Error fetching catalog products:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // Update selected category when query parameter changes
  useEffect(() => {
    const cat = searchParams.get('kategori');
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      selectedCategory === 'semua' || p.category.slug === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categoriesList = [
    { slug: 'semua', name: 'Semua Produk' },
    { slug: 'mino-kukus', name: 'Mino Kukus (Signature)' },
    { slug: 'merchandise-lokal', name: 'Merchandise Lokal' },
    { slug: 'camilan-tradisional', name: 'Camilan Tradisional' },
  ];

  const handleAddToCart = (product: Product) => {
    const variantName = selectedVariants[product.id] || null;
    let finalPrice = product.basePrice;

    if (variantName && product.variants) {
      const v = product.variants.find((v) => v.name === variantName);
      if (v && v.priceOverride) {
        finalPrice = v.priceOverride;
      }
    }

    addToCart({
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      variantName,
      price: finalPrice,
      image: product.image,
      quantity: 1,
    });

    setAddedNoticeId(product.id);
    setTimeout(() => setAddedNoticeId(null), 2000);
  };

  const getFlavorColorBadge = (flavorName: string) => {
    const nameLower = flavorName.toLowerCase();
    if (nameLower.includes('cokelat')) return 'bg-[#5C3A21] text-white';
    if (nameLower.includes('keju')) return 'bg-[#D99B00] text-white';
    if (nameLower.includes('matcha')) return 'bg-[#4A7C59] text-white';
    if (nameLower.includes('red velvet')) return 'bg-[#8E2435] text-white';
    if (nameLower.includes('kacang')) return 'bg-[#6B8E23] text-white';
    return 'bg-[#F7F3EB] text-[#2A1F1D] border border-[#E8E1D5]';
  };

  return (
    <div className="py-10 lg:py-16 bg-[#FFFDF8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Catalog Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold tracking-widest text-[#A84428] uppercase block">
            KATALOG LENGKAP NGAPAK
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-[#2A1F1D] tracking-tight">
            Pusat Oleh-Oleh Khas <span className="text-[#D9531E]">Purwokerto</span>
          </h1>
          <p className="text-sm sm:text-base text-[#6E5F5A] font-medium">
            Temukan sajian kuliner Mino Kukus, suvenir khas dialek Ngapak, dan camilan otentik Banyumas.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="p-4 rounded-2xl bg-white border border-[#E8E1D5] shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categoriesList.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat.slug
                    ? 'bg-[#A84428] text-white shadow-sm'
                    : 'bg-[#F7F3EB] text-[#4A2E2B] hover:bg-[#E8E1D5]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#A84428] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari produk atau rasa..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#F7F3EB] border border-[#E8E1D5] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#A84428] text-[#2A1F1D]"
            />
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="py-20 text-center space-y-4">
            <div className="w-12 h-12 border-4 border-[#A84428] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-sm font-bold text-[#6E5F5A]">Memuat produk oleh-oleh...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-white rounded-3xl border border-[#E8E1D5] p-8">
            <h3 className="text-lg font-bold text-[#2A1F1D]">Produk Tidak Ditemukan</h3>
            <p className="text-sm text-[#6E5F5A] mt-1">
              Coba gunakan kata kunci lain atau ubah kategori filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group rounded-3xl bg-white border border-[#E8E1D5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden relative hover:-translate-y-1"
              >
                {/* Product Badge */}
                {product.isSignature && (
                  <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#E5A93C] text-[#2A1F1D] text-[11px] font-black uppercase tracking-wider shadow-md flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#A84428]" />
                    Signature
                  </span>
                )}

                {/* Product Image Thumbnail */}
                <Link href={`/produk/${product.slug}`} className="block relative bg-[#F7F3EB] p-8 text-center border-b border-[#E8E1D5]">
                  <div className="w-28 h-28 mx-auto rounded-2xl bg-gradient-to-tr from-[#A84428] to-[#D9531E] p-1 shadow-md flex items-center justify-center group-hover:scale-105 transition-transform">
                    <div className="w-full h-full rounded-xl bg-[#FFFDF8] flex items-center justify-center text-[#A84428] font-black text-2xl">
                      NGAPAK
                    </div>
                  </div>
                </Link>

                {/* Product Info */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-bold text-[#A84428] uppercase tracking-wider mb-1">
                      {product.category.name}
                    </div>
                    <Link
                      href={`/produk/${product.slug}`}
                      className="text-lg font-black text-[#2A1F1D] hover:text-[#A84428] transition-colors line-clamp-1"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-[#6E5F5A] line-clamp-2 mt-1 font-medium leading-relaxed">
                      {product.description}
                    </p>

                    {/* Flavor Variant Selector Badges if Mino Kukus */}
                    {product.variants && product.variants.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-[#F7F3EB] space-y-2">
                        <span className="text-[11px] font-bold text-[#4A2E2B] block">
                          Pilih Varian Rasa:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {product.variants.map((v) => {
                            const isSelected = selectedVariants[product.id] === v.name;
                            const badgeStyle = getFlavorColorBadge(v.name);
                            return (
                              <button
                                key={v.id}
                                onClick={() =>
                                  setSelectedVariants((prev) => ({ ...prev, [product.id]: v.name }))
                                }
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                                  isSelected
                                    ? `${badgeStyle} ring-2 ring-offset-1 ring-[#A84428]`
                                    : 'bg-[#F7F3EB] text-[#2A1F1D] hover:bg-[#E8E1D5]'
                                }`}
                              >
                                {v.name}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Price & Action Row */}
                  <div className="pt-4 border-t border-[#F7F3EB] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-[#6E5F5A] block uppercase font-bold">Harga</span>
                      <span className="text-lg font-black text-[#D9531E]">
                        {formatRupiah(product.basePrice)}
                      </span>
                    </div>

                    <button
                      onClick={() => handleAddToCart(product)}
                      className="py-2.5 px-4 rounded-xl bg-[#A84428] hover:bg-[#86331C] text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md transition-colors"
                    >
                      {addedNoticeId === product.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-300" />
                          <span>Ditambahkan!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>+ Keranjang</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function KatalogPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center font-bold">Loading Katalog...</div>}>
      <CatalogContent />
    </Suspense>
  );
}
