import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function checkStoreOpenStatus(
  openTimeStr: string = '09:00',
  closeTimeStr: string = '21:00'
): { isOpen: boolean; statusText: string; message: string } {
  try {
    // Current time in WIB (UTC+7)
    const now = new Date();
    const utcTime = now.getTime() + now.getTimezoneOffset() * 60000;
    const wibOffset = 7 * 60 * 60000;
    const wibDate = new Date(utcTime + wibOffset);

    const currentMinutes = wibDate.getHours() * 60 + wibDate.getMinutes();

    const [openH, openM] = openTimeStr.split(':').map(Number);
    const [closeH, closeM] = closeTimeStr.split(':').map(Number);

    const openMinutes = openH * 60 + (openM || 0);
    const closeMinutes = closeH * 60 + (closeM || 0);

    const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

    if (isOpen) {
      return {
        isOpen: true,
        statusText: 'BUKA SEKARANG',
        message: `Toko Buka (Pukul ${openTimeStr} – ${closeTimeStr} WIB)`,
      };
    } else {
      return {
        isOpen: false,
        statusText: 'TUTUP SEKARANG',
        message: `Toko Buka kembali besok pukul ${openTimeStr} WIB`,
      };
    }
  } catch (err) {
    return {
      isOpen: true,
      statusText: 'BUKA (09.00 - 21.00 WIB)',
      message: 'Setiap Hari 09.00 - 21.00 WIB',
    };
  }
}

export function generateOrderNumber(): string {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomNum = Math.floor(100 + Math.random() * 900);
  return `NGP-${dateStr}-${randomNum}`;
}

export function formatWhatsAppMessage(order: {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  pickupTimeNotes?: string | null;
  totalPrice: number;
  items: Array<{ productName: string; variantName?: string | null; quantity: number; price: number }>;
}): string {
  let text = `*FORM PEMESANAN / INQUIRY TOKO NGAPAK PURWOKERTO*\n`;
  text += `----------------------------------------\n`;
  text += `*No. Pesanan:* ${order.orderNumber}\n`;
  text += `*Nama:* ${order.customerName}\n`;
  text += `*No. HP:* ${order.customerPhone}\n`;
  if (order.pickupTimeNotes) {
    text += `*Waktu Ambil / Catatan:* ${order.pickupTimeNotes}\n`;
  }
  text += `----------------------------------------\n`;
  text += `*Rincian Produk:*\n`;

  order.items.forEach((item, idx) => {
    const variantStr = item.variantName ? ` (${item.variantName})` : '';
    text += `${idx + 1}. ${item.productName}${variantStr} x ${item.quantity} = ${formatRupiah(item.price * item.quantity)}\n`;
  });

  text += `----------------------------------------\n`;
  text += `*Total Pembayaran:* ${formatRupiah(order.totalPrice)}\n\n`;
  text += `_Halo Admin NGAPAK, saya ingin mengonfirmasi dan melanjutkan pembayaran untuk pesanan di atas. Terima kasih!_`;

  return encodeURIComponent(text);
}
