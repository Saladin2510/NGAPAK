import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const totalOrders = await prisma.order.count();
    const pendingOrders = await prisma.order.count({ where: { status: 'PENDING' } });
    const processingOrders = await prisma.order.count({ where: { status: 'PROCESSING' } });
    const completedOrders = await prisma.order.count({ where: { status: 'COMPLETED' } });
    const totalProducts = await prisma.product.count();

    const revenueResult = await prisma.order.aggregate({
      _sum: { totalPrice: true },
      where: { status: { in: ['COMPLETED', 'READY', 'PROCESSING', 'PENDING'] } },
    });
    const totalRevenue = revenueResult._sum.totalPrice || 0;

    const recentOrders = await prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: { items: true },
    });

    const signatureProducts = await prisma.product.findMany({
      where: { isSignature: true },
      include: { variants: true },
      take: 4,
    });

    return NextResponse.json({
      success: true,
      data: {
        totalOrders,
        pendingOrders,
        processingOrders,
        completedOrders,
        totalProducts,
        totalRevenue,
        recentOrders,
        signatureProducts,
      },
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    return NextResponse.json({ success: false, error: 'Gagal memuat statistik dashboard' }, { status: 500 });
  }
}
