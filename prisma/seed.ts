import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding NGAPAK Database...');

  // 1. Seed Admin User
  const passwordHash = await bcrypt.hash('adminngapak123', 10);
  await prisma.adminUser.upsert({
    where: { username: 'admin' },
    update: { passwordHash },
    create: {
      username: 'admin',
      name: 'Admin NGAPAK',
      passwordHash,
      role: 'SUPERADMIN',
    },
  });
  console.log('✔ Admin user created (username: admin, pass: adminngapak123)');

  // 2. Seed Categories
  const catMino = await prisma.category.upsert({
    where: { slug: 'mino-kukus' },
    update: {},
    create: {
      name: 'Mino Kukus',
      slug: 'mino-kukus',
      description: 'Mini nopia kukus khas Purwokerto dengan tekstur super lembut dan aneka varian rasa kekinian. Produk signature kebanggaan NGAPAK!',
      image: '/images/cat-mino-kukus.jpg',
    },
  });

  const catMerch = await prisma.category.upsert({
    where: { slug: 'merchandise-lokal' },
    update: {},
    create: {
      name: 'Merchandise Lokal',
      slug: 'merchandise-lokal',
      description: 'Kaos, gantungan kunci, tote bag, & suvenir unik bertema dialek Ngapak Banyumasan dengan desain modern & premium.',
      image: '/images/cat-merchandise.jpg',
    },
  });

  const catCamilan = await prisma.category.upsert({
    where: { slug: 'camilan-tradisional' },
    update: {},
    create: {
      name: 'Camilan Tradisional',
      slug: 'camilan-tradisional',
      description: 'Panganan tradisional khas Banyumas pilihan (Tempe Kripik, Gethuk Goreng, Nopia) dikemas dalam kemasan higienis & elegan.',
      image: '/images/cat-camilan.jpg',
    },
  });
  console.log('✔ Categories seeded');

  // 3. Seed Products
  // Signature Product: Mino Kukus Box (Isi 10)
  const minoBox = await prisma.product.upsert({
    where: { slug: 'mino-kukus-premium-box' },
    update: {},
    create: {
      name: 'Mino Kukus Premium Box (Isi 10)',
      slug: 'mino-kukus-premium-box',
      description: 'Inovasi nopia kukus mini khas Purwokerto! Dibuat dari bahan pilihan dengan isian lumer dan adonan kukus yang sangat lembut. Tersedia dalam 5 varian rasa favorit keluarga.',
      basePrice: 35000,
      categoryId: catMino.id,
      isSignature: true,
      image: '/images/mino-kukus-box.jpg',
      isAvailable: true,
      variants: {
        create: [
          { name: 'Cokelat Lumer', priceOverride: 35000, isAvailable: true, sku: 'MINO-COK' },
          { name: 'Keju Special', priceOverride: 35000, isAvailable: true, sku: 'MINO-KEJ' },
          { name: 'Matcha Uji Premium', priceOverride: 37000, isAvailable: true, sku: 'MINO-MTC' },
          { name: 'Red Velvet Cream', priceOverride: 37000, isAvailable: true, sku: 'MINO-RDV' },
          { name: 'Kacang Hijau Authentic', priceOverride: 35000, isAvailable: true, sku: 'MINO-KCH' },
        ],
      },
    },
  });

  // Signature Product: Mino Kukus Mix Variety
  await prisma.product.upsert({
    where: { slug: 'mino-kukus-mix-5-rasa' },
    update: {},
    create: {
      name: 'Mino Kukus Mix 5 Rasa (Family Pack)',
      slug: 'mino-kukus-mix-5-rasa',
      description: 'Paket komplet berisi 15 pcs Mino Kukus gabungan seluruh varian rasa signature (Cokelat, Keju, Matcha, Red Velvet, Kacang Hijau). Cocok untuk suvenir rombongan atau keluarga!',
      basePrice: 50000,
      categoryId: catMino.id,
      isSignature: true,
      image: '/images/mino-kukus-mix.jpg',
      isAvailable: true,
      variants: {
        create: [
          { name: 'Mix Standard Box (15 pcs)', priceOverride: 50000, isAvailable: true, sku: 'MINO-MIX-15' },
          { name: 'Mix Gift Edition + Totebag (20 pcs)', priceOverride: 75000, isAvailable: true, sku: 'MINO-MIX-GIFT' },
        ],
      },
    },
  });

  // Merchandise: Kaos Ngapak
  await prisma.product.upsert({
    where: { slug: 'kaos-ngapak-inyong-ora-popo' },
    update: {},
    create: {
      name: 'Kaos Ngapak "Inyong Ora Popo" Cotton Combed 30s',
      slug: 'kaos-ngapak-inyong-ora-popo',
      description: 'Kaos suvenir Purwokerto berbahan Cotton Combed 30s dingin dan nyaman. Menampilkan tipografi jargon "Inyong Ora Popo" gaya streetwear kekinian.',
      basePrice: 85000,
      categoryId: catMerch.id,
      isSignature: false,
      image: '/images/kaos-ngapak.jpg',
      isAvailable: true,
      variants: {
        create: [
          { name: 'Hitam - Ukuran L', priceOverride: 85000, isAvailable: true, sku: 'KOS-BLK-L' },
          { name: 'Hitam - Ukuran XL', priceOverride: 85000, isAvailable: true, sku: 'KOS-BLK-XL' },
          { name: 'Terracotta - Ukuran L', priceOverride: 85000, isAvailable: true, sku: 'KOS-TER-L' },
        ],
      },
    },
  });

  // Merchandise: Gantungan Kunci & Accessory
  await prisma.product.upsert({
    where: { slug: 'gantungan-kunci-ngapak-series' },
    update: {},
    create: {
      name: 'Gantungan Kunci Akrilik Slogan Ngapak',
      slug: 'gantungan-kunci-ngapak-series',
      description: 'Gantungan kunci akrilik tebal berbahan premium dengan quote dan dialek khas Banyumas yang mengocok perut. Oleh-oleh mungil favorit wisatawan!',
      basePrice: 15000,
      categoryId: catMerch.id,
      isSignature: false,
      image: '/images/gantungan-kunci.jpg',
      isAvailable: true,
    },
  });

  // Camilan: Kripik Tempe Mendoan
  await prisma.product.upsert({
    where: { slug: 'kripik-tempe-mendoan-banyumas' },
    update: {},
    create: {
      name: 'Kripik Tempe Mendoan Super Renyah (250g)',
      slug: 'kripik-tempe-mendoan-banyumas',
      description: 'Olahan kripik tempe dengan bumbu mendoan khas Purwokerto yang gurih, renyah, dan tahan lama tanpa pengawet.',
      basePrice: 22000,
      categoryId: catCamilan.id,
      isSignature: false,
      image: '/images/kripik-tempe.jpg',
      isAvailable: true,
    },
  });

  // Camilan: Gethuk Goreng Sokaraja Modern Pack
  await prisma.product.upsert({
    where: { slug: 'gethuk-goreng-sokaraja-premium' },
    update: {},
    create: {
      name: 'Gethuk Goreng Sokaraja Premium (400g)',
      slug: 'gethuk-goreng-sokaraja-premium',
      description: 'Gethuk goreng rasa gula jawa asli dari Sokaraja Banyumas, dikemas modern dalam ziplock bag higienis untuk menjaga kelembutan rasa.',
      basePrice: 28000,
      categoryId: catCamilan.id,
      isSignature: false,
      image: '/images/gethuk-goreng.jpg',
      isAvailable: true,
    },
  });

  console.log('✔ Products and variants seeded');

  // 4. Seed Site Settings
  const storeInfo = {
    name: 'NGAPAK — Pusat Oleh-Oleh Khas Purwokerto',
    address: 'Jl. Pahlawan, Sawangan, Kedungwuluh, Kec. Purwokerto Barat, Kab. Banyumas, Jawa Tengah',
    googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.32675987342!2d109.22485!3d-7.42931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e655e1000000001%3A0x1!2sJl.+Pahlawan%2C+Sawangan%2C+Kedungwuluh%2C+Kec.+Purwokerto+Barat%2C+Kabupaten+Banyumas%2C+Jawa+Tengah!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid',
    operatingHours: '09.00 – 21.00 WIB',
    openTime: '09:00',
    closeTime: '21:00',
    daysOpen: 'Setiap Hari (Senin – Minggu)',
    phone: '0812-3456-7890',
    whatsapp: '6281234567890',
    instagram: '@ngapak.purwokerto',
    tiktok: '@ngapak.oleh2',
    aboutHeadline: 'Mengangkat Identitas Banyumas dengan Sentuhan Modern & Unik',
    aboutStory: 'NGAPAK lahir dari semangat memperkenalkan kekayaan kuliner dan budaya Banyumas ke tingkat nasional. Kami mengombinasikan kehangatan dialek Ngapak yang ramah dan membumi dengan standar produk modern, higienis, serta kemasan premium. Dari kreasi Mino Kukus lembut hingga suvenir lokal bertema bahasa Ngapak, kami berkomitmen menyajikan pengalaman beroleh-oleh yang berkesan bagi wisatawan maupun warga Purwokerto.',
  };

  await prisma.siteSetting.upsert({
    where: { key: 'store_info' },
    update: { value: JSON.stringify(storeInfo) },
    create: {
      key: 'store_info',
      value: JSON.stringify(storeInfo),
    },
  });

  console.log('✔ Site settings seeded');
  console.log('🎉 Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
