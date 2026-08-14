import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Outfit } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/lib/cart-context';
import { SmoothScroll } from '@/components/animations/SmoothScroll';
import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/ui/Footer';
import { CartDrawer } from '@/components/ui/CartDrawer';

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NGAPAK — Pusat Oleh-Oleh Khas Purwokerto Modern & Unik',
  description:
    'Pusat oleh-oleh modern khas Purwokerto & Banyumas. Menyediakan Mino Kukus khas, Merchandise bertema bahasa Ngapak, dan Camilan Tradisional kemasan premium.',
  keywords: [
    'oleh oleh purwokerto',
    'oleh oleh khas banyumas',
    'mino kukus purwokerto',
    'kaos ngapak',
    'gethuk goreng sokaraja',
    'kripik tempe mendoan',
    'toko oleh oleh purwokerto',
    'ngapak purwokerto',
  ],
  openGraph: {
    title: 'NGAPAK — Pusat Oleh-Oleh Khas Purwokerto',
    description:
      'Nikmati Mino Kukus lembut lumer, Merchandise Ngapak kekinian, dan camilan tradisional Purwokerto dengan kemasan premium.',
    locale: 'id_ID',
    type: 'website',
    url: 'https://ngapak-purwokerto.com',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${jakartaSans.variable} ${outfit.variable}`} suppressHydrationWarning>
      <head>
        {/* Structured Data LocalBusiness Schema */}
        <script
          id="ld-json-schema"
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Store',
              name: 'NGAPAK — Pusat Oleh-Oleh Khas Purwokerto',
              image: 'https://ngapak-purwokerto.com/images/hero-mino-kukus.jpg',
              description: 'Pusat Oleh-Oleh Modern & Unik Khas Purwokerto (Mino Kukus, Merchandise Ngapak, Camilan Tradisional)',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Jl. Pahlawan, Sawangan, Kedungwuluh',
                addressLocality: 'Purwokerto Barat',
                addressRegion: 'Jawa Tengah',
                postalCode: '53131',
                addressCountry: 'ID',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: -7.42931,
                longitude: 109.22485,
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: [
                    'Monday',
                    'Tuesday',
                    'Wednesday',
                    'Thursday',
                    'Friday',
                    'Saturday',
                    'Sunday',
                  ],
                  opens: '09:00',
                  closes: '21:00',
                },
              ],
              telephone: '+6281234567890',
              priceRange: '$$',
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FFFDF8] text-[#2A1F1D]" suppressHydrationWarning>
        <CartProvider>
          <SmoothScroll>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
          </SmoothScroll>
        </CartProvider>
      </body>
    </html>
  );
}
