import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { generateOrderNumber, formatWhatsAppMessage } from '@/lib/utils';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customerName, customerPhone, customerEmail, pickupTimeNotes, items } = body;

    if (!customerName || !customerPhone || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Data pembeli dan item pesanan wajib diisi' },
        { status: 400 }
      );
    }

    // Calculate total price
    let totalPrice = 0;
    const orderItemInputs = items.map((item: any) => {
      const itemTotal = item.price * item.quantity;
      totalPrice += itemTotal;
      return {
        productId: item.productId,
        productName: item.productName,
        variantName: item.variantName || null,
        price: item.price,
        quantity: item.quantity,
      };
    });

    const orderNumber = generateOrderNumber();

    const order = await prisma.order.create({
      data: {
        orderNumber,
        customerName,
        customerPhone,
        customerEmail: customerEmail || null,
        pickupTimeNotes: pickupTimeNotes || null,
        totalPrice,
        status: 'PENDING',
        items: {
          create: orderItemInputs,
        },
      },
      include: {
        items: true,
      },
    });

    // Generate WhatsApp redirect link
    const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '6281234567890';
    const waText = formatWhatsAppMessage({
      orderNumber: order.orderNumber,
      customerName: order.customerName,
      customerPhone: order.customerPhone,
      pickupTimeNotes: order.pickupTimeNotes,
      totalPrice: order.totalPrice,
      items: order.items,
    });
    const waUrl = `https://wa.me/${waNumber}?text=${waText}`;

    return NextResponse.json({
      success: true,
      data: order,
      whatsappUrl: waUrl,
    });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal memproses pesanan' },
      { status: 500 }
    );
  }
}
