import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Bone, HelpingHand, ChevronDown, MessageCircle } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export const EducationPage = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-accent/30 overflow-hidden radial-accent border-b border-secondary/5">
        <div className="absolute inset-0 grainy-bg opacity-10"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-24">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="lg:w-3/5 space-y-8">
              <motion.span 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-block bg-secondary text-primary px-4 py-1.5 text-[10px] font-black tracking-[0.3em] uppercase"
              >
                Pusat Edukasi & Fiqh
              </motion.span>
              <motion.h1 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-4xl md:text-7xl font-extrabold text-secondary leading-[1.05] tracking-tight font-headline"
              >
                Memahami Syariat,<br />
                <span className="text-primary tracking-tighter">Membangun Keberkahan.</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-lg text-secondary/70 max-w-xl leading-relaxed font-medium lg:text-xl"
              >
                Ibadah Aqiqah bukan sekadar tradisi, melainkan wujud syukur atas kehadiran buah hati sesuai tuntunan Nabi. Kami hadir memastikan setiap proses sesuai koridor Fiqh yang benar.
              </motion.p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="bg-secondary text-white px-8 py-5 text-xs font-black uppercase tracking-[0.2em] btn-transition rounded-none shadow-xl">
                  Pelajari Lebih Lanjut
                </button>
                <button className="border-2 border-secondary text-secondary px-8 py-5 text-xs font-black uppercase tracking-[0.2em] btn-transition rounded-none">
                  Unduh E-Book Fiqh
                </button>
              </div>
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="lg:w-2/5"
            >
              <div className="relative p-6">
                <div className="absolute top-0 right-0 w-full h-full border-4 border-primary/20 -z-10 translate-x-4 -translate-y-4"></div>
                <img 
                  alt="Islamic Heritage" 
                  className="w-full h-[500px] object-cover grayscale brightness-90 shadow-2xl"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAqekI8yh7yIECzObmeRXc1x8j5LcQ79GftK3W5LhVlEhcnMDksahKN7L9qh2OeybWsJDORIHWHdca0Y3Tl065AUnYjn8zCa1p_Hg8BLozWlLS56uqJETXtl_ypnb6wBQVrIilkRxVi_RDET1IDpNtFn8RmOQUN7VbG4TJTYsaQtbZZvuSWP2UnivDNnv7-mgLGo8jLk_8gqsREMwAGtDgagkDJFQID55-Fju4sVT6NR2R9mokryW-lDnwHE96kErMsU_MXJGLvQ" 
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Guide Bento Grid */}
      <section className="py-24 bg-white px-6 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center">
            <label className="text-secondary/50 text-[10px] font-black tracking-[0.4em] uppercase">Materi Utama</label>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-secondary mt-2 tracking-tight">Panduan Dasar Aqiqah</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <motion.div {...fadeInUp} className="md:col-span-4 bg-accent p-12 border border-secondary/5 flex flex-col justify-between">
              <div className="space-y-6">
                <BookOpen size={48} className="text-primary" />
                <h3 className="text-2xl font-black text-secondary">Pengertian</h3>
                <p className="text-secondary/70 text-sm leading-relaxed">Secara bahasa berarti memutus. Secara syariat adalah menyembelih hewan sebagai tanda syukur kepada Allah atas kelahiran bayi.</p>
              </div>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.1 }} className="md:col-span-8 bg-secondary p-12 text-white flex flex-col justify-center">
              <div className="max-w-lg space-y-6">
                <Clock size={48} className="text-primary" />
                <h3 className="text-3xl font-black">Waktu Pelaksanaan</h3>
                <p className="text-gray-400 text-lg leading-relaxed">Waktu paling utama adalah hari ke-7 setelah kelahiran. Namun, bisa dilaksanakan pada hari ke-14, 21, atau kapanpun sebelum baligh.</p>
                <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/5">
                  {[7, 14, 21].map(d => (
                    <div key={d} className="text-center">
                      <div className="text-3xl font-black text-primary mb-1">{d}</div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Hari ke</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="md:col-span-7 bg-accent p-12 border border-secondary/5 flex flex-col lg:flex-row gap-12 items-center">
              <div className="lg:w-1/2 space-y-4">
                <Bone size={48} className="text-primary" />
                <h3 className="text-2xl font-black text-secondary">Syarat Hewan</h3>
                <ul className="space-y-3 text-secondary/70 text-sm font-bold">
                  <li>• Kambing (1 thn), Domba (6 bln)</li>
                  <li>• Sehat fisik, tidak cacat</li>
                  <li>• Milik sah (bukan titipan)</li>
                </ul>
              </div>
              <div className="lg:w-1/2">
                <img 
                  alt="Livestock" 
                  className="w-full h-48 object-cover grayscale"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAv8L0fZrkRMQ0NaXPDC42jv21JFQKbRj3XM8ZxoP4sGeyVr3pQZeDO8yjO2s3LThihu0eCB0wqwJI7O9ng_a8AfUmozMUCNcB7qj94039n0jstEC59_lcBVZFpXHLbjbKLaM-IRocvU8KcxiQBSZk9USWNprZScESLjufZsRMzr6coSCuiYrq2Tia_WJK3kwKkxtMPL8DqvE-Pr4HaASfHpGDsGAsP3alnqhCYOlPPrPQigDJ34eGrgmuhoqHTVf_Nkc7SHbT7Og" 
                />
              </div>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.3 }} className="md:col-span-5 bg-primary p-12 text-secondary flex flex-col justify-center">
              <HelpingHand size={48} className="mb-6" />
              <h3 className="text-2xl font-black mb-4">Distribusi Daging</h3>
              <p className="text-sm font-bold leading-relaxed opacity-80">
                Disunnahkan untuk dibagikan dalam kondisi **sudah masak**. Tujuannya memudahkan penerima dan menunjukkan rasa bahagia.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-accent/20 px-6 lg:px-24">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-extrabold text-secondary tracking-tight">Pertanyaan Seputar Fiqh</h2>
            <p className="text-secondary/50 font-medium">Temukan jawaban tepat untuk keraguan Anda.</p>
          </div>
          <div className="divide-y divide-secondary/5 border-t border-secondary/5">
            {[
              { q: "Bagaimana jika sudah dewasa?", a: "Jika sudah baligh namun belum di-aqiqah, diperbolehkan meng-aqiqahi diri sendiri." },
              { q: "Laki-laki 2, Perempuan 1?", a: "Didasarkan pada hadits Shahih riwayat Tirmidzi sebagai tasyakur khusus." },
              { q: "Bolehkah niat digabung Qurban?", a: "Terdapat perbedaan pendapat, namun penyatuan niat dibolehkan oleh sebagian ulama besar." }
            ].map((faq, i) => (
              <div key={i} className="py-8 group cursor-pointer hover:bg-secondary/[0.02] transition-colors px-4">
                <div className="flex justify-between items-center gap-6">
                  <h4 className="text-lg font-black text-secondary leading-snug">{faq.q}</h4>
                  <ChevronDown className="flex-shrink-0 group-hover:translate-y-1 transition-transform" />
                </div>
                <p className="mt-4 text-secondary/60 text-sm leading-relaxed max-w-2xl">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consult CTA */}
      <section className="bg-secondary py-20 px-6 lg:px-24 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between relative z-10 gap-12">
          <div className="lg:max-w-2xl space-y-4">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">Masih Memiliki Keraguan?</h2>
            <p className="text-gray-400 text-lg">Ustadz kami siap menjawab pertanyaan Fiqh Anda secara mendalam dan gratis.</p>
          </div>
          <button className="bg-primary text-secondary px-8 py-5 text-xs font-black uppercase tracking-[0.2em] shadow-2xl flex items-center gap-3 active:scale-95 transition-all rounded-none">
            <MessageCircle size={20} />
            Konsultasi Syariat Gratis
          </button>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12"></div>
      </section>
    </div>
  );
};
