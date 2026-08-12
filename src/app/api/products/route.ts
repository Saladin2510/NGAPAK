import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const categorySlug = searchParams.get('kategori');
    const isSignatureParam = searchParams.get('signature');
    const search = searchParams.get('search');

    const whereClause: any = { isAvailable: true };

    if (categorySlug) {
      whereClause.category = { slug: categorySlug };
    }

    if (isSignatureParam === 'true') {
      whereClause.isSignature = true;
    }

    if (search) {
      whereClause.OR = [
        { name: { contains: search } },
        { description: { contains: search } },
      ];
    }

    const products = await prisma.product.findMany({
      where: whereClause,
      include: {
        category: true,
        variants: {
          where: { isAvailable: true },
        },
      },
      orderBy: [
        { isSignature: 'desc' },
        { createdAt: 'desc' },
      ],
    });

    return NextResponse.json({ success: true, data: products });
  } catch (error) {
    console.error('Error fetching public products:', error);
    return NextResponse.json({ success: false, error: 'Gagal mengambil data produk' }, { status: 500 });
  }
}
