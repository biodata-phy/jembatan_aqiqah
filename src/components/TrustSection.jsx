import React from 'react';
import { PawPrint, BookOpen, Utensils, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import ownerImg from '../assets/owner.webp';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, ease: "easeOut" }
};

export const ValueProp = () => (
  <section className="py-20 bg-secondary text-white relative overflow-hidden">
    <div className="absolute inset-0 grainy-bg opacity-10"></div>
    <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {[
          { icon: PawPrint, title: "Kambing Pilihan", text: "Hanya menggunakan kambing/domba sehat yang cukup umur sesuai kriteria syariat." },
          { icon: BookOpen, title: "Sertifikat Resmi", text: "Setiap paket disertai sertifikat Aqiqah dan dokumentasi proses yang transparan." },
          { icon: Utensils, title: "Masakan Higienis", text: "Olahan daging yang lezat, tidak prengus, dan dikemas secara premium." }
        ].map((item, idx) => (
          <motion.div key={idx} {...fadeInUp} transition={{ ...fadeInUp.transition, delay: idx * 0.1 }} className="space-y-4">
            <item.icon size={42} className="text-primary" />
            <h3 className="text-xl font-bold font-headline uppercase tracking-wide">{item.title}</h3>
            <p className="text-gray-300 text-sm leading-relaxed">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export const FounderSection = () => (
  <section className="py-24 bg-accent relative border-y border-secondary/5">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <motion.div
        {...fadeInUp}
        className="grid grid-cols-1 lg:grid-cols-2 items-stretch shadow-2xl border border-secondary/10 bg-white"
      >
        <div className="relative min-h-[400px]">
          <img
            alt="Profil H. Zaenal Abidin"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            src={ownerImg}
          />
        </div>
        <div className="bg-secondary p-10 lg:p-16 flex flex-col justify-center">
          <label className="text-primary font-bold tracking-[0.3em] uppercase text-[10px] mb-4">Mengenal Sosok</label>
          <h2 className="text-3xl lg:text-5xl font-extrabold text-white mb-8 tracking-tight font-headline italic">
            "Komitmen Sang Pendiri"
          </h2>
          <div className="space-y-6 text-gray-300 text-sm md:text-base leading-loose">
            <p className="italic border-l-2 border-primary pl-4 py-1">
              "Aqiqah bukan sekadar memotong hewan. Ini adalah ibadah pertama bagi Sang Buah Hati yang harus ditunaikan dengan kesempurnaan syariat."
            </p>
            <p>
              Berbekal dedikasi selama lebih dari satu dekade, kami membangun Jembatan Aqiqah untuk memastikan setiap orang tua dapat menjalankan amanah ini dengan tenang.
            </p>
          </div>
          <div className="mt-10 pt-8 border-t border-white/10">
            <p className="font-extrabold text-white uppercase tracking-widest text-sm">Zaenal Abidin</p>
            <p className="text-primary text-[10px] font-bold uppercase tracking-widest mt-1">Founder & CEO Jembatan Aqiqah</p>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export const DocumentationSection = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <motion.div {...fadeInUp} className="mb-12 text-center lg:text-left">
        <label className="text-primary font-bold tracking-[0.3em] uppercase text-[10px]">Transparansi</label>
        <h2 className="text-3xl lg:text-5xl font-extrabold text-secondary mt-2 tracking-tight font-headline">Bukti Dokumentasi</h2>
      </motion.div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          "https://lh3.googleusercontent.com/aida-public/AB6AXuBv06g7lMgrqgKSN7guaxi5Is6sNR0Kse8ULFcHIzWMjf8ReP_Y3r-ZEnuS_AY4f2IDmKIKVcJ1xPnwjvMct4GiOgapVlB9abEvHWAg_t1VcQbm7ht-Os1T17wdIP9WpnNykzOcOZXjw2hKzZDh5JyFdnFHeGkDeKrRfm7eA0kVAZmcZ-wjgYM7jZmaaYUAHpwOtB9_7-e9H6MxX3URLhjO8t5eZJtdTSmKielg9jZpWkQ5JFHeDDdrB1TANe68gk7YnnzhHQP_NQ",
          "https://lh3.googleusercontent.com/aida-public/AB6AXuABB-B2aj0-rfcTlVNLLtzIi6d98bzdkRjVL2JbGXr39PaKMhYUneRMCT1zrgZ-ZChK7N212cImRUy56oV90Nw4TuIstzjnP91TC1mnzfui53ybFFZMmTuS-RrdOm6FK1QU_yL-uARx4YJx0KvEKr4WZYUKDMNqFPr_B45Lrbo7sG8_nkNETYzf7wzJ7Wp3cPnNGQcc_khTn7n_f3sCq3UZ3W2tLI2na2puj2vZbCgjbm3qgvBAmfkQNvGB8hI2uRyiLqzTZ2I4ew",
          "https://lh3.googleusercontent.com/aida-public/AB6AXuCenJpimDJPiGzABwPSvwCBU6xD1AcuM9s_HoQZK9w75d0SdmVIyzy2xJHNUkCgNIMYaij1zzlFHxqi5LC1PIuLP-kTb2vihiAE3ouPzU9yAo565WoudsG5GGOtgTZ9dIVdqlBPmlkuQmF95QlieOl2mUjyBiOUBo7sF3oP2RCbgT5bSs3J5kjybqWljDEHBQORHWpSU4UEtnMCIfuJoYIDRaerOfO2HBJmoBwatZNts6XVMRuZkqv_t9gWEcdtRpIcrBarKFn3dg",
          "https://lh3.googleusercontent.com/aida-public/AB6AXuBtHnnKIsOzdIu6mYP7GJsHMJpjTkUsTWbyD890OmlmZBJONtg5R4_bfBGMKBJy5nLEdQQxHVD_8ltBBqBwpRbAXPgovqrDaj6GzAsU4oJXJyFLRdo9LUmdNjjTgR_KDWcOJuouAeqYNpnPgmqh1ZyNDqf7mT-E2AUH8gSneyrWRwY9_NFdgMp3jI_BWm9O0F-l9hHlNU6lmtrHUhRj6pvvrXq37I0dcArRByaWKniKm5OOT5X9Mz_2NvY7u1-lQlEdiiz2HbsIFg"
        ].map((src, index) => (
          <motion.div
            key={index}
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: index * 0.1 }}
            className="aspect-square bg-gray-100 overflow-hidden border border-secondary/5"
          >
            <img alt="Dokumentasi" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" src={src} />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
