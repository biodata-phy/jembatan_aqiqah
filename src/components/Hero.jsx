import React from 'react';
import { BadgeCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero = () => {
  return (
    <header className="relative min-h-[90vh] md:min-h-[85vh] lg:min-h-[80vh] flex items-center overflow-hidden bg-white radial-accent">
      <div className="absolute inset-0 grainy-bg z-0 opacity-10"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-10 lg:py-16 relative z-10">
        <div className="lg:col-span-7 space-y-4 md:space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center space-x-2 bg-secondary text-primary px-3 py-1 tracking-widest font-bold text-[10px] uppercase shadow-sm"
          >
            <BadgeCheck size={14} />
            <span>Terverifikasi Syariat</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-secondary leading-[1.1] tracking-tight font-headline"
          >
            Aqiqah Syariat, <br />
            <span className="text-primary">Jembatan Berkah</span> <br />
            Bagi Sang Buah Hati
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-sm md:text-lg text-gray-600 max-w-lg leading-relaxed lg:leading-loose"
          >
            Menyempurnakan ibadah Aqiqah dengan layanan profesional, kambing sehat pilihan, dan proses
            penyembelihan sesuai tuntunan Sunnah.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.4, type: "spring", stiffness: 200 }}
            className="flex flex-col sm:flex-row gap-3 pt-2"
          >
            <button className="bg-primary text-secondary px-8 py-3.5 text-xs md:text-base font-extrabold uppercase tracking-widest btn-transition shadow-lg rounded-none">
              Pilih Paket
            </button>
            <button className="border border-secondary text-secondary bg-transparent px-8 py-3.5 text-xs md:text-base font-extrabold uppercase tracking-widest hover:bg-secondary hover:text-white btn-transition rounded-none">
              Konsultasi
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-5 relative mt-4 lg:mt-0 hidden sm:block"
        >
          <div className="aspect-[4/5] bg-gray-100 relative overflow-hidden shadow-xl border border-secondary/10">
            <img
              alt="Islamic traditional ceremony"
              className="w-full h-full object-cover"
              loading="eager"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxyVSq2Yv5LeB0NifTaMtgtC5tyJXfyeEvfMAO2xbz-qc7O2jJiaiwjb_uSW3Euo7GVkA6S1_YAeWw0jhHTXhKlU4OlNfLkrwlkU091fDa73pDjFjdZbcbNnSw53MmDlCq0czG0kthhaNlPUIIQu139H9hMo7KYsSRQXBRFSAkfhuRo7KusaFc6fxvs-eST4Jpi4doaI7a5puUEGAapRrCwnNGOGXwWU7YGzIbx3L8S5aNr3NW0tp1DuWcFzUzFJ5aNc3wRk1eDg"
            />
            <div className="absolute inset-0 bg-secondary/10"></div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="absolute -bottom-4 -left-4 bg-primary p-5 md:p-6 text-secondary shadow-xl rounded-none border border-secondary/10"
          >
            <div className="text-2xl md:text-3xl font-black leading-none mb-0.5">10K+</div>
            <div className="text-[10px] font-bold uppercase tracking-widest">Keluarga Bahagia</div>
          </motion.div>
        </motion.div>
      </div>
    </header>
  );
};
