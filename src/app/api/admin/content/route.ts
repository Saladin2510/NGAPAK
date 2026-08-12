import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';

export async function GET() {
  try {
    const setting = await prisma.siteSetting.findUnique({
      where: { key: 'store_info' },
    });

    if (!setting) {
      return NextResponse.json({ success: true, data: null });
    }

    return NextResponse.json({ success: true, data: JSON.parse(setting.value) });
  } catch (error) {
    console.error('Error fetching site settings:', error);
    return NextResponse.json({ success: false, error: 'Gagal membaca pengaturan website' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const contentData = await request.json();

    const setting = await prisma.siteSetting.upsert({
      where: { key: 'store_info' },
      update: { value: JSON.stringify(contentData) },
      create: {
        key: 'store_info',
        value: JSON.stringify(contentData),
      },
    });

    return NextResponse.json({ success: true, data: JSON.parse(setting.value), message: 'Konten website berhasil diperbarui' });
  } catch (error) {
    console.error('Error updating site settings:', error);
    return NextResponse.json({ success: false, error: 'Gagal memperbarui konten website' }, { status: 500 });
  }
}
