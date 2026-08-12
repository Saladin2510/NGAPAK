import React from 'react';
import { HeartHandshake, ShieldCheck, Sparkles, MapPin } from 'lucide-react';

export function WhyNgapakSection() {
  const points = [
    {
      title: 'Identitas Budaya Ngapak',
      desc: 'Kami bangga mengusung dialek & filosofi Ngapak Banyumas yang hangat, ramah, dan penuh keakraban dalam setiap kemasan dan suvenir.',
      icon: HeartHandshake,
      color: 'bg-[#A84428] text-white',
    },
    {
      title: 'Resep Inovasi Modern',
      desc: 'Menggabungkan tradisi nopia legendaris dengan teknik adonan kukus lembut dan varian isian rasa lumer standar pastry kekinian.',
      icon: Sparkles,
      color: 'bg-[#D9531E] text-white',
    },
    {
      title: 'Kemasan Elegan & Higienis',
      desc: 'Setiap produk dikemas rapi dengan kotak berbahan food-grade, cocok dijadikan suvenir resmi instansi maupun buah tangan keluarga.',
      icon: ShieldCheck,
      color: 'bg-[#E5A93C] text-[#2A1F1D]',
    },
    {
      title: 'Lokasi Strategis Purwokerto',
      desc: 'Berada di Jl. Pahlawan Sawangan, sangat mudah dijangkau dari stasiun, pusat kota, maupun rute bus pariwisata.',
      icon: MapPin,
      color: 'bg-[#4A2E2B] text-white',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-[#FFFDF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Headline */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-[#A84428] uppercase block">
              POSITIONING KAMI
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#2A1F1D] tracking-tight leading-tight">
              Mengapa Memilih <span className="text-[#D9531E]">NGAPAK</span> Sebagai Pusat Oleh-Oleh?
            </h2>
            <p className="text-base text-[#6E5F5A] leading-relaxed font-medium">
              Kami percaya oleh-oleh bukan sekadar makanan pembeli jalanan, melainkan duta cita rasa dan keramahan khas Banyumas.
            </p>
          </div>

          {/* Right Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {points.map((p, idx) => {
              const IconComp = p.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-[#E8E1D5] shadow-sm hover:shadow-md transition-shadow space-y-3"
                >
                  <div className={`w-12 h-12 rounded-xl ${p.color} flex items-center justify-center font-bold`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-black text-[#2A1F1D]">{p.title}</h3>
                  <p className="text-xs text-[#6E5F5A] leading-relaxed font-medium">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
