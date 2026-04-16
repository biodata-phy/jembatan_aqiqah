import React from 'react';
import { CheckCircle2, Gift, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export const ProductCard = ({ title, features, price, isPremium = false, delay = 0 }) => {
  const Icon = isPremium ? Award : Gift;

  return (
    <motion.article 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="bg-white p-8 md:p-10 hover:bg-accent transition-colors group flex flex-col h-full border border-secondary/10 rounded-none relative"
    >
      {isPremium && (
        <div className="absolute top-0 right-0 bg-primary text-secondary px-4 py-1.5 text-[10px] font-black uppercase tracking-widest">
          Most Popular
        </div>
      )}
      
      <div className="flex justify-between items-start mb-8">
        <div className="bg-secondary text-primary px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] border border-primary/20">
          SYARIAT VERIFIED
        </div>
        <Icon size={32} className="text-gray-300 group-hover:text-primary transition-colors duration-500" />
      </div>
      
      <h3 className="text-xl md:text-2xl font-black text-secondary mb-6 font-headline leading-tight uppercase tracking-tight">
        {title}
      </h3>
      
      <ul className="space-y-4 mb-10 text-gray-600 flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <CheckCircle2 size={18} className="text-primary flex-shrink-0 mt-0.5" />
            <span className="text-sm leading-snug font-medium">{feature}</span>
          </li>
        ))}
      </ul>
      
      <div className="mt-auto pt-6 border-t border-secondary/5">
        <div className="flex items-baseline gap-2 mb-6">
          <span className="text-secondary/60 text-[10px] tracking-widest font-black uppercase">Mulai Dari</span>
          <span className="text-4xl font-black text-secondary tracking-tighter">{price}</span>
        </div>
        
        <button className={`w-full py-4 text-xs md:text-sm font-black uppercase tracking-[0.2em] btn-transition rounded-none border-2 ${
          isPremium 
            ? 'bg-primary text-secondary border-primary shadow-lg shadow-primary/20' 
            : 'bg-transparent text-secondary border-secondary hover:bg-secondary hover:text-white'
        }`}>
          Pesan Paket
        </button>
      </div>
    </motion.article>
  );
};
