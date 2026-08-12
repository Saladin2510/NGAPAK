import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const products = await prisma.product.findMany({
      include: {
        category: true,
        variants: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, data: products });
  } catch (error) {
    console.error('Error fetching admin products:', error);
    return NextResponse.json({ success: false, error: 'Gagal memuat produk' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { name, slug, description, basePrice, categoryId, isSignature, image, isAvailable, variants } = body;

    if (!name || !description || !basePrice || !categoryId) {
      return NextResponse.json({ success: false, error: 'Mohon lengkapi field wajib' }, { status: 400 });
    }

    const generatedSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const product = await prisma.product.create({
      data: {
        name,
        slug: generatedSlug,
        description,
        basePrice: parseFloat(basePrice),
        categoryId,
        isSignature: Boolean(isSignature),
        image: image || '/images/placeholder.jpg',
        isAvailable: isAvailable ?? true,
        variants: variants && Array.isArray(variants) && variants.length > 0 ? {
          create: variants.map((v: any) => ({
            name: v.name,
            priceOverride: v.priceOverride ? parseFloat(v.priceOverride) : null,
            isAvailable: v.isAvailable ?? true,
            sku: v.sku || null,
          })),
        } : undefined,
      },
      include: {
        category: true,
        variants: true,
      },
    });

    return NextResponse.json({ success: true, data: product, message: 'Produk berhasil ditambahkan' });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json({ success: false, error: 'Gagal menambah produk. Slug mungkin sudah ada.' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, name, slug, description, basePrice, categoryId, isSignature, image, isAvailable, variants } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID Produk dibutuhkan' }, { status: 400 });
    }

    // Delete existing variants and re-create if provided
    if (variants && Array.isArray(variants)) {
      await prisma.productVariant.deleteMany({
        where: { productId: id },
      });
    }

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: {
        name,
        slug,
        description,
        basePrice: parseFloat(basePrice),
        categoryId,
        isSignature: Boolean(isSignature),
        image,
        isAvailable: Boolean(isAvailable),
        variants: variants && Array.isArray(variants) ? {
          create: variants.map((v: any) => ({
            name: v.name,
            priceOverride: v.priceOverride ? parseFloat(v.priceOverride) : null,
            isAvailable: v.isAvailable ?? true,
            sku: v.sku || null,
          })),
        } : undefined,
      },
      include: {
        category: true,
        variants: true,
      },
    });

    return NextResponse.json({ success: true, data: updatedProduct, message: 'Produk berhasil diperbarui' });
  } catch (error) {
    console.error('Error updating product:', error);
    return NextResponse.json({ success: false, error: 'Gagal memperbarui produk' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID produk tidak ditemukan' }, { status: 400 });
    }

    await prisma.product.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: 'Produk berhasil dihapus' });
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json({ success: false, error: 'Gagal menghapus produk' }, { status: 500 });
  }
}
