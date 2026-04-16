import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Rocket, ShieldCheck, BookOpen, Hand, Users, Award, ShieldPlus, Gavel, Star } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export const ProfilePage = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Heritage Islamic Architecture" 
            className="w-full h-full object-cover grayscale-[30%]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrnHMoI0xXZj2Vkg13cfg6W7zq-9FEZREYm3uFEp-LWymSCXjDxHUlLxqbJQgWet0a9dtaP7hCVZe7v17mak6ErEpLTx5YQq9b2bNA2IrUZX2N_5fLj9yZTOmD0vDaYS2-hZMiOptJyjhKcVEUP_-pWJSTl8zywAF8HeDnDqeAKFqURZprMwSSN4A-wSFE-iBrbZ6creRISok1oz1vgOW2vsxqz7PgUACZiH_6BImdMK6EzOjLsMzHU0BtXvkC0EZb-5nDxjLZ7g" 
          />
          <div className="absolute inset-0 bg-secondary/80 mix-blend-multiply"></div>
        </div>
        <div className="relative z-10 px-6 lg:px-24 max-w-5xl">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-block bg-primary text-secondary text-[10px] font-black px-4 py-2 mb-6 tracking-[0.3em] uppercase"
          >
            Profil Perusahaan
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-7xl font-extrabold text-white leading-tight tracking-tight mb-8 font-headline"
          >
            Menjadi Jembatan Keberkahan <br /> untuk Keluarga Indonesia
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-white/80 max-w-xl font-medium leading-relaxed"
          >
            Mewujudkan ibadah Aqiqah yang sempurna melalui perpaduan antara ketaatan syariat dan standar higienitas modern.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-6 lg:px-24 bg-white grid lg:grid-cols-2 gap-16 items-center">
        <motion.div {...fadeInUp} className="relative order-2 lg:order-1">
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 -z-10"></div>
          <img 
            alt="Team Work" 
            className="w-full h-[500px] object-cover border border-secondary/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFc2bedM4Fr3yWvXxrM9KqZX37HzLgJ3SHR--esGwhA119JywghwRq4xi7pdgalcrNRfjnSfL3M0uUQ-jLUpM9P2i2Q1MWVMMS7fXSD8U6E3vvK00B-ZqnFHD_y9B5ud9xwyEEsltKC6UmBHaHPOLaLJpqewO2SCyCgHz_7RjbYZlwwiX-35jbL6i0awvgj3RlnhHye5fllKCr1lfb3o_eB7CEtw7rc92wIbIcsg3hi3D8ZI6dBorUCTQtAedI0f-3OKECCF21xg" 
          />
        </motion.div>
        <div className="order-1 lg:order-2 space-y-8">
          <label className="text-secondary/50 text-[10px] font-black tracking-[0.4em] uppercase">Kisah Kami</label>
          <h2 className="text-4xl lg:text-6xl font-extrabold text-secondary tracking-tight font-headline">Satu Dekade Dedikasi & Amanah</h2>
          <div className="space-y-6 text-gray-600 text-base leading-loose">
            <p>Dimulai pada tahun 2012, Jembatan Aqiqah lahir dari sebuah visi sederhana: memberikan ketenangan hati bagi setiap orang tua dalam menjalankan ibadah aqiqah buah hati mereka.</p>
            <p>Seiring berjalannya waktu, dedikasi kami terhadap kualitas hewan ternak, ketepatan syariat penyembelihan, dan cita rasa kuliner telah membawa kami menjadi mitra terpercaya bagi ribuan keluarga Indonesia.</p>
          </div>
          <div className="pt-8 border-t border-secondary/5 flex gap-12">
            <div>
              <div className="text-4xl font-black text-primary mb-1">12+</div>
              <div className="text-[10px] font-bold text-secondary uppercase tracking-widest">Tahun Pengalaman</div>
            </div>
            <div>
              <div className="text-4xl font-black text-primary mb-1">50k+</div>
              <div className="text-[10px] font-bold text-secondary uppercase tracking-widest">Keluarga Bahagia</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-6 lg:px-24 bg-secondary text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: ShieldCheck, title: "Amanah", text: "Menjaga kepercayaan setiap pelanggan sebagai tanggung jawab spiritual." },
              { icon: BookOpen, title: "Sesuai Syariat", text: "Setiap langkah diawasi oleh tenaga ahli Fiqh tersertifikasi." },
              { icon: Hand, title: "Higiene", text: "Pengolahan di dapur modern dengan standar kebersihan tertinggi." },
              { icon: Users, title: "Profesional", text: "Tim ahli yang berdedikasi tinggi untuk memastikan pengalaman terbaik." }
            ].map((item, idx) => (
              <motion.div key={idx} {...fadeInUp} transition={{ delay: idx * 0.1 }} className="space-y-6">
                <item.icon size={48} className="text-primary" />
                <h3 className="text-xl font-black uppercase tracking-widest">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certification Section */}
      <section className="py-20 bg-accent/50 border-y border-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-24 flex flex-col lg:flex-row items-center justify-between gap-12">
          <h4 className="text-secondary text-xl font-extrabold uppercase tracking-widest text-center lg:text-left">Terakreditasi & Tersertifikasi Resmi</h4>
          <div className="flex flex-wrap justify-center gap-12 grayscale opacity-60">
            <Award size={40} className="text-secondary" />
            <ShieldPlus size={40} className="text-secondary" />
            <Gavel size={40} className="text-secondary" />
            <Star size={40} className="text-secondary" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white text-center px-6">
        <motion.h2 {...fadeInUp} className="text-3xl md:text-5xl font-extrabold text-secondary tracking-tight mb-12 max-w-4xl mx-auto">
          Siap Melaksanakan Aqiqah dengan Tenang dan Berkah?
        </motion.h2>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-primary text-secondary px-10 py-5 font-black uppercase tracking-widest shadow-xl btn-transition rounded-none">
            Pesan Sekarang
          </button>
          <button className="border-2 border-secondary text-secondary px-10 py-5 font-black uppercase tracking-widest btn-transition rounded-none">
            Konsultasi Gratis
          </button>
        </div>
      </section>
    </div>
  );
};
