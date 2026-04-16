import React from 'react';
import { Globe, Mail, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo_jembatan.png';

export const Footer = () => {
  return (
    <footer className="bg-secondary py-20 lg:py-24 text-gray-400 border-t border-white/5">
      <div className="flex flex-col md:flex-row justify-between items-start px-6 lg:px-8 w-full max-w-7xl mx-auto gap-16">
        <div className="space-y-6 max-w-sm">
          <div className="text-2xl font-black text-white font-headline tracking-tighter uppercase">
            <img src={logo} alt="Jembatan Aqiqah Logo" className="h-11 lg:h-11 w-auto object-contain brightness-0 invert" />
          </div>
          <p className="text-sm font-body leading-relaxed text-gray-400">
            Layanan aqiqah modern yang menjunjung tinggi nilai-nilai syariat Islam. Kami hadir untuk membantu Anda menunaikan ibadah dengan mudah dan amanah.
          </p>
          <div className="flex space-x-6 pt-4">
            <a className="text-gray-500 hover:text-primary transition-colors duration-300" href="#" aria-label="Website">
              <Globe size={20} />
            </a>
            <a className="text-gray-500 hover:text-primary transition-colors duration-300" href="#" aria-label="Email">
              <Mail size={20} />
            </a>
            <a className="text-gray-500 hover:text-primary transition-colors duration-300" href="#" aria-label="Phone">
              <Smartphone size={20} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-12 md:gap-24 w-full md:w-auto">
          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-[0.2em] text-[10px]">Legalitas</h4>
            <ul className="space-y-3 text-[13px] font-body">
              <li><Link className="hover:text-primary transition-colors duration-300" to="#">Sertifikasi Halal</Link></li>
              <li><Link className="hover:text-primary transition-colors duration-300" to="#">MUI Terakreditasi</Link></li>
              <li><Link className="hover:text-primary transition-colors duration-300" to="#">Syarat & Ketentuan</Link></li>
              <li><Link className="hover:text-primary transition-colors duration-300" to="#">Kebijakan Privasi</Link></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-[0.2em] text-[10px]">Navigasi</h4>
            <ul className="space-y-3 text-[13px] font-body">
              <li><Link className="hover:text-primary transition-colors duration-300" to="/">Home</Link></li>
              <li><Link className="hover:text-primary transition-colors duration-300" to="/#catalog">Paket Aqiqah</Link></li>
              <li><Link className="hover:text-primary transition-colors duration-300" to="/education">Pusat Edukasi</Link></li>
              <li><Link className="hover:text-primary transition-colors duration-300" to="/profile">Tentang Kami</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[11px] tracking-widest text-center md:text-left font-bold uppercase">
          © {new Date().getFullYear()} Jembatan Aqiqah. Sesuai Syariat & Amanah.
        </p>
        <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.3em] text-gray-500">
          <span>Tegas</span>
          <span className="w-1 h-1 bg-primary"></span>
          <span>Amanah</span>
          <span className="w-1 h-1 bg-primary"></span>
          <span>Syariat</span>
        </div>
      </div>
    </footer>
  );
};
