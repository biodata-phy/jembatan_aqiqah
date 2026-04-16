import React from 'react';
import { ProductCard } from './ProductCard';
import { motion } from 'framer-motion';

export const ProductCatalog = () => {
  const products = [
    {
      title: "Paket Ekonomis Syukur",
      features: [
        "1 Ekor Kambing Jantan/Betina",
        "Sertifikat & Risalah Aqiqah",
        "Dokumentasi Penyembelihan",
        "Gratis Ongkir se-Kota Pontianak"
      ],
      price: "Rp 1.5jt",
      isPremium: false
    },
    {
      title: "Paket Premium Amanah",
      features: [
        "1 Ekor Kambing Jantan Besar",
        "Olahan Sate & Gulai (Siap Saji)",
        "Video Eksklusif Penyembelihan",
        "Kemasan Premium & Souvenir"
      ],
      price: "Rp 2.8jt",
      isPremium: true
    }
  ];

  return (
    <section id="catalog" className="py-24 md:py-32 bg-accent/30 border-y border-secondary/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <label className="text-primary font-black tracking-[0.4em] uppercase text-[10px]">
              Daftar Harga
            </label>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-secondary mt-4 tracking-tight font-headline leading-tight">
              Pilih Paket Terbaik <br /> Untuk Keberkahan
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-secondary/70 max-w-xl text-sm md:text-base leading-relaxed"
          >
            Tersedia berbagai pilihan paket mulai dari mentah hingga siap saji dengan harga transparan tanpa biaya tambahan.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {products.map((product, index) => (
            <ProductCard key={index} {...product} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};
