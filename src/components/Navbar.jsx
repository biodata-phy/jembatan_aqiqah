import React from 'react';
import { Menu, ReceiptText, Home, LifeBuoy } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo_jembatan.png';

export const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { label: 'Beranda', href: '/', icon: Home },
    { label: 'Paket', href: '/#paket', icon: Menu },
    { label: 'Edukasi', href: '/education', icon: ReceiptText },
    { label: 'Profil', href: '/profile', icon: LifeBuoy },
  ];

  const handleScroll = (href) => {
    if (href === '/#paket') {
      if (location.pathname === '/') {
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <nav className="bg-white sticky top-0 z-50 w-full border-b border-gray-100 shadow-sm">
        {/* REVISI: Ubah flex justify-between menjadi justify-center md:justify-between */}
        <div className="flex justify-center md:justify-between items-center px-6 lg:px-8 py-2 md:py-3 w-full max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <Link to="/">
              <img
                src={logo}
                alt="Jembatan Aqiqah Logo"
                className="h-9 lg:h-11 w-auto object-contain"
              />
            </Link>
          </motion.div>

          <div className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => handleScroll(item.href)}
                className={`transition-all duration-300 font-body font-bold uppercase text-[11px] tracking-[0.2em] flex items-center gap-2 group ${location.pathname === item.href ? 'text-primary' : 'text-secondary/70 hover:text-primary'
                  }`}
              >
                <item.icon size={14} className="group-hover:text-primary transition-colors" />
                {item.label}
              </Link>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-secondary px-6 py-2.5 font-bold uppercase tracking-[0.2em] transition-all rounded-none text-[10px] hidden lg:block shadow-lg shadow-primary/10 border border-secondary/5"
          >
            Hubungi Konsultan
          </motion.button>
        </div>
      </nav>

      {/* Mobile Bottom Action Bar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center bg-white py-3 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.05)] border-t border-gray-100">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.href}
            onClick={() => handleScroll(item.href)}
            className={`flex flex-col items-center justify-center p-2 scale-90 transition-all ${location.pathname === item.href ? 'text-primary' : 'text-secondary/50'
              }`}
          >
            <item.icon size={18} className="mb-1" />
            <span className="text-[9px] font-bold uppercase tracking-widest">{item.label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
};
